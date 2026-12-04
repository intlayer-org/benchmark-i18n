/**
 * Attributes the cold-load CPU profiles written by `profile.ts` to original functions and packages,
 * through each build's source maps.
 *
 *   node render-probe/analyze-profiles.mjs <profiles dir> [--top 30] [--route /settings/general]
 *
 * Time per sample is the next sample's delta (as DevTools does). Per target it prints:
 * - time by group (i18n runtime, React, app, GC, idle…), mean per load;
 * - i18n functions by self time and by total time (on the stack, callees included, so the React
 *   `jsx` a node plugin calls counts for it);
 * - i18n entry points: the outermost i18n frame of each sample, and the app frame that called it.
 */
import fs from "node:fs";
import { SourceMap } from "node:module";
import path from "node:path";

const directory = process.argv[2];
const option = (name, fallback) => {
  const position = process.argv.indexOf(name);
  return position === -1 ? fallback : process.argv[position + 1];
};
const TOP = Number(option("--top", 30));
const ROUTE = option("--route", null);
const LOCALE = option("--locale", null);

const index = JSON.parse(fs.readFileSync(path.join(directory, "index.json"), "utf8")).filter(
  (entry) => (!ROUTE || entry.route === ROUTE) && (!LOCALE || entry.locale === LOCALE),
);

const I18N_GROUPS = new Set(["intlayer runtime", "intlayer dictionaries", "gt runtime"]);

const groupOf = (packageName) => {
  if (packageName.startsWith("(")) return packageName;
  if (packageName === "react-intlayer" || packageName === "intlayer" || packageName.startsWith("@intlayer/")) return "intlayer runtime";
  if (packageName === ".intlayer") return "intlayer dictionaries";
  if (/generaltranslation|^gt-|^@gt-|^gt$/.test(packageName)) return "gt runtime";
  if (["react", "react-dom", "scheduler"].includes(packageName)) return "react";
  if (packageName === "app") return "app";
  return "other dependencies";
};

const locate = (source) => {
  const nodeModules = source.lastIndexOf("node_modules/");
  if (nodeModules !== -1) {
    const parts = source.slice(nodeModules + "node_modules/".length).split("/");
    const packageName = parts[0].startsWith("@") ? `${parts[0]}/${parts[1]}` : parts[0];
    return { packageName, file: parts.slice(packageName.split("/").length).join("/") };
  }
  const intlayerDirectory = source.indexOf(".intlayer/");
  if (intlayerDirectory !== -1) return { packageName: ".intlayer", file: source.slice(intlayerDirectory + ".intlayer/".length) };
  const sourceDirectory = source.search(/(apps|packages)\/[^/]+\/src\//);
  return { packageName: "app", file: sourceDirectory === -1 ? source.replace(/^(\.\.\/)+/, "") : source.slice(sourceDirectory) };
};

const NAME_PATTERNS = [
  /(?:const|let|var)\s+([\w$]+)\s*=\s*(?:async\s*)?(?:function\b|\(|[\w$]+\s*=>)/g,
  /function\s*\*?\s*([\w$]+)\s*\(/g,
  /([\w$]+)\s*[:=]\s*(?:async\s*)?(?:function\b|\([^)]*\)\s*=>|[\w$]+\s*=>)/g,
  /(?:get|set)\s+([\w$"'/-]+)\s*\(/g,
  /(?:^|[\s,{;])([\w$]+)\s*\([^)]*\)\s*\{/g,
];

/** The name of the function starting near `column` in the original line. */
const nameAt = (lineText, column) => {
  const windowStart = Math.max(0, column - 160);
  const text = lineText.slice(windowStart, column + 80);
  let best = null;
  let bestDistance = Number.POSITIVE_INFINITY;
  for (const pattern of NAME_PATTERNS) {
    for (const match of text.matchAll(pattern)) {
      const distance = Math.abs(windowStart + match.index - column);
      if (distance < bestDistance) {
        best = match[1];
        bestDistance = distance;
      }
    }
  }
  return best;
};

const sourceMaps = new Map();
const loadSourceMap = (distDirectory, url) => {
  const key = `${distDirectory}|${url}`;
  if (sourceMaps.has(key)) return sourceMaps.get(key);
  let value = null;
  try {
    const file = path.join(distDirectory, new URL(url).pathname);
    const payload = JSON.parse(fs.readFileSync(`${file}.map`, "utf8"));
    value = { sourceMap: new SourceMap(payload), payload, lines: new Map() };
  } catch {}
  sourceMaps.set(key, value);
  return value;
};

const sourceLines = (loaded, originalSource) => {
  if (loaded.lines.has(originalSource)) return loaded.lines.get(originalSource);
  const { sources, sourcesContent } = loaded.payload;
  let sourceIndex = sources.indexOf(originalSource);
  if (sourceIndex === -1) {
    sourceIndex = sources.findIndex((source) => originalSource.endsWith(source.replace(/^(\.\.\/)+/, "")));
  }
  const lines = sourcesContent?.[sourceIndex]?.split("\n") ?? null;
  loaded.lines.set(originalSource, lines);
  return lines;
};

const frames = new Map();
/** `{ label, group }` of a profile call frame. */
const describeFrame = (distDirectory, callFrame) => {
  const { functionName, url, lineNumber, columnNumber } = callFrame;
  const key = `${distDirectory}|${url}|${lineNumber}|${columnNumber}|${functionName}`;
  if (frames.has(key)) return frames.get(key);
  let described;
  if (!url) {
    const name = functionName || "(anonymous)";
    described = { label: name, group: name.startsWith("(") ? name : "browser / native" };
  } else if (!functionName && lineNumber === 0 && columnNumber === 0) {
    // A chunk's top-level code: its modules' evaluation (position 0:0 often has no mapping)
    described = { label: `(module top-level) ${url.split("/").pop()}`, group: "module top-level" };
  } else if (!url.includes("/assets/")) {
    described = { label: `${functionName || "(anonymous)"} ${url.split("/").pop()}`, group: "other dependencies" };
  } else {
    const loaded = loadSourceMap(distDirectory, url);
    const entry = loaded?.sourceMap.findEntry(lineNumber, columnNumber);
    if (!entry?.originalSource) {
      described = { label: `${functionName || "(top-level)"} ${url.split("/").pop()}`, group: "unmapped" };
    } else {
      const { packageName, file } = locate(entry.originalSource);
      const lines = sourceLines(loaded, entry.originalSource);
      const isTopLevel = !functionName && lineNumber === 0 && columnNumber === 0;
      const name = isTopLevel
        ? "(module top-level)"
        : (entry.name ?? (lines ? nameAt(lines[entry.originalLine] ?? "", entry.originalColumn) : null) ?? (functionName || "(anonymous)"));
      const group = isTopLevel ? "module top-level" : groupOf(packageName);
      described = { label: `${name}  ${packageName === "app" ? "" : `${packageName}/`}${file}:${entry.originalLine + 1}`, group };
    }
  }
  frames.set(key, described);
  return described;
};

const add = (record, key, value) => record.set(key, (record.get(key) ?? 0) + value);

const analyzeTarget = (entries) => {
  const groups = new Map();
  const self = new Map();
  const total = new Map();
  const entryPoints = new Map();
  const callers = new Map();
  let i18nTotal = 0;
  const perLoadI18n = [];
  const perLoadScript = [];
  for (const entry of entries) {
    const profile = JSON.parse(fs.readFileSync(path.join(directory, entry.file), "utf8"));
    const nodes = new Map(profile.nodes.map((node) => [node.id, node]));
    const parents = new Map();
    for (const node of profile.nodes) for (const child of node.children ?? []) parents.set(child, node.id);
    let loadI18n = 0;
    let loadScript = 0;
    for (let sampleIndex = 0; sampleIndex < profile.samples.length; sampleIndex++) {
      const milliseconds = (profile.timeDeltas[sampleIndex + 1] ?? 0) / 1000;
      if (milliseconds <= 0) continue;
      const leaf = nodes.get(profile.samples[sampleIndex]);
      const leafFrame = describeFrame(entry.distDir, leaf.callFrame);
      add(groups, leafFrame.group, milliseconds);
      if (!leafFrame.group.startsWith("(")) loadScript += milliseconds;
      if (I18N_GROUPS.has(leafFrame.group)) add(self, leafFrame.label, milliseconds);
      const seen = new Set();
      let outermost = null;
      let outermostCaller = null;
      for (let nodeId = leaf.id; nodeId !== undefined; nodeId = parents.get(nodeId)) {
        const frame = describeFrame(entry.distDir, nodes.get(nodeId).callFrame);
        if (I18N_GROUPS.has(frame.group)) {
          if (!seen.has(frame.label)) {
            seen.add(frame.label);
            add(total, frame.label, milliseconds);
          }
          outermost = frame;
          outermostCaller = null;
        } else if (outermost && !outermostCaller && frame.group !== "browser / native") {
          outermostCaller = frame;
        }
      }
      if (outermost) {
        i18nTotal += milliseconds;
        loadI18n += milliseconds;
        add(entryPoints, outermost.label, milliseconds);
        add(callers, `${outermostCaller?.label ?? "(root)"}\n      → ${outermost.label}`, milliseconds);
      }
    }
    perLoadI18n.push(loadI18n);
    perLoadScript.push(loadScript);
  }
  return { loads: entries.length, groups, self, total, entryPoints, callers, i18nTotal, perLoadI18n, perLoadScript };
};

const median = (values) => {
  const sorted = [...values].sort((left, right) => left - right);
  return sorted.length === 0 ? 0 : sorted[Math.floor(sorted.length / 2)];
};

const printTable = (title, record, loads, limit = TOP) => {
  console.log(`\n  ${title} (ms per load)`);
  for (const [label, milliseconds] of [...record.entries()].sort((left, right) => right[1] - left[1]).slice(0, limit)) {
    console.log(`  ${(milliseconds / loads).toFixed(3).padStart(8)}  ${label}`);
  }
};

const results = {};
for (const target of [...new Set(index.map((entry) => entry.target))]) {
  const analysis = analyzeTarget(index.filter((entry) => entry.target === target));
  const { loads } = analysis;
  console.log(`\n══ ${target}: ${loads} loads${ROUTE ? ` on ${ROUTE}` : ""}${LOCALE ? ` (${LOCALE})` : ""}`);
  console.log(`  i18n total (any i18n frame on the stack): mean ${(analysis.i18nTotal / loads).toFixed(2)} ms, median ${median(analysis.perLoadI18n).toFixed(2)} ms per load; script (non-idle, non-GC) median ${median(analysis.perLoadScript).toFixed(1)} ms`);
  printTable("time by group (self)", analysis.groups, loads, 20);
  printTable("i18n functions by self time", analysis.self, loads);
  printTable("i18n functions by total time", analysis.total, loads);
  printTable("i18n entry points (outermost i18n frame)", analysis.entryPoints, loads, 15);
  printTable("callers of the entry points", analysis.callers, loads, 15);
  const serialize = (record) => Object.fromEntries([...record.entries()].sort((left, right) => right[1] - left[1]).map(([key, value]) => [key, value / loads]));
  results[target] = {
    loads,
    i18nMeanMs: analysis.i18nTotal / loads,
    i18nMedianMs: median(analysis.perLoadI18n),
    scriptMedianMs: median(analysis.perLoadScript),
    groups: serialize(analysis.groups),
    self: serialize(analysis.self),
    total: serialize(analysis.total),
    entryPoints: serialize(analysis.entryPoints),
    callers: serialize(analysis.callers),
  };
}
fs.writeFileSync(path.join(directory, `analysis${ROUTE ? `-${ROUTE.replaceAll("/", "_")}` : ""}${LOCALE ? `-${LOCALE}` : ""}.json`), JSON.stringify(results, null, 2));
