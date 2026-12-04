/**
 * Production-builds `apps/web` in both checkouts and records wall-clock build
 * time. Dependencies must already be installed in each checkout.
 *
 * `BUILD_RUNS` (default 1) repeats the builds, alternating checkouts, and
 * keeps every run so the report can show the median.
 */

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { resultsDir, targets } from "./config";

const runs = Number(process.env.BUILD_RUNS ?? 1);
fs.mkdirSync(resultsDir, { recursive: true });

const samples: Record<string, number[]> = {};
const prepareSamples: Record<string, number[]> = {};
for (let run = 0; run < runs; run++) {
  const order = run % 2 === 0 ? targets : [...targets].reverse();
  for (const target of order) {
    const webDir = path.join(target.root, "apps/web");
    if (target.id === "intlayer") {
      // vite-intlayer 9.9.3–9.9.6 rebuild a rewritten dictionary from its default-locale file
      // alone, dropping the other locales; building them first keeps them. Timed apart.
      const prepareStarted = performance.now();
      const prepared = spawnSync(path.join(webDir, "node_modules/.bin/intlayer"), ["build"], { cwd: webDir, stdio: "ignore" });
      if (prepared.status !== 0) process.exit(prepared.status ?? 1);
      (prepareSamples[target.id] ??= []).push((performance.now() - prepareStarted) / 1000);
    }
    console.log(`\n▶ ${target.label}: vp build in ${webDir} (run ${run + 1}/${runs})`);
    const started = performance.now();
    const result = spawnSync(path.join(target.root, "node_modules/.bin/vp"), ["build"], {
      cwd: webDir,
      stdio: "inherit",
    });
    if (result.status !== 0) {
      console.error(`✖ build failed for ${target.id}`);
      process.exit(result.status ?? 1);
    }
    const seconds = (performance.now() - started) / 1000;
    console.log(`✓ ${target.id} built in ${seconds.toFixed(1)}s`);
    (samples[target.id] ??= []).push(seconds);
  }
}

for (const target of targets) {
  const all = [...samples[target.id]!].sort((a, b) => a - b);
  const median = all[Math.floor(all.length / 2)]!;
  fs.writeFileSync(
    path.join(resultsDir, `build-${target.id}.json`),
    `${JSON.stringify({ target: target.id, seconds: median, runs: samples[target.id], prepareRuns: prepareSamples[target.id], measuredAt: new Date().toISOString() }, null, 2)}\n`,
  );
}
