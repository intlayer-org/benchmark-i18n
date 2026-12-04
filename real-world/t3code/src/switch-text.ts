/**
 * switch-text.ts — is the page fully French after a live language switch?
 *
 * Per settings route: the visible text of a cold French load, against the
 * text after starting in English, picking French in Settings → General and
 * navigating client-side to the route. Lines with words that differ are
 * text the switch left behind (or formats that differ).
 */

import fs from "node:fs";
import path from "node:path";
import { chromium, type Page } from "@playwright/test";
import { resultsDir, targets } from "./config";
import { startServer } from "./server";

const routes = [
  "/settings/general",
  "/settings/appearance",
  "/settings/chat",
  "/settings/keybindings",
  "/settings/providers",
  "/settings/threads",
];
const BASE_PORT = Number(process.env.BASE_PORT ?? 47_490);

const lines = (page: Page) =>
  page.evaluate(() =>
    document.body.innerText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean),
  );
const headingShown = (page: Page) => page.waitForFunction(() => document.querySelector("h1, h2")?.textContent?.trim());

const out: Record<string, Record<string, { coldFrLines: number; afterSwitchLines: number; differing: string[] }>> = {};
const browser = await chromium.launch();
try {
  for (const [index, target] of targets.entries()) {
    const server = await startServer(target, BASE_PORT + index);
    try {
      const pairContext = await browser.newContext();
      const pairPage = await pairContext.newPage();
      await pairPage.goto(server.pairingUrl);
      await pairPage.waitForURL((url) => !url.pathname.startsWith("/pair"));
      const storageState = await pairContext.storageState();
      await pairContext.close();
      const result: (typeof out)[string] = {};
      for (const route of routes) {
        const coldContext = await browser.newContext({ storageState, locale: "fr-FR" });
        await coldContext.addInitScript(
          `localStorage.setItem("t3code:client-settings:v1", JSON.stringify({ language: "fr" })); document.cookie = "INTLAYER_LOCALE=fr; path=/";`,
        );
        const coldPage = await coldContext.newPage();
        await coldPage.goto(`${server.origin}${route}`);
        await headingShown(coldPage);
        await coldPage.waitForTimeout(1_500);
        const cold = await lines(coldPage);
        await coldContext.close();

        const switchContext = await browser.newContext({ storageState, locale: "en-US" });
        const page = await switchContext.newPage();
        await page.goto(`${server.origin}/settings/general`);
        await headingShown(page);
        await page.waitForTimeout(800);
        await page.locator('[aria-label="Language"]').first().click();
        await page.getByRole("option", { name: /^Fran/ }).click();
        await page.waitForFunction(() => document.documentElement.lang.startsWith("fr"));
        await page.waitForTimeout(1_500);
        if (route !== "/settings/general") {
          await page.locator(`[data-settings-section="${route}"]`).click();
          await page.waitForURL((url) => url.pathname === route);
          await page.waitForTimeout(1_500);
        }
        const switched = await lines(page);
        await switchContext.close();

        const coldSet = new Set(cold);
        const differing = switched.filter((line) => !coldSet.has(line) && /[a-z]{3,}/i.test(line));
        result[route] = { coldFrLines: cold.length, afterSwitchLines: switched.length, differing };
        console.log(`${target.id} ${route}: ${differing.length} lines differ from a cold French load`);
      }
      out[target.id] = result;
    } finally {
      await server.stop();
    }
  }
} finally {
  await browser.close();
}
fs.writeFileSync(path.join(resultsDir, "live-switch-text.json"), `${JSON.stringify(out, null, 2)}\n`);
