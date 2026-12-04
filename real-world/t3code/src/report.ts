/**
 * Prints GT vs Intlayer side by side from results/real-world-t3code and
 * writes the same tables to report.md there.
 */

import fs from "node:fs";
import path from "node:path";
import type { TimingStats } from "test-utils/timing-utils";
import type { BundleResult } from "./bundle";
import { resultsDir } from "./config";

const read = <T>(name: string): T | undefined => {
  const file = path.join(resultsDir, name);
  return fs.existsSync(file) ? (JSON.parse(fs.readFileSync(file, "utf8")) as T) : undefined;
};

const kb = (bytes: number) => `${(bytes / 1024).toFixed(1)} kB`;
const ms = (value: number) => `${value.toFixed(0)} ms`;
const kbValue = (value: number) => `${value.toFixed(1)} kB`;
const delta = (gt: number, intlayer: number) => {
  if (!gt) return intlayer ? "new" : "–";
  const change = ((intlayer - gt) / gt) * 100;
  return `${change > 0 ? "+" : ""}${change.toFixed(1)}%`;
};

const table = (headers: string[], rows: string[][]) =>
  [
    `| ${headers.join(" | ")} |`,
    `| ${headers.map((_, index) => (index === 0 ? "---" : "---:")).join(" | ")} |`,
    ...rows.map((row) => `| ${row.join(" | ")} |`),
  ].join("\n");

const row = (label: string, gt: number, intlayer: number, format: (value: number) => string) => [
  label,
  format(gt),
  format(intlayer),
  delta(gt, intlayer),
];

const geomean = (values: number[]) =>
  values.length ? Math.exp(values.reduce((sum, value) => sum + Math.log(Math.max(value, 1e-6)), 0) / values.length) : 0;

const sections: string[] = ["# T3 Code web — General Translation vs Intlayer (English and French)"];
const HEAD = ["", "GT", "Intlayer", "Δ"];

type Build = { seconds: number; runs?: number[]; prepareRuns?: number[] };
const buildGt = read<Build>("build-gt.json");
const buildIntlayer = read<Build>("build-intlayer.json");
if (buildGt && buildIntlayer) {
  const prepare = buildIntlayer.prepareRuns ?? [];
  const prepareMedian = [...prepare].sort((a, b) => a - b)[Math.floor(prepare.length / 2)] ?? 0;
  sections.push(
    "## Build",
    table(HEAD, [
      row(`\`vp build\` wall time (median of ${buildGt.runs?.length ?? 1})`, buildGt.seconds, buildIntlayer.seconds, (s) => `${s.toFixed(1)} s`),
      row("`vp build` + `intlayer build`", buildGt.seconds, buildIntlayer.seconds + prepareMedian, (s) => `${s.toFixed(1)} s`),
    ]),
    `Runs: GT ${buildGt.runs?.map((s) => s.toFixed(1)).join(", ")} s · Intlayer ${buildIntlayer.runs?.map((s) => s.toFixed(1)).join(", ")} s (+ \`intlayer build\` ${prepare.map((s) => s.toFixed(1)).join(", ")} s).`,
  );
}

const bundleGt = read<BundleResult>("bundle-gt.json");
const bundleIntlayer = read<BundleResult>("bundle-intlayer.json");
if (bundleGt && bundleIntlayer) {
  const g = bundleGt;
  const i = bundleIntlayer;
  const locale = (result: BundleResult, id: string) => result.catalogs.byLocale?.[id] ?? { raw: 0, gzip: 0, brotli: 0, files: 0 };
  sections.push(
    "## Bundle (static)",
    "Boot = entry + `src/main.tsx` + their static imports. Attribution is on minified, uncompressed bytes.",
    table(HEAD, [
      row("Boot JS (raw)", g.boot.js.raw, i.boot.js.raw, kb),
      row("Boot JS (gzip)", g.boot.js.gzip, i.boot.js.gzip, kb),
      row("Boot JS (brotli)", g.boot.js.brotli, i.boot.js.brotli, kb),
      row("Boot files", g.boot.files, i.boot.files, String),
      row("i18n runtime in boot (raw)", g.i18nRuntime.boot, i.i18nRuntime.boot, kb),
      row("i18n runtime, lazy chunks (raw)", g.i18nRuntime.lazy, i.i18nRuntime.lazy, kb),
      row("Translation content inlined in boot JS (raw)", g.dictionaries.boot, i.dictionaries.boot, kb),
      row("English catalog chunks (gzip)", locale(g, "en").gzip, locale(i, "en").gzip, kb),
      row("English catalog chunk count", locale(g, "en").files, locale(i, "en").files, String),
      row("French catalog chunks (raw)", locale(g, "fr").raw, locale(i, "fr").raw, kb),
      row("French catalog chunks (gzip)", locale(g, "fr").gzip, locale(i, "fr").gzip, kb),
      row("French catalog chunk count", locale(g, "fr").files, locale(i, "fr").files, String),
      row("All JS (gzip)", g.total.js.gzip, i.total.js.gzip, kb),
      row("All JS minus non-en/fr catalogs (gzip)", g.total.js.gzip - g.catalogs.otherLocales.gzip + locale(g, "fr").gzip, i.total.js.gzip - i.catalogs.otherLocales.gzip + locale(i, "fr").gzip, kb),
      row("JS chunks", g.chunks.js, i.chunks.js, String),
    ]),
    "GT's other 8 locales are real translations; Intlayer's are copies of English (only en and fr are filled), so totals are compared without them.",
    "### i18n runtime by package (raw, all chunks)",
    table(
      ["Package", "GT", "Intlayer"],
      [...new Set([...Object.keys(g.i18nRuntime.byPackage), ...Object.keys(i.i18nRuntime.byPackage)])]
        .map((pkg): [string, number, number] => [pkg, g.i18nRuntime.byPackage[pkg] ?? 0, i.i18nRuntime.byPackage[pkg] ?? 0])
        .sort(([, a1, b1], [, a2, b2]) => a2 + b2 - (a1 + b1))
        .map(([pkg, gt, intlayer]) => [`\`${pkg}\``, gt ? kb(gt) : "–", intlayer ? kb(intlayer) : "–"]),
    ),
  );
}

type RouteStats = Record<string, TimingStats>;
type LocaleRuntime = {
  coldLoad: Record<string, RouteStats>;
  navigation?: { firstVisit: TimingStats; revisit: TimingStats; sidebarFlashes: number; navigations: number; failures?: Record<string, string> };
};
type RuntimeResult = {
  iterations: number;
  cpuThrottle: number;
  network?: string;
  environment: { cpuModel: string; browserVersion?: string };
  locales: Record<string, LocaleRuntime>;
};
const runtimeGt = read<RuntimeResult>("runtime-gt.json");
const runtimeIntlayer = read<RuntimeResult>("runtime-intlayer.json");
const METRICS: [string, string, (value: number) => string][] = [
  ["readyMs", "Heading visible", ms],
  ["fcpMs", "FCP", ms],
  ["lcpMs", "LCP", ms],
  ["tbtMs", "Total blocking time", ms],
  ["scriptMs", "Script time", ms],
  ["jsBeforeReadyKb", "JS downloaded before heading", kbValue],
  ["catalogBeforeReadyKb", "Catalog bytes before heading", kbValue],
  ["jsTransferKb", "JS transferred (heading + 500 ms)", kbValue],
  ["catalogTransferKb", "Catalog bytes transferred", kbValue],
  ["catalogRequests", "Catalog requests", (value) => value.toFixed(0)],
  ["jsRequests", "JS requests", (value) => value.toFixed(0)],
  ["heapMb", "JS heap", (value) => `${value.toFixed(1)} MB`],
];
if (runtimeGt && runtimeIntlayer) {
  sections.push(
    "## Runtime",
    `Medians of ${runtimeGt.iterations} cold loads per route and locale, alternating builds, CPU throttle ×${runtimeGt.cpuThrottle}, network ${runtimeGt.network ? `${runtimeGt.network} (RTT ms / down kbps / up kbps)` : "unthrottled"}, ${runtimeGt.environment.cpuModel}, Chromium ${runtimeGt.environment.browserVersion ?? "?"}. Servers on 127.0.0.1 (no network latency): byte counts matter more than load times for remote users.`,
  );
  for (const locale of Object.keys(runtimeGt.locales)) {
    const gtLocale = runtimeGt.locales[locale]!;
    const intlayerLocale = runtimeIntlayer.locales[locale];
    if (!intlayerLocale) continue;
    const routes = Object.keys(gtLocale.coldLoad).filter((route) => intlayerLocale.coldLoad[route]);
    sections.push(
      `### ${locale.toUpperCase()}: geometric mean over ${routes.length} routes`,
      table(
        HEAD,
        METRICS.map(([key, label, format]) =>
          row(
            label,
            geomean(routes.map((route) => gtLocale.coldLoad[route]![key]?.median ?? 0)),
            geomean(routes.map((route) => intlayerLocale.coldLoad[route]![key]?.median ?? 0)),
            format,
          ),
        ),
      ),
      `### ${locale.toUpperCase()}: per route`,
      table(
        ["Route", "Heading GT", "Heading Intlayer", "Δ", "JS before heading GT", "Intlayer", "Δ", "Catalog GT", "Catalog Intlayer"],
        routes.map((route) => {
          const g = gtLocale.coldLoad[route]!;
          const i = intlayerLocale.coldLoad[route]!;
          return [
            `\`${route}\``,
            ms(g.readyMs!.median),
            ms(i.readyMs!.median),
            delta(g.readyMs!.median, i.readyMs!.median),
            kbValue(g.jsBeforeReadyKb?.median ?? 0),
            kbValue(i.jsBeforeReadyKb?.median ?? 0),
            delta(g.jsBeforeReadyKb?.median ?? 0, i.jsBeforeReadyKb?.median ?? 0),
            kbValue(g.catalogTransferKb?.median ?? 0),
            kbValue(i.catalogTransferKb?.median ?? 0),
          ];
        }),
      ),
      ...(!gtLocale.navigation || !intlayerLocale.navigation ? [] : [
      `### ${locale.toUpperCase()}: client-side navigation (settings sidebar)`,
      table(HEAD, [
        row("First visit (lazy chunks load)", gtLocale.navigation.firstVisit.median, intlayerLocale.navigation.firstVisit.median, ms),
        row("Revisit (cached)", gtLocale.navigation.revisit.median, intlayerLocale.navigation.revisit.median, ms),
        row("Revisit p90", gtLocale.navigation.revisit.p90, intlayerLocale.navigation.revisit.p90, ms),
        row("Navigations where the sidebar unmounted", gtLocale.navigation.sidebarFlashes, intlayerLocale.navigation.sidebarFlashes, (count) => `${count} / ${gtLocale.navigation.navigations}`),
      ])]),
    );
  }
  const crashes = Object.entries({ gt: runtimeGt, intlayer: runtimeIntlayer }).flatMap(([id, result]) =>
    Object.entries(result.locales).flatMap(([locale, data]) => [
      ...Object.entries(data.coldLoad)
        .filter(([, stats]) => (stats.crashed?.max ?? 0) > 0)
        .map(([route, stats]) => `- **${id}** ${locale} \`${route}\` cold load rendered the error boundary in ${stats.crashed!.raw.filter(Boolean).length}/${stats.crashed!.raw.length} runs`),
      ...Object.entries(data.navigation?.failures ?? {}).map(([route, reason]) => `- **${id}** ${locale} \`${route}\` navigation: ${reason}`),
    ]),
  );
  if (crashes.length) sections.push("### Broken routes", ...crashes);
}

type Switch = Record<string, { firstSwitch: TimingStats; backToDefault: TimingStats; cachedSwitch: TimingStats; firstSwitchFetchedKb: TimingStats; failure?: string }>;
const localeSwitch = read<Switch & { iterations: number }>("locale-switch.json");
if (localeSwitch?.gt && localeSwitch.intlayer) {
  const g = localeSwitch.gt;
  const i = localeSwitch.intlayer;
  sections.push(
    "## Locale switch (Settings → General → Language)",
    `Median of ${localeSwitch.iterations} runs, each in a fresh context: English → French (catalog not cached), → English, → French again.`,
    table(HEAD, [
      row("English → French, first time", g.firstSwitch.median, i.firstSwitch.median, ms),
      row("Bytes fetched by that switch", g.firstSwitchFetchedKb.median, i.firstSwitchFetchedKb.median, kbValue),
      row("French → English", g.backToDefault.median, i.backToDefault.median, ms),
      row("English → French, cached", g.cachedSwitch.median, i.cachedSwitch.median, ms),
    ]),
    ...[g.failure && `- GT switch failed: ${g.failure}`, i.failure && `- Intlayer switch failed: ${i.failure}`].filter((line): line is string => Boolean(line)),
  );
}

type ContentEntry = {
  gtLines: number;
  intlayerLines: number;
  matchPercent: number;
  onlyInGt: string[];
  onlyInIntlayer: string[];
  untranslated?: { gt: string[]; intlayer: string[] };
};
const content = read<Record<string, Record<string, ContentEntry>>>("content.json");
if (content) {
  for (const [locale, routes] of Object.entries(content)) {
    sections.push(
      `## Content (${locale.toUpperCase()}): visible text of each page`,
      locale === "en"
        ? "Lines of visible text, and the share of GT's lines Intlayer renders identically."
        : "Untranslated = a line with words that is identical on the English page of the same build (brand names, \"Code\", \"Worktrees\" count too).",
      table(
        ["Route", "GT lines", "Intlayer lines", "Same text", ...(locale === "en" ? [] : ["Untranslated GT", "Untranslated Intlayer"])],
        Object.entries(routes).map(([route, entry]) => [
          `\`${route}\``,
          String(entry.gtLines),
          String(entry.intlayerLines),
          `${entry.matchPercent.toFixed(1)}%`,
          ...(entry.untranslated ? [String(entry.untranslated.gt.length), String(entry.untranslated.intlayer.length)] : []),
        ]),
      ),
    );
  }
}

const markdown = `${sections.join("\n\n")}\n`;
fs.writeFileSync(path.join(resultsDir, "report.md"), markdown);
console.log(markdown);
