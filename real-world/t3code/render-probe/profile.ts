/**
 * CPU profiles of cold loads, to find where first-render time goes (does not change the harness).
 *
 * Each load: a fresh context, the V8 sampling profiler started before navigation and stopped
 * SETTLE_MS after the route heading appears. One `.cpuprofile` per load in OUTPUT_DIR, plus
 * `index.json` (target, route, locale, dist directory) for `analyze-profiles.mjs`.
 *
 *   T3CODE_INTLAYER=~/Downloads/t3code-render-study NODE_BIN=… \
 *   ITERATIONS=3 OUTPUT_DIR=… bun render-probe/profile.ts
 */
import fs from "node:fs";
import path from "node:path";
import { type Browser, chromium } from "@playwright/test";
import { coldRoutes, targets, webDist } from "../src/config";
import { type RunningServer, startServer } from "../src/server";

const BASE_PORT = Number(process.env.BASE_PORT ?? 47_660);
const ITERATIONS = Number(process.env.ITERATIONS ?? 3);
const SETTLE_MS = Number(process.env.SETTLE_MS ?? 500);
const SAMPLING_INTERVAL_US = Number(process.env.SAMPLING_INTERVAL_US ?? 50);
const LOCALES = (process.env.LOCALES ?? "en,fr").split(",");
const ROUTES = process.env.ROUTES?.split(",") ?? coldRoutes;
const OUTPUT_DIR = process.env.OUTPUT_DIR ?? path.join(import.meta.dirname, "profiles");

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

type ProfileEntry = { file: string; target: string; route: string; locale: string; iteration: number; readyMs: number; distDir: string; origin: string };

const pair = async (browser: Browser, server: RunningServer, id: string): Promise<string> => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto(server.pairingUrl);
  await page.waitForURL((url) => !url.pathname.startsWith("/pair"), { timeout: 30_000 });
  const statePath = path.join(OUTPUT_DIR, `.auth-${id}.json`);
  await context.storageState({ path: statePath });
  await context.close();
  return statePath;
};

/** One profiled cold load; returns the heading time and writes the profile. */
const profileLoad = async (browser: Browser, storageState: string, origin: string, route: string, locale: string, file: string | null): Promise<number> => {
  const context = await browser.newContext({ storageState, viewport: { width: 1440, height: 900 }, locale: locale === "fr" ? "fr-FR" : "en-US" });
  await context.addInitScript(localeInit(locale));
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  try {
    await cdp.send("Profiler.enable");
    await cdp.send("Profiler.setSamplingInterval", { interval: SAMPLING_INTERVAL_US });
    await cdp.send("Profiler.start");
    await page.goto(`${origin}${route}`);
    const handle = await page.waitForFunction(
      () => (document.querySelector("h1, h2")?.textContent?.trim() ? performance.now() : false),
      undefined,
      { timeout: 30_000, polling: "raf" },
    );
    const readyMs = (await handle.jsonValue()) as number;
    await page.waitForTimeout(SETTLE_MS);
    const { profile } = await cdp.send("Profiler.stop");
    if (file) fs.writeFileSync(file, JSON.stringify(profile));
    return readyMs;
  } finally {
    await context.close();
  }
};

const main = async () => {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  const browser = await chromium.launch({ args: ["--disable-gpu", "--js-flags=--max-old-space-size=1024"] });
  const servers = new Map<string, { server: RunningServer; storageState: string }>();
  const index: ProfileEntry[] = [];
  try {
    for (const [targetIndex, target] of targets.entries()) {
      console.log(`▶ starting ${target.id} (${target.root})`);
      const server = await startServer(target, BASE_PORT + targetIndex);
      servers.set(target.id, { server, storageState: await pair(browser, server, target.id) });
    }
    // Warm-up, as in the harness: server caches and Chromium's code cache are not what is measured
    for (const target of targets) {
      const { server, storageState } = servers.get(target.id)!;
      for (const route of ROUTES) await profileLoad(browser, storageState, server.origin, route, LOCALES[0]!, null);
    }
    for (let iteration = 0; iteration < ITERATIONS; iteration++) {
      for (const route of ROUTES) {
        for (const locale of LOCALES) {
          for (const target of iteration % 2 === 0 ? targets : [...targets].reverse()) {
            const { server, storageState } = servers.get(target.id)!;
            const file = path.join(OUTPUT_DIR, `${target.id}-${locale}-${route.replaceAll("/", "_") || "_"}-${iteration}.cpuprofile`);
            const readyMs = await profileLoad(browser, storageState, server.origin, route, locale, file);
            index.push({ file: path.basename(file), target: target.id, route, locale, iteration, readyMs, distDir: webDist(target), origin: server.origin });
          }
        }
      }
      console.log(`  iteration ${iteration + 1}/${ITERATIONS}`);
    }
    fs.writeFileSync(path.join(OUTPUT_DIR, "index.json"), JSON.stringify(index, null, 2));
    console.log(`✓ ${index.length} profiles in ${OUTPUT_DIR}`);
  } finally {
    for (const { server } of servers.values()) await server.stop();
    await browser.close();
  }
};

await main();
