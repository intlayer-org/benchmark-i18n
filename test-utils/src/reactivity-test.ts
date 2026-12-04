/**
 * reactivity-test.ts — Locale switch reactivity measurement
 *
 * WHAT THIS MEASURES
 * ──────────────────
 * How fast does the UI update when the user switches locale? Two complementary
 * signals are recorded per iteration:
 *
 *   E2E perceived reactivity
 *     Time from the moment the user interaction fires (native <select> change
 *     event) to the moment the browser finishes updating the DOM to reflect the
 *     new locale (html[lang] attribute change). This is the number the user
 *     actually experiences — it includes router navigation, React re-renders,
 *     and any async data fetching triggered by the locale change.
 *
 *   React Profiler internal render time
 *     The sum of React's own `actualDuration` measurements for every update
 *     phase that the AppRoot component goes through during the same locale
 *     switch. This isolates pure React rendering cost from network/IO latency
 *     and gives a lower-level view of how expensive the re-render tree is.
 *
 * WHY TWO METRICS
 * ───────────────
 * E2E time can be inflated by router work that is independent of the i18n
 * library (e.g. route matching, suspense boundaries). The Profiler metric
 * strips that away and shows how much the i18n layer itself costs React.
 * Comparing both lets us separate "slow router" from "slow i18n runtime".
 *
 * WHY EVERYTHING RUNS INSIDE page.evaluate()
 * ───────────────────────────────────────────
 * Measuring timing via Node ↔ browser IPC (e.g. checking the DOM after
 * `await page.click()`) introduces unpredictable latency from the CDP
 * protocol round-trip. By running the timer, the MutationObserver, and
 * the event dispatch all inside a single `page.evaluate()` call we stay
 * entirely within the browser's event loop and get sub-millisecond accuracy.
 *
 * WHY WE USE A NATIVE VALUE SETTER INSTEAD OF page.selectOption()
 * ─────────────────────────────────────────────────────────────────
 * Playwright's `selectOption()` fires synthetic events that React 18+ may
 * not pick up reliably in some configurations. Using the native HTMLSelectElement
 * value setter + a real `change` event replicates exactly what a real browser
 * user interaction produces, which React's event delegation handles correctly.
 *
 * WHY WE RESET __RENDER_METRICS__ BEFORE EACH ITERATION
 * ──────────────────────────────────────────────────────
 * The React Profiler `onRender` callback writes to `window.__RENDER_METRICS__`
 * (set up in the app's RootDocument). The initial page load also triggers
 * renders, which must be cleared before the timed locale switch so that only
 * the switch's render cost is captured.
 *
 * Usage in each app's reactivity.test.ts:
 *   import { registerReactivityTest } from "test-utils/reactivity-test";
 *   import pkg from "./package.json" with { type: "json" };
 *   registerReactivityTest({ appName: pkg.name });
 */

import fs from "node:fs";
import path from "node:path";
import { type Page } from "@playwright/test";
import { benchmarkBloomRoot } from "./repo-root";
import {
  type TimingStats,
  aggregateTimingSamples,
  NAV_WAIT_UNTIL,
  ratioToBaseline,
  readBaselineResult,
  runnerEnvironment,
  warnIfNoisy,
} from "./timing-utils";
import { resolvePackageVersions } from "./package-versions";

// ─── Types ───────────────────────────────────────────────────────────────────

/** Configuration accepted by {@link registerReactivityTest}. */
export interface ReactivityTestConfig {
  /** Package name of the app under test — used to name the output JSON file. */
  appName: string;
  /**
   * Number of locale-switch iterations to take the median of.
   * Default: `$ITERATIONS`, else 5
   */
  iterations?: number;
  /**
   * CDP CPU throttling multiplier (1 = real hardware speed, 4 = 4× slower).
   * Default: 1
   */
  cpuThrottleRate?: number;
  /**
   * Locale to navigate to before each iteration to establish a consistent starting state.
   * Default: "en"
   */
  fromLocale?: string;
  /**
   * Target locale to switch to during the timed measurement.
   * Default: "fr"
   */
  toLocale?: string;
  /**
   * Subfolder name under `<repo-root>/results/` that groups results by benchmark category.
   */
  benchmarkCategory: string;
}

// Extend the browser Window type to include the metrics object written by the
// app's React Profiler onRender callback.
declare global {
  interface Window {
    __RENDER_METRICS__: Record<string, number[]>;
  }
}

/** Per-iteration E2E timeout (locale switch must finish within this window on slow runners). */
const E2E_LOCALE_SWITCH_TIMEOUT_MS = 15_000;

/** How long to wait for React to hydrate before dispatching the locale switch. */
const HYDRATION_TIMEOUT_MS = 5_000;

/**
 * Grace period added on top of an in-page deadline before the driver gives up.
 *
 * Every in-page deadline here is a `setTimeout`, which only fires once the main
 * thread yields. An app stuck in a render loop (an i18n side effect that
 * re-enters render, say) never yields: the in-page guard never runs, the
 * `page.evaluate()` promise never settles, and the run hangs until Playwright's
 * test timeout — by which point the renderer has grown to several GB and every
 * later app in the series is blocked behind it. Racing the evaluate from Node
 * turns that into a fast, local failure.
 */
const DRIVER_TIMEOUT_GRACE_MS = 5_000;

/**
 * Rejects if `pending` has not settled within `timeoutMs`, measured in Node
 * rather than inside the page.
 */
const withDriverTimeout = async <T>(
  pending: Promise<T>,
  timeoutMs: number,
  label: string,
): Promise<T> => {
  // The page promise may still reject long after we have stopped waiting on it.
  pending.catch(() => {});

  let timer: ReturnType<typeof setTimeout> | undefined;
  const guard = new Promise<never>((_, reject) => {
    timer = setTimeout(
      () =>
        reject(
          new Error(
            `${label}: no response within ${timeoutMs}ms — the renderer main thread is blocked (likely an infinite render/invalidate loop).`,
          ),
        ),
      timeoutMs,
    );
  });

  try {
    return await Promise.race([pending, guard]);
  } finally {
    if (timer) clearTimeout(timer);
  }
};

// ─── Browser-side measurement helpers ────────────────────────────────────────

/**
 * Waits until the app has hydrated, i.e. until the root component's mount
 * effect has set the `hydration_end` performance mark.
 *
 * `page.goto(..., { waitUntil: "load" })` resolves once sub-resources have
 * downloaded, which is before React attaches its delegated event listeners. The
 * locale switch is driven by a synthetic `change` event, and an event dispatched
 * in that window is dropped with no retry — the measurement then times out even
 * though the app switches locales correctly. Apps that hydrate quickly happen to
 * win this race and apps that hydrate slowly lose it, so gating on the mark is
 * what makes the number comparable across apps rather than a hydration-speed
 * coin flip.
 *
 * The wait happens before the measurement starts, so it does not inflate the
 * reported duration. Apps that never set the mark fall through after the
 * timeout and are measured as before.
 */
const waitForHydration = async (page: Page): Promise<void> => {
  try {
    await page.waitForFunction(
      () => performance.getEntriesByName("hydration_end").length > 0,
      undefined,
      { timeout: HYDRATION_TIMEOUT_MS },
    );
  } catch {
    console.warn(
      "  (no hydration_end mark within timeout — measuring without the gate)",
    );
  }
};

/**
 * Measures the E2E duration of a single locale switch.
 */
const measureE2ELocaleSwitchDuration = async (
  page: Page,
  targetLocale: string,
): Promise<number> =>
  withDriverTimeout(
    page.evaluate(
      ({
        targetLocaleCode,
        e2eTimeoutMs,
      }: {
        targetLocaleCode: string;
        e2eTimeoutMs: number;
      }): Promise<number> =>
        new Promise((resolve, reject) => {
          const startTime = performance.now();
          const htmlElement = document.documentElement;

          const mutationObserver = new MutationObserver(() => {
            if (htmlElement.lang === targetLocaleCode) {
              mutationObserver.disconnect();
              resolve(performance.now() - startTime);
            }
          });

          mutationObserver.observe(htmlElement, {
            attributes: true,
            attributeFilter: ["lang"],
          });

          const localeSelectElement =
            document.querySelector<HTMLSelectElement>("header select") ??
            document.querySelector<HTMLSelectElement>("select");
          if (!localeSelectElement) {
            reject(
              new Error(
                "LocaleSwitcher <select> not found (expected header select)",
              ),
            );
            return;
          }

          const nativeValueSetter = Object.getOwnPropertyDescriptor(
            window.HTMLSelectElement.prototype,
            "value",
          )?.set;
          nativeValueSetter?.call(localeSelectElement, targetLocaleCode);

          localeSelectElement.dispatchEvent(
            new Event("change", { bubbles: true }),
          );

          setTimeout(() => {
            mutationObserver.disconnect();
            reject(
              new Error(
                `E2E timeout: html[lang] did not change to '${targetLocaleCode}'`,
              ),
            );
          }, e2eTimeoutMs);
        }),
      {
        targetLocaleCode: targetLocale,
        e2eTimeoutMs: E2E_LOCALE_SWITCH_TIMEOUT_MS,
      },
    ),
    E2E_LOCALE_SWITCH_TIMEOUT_MS + DRIVER_TIMEOUT_GRACE_MS,
    "Locale switch measurement",
  );

const readReactProfilerRenderTime = async (
  page: Page,
): Promise<{ totalRenderTime: number; updatePhaseCount: number }> => {
  const renderMetrics = await withDriverTimeout(
    page.evaluate(() => window.__RENDER_METRICS__ ?? {}),
    DRIVER_TIMEOUT_GRACE_MS,
    "React Profiler read-back",
  );
  const appRootRenderDurations: number[] = renderMetrics["AppRoot"] ?? [];
  const totalRenderTime = appRootRenderDurations.reduce(
    (acc, val) => acc + val,
    0,
  );
  return { totalRenderTime, updatePhaseCount: appRootRenderDurations.length };
};

// ─── Iteration runner ─────────────────────────────────────────────────────────

const runSingleIteration = async (
  page: Page,
  iterationNumber: number,
  totalIterations: number,
  activeLocale: string,
  fromLocaleUrl: string,
  targetLocale: string,
): Promise<{ e2eDuration: number; profilerRenderTime: number }> => {
  console.log(
    `[${activeLocale}] ITERATION ${iterationNumber}/${totalIterations}`,
  );

  const response = await page.goto(fromLocaleUrl, {
    waitUntil: NAV_WAIT_UNTIL,
  });

  console.log("Status:", response?.status());
  console.log("URL:", response?.url());

  // React must have attached its listeners before the synthetic `change` event
  // is dispatched, otherwise the event is dropped and the switch never happens.
  await waitForHydration(page);

  await page.evaluate(() => {
    window.__RENDER_METRICS__ = {};
  });

  const e2eDuration = await measureE2ELocaleSwitchDuration(page, targetLocale);
  console.log(`  E2E perceived reactivity:   ${e2eDuration.toFixed(2)}ms`);

  let profilerRenderTime = 0;
  let updatePhaseCount = 0;
  try {
    const profiler = await readReactProfilerRenderTime(page);
    profilerRenderTime = profiler.totalRenderTime;
    updatePhaseCount = profiler.updatePhaseCount;
  } catch (readError) {
    const message =
      readError instanceof Error ? readError.message : String(readError);
    if (message.includes("Execution context was destroyed")) {
      await page.waitForLoadState(NAV_WAIT_UNTIL);
      const profiler = await readReactProfilerRenderTime(page);
      profilerRenderTime = profiler.totalRenderTime;
      updatePhaseCount = profiler.updatePhaseCount;
    } else {
      throw readError;
    }
  }
  console.log(
    `  React Profiler render time: ${profilerRenderTime.toFixed(2)}ms (${updatePhaseCount} update phase(s))`,
  );

  return { e2eDuration, profilerRenderTime };
};

// ─── Reporting ────────────────────────────────────────────────────────────────

const printReactivitySummary = (
  activeLocale: string,
  e2eStats: TimingStats,
  profilerStats: TimingStats,
): void => {
  console.log(`\n--- REACTIVITY RESULTS [${activeLocale.toUpperCase()}] ---`);
  console.log(
    `E2E median:            ${e2eStats.median.toFixed(2)}ms  (avg ${e2eStats.avg.toFixed(2)}, cv ${(e2eStats.cv * 100).toFixed(1)}%)`,
  );
  console.log(
    `React Profiler median: ${profilerStats.median.toFixed(2)}ms  (avg ${profilerStats.avg.toFixed(2)}, cv ${(profilerStats.cv * 100).toFixed(1)}%)`,
  );
  warnIfNoisy(`[${activeLocale}] E2E reactivity`, e2eStats);
};

// ─── Persistence ──────────────────────────────────────────────────────────────

const saveReactivityResults = (
  resultsDirectory: string,
  activeLocale: string,
  iterationCount: number,
  e2eStats: TimingStats,
  profilerStats: TimingStats,
  browserVersion: string | undefined,
): void => {
  const fileName = `reactivity-${activeLocale}.json`;
  const baseline = readBaselineResult<{
    e2e?: Partial<TimingStats>;
    reactProfiler?: Partial<TimingStats>;
  }>(fileName);

  try {
    if (!fs.existsSync(resultsDirectory)) {
      fs.mkdirSync(resultsDirectory, { recursive: true });
    }

    const outputFilePath = path.join(resultsDirectory, fileName);

    fs.writeFileSync(
      outputFilePath,
      JSON.stringify(
        {
          locale: activeLocale,
          timestamp: new Date().toISOString(),
          packages: resolvePackageVersions(process.cwd()),
          iterations: iterationCount,
          environment: runnerEnvironment(browserVersion),
          e2e: {
            description: "Perceived reactivity (ms)",
            ...e2eStats,
            vsBaseline: ratioToBaseline(e2eStats, baseline?.e2e),
          },
          reactProfiler: {
            description: "Internal React render (ms)",
            ...profilerStats,
            vsBaseline: ratioToBaseline(profilerStats, baseline?.reactProfiler),
          },
        },
        null,
        2,
      ),
    );

    console.log(`Results saved to: ${outputFilePath}\n`);
  } catch (err) {
    console.error(`Failed to save reactivity results:`, err);
  }
};

// ─── Test registration ────────────────────────────────────────────────────────

export const registerReactivityTest = (
  test: any,
  expect: any,
  config: ReactivityTestConfig,
): void => {
  const {
    appName,
    // benchmarkCategory,
    cpuThrottleRate = 1,
    fromLocale = "en",
    toLocale = "fr",
  } = config;

  test("Measure locale switch reactivity", async ({ page }: { page: Page }) => {
    test.slow();

    const activeLocale = test.info().project.name;
    const iterationCount =
      config.iterations ?? (Number(process.env.ITERATIONS) || 5);

    const e2eDurations: number[] = [];
    const profilerRenderTimes: number[] = [];

    page.on("console", (msg) => {
      if (msg.type() === "error") console.log(`[BROWSER ERROR]: ${msg.text()}`);
    });

    const cdpSession = await page.context().newCDPSession(page);
    await cdpSession.send("Emulation.setCPUThrottlingRate", {
      rate: cpuThrottleRate,
    });

    console.log(`[${activeLocale}] WARM-UP: loading /${toLocale}`);
    await page.goto(`/${toLocale}`, { waitUntil: NAV_WAIT_UNTIL });

    for (let i = 1; i <= iterationCount; i++) {
      const { e2eDuration, profilerRenderTime } = await runSingleIteration(
        page,
        i,
        iterationCount,
        activeLocale,
        `/${fromLocale}`,
        toLocale,
      );
      e2eDurations.push(e2eDuration);
      profilerRenderTimes.push(profilerRenderTime);
    }

    try {
      await cdpSession.detach();
    } catch {}

    const e2eStats = aggregateTimingSamples(e2eDurations);
    const profilerStats = aggregateTimingSamples(profilerRenderTimes);

    printReactivitySummary(activeLocale, e2eStats, profilerStats);

    const resultsDirectory = path.join(
      benchmarkBloomRoot(process.cwd()),
      "results",
      appName,
    );
    saveReactivityResults(
      resultsDirectory,
      activeLocale,
      iterationCount,
      e2eStats,
      profilerStats,
      page.context().browser()?.version(),
    );

    expect(e2eDurations.length).toBe(iterationCount);
  });
};
