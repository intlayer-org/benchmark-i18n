/**
 * Captures the console errors and the error-boundary text of a cold load
 * (React #300 on /settings/connections in static mode).
 *
 *   T3CODE_INTLAYER=… ONLY=intlayer ROUTE=/settings/connections bun render-probe/crash.ts
 */
import { chromium } from "@playwright/test";
import { targets } from "../src/config";
import { startServer } from "../src/server";

const ROUTE = process.env.ROUTE ?? "/settings/connections";
const LOADS = Number(process.env.LOADS ?? 3);

const browser = await chromium.launch();
try {
  for (const [index, target] of targets.entries()) {
    const server = await startServer(target, Number(process.env.BASE_PORT ?? 47_640) + index);
    try {
      const pairing = await browser.newContext();
      const pairingPage = await pairing.newPage();
      await pairingPage.goto(server.pairingUrl);
      await pairingPage.waitForURL((url) => !url.pathname.startsWith("/pair"), { timeout: 30_000 });
      const storageState = await pairing.storageState();
      await pairing.close();
      for (let load = 0; load < LOADS; load++) {
        const context = await browser.newContext({ storageState, viewport: { width: 1440, height: 900 } });
        const locale = process.env.LOCALE ?? "en";
        await context.addInitScript(`
          if (!sessionStorage.getItem("__benchLocaleSet")) {
            sessionStorage.setItem("__benchLocaleSet", "1");
            const key = "t3code:client-settings:v1";
            let settings = {};
            try { settings = JSON.parse(localStorage.getItem(key) ?? "{}") ?? {}; } catch {}
            localStorage.setItem(key, JSON.stringify({ ...settings, language: "${locale}" }));
            document.cookie = "INTLAYER_LOCALE=${locale}; path=/";
          }
        `);
        const page = await context.newPage();
        const errors: string[] = [];
        page.on("console", (message) => {
          if (message.type() === "error") errors.push(message.text());
        });
        page.on("pageerror", (error) => errors.push(`pageerror: ${error.stack ?? error.message}`));
        await page.goto(`${server.origin}${ROUTE}`);
        await page.waitForTimeout(2_500);
        const pre = await page.evaluate(() => document.querySelector("pre")?.textContent ?? null);
        console.log(`\n=== ${target.id} load ${load}: ${errors.length} errors, boundary: ${pre !== null}`);
        for (const error of errors) console.log(error.slice(0, 3_000));
        if (pre) console.log(`--- boundary <pre>\n${pre.slice(0, 3_000)}`);
        await context.close();
      }
    } finally {
      await server.stop();
    }
  }
} finally {
  await browser.close();
}
