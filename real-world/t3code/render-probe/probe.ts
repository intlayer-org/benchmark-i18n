/**
 * Render-path probe for the static-mode study (does not change the harness).
 *
 * Per cold load: heading time, every LCP entry with its element, the JS heap
 * as the harness reads it (no GC) and after a forced GC, and the Intlayer
 * counters a patched runtime may expose on `globalThis.__intlayerProbe`.
 * `SNAPSHOT=/route:locale` also writes a heap snapshot of that load.
 *
 *   T3CODE_INTLAYER=~/Downloads/t3code-render-study NODE_BIN=… \
 *   ROUTES=/,/settings/general ITERATIONS=5 OUTPUT=out.json bun render-probe/probe.ts
 */
import fs from "node:fs";
import path from "node:path";
import { type Browser, chromium, type Page } from "@playwright/test";
import { targets } from "../src/config";
import { type RunningServer, startServer } from "../src/server";

const BASE_PORT = Number(process.env.BASE_PORT ?? 47_600);
const ITERATIONS = Number(process.env.ITERATIONS ?? 5);
const SETTLE_MS = Number(process.env.SETTLE_MS ?? 1_000);
const LOCALES = (process.env.LOCALES ?? "en,fr").split(",");
const ROUTES = (process.env.ROUTES ?? "/,/settings/general,/settings/connections").split(",");
const OUTPUT = process.env.OUTPUT ?? path.join(import.meta.dirname, "probe.json");
const SNAPSHOT = process.env.SNAPSHOT;
const NETWORK = process.env.NETWORK?.split("/").map(Number);
const SWITCH_RUNS = Number(process.env.SWITCH_RUNS ?? 0);
const NATIVE_NAME: Record<string, RegExp> = { en: /^English/, fr: /^Fran[cç]ais/ };
const SWITCH_MARKER: Record<string, string> = {
  en: "Show a toast when another thread finishes",
  fr: "Affiche une notification quand un autre fil se termine",
};
const CRASH_TEXTS = ["Something went wrong.", "Une erreur s’est produite.", "Une erreur s'est produite."];

const OBSERVERS_INIT = `
  window.__probe = { lcp: [] };
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      const element = entry.element;
      window.__probe.lcp.push({
        startTime: entry.startTime,
        renderTime: entry.renderTime,
        loadTime: entry.loadTime,
        size: entry.size,
        url: entry.url,
        element: element
          ? element.tagName.toLowerCase() +
            (element.id ? "#" + element.id : "") +
            " ." + String(element.className).split(" ").slice(0, 3).join(".") +
            " «" + (element.textContent ?? "").trim().slice(0, 50) + "»"
          : null,
      });
    }
  }).observe({ type: "largest-contentful-paint", buffered: true });
`;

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

type LcpEntry = { startTime: number; size: number; element: string | null; url: string };

type ProbeSample = {
  readyMs: number;
  fcpMs: number;
  lcp: LcpEntry[];
  heapNoGcMb: number;
  heapAfterGcMb: number;
  scriptMs: number;
  crashed: boolean;
  intlayerProbe: unknown;
};

const coldLoad = async (
  browser: Browser,
  storageState: string,
  url: string,
  locale: string,
  snapshotPath?: string,
): Promise<ProbeSample> => {
  const context = await browser.newContext({
    storageState,
    viewport: { width: 1440, height: 900 },
    locale: locale === "fr" ? "fr-FR" : "en-US",
  });
  await context.addInitScript(OBSERVERS_INIT);
  await context.addInitScript(localeInit(locale));
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  await cdp.send("Performance.enable");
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
    const readyHandle = await page.waitForFunction(
      () => {
        const heading = document.querySelector("h1, h2");
        if (!heading || !(heading as HTMLElement).offsetParent || !heading.textContent?.trim()) return false;
        return performance.now();
      },
      undefined,
      { timeout: 30_000, polling: "raf" },
    );
    const readyMs = (await readyHandle.jsonValue()) as number;
    await page.waitForTimeout(SETTLE_MS);
    const browserSide = await page.evaluate((crashTexts) => {
      const probe = (window as unknown as { __probe: { lcp: LcpEntry[] } }).__probe;
      return {
        fcpMs: performance.getEntriesByName("first-contentful-paint")[0]?.startTime ?? 0,
        lcp: probe.lcp,
        crashed: crashTexts.some((text) => document.body.innerText.includes(text)),
        intlayerProbe: (globalThis as unknown as { __intlayerProbe?: unknown }).__intlayerProbe ?? null,
      };
    }, CRASH_TEXTS);
    const readMetrics = async () => {
      const { metrics } = await cdp.send("Performance.getMetrics");
      return (name: string) => metrics.find((entry) => entry.name === name)?.value ?? 0;
    };
    const beforeGc = await readMetrics();
    await cdp.send("HeapProfiler.enable");
    await cdp.send("HeapProfiler.collectGarbage");
    const afterGc = await readMetrics();
    if (snapshotPath) {
      const chunks: string[] = [];
      cdp.on("HeapProfiler.addHeapSnapshotChunk", ({ chunk }) => chunks.push(chunk));
      await cdp.send("HeapProfiler.takeHeapSnapshot", { reportProgress: false });
      fs.writeFileSync(snapshotPath, chunks.join(""));
    }
    return {
      readyMs,
      ...browserSide,
      heapNoGcMb: beforeGc("JSHeapUsedSize") / 1024 / 1024,
      heapAfterGcMb: afterGc("JSHeapUsedSize") / 1024 / 1024,
      scriptMs: beforeGc("ScriptDuration") * 1000,
    };
  } finally {
    await context.close();
  }
};

type SwitchSample = { to: string; ms: number; scriptMs: number; probeDelta: Record<string, number> | null };

/** Reads the counters a patched runtime exposes, if any. */
const readIntlayerProbe = (page: Page) =>
  page.evaluate(() => ({ ...((globalThis as unknown as { __intlayerProbe?: Record<string, number> }).__intlayerProbe ?? {}) }));

const probeDelta = (before: Record<string, number>, after: Record<string, number>) =>
  Object.keys(after).length === 0
    ? null
    : Object.fromEntries(Object.keys(after).map((key) => [key, (after[key] ?? 0) - (before[key] ?? 0)]));

/** EN → FR → EN → FR on Settings → General, as the harness does, with counters and script time per switch. */
const switchRun = async (browser: Browser, storageState: string, origin: string): Promise<{ load: Record<string, number>; switches: SwitchSample[] }> => {
  const context = await browser.newContext({ storageState, viewport: { width: 1440, height: 900 }, locale: "en-US" });
  await context.addInitScript(localeInit("en"));
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  await cdp.send("Performance.enable");
  const scriptMs = async () => {
    const { metrics } = await cdp.send("Performance.getMetrics");
    return (metrics.find((entry) => entry.name === "ScriptDuration")?.value ?? 0) * 1000;
  };
  try {
    await page.goto(`${origin}/settings/general`);
    await page.waitForFunction(() => document.querySelector("h1, h2")?.textContent?.trim(), undefined, { timeout: 30_000 });
    await page.waitForTimeout(500);
    const load = await readIntlayerProbe(page);
    const switches: SwitchSample[] = [];
    for (const to of ["fr", "en", "fr"]) {
      await page.locator('[aria-label="Language"], [aria-label="Langue"]').first().click();
      const option = page.getByRole("option", { name: NATIVE_NAME[to]! });
      await option.waitFor({ timeout: 30_000 });
      const before = await readIntlayerProbe(page);
      const scriptBefore = await scriptMs();
      const started = await page.evaluate(() => performance.now());
      await option.click();
      const handle = await page.waitForFunction(
        ({ marker, lang }) =>
          document.documentElement.lang.startsWith(lang) && document.body.innerText.includes(marker) ? performance.now() : false,
        { marker: SWITCH_MARKER[to]!, lang: to },
        { timeout: 30_000, polling: "raf" },
      );
      const ended = (await handle.jsonValue()) as number;
      await page.waitForTimeout(300);
      switches.push({
        to,
        ms: ended - started,
        scriptMs: (await scriptMs()) - scriptBefore,
        probeDelta: probeDelta(before, await readIntlayerProbe(page)),
      });
    }
    return { load, switches };
  } finally {
    await context.close();
  }
};

const pair = async (browser: Browser, server: RunningServer, id: string): Promise<string> => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto(server.pairingUrl);
  await page.waitForURL((url) => !url.pathname.startsWith("/pair"), { timeout: 30_000 });
  const statePath = path.join(path.dirname(OUTPUT), `.auth-probe-${id}.json`);
  await context.storageState({ path: statePath });
  await context.close();
  return statePath;
};

const main = async () => {
  fs.mkdirSync(path.dirname(OUTPUT), { recursive: true });
  const browser = await chromium.launch({ args: ["--disable-gpu", "--js-flags=--max-old-space-size=1024"] });
  const servers = new Map<string, { server: RunningServer; storageState: string }>();
  const results: Record<string, Record<string, Record<string, ProbeSample[]>>> = {};
  try {
    for (const [index, target] of targets.entries()) {
      console.log(`▶ starting ${target.id} (${target.root})`);
      const server = await startServer(target, BASE_PORT + index);
      servers.set(target.id, { server, storageState: await pair(browser, server, target.id) });
    }
    if (SWITCH_RUNS > 0) {
      const switchResults: Record<string, unknown[]> = {};
      for (let run = 0; run < SWITCH_RUNS; run++) {
        for (const target of run % 2 === 0 ? targets : [...targets].reverse()) {
          const { server, storageState } = servers.get(target.id)!;
          const result = await switchRun(browser, storageState, server.origin);
          (switchResults[target.id] ??= []).push(result);
          console.log(`${target.id} switch: ${result.switches.map((entry) => `${entry.to} ${entry.ms.toFixed(0)} ms (script ${entry.scriptMs.toFixed(0)})`).join(", ")} load ${JSON.stringify(result.load)} first ${JSON.stringify(result.switches[0]?.probeDelta)}`);
        }
      }
      fs.writeFileSync(OUTPUT.replace(/\.json$/, "-switch.json"), JSON.stringify(switchResults, null, 2));
      if (process.env.SWITCH_ONLY) return;
    }
    // Warm-up, as in the harness
    for (const target of targets) {
      const { server, storageState } = servers.get(target.id)!;
      for (const locale of LOCALES) {
        for (const route of ROUTES) await coldLoad(browser, storageState, `${server.origin}${route}`, locale);
      }
    }
    for (let iteration = 0; iteration < ITERATIONS; iteration++) {
      const order = iteration % 2 === 0 ? targets : [...targets].reverse();
      for (const target of order) {
        const { server, storageState } = servers.get(target.id)!;
        for (const locale of LOCALES) {
          for (const route of ROUTES) {
            const snapshotPath =
              iteration === 0 && SNAPSHOT === `${route}:${locale}`
                ? OUTPUT.replace(/\.json$/, `-${target.id}-${locale}.heapsnapshot`)
                : undefined;
            const sample = await coldLoad(browser, storageState, `${server.origin}${route}`, locale, snapshotPath);
            (((results[target.id] ??= {})[locale] ??= {})[route] ??= []).push(sample);
            const lastLcp = sample.lcp.at(-1);
            console.log(
              `${target.id} ${locale} ${route}: ready ${sample.readyMs.toFixed(0)} lcp ${lastLcp?.startTime.toFixed(0)} ${lastLcp?.element ?? lastLcp?.url} heap ${sample.heapNoGcMb.toFixed(1)}→${sample.heapAfterGcMb.toFixed(1)}${sample.crashed ? " CRASH" : ""}`,
            );
          }
        }
      }
    }
  } finally {
    for (const { server } of servers.values()) await server.stop();
    await browser.close();
    fs.writeFileSync(OUTPUT, JSON.stringify(results, null, 2));
  }
};

await main();
