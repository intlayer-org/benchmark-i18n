/**
 * Pauses on React's "Rendered fewer hooks" throw (#300) in an unminified
 * production build and prints the component being rendered.
 *
 *   T3CODE_INTLAYER=… ONLY=intlayer bun render-probe/crashDebug.ts
 */
import { chromium } from "@playwright/test";
import { targets } from "../src/config";
import { startServer } from "../src/server";

const ROUTE = process.env.ROUTE ?? "/settings/connections";
const LOADS = Number(process.env.LOADS ?? 6);

const browser = await chromium.launch();
try {
  const [target] = targets;
  const server = await startServer(target!, Number(process.env.BASE_PORT ?? 47_650));
  try {
    const pairing = await browser.newContext();
    const pairingPage = await pairing.newPage();
    await pairingPage.goto(server.pairingUrl);
    await pairingPage.waitForURL((url) => !url.pathname.startsWith("/pair"), { timeout: 30_000 });
    const storageState = await pairing.storageState();
    await pairing.close();
    for (let load = 0; load < LOADS; load++) {
      const context = await browser.newContext({ storageState, viewport: { width: 1440, height: 900 } });
      await context.addInitScript(`document.cookie = "INTLAYER_LOCALE=en; path=/";`);
      const page = await context.newPage();
      const cdp = await context.newCDPSession(page);
      await cdp.send("Debugger.enable");
      await cdp.send("Debugger.setPauseOnExceptions", { state: "all" });
      let found = false;
      cdp.on("Debugger.paused", async ({ callFrames, data }) => {
        const description = (data as { description?: string } | undefined)?.description ?? "";
        if (!found && description.includes("300")) {
          found = true;
          const frames = callFrames.map((frame) => frame.functionName).slice(0, 6);
          const renderFrame = callFrames.find((frame) => frame.functionName === "finishRenderingHooks") ?? callFrames[0]!;
          const { result } = await cdp.send("Debugger.evaluateOnCallFrame", {
            callFrameId: renderFrame.callFrameId,
            expression: `(() => {
              const fiber = typeof workInProgress === "object" ? workInProgress : null;
              const names = [];
              for (let node = fiber; node && names.length < 12; node = node.return) {
                const type = node.type;
                if (typeof type === "function") names.push(type.displayName || type.name);
                else if (type && typeof type === "object") names.push((type.render || type.type || {}).name || "object");
              }
              return JSON.stringify({ component: typeof Component === "function" ? Component.name : null, owners: names, source: typeof Component === "function" ? Component.toString().slice(0, 4000) : null });
            })()`,
          });
          console.log(`\n=== load ${load}: #300 frames ${frames.join(" < ")}\n${result.value}`);
        }
        await cdp.send("Debugger.resume").catch(() => {});
      });
      await page.goto(`${server.origin}${ROUTE}`);
      await page.waitForTimeout(3_000);
      await context.close();
      if (found) break;
    }
  } finally {
    await server.stop();
  }
} finally {
  await browser.close();
}
