/**
 * runtime.ts — the real app, served by its own server, in each locale
 *
 * WHAT THIS MEASURES (per locale in LOCALES, default "en,fr")
 * ──────────────────────────────────────────────────────────
 * 1. Cold load (per route): a fresh browser context with an empty cache
 *    loads the route. We record time until the route's heading is visible,
 *    FCP, LCP, total blocking time (long tasks), main-thread script time
 *    (CDP `ScriptDuration`), JS heap, and JS bytes downloaded.
 * 2. Client-side navigation: clicking through the settings sidebar. The first
 *    lap includes lazy route + dictionary chunk loads; later laps measure
 *    re-render cost with everything cached.
 * 3. Locale switch: from English, pick French in Settings → General and time
 *    until the page heading is French (first switch fetches the catalog), then
 *    back to English, then French again (cached).
 * 4. Content: the visible text of every route, diffed between the two builds,
 *    plus lines on the French page that are identical to the English page
 *    (untranslated), so a size/speed win is not a missing string.
 *
 * The locale is forced the way each app persists it: GT reads the `language`
 * client setting, Intlayer the INTLAYER_LOCALE cookie. Both are set on both
 * builds (each ignores the other's), and navigator.language matches too.
 *
 * Both servers run side by side and iterations alternate between them, so
 * machine drift (thermal, background work) hits both equally.
 */

import fs from "node:fs";
import path from "node:path";
import { type Browser, type BrowserContext, chromium, type Page } from "@playwright/test";
import { aggregateTimingSamples, runnerEnvironment, type TimingStats, warnIfNoisy } from "test-utils/timing-utils";
import { coldRoutes, iterations, locales, navigationRoutes, resultsDir, type Target, targets } from "./config";
import { type RunningServer, startServer } from "./server";

const CPU_THROTTLE = Number(process.env.CPU_THROTTLE ?? 1);
/**
 * `NETWORK=rttMs/downKbps/upKbps` emulates a link on cold loads (CDP adds the RTT per
 * request; Chromium still caps HTTP/1.1 at 6 connections per host, as for a real t3 server).
 */
const NETWORK = process.env.NETWORK?.split("/").map(Number);
const BASE_PORT = Number(process.env.BASE_PORT ?? 47_400);
const READY_TIMEOUT_MS = Number(process.env.READY_TIMEOUT_MS ?? 30_000);
/** Heading of T3 Code's route error boundary, in every measured locale. */
const CRASH_TEXTS = ["Something went wrong.", "Une erreur s’est produite.", "Une erreur s'est produite."];
const NAVIGATOR_LOCALE: Record<string, string> = { en: "en-US", fr: "fr-FR" };
/** `PHASES=cold,nav,switch,text` (default all) runs a subset. */
const PHASES = new Set((process.env.PHASES ?? "cold,nav,switch,text").split(","));
const NATIVE_NAME: Record<string, RegExp> = { en: /^English/, fr: /^Fran[cç]ais/ };

interface ColdSample {
  readyMs: number;
  fcpMs: number;
  lcpMs: number;
  tbtMs: number;
  scriptMs: number;
  taskMs: number;
  heapMb: number;
  jsTransferKb: number;
  jsDecodedKb: number;
  jsRequests: number;
  /** Translation-catalog chunks (GT `<locale>-<hash>.js`, Intlayer `intlayer-…-<locale>-<hash>.js`). */
  catalogTransferKb: number;
  catalogRequests: number;
  /** JS and catalog bytes whose download finished before the route heading was visible. */
  jsBeforeReadyKb: number;
  catalogBeforeReadyKb: number;
  /** Catalog bytes for a locale other than the page's. */
  otherLocaleCatalogKb: number;
  /** 1 when the route rendered the error boundary instead of its content. */
  crashed: number;
}

/** Collects long tasks and LCP from the very first script on the page. */
const OBSERVERS_INIT = `
  // The default buffer keeps 250 entries; this app loads more scripts than that.
  performance.setResourceTimingBufferSize(100000);
  window.__bench = { longTasks: [], lcp: 0 };
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) window.__bench.longTasks.push(entry.duration);
  }).observe({ type: "longtask", buffered: true });
  new PerformanceObserver((list) => {
    const last = list.getEntries().at(-1);
    if (last) window.__bench.lcp = last.startTime;
  }).observe({ type: "largest-contentful-paint", buffered: true });
`;

/** GT: `language` client setting. Intlayer: INTLAYER_LOCALE cookie. Only on a context's first page load. */
const localeInit = (locale: string) => `
  if (!sessionStorage.getItem("__benchLocaleSet")) {
    sessionStorage.setItem("__benchLocaleSet", "1");
    const key = "t3code:client-settings:v1";
    let settings = {};
    try { settings = JSON.parse(localStorage.getItem(key) ?? "{}") ?? {}; } catch {}
    localStorage.setItem(key, JSON.stringify({ ...settings, language: ${JSON.stringify(locale)} }));
    document.cookie = "INTLAYER_LOCALE=${locale}; path=/";
  }
`;

/** Resolves with performance.now() once the route's first h1/h2 is visible (settings sidebar uses h3). */
const waitForRouteHeading = (page: Page) =>
  page.waitForFunction(
    () => {
      const heading = document.querySelector("h1, h2");
      if (!heading || !(heading as HTMLElement).offsetParent || !heading.textContent?.trim()) return false;
      return performance.now();
    },
    undefined,
    { timeout: READY_TIMEOUT_MS, polling: "raf" },
  );

const newContext = async (browser: Browser, storageState: string, locale: string): Promise<BrowserContext> => {
  const context = await browser.newContext({
    storageState,
    viewport: { width: 1440, height: 900 },
    locale: NAVIGATOR_LOCALE[locale] ?? locale,
  });
  await context.addInitScript(OBSERVERS_INIT);
  await context.addInitScript(localeInit(locale));
  return context;
};

const coldLoad = async (
  browser: Browser,
  storageState: string,
  url: string,
  locale: string,
): Promise<ColdSample> => {
  const context = await newContext(browser, storageState, locale);
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  await cdp.send("Performance.enable");
  if (CPU_THROTTLE > 1) await cdp.send("Emulation.setCPUThrottlingRate", { rate: CPU_THROTTLE });
  if (NETWORK) {
    const [latency = 0, downKbps = 0, upKbps = 0] = NETWORK;
    await cdp.send("Network.enable");
    await cdp.send("Network.emulateNetworkConditions", {
      offline: false,
      latency,
      downloadThroughput: (downKbps * 1024) / 8,
      uploadThroughput: (upKbps * 1024) / 8,
    });
  }
  try {
    await page.goto(url, { waitUntil: "commit" });
    const readyHandle = await waitForRouteHeading(page);
    const readyMs = (await readyHandle.jsonValue()) as number;
    // Let LCP and trailing long tasks land.
    await page.waitForTimeout(500);
    const browserSide = await page.evaluate(({ crashTexts, pageLocale, readyAt }) => {
      const fcp = performance.getEntriesByName("first-contentful-paint")[0]?.startTime ?? 0;
      const scripts = (performance.getEntriesByType("resource") as PerformanceResourceTiming[]).filter(
        (entry) => entry.initiatorType === "script" || /\.m?js(\?|$)/.test(entry.name),
      );
      const bench = (window as unknown as { __bench: { longTasks: number[]; lcp: number } }).__bench;
      const text = document.body.innerText;
      const catalogLocale = (url: string) =>
        url.match(/\/assets\/(?:_?intlayer-.+-)?(en|de|es|fr|ja|ko|pt-BR|ru|sv|zh)-[\w-]{8}\.js$/)?.[1];
      const catalogs = scripts.filter((entry) => catalogLocale(entry.name));
      const beforeReady = (entries: PerformanceResourceTiming[]) =>
        entries.filter((entry) => entry.responseEnd <= readyAt).reduce((sum, entry) => sum + entry.transferSize, 0) / 1024;
      return {
        jsBeforeReadyKb: beforeReady(scripts),
        catalogBeforeReadyKb: beforeReady(catalogs),
        catalogTransferKb: catalogs.reduce((sum, entry) => sum + entry.transferSize, 0) / 1024,
        catalogRequests: catalogs.length,
        otherLocaleCatalogKb:
          catalogs
            .filter((entry) => catalogLocale(entry.name) !== pageLocale)
            .reduce((sum, entry) => sum + entry.transferSize, 0) / 1024,
        crashed: crashTexts.some((crash) => text.includes(crash)) ? 1 : 0,
        fcpMs: fcp,
        lcpMs: bench.lcp,
        tbtMs: bench.longTasks.reduce((sum, duration) => sum + Math.max(0, duration - 50), 0),
        jsTransferKb: scripts.reduce((sum, entry) => sum + entry.transferSize, 0) / 1024,
        jsDecodedKb: scripts.reduce((sum, entry) => sum + entry.decodedBodySize, 0) / 1024,
        jsRequests: scripts.length,
      };
    }, { crashTexts: CRASH_TEXTS, pageLocale: locale, readyAt: readyMs });
    const { metrics } = await cdp.send("Performance.getMetrics");
    const metric = (name: string) => metrics.find((entry) => entry.name === name)?.value ?? 0;
    return {
      readyMs,
      ...browserSide,
      scriptMs: metric("ScriptDuration") * 1000,
      taskMs: metric("TaskDuration") * 1000,
      heapMb: metric("JSHeapUsedSize") / 1024 / 1024,
    };
  } finally {
    await context.close();
  }
};

const SIDEBAR_BUTTON = "[data-settings-section]";

/**
 * Clicks the settings sidebar button for `route` and times until the new
 * section's heading shows with the sidebar mounted. Also reports whether the
 * sidebar disappeared mid-navigation (a Suspense fallback replacing layout).
 */
const clientNavigate = async (page: Page, route: string) => {
  const button = `[data-settings-section="${route}"]`;
  await page.waitForSelector(button, { timeout: READY_TIMEOUT_MS });
  return page.evaluate(
    ({ targetRoute, selector, sidebarSelector, crashTexts }) =>
      new Promise<{ ms: number; sidebarFlashed: boolean }>((resolve, reject) => {
        const previous = document.querySelector("h1, h2")?.textContent ?? "";
        const started = performance.now();
        document.querySelector<HTMLElement>(selector)!.click();
        const deadline = started + 15_000;
        let sidebarFlashed = false;
        const check = () => {
          const sidebarMounted = document.querySelector(sidebarSelector) !== null;
          if (!sidebarMounted) sidebarFlashed = true;
          const text = document.querySelector("h1, h2")?.textContent?.trim() ?? "";
          const body = document.body.innerText;
          if (crashTexts.some((crash) => body.includes(crash))) {
            reject(new Error(`${targetRoute} rendered the error boundary`));
          } else if (location.pathname === targetRoute && sidebarMounted && text && text !== previous) {
            resolve({ ms: performance.now() - started, sidebarFlashed });
          } else if (performance.now() > deadline) {
            reject(new Error(`timed out navigating to ${targetRoute}`));
          } else {
            requestAnimationFrame(check);
          }
        };
        requestAnimationFrame(check);
      }),
    { targetRoute: route, selector: button, sidebarSelector: SIDEBAR_BUTTON, crashTexts: CRASH_TEXTS },
  );
};

const navigationLaps = async (browser: Browser, storageState: string, origin: string, locale: string) => {
  const context = await newContext(browser, storageState, locale);
  const page = await context.newPage();
  const firstVisit: number[] = [];
  const revisit: number[] = [];
  let sidebarFlashes = 0;
  let navigations = 0;
  const failures: Record<string, string> = {};
  try {
    const [start, ...rest] = navigationRoutes;
    await page.goto(`${origin}${start}`);
    await waitForRouteHeading(page);
    const lap = [...rest, start!];
    for (let round = 0; round <= iterations; round++) {
      for (const route of lap) {
        if (failures[route]) continue;
        try {
          const { ms, sidebarFlashed } = await clientNavigate(page, route);
          (round === 0 ? firstVisit : revisit).push(ms);
          navigations++;
          if (sidebarFlashed) sidebarFlashes++;
        } catch (error) {
          // Skip a broken route for the rest of the run and recover from a known-good one.
          failures[route] = error instanceof Error ? error.message.split("\n")[0]! : String(error);
          await page.goto(`${origin}${start}`);
          await waitForRouteHeading(page);
        }
      }
    }
  } finally {
    await context.close();
  }
  return { firstVisit, revisit, sidebarFlashes, navigations, failures };
};

/**
 * A row description on Settings → General, which both builds translate. (The heading,
 * "Notifications", reads the same in both locales; Intlayer leaves row titles in English.)
 */
const SWITCH_MARKER: Record<string, string> = {
  en: "Show a toast when another thread finishes",
  fr: "Affiche une notification quand un autre fil se termine",
};

/**
 * Picks `to` in the Language select and times until <html lang> is `to` and
 * the page shows `to`'s marker text. Returns the ms and the JS bytes fetched meanwhile.
 */
const switchLocale = async (page: Page, to: string) => {
  const resourcesBefore = await page.evaluate(() => performance.getEntriesByType("resource").length);
  await page.locator('[aria-label="Language"], [aria-label="Langue"]').first().click();
  const option = page.getByRole("option", { name: NATIVE_NAME[to]! });
  await option.waitFor({ timeout: READY_TIMEOUT_MS });
  const started = await page.evaluate(() => performance.now());
  await option.click();
  const handle = await page.waitForFunction(
    ({ marker, lang }) =>
      document.documentElement.lang.startsWith(lang) && document.body.innerText.includes(marker) ? performance.now() : false,
    { marker: SWITCH_MARKER[to]!, lang: to },
    { timeout: READY_TIMEOUT_MS, polling: "raf" },
  );
  const ended = (await handle.jsonValue()) as number;
  const fetchedKb = await page.evaluate(
    (from) =>
      (performance.getEntriesByType("resource") as PerformanceResourceTiming[])
        .slice(from)
        .filter((entry) => /\.m?js(\?|$)|\.json(\?|$)/.test(entry.name))
        .reduce((sum, entry) => sum + entry.transferSize, 0) / 1024,
    resourcesBefore,
  );
  // Let the select popup close and trailing renders settle before the next switch.
  await page.waitForTimeout(300);
  return { ms: ended - started, fetchedKb };
};

const localeSwitchRuns = async (browser: Browser, storageState: string, origin: string) => {
  const first: number[] = [];
  const back: number[] = [];
  const cached: number[] = [];
  const firstFetchedKb: number[] = [];
  let failure: string | undefined;
  for (let run = 0; run < iterations && !failure; run++) {
    const context = await newContext(browser, storageState, "en");
    const page = await context.newPage();
    try {
      await page.goto(`${origin}/settings/general`);
      await waitForRouteHeading(page);
      await page.waitForTimeout(300);
      const toFr = await switchLocale(page, "fr");
      first.push(toFr.ms);
      firstFetchedKb.push(toFr.fetchedKb);
      back.push((await switchLocale(page, "en")).ms);
      cached.push((await switchLocale(page, "fr")).ms);
    } catch (error) {
      failure = error instanceof Error ? error.message.split("\n")[0]! : String(error);
    } finally {
      await context.close();
    }
  }
  return {
    firstSwitch: aggregateTimingSamples(first),
    backToDefault: aggregateTimingSamples(back),
    cachedSwitch: aggregateTimingSamples(cached),
    firstSwitchFetchedKb: aggregateTimingSamples(firstFetchedKb),
    failure,
  };
};

const visibleText = async (browser: Browser, storageState: string, url: string, locale: string): Promise<string[]> => {
  const context = await newContext(browser, storageState, locale);
  const page = await context.newPage();
  try {
    await page.goto(url);
    await waitForRouteHeading(page);
    await page.waitForTimeout(1_000);
    return await page.evaluate(() =>
      (document.body.innerText ?? "")
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
    );
  } finally {
    await context.close();
  }
};

const pair = async (browser: Browser, server: RunningServer, target: Target): Promise<string> => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto(server.pairingUrl);
  await page.waitForURL((url) => !url.pathname.startsWith("/pair"), { timeout: 30_000 });
  const statePath = path.join(resultsDir, `.auth-${target.id}.json`);
  await context.storageState({ path: statePath });
  await context.close();
  return statePath;
};

const summarize = (samples: ColdSample[]) => {
  const keys = Object.keys(samples[0] ?? {}) as (keyof ColdSample)[];
  return Object.fromEntries(
    keys.map((key) => [key, aggregateTimingSamples(samples.map((sample) => sample[key]))]),
  ) as Record<keyof ColdSample, TimingStats>;
};

const diffLines = (a: string[], b: string[]) => {
  const inB = new Set(b);
  const inA = new Set(a);
  return {
    onlyInFirst: a.filter((line) => !inB.has(line)),
    onlyInSecond: b.filter((line) => !inA.has(line)),
  };
};

/** Lines with words that read the same on the English and the localized page. */
const untranslatedLines = (english: string[], localized: string[]) => {
  const inEnglish = new Set(english);
  return localized.filter((line) => inEnglish.has(line) && /[a-z]{3,}/i.test(line));
};

const main = async () => {
  fs.mkdirSync(resultsDir, { recursive: true });
  const browser = await chromium.launch({
    args: ["--disable-gpu", "--js-flags=--max-old-space-size=1024"],
  });
  const servers = new Map<Target["id"], { server: RunningServer; storageState: string }>();
  try {
    for (const [index, target] of targets.entries()) {
      console.log(`▶ starting ${target.label}`);
      const server = await startServer(target, BASE_PORT + index);
      servers.set(target.id, { server, storageState: await pair(browser, server, target) });
    }

    // Warm-up: first hit on each server compiles/caches server-side assets.
    for (const target of PHASES.has("cold") ? targets : []) {
      const { server, storageState } = servers.get(target.id)!;
      for (const locale of locales) {
        for (const route of coldRoutes) await coldLoad(browser, storageState, `${server.origin}${route}`, locale);
      }
    }

    const cold: Record<string, Record<string, Record<string, ColdSample[]>>> = {};
    for (let iteration = 0; PHASES.has("cold") && iteration < iterations; iteration++) {
      const order = iteration % 2 === 0 ? targets : [...targets].reverse();
      for (const target of order) {
        const { server, storageState } = servers.get(target.id)!;
        for (const locale of locales) {
          for (const route of coldRoutes) {
            const sample = await coldLoad(browser, storageState, `${server.origin}${route}`, locale);
            (((cold[target.id] ??= {})[locale] ??= {})[route] ??= []).push(sample);
          }
        }
      }
      console.log(`  cold loads: iteration ${iteration + 1}/${iterations}`);
    }

    const navigation: Record<string, Record<string, Awaited<ReturnType<typeof navigationLaps>>>> = {};
    for (const target of PHASES.has("nav") ? targets : []) {
      const { server, storageState } = servers.get(target.id)!;
      for (const locale of locales) {
        (navigation[target.id] ??= {})[locale] = await navigationLaps(browser, storageState, server.origin, locale);
      }
      console.log(`  navigation laps done: ${target.id}`);
    }

    const localeSwitch: Record<string, Awaited<ReturnType<typeof localeSwitchRuns>>> = {};
    if (PHASES.has("switch") && locales.includes("fr")) {
      for (const target of targets) {
        const { server, storageState } = servers.get(target.id)!;
        localeSwitch[target.id] = await localeSwitchRuns(browser, storageState, server.origin);
        console.log(`  locale switch done: ${target.id}${localeSwitch[target.id]!.failure ? ` (${localeSwitch[target.id]!.failure})` : ""}`);
      }
    }

    const text: Record<string, Record<string, Record<string, string[]>>> = {};
    for (const target of PHASES.has("text") ? targets : []) {
      const { server, storageState } = servers.get(target.id)!;
      for (const locale of locales) {
        for (const route of coldRoutes) {
          ((text[target.id] ??= {})[locale] ??= {})[route] = await visibleText(
            browser,
            storageState,
            `${server.origin}${route}`,
            locale,
          );
        }
      }
    }

    const environment = runnerEnvironment(browser.version());
    if (PHASES.has("switch")) {
      fs.writeFileSync(
        path.join(resultsDir, "locale-switch.json"),
        `${JSON.stringify({ measuredAt: new Date().toISOString(), iterations, environment, ...localeSwitch }, null, 2)}\n`,
      );
    }
    for (const target of PHASES.has("cold") ? targets : []) {
      const byLocale = Object.fromEntries(
        locales.map((locale) => {
          const routes = Object.fromEntries(
            Object.entries(cold[target.id]?.[locale] ?? {}).map(([route, samples]) => {
              const stats = summarize(samples);
              warnIfNoisy(`${target.id} ${locale} ${route} readyMs`, stats.readyMs);
              return [route, stats];
            }),
          );
          const nav = navigation[target.id]?.[locale];
          return [
            locale,
            {
              coldLoad: routes,
              navigation: nav && {
                routes: navigationRoutes,
                firstVisit: aggregateTimingSamples(nav.firstVisit),
                revisit: aggregateTimingSamples(nav.revisit),
                sidebarFlashes: nav.sidebarFlashes,
                failures: nav.failures,
                navigations: nav.navigations,
              },
            },
          ];
        }),
      );
      const result = {
        target: target.id,
        label: target.label,
        measuredAt: new Date().toISOString(),
        iterations,
        cpuThrottle: CPU_THROTTLE,
        network: process.env.NETWORK,
        environment,
        locales: byLocale,
      };
      fs.writeFileSync(path.join(resultsDir, `runtime-${target.id}.json`), `${JSON.stringify(result, null, 2)}\n`);
    }

    const content = !PHASES.has("text") ? undefined : Object.fromEntries(
      locales.map((locale) => [
        locale,
        Object.fromEntries(
          coldRoutes.map((route) => {
            const gt = text.gt?.[locale]?.[route] ?? [];
            const intlayer = text.intlayer?.[locale]?.[route] ?? [];
            const { onlyInFirst, onlyInSecond } = diffLines(gt, intlayer);
            const matching = gt.length - onlyInFirst.length;
            const untranslated =
              locale === "en"
                ? undefined
                : {
                    gt: untranslatedLines(text.gt?.en?.[route] ?? [], gt),
                    intlayer: untranslatedLines(text.intlayer?.en?.[route] ?? [], intlayer),
                  };
            return [
              route,
              {
                gtLines: gt.length,
                intlayerLines: intlayer.length,
                matchPercent: gt.length ? (matching / gt.length) * 100 : 100,
                onlyInGt: onlyInFirst,
                onlyInIntlayer: onlyInSecond,
                untranslated,
              },
            ];
          }),
        ),
      ]),
    );
    if (content) fs.writeFileSync(path.join(resultsDir, "content.json"), `${JSON.stringify(content, null, 2)}\n`);
    console.log(`✓ results in ${path.relative(process.cwd(), resultsDir)}`);
  } finally {
    await browser.close();
    for (const { server } of servers.values()) await server.stop();
    for (const target of targets) fs.rmSync(path.join(resultsDir, `.auth-${target.id}.json`), { force: true });
  }
};

await main();
