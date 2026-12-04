#!/usr/bin/env bun
/**
 * Backfills report/history/ from results committed before result files
 * recorded their package versions (test-utils `packages`, 2026-12).
 *
 * Every committed version of a result file is one past measurement. The
 * versions it was measured with are inferred from `bun.lock` at the commit
 * that introduced that file content (CI commits results right after measuring
 * the pushed tree, so its lockfile is the one installed). Each file is
 * written with `packages` + `packagesInferredFrom: "bun.lock@<sha>"`, and the
 * results tree of every commit is summarized with `summarize.ts --history`,
 * oldest first, so the history keeps the newest measurement of each version.
 *
 * Measurements older than the last harness change of their section are not
 * comparable with today's and are skipped (see HARNESS_CUTOFFS).
 *
 * Usage:
 *   bun report/scripts/backfill-history.ts [--history report/history] [--dry-run]
 */

import { spawnSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";

const REPO_ROOT = resolve(import.meta.dir, "../..");
const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const historyArgIndex = args.indexOf("--history");
const historyDir = resolve(
  REPO_ROOT,
  historyArgIndex !== -1 && args[historyArgIndex + 1]
    ? args[historyArgIndex + 1]
    : "report/history",
);

type Section = "libSize" | "components" | "pageBundle" | "reactivity" | "rendering";

const SECTION_FILES: [Section, RegExp][] = [
  ["libSize", /^empty-component-size\.json$/],
  ["components", /^components-size\.json$/],
  ["pageBundle", /^pages-bundle-[\w-]+\.json$/],
  ["reactivity", /^reactivity-[\w-]+\.json$/],
  ["rendering", /^rendering-[\w-]+\.json$/],
];

/**
 * Earliest measurement time comparable with the current harness, per section.
 * - sizes: NODE_ENV=production fix (2026-09-23) and its follow-up (7bdae813)
 * - pages: text extraction waits for networkidle + h1 (de883fe0)
 * - timings: medians + baseline ratio (f618ff12)
 * - Vite Vue/Svelte/Solid timings: html[lang] set after the re-render (24f9b33e)
 */
const HARNESS_CUTOFFS: Record<Section, string> = {
  libSize: "2026-09-23T22:36:31Z",
  components: "2026-09-23T22:36:31Z",
  pageBundle: "2026-09-26T01:35:27Z",
  reactivity: "2026-09-26T19:12:53Z",
  rendering: "2026-09-26T19:12:53Z",
};
const VITE_NON_REACT_TIMING_CUTOFF = "2026-09-28T00:40:06Z";

const cutoffOf = (section: Section, appName: string): string =>
  (section === "reactivity" || section === "rendering") &&
  /^vite-(vue|svelte|solid)-/.test(appName)
    ? VITE_NON_REACT_TIMING_CUTOFF
    : HARNESS_CUTOFFS[section];

const sectionOf = (fileName: string): Section | null =>
  SECTION_FILES.find(([, pattern]) => pattern.test(fileName))?.[0] ?? null;

function git(...gitArgs: string[]): string {
  const result = spawnSync("git", gitArgs, {
    cwd: REPO_ROOT,
    encoding: "utf-8",
    maxBuffer: 1024 * 1024 * 512,
  });
  if (result.status !== 0) {
    throw new Error(`git ${gitArgs.join(" ")}: ${result.stderr}`);
  }
  return result.stdout;
}

/** Reads many blobs with one `git cat-file --batch`. */
function readBlobs(shas: string[]): Map<string, string> {
  const result = spawnSync("git", ["cat-file", "--batch"], {
    cwd: REPO_ROOT,
    input: `${shas.join("\n")}\n`,
    maxBuffer: 1024 * 1024 * 1024,
  });
  const output = result.stdout as Buffer;
  const blobs = new Map<string, string>();
  let offset = 0;
  while (offset < output.length) {
    const headerEnd = output.indexOf(0x0a, offset);
    const [sha, type, size] = output.subarray(offset, headerEnd).toString().split(" ");
    if (type === "missing") {
      offset = headerEnd + 1;
      continue;
    }
    const start = headerEnd + 1;
    const end = start + Number(size);
    blobs.set(sha, output.subarray(start, end).toString("utf-8"));
    offset = end + 1;
  }
  return blobs;
}

// ── Lockfiles ────────────────────────────────────────────────────────────────

type Lock = {
  workspaces: Record<string, { name?: string } & Record<string, unknown>>;
  packages: Record<string, unknown[]>;
};
const lockCache = new Map<string, Lock | null>();

function lockAt(commit: string): Lock | null {
  if (!lockCache.has(commit)) {
    let lock: Lock | null = null;
    try {
      lock = Bun.JSONC.parse(git("show", `${commit}:bun.lock`)) as Lock;
    } catch {}
    lockCache.set(commit, lock);
  }
  return lockCache.get(commit)!;
}

/** Installed version of each direct dependency of `appName` per the lockfile. */
function lockedVersions(lock: Lock, appName: string): Record<string, string> | null {
  const workspace = Object.values(lock.workspaces).find((w) => w.name === appName);
  if (!workspace) return null;

  const declared = new Set<string>();
  for (const field of ["dependencies", "devDependencies", "optionalDependencies"]) {
    for (const name of Object.keys((workspace[field] as Record<string, string>) ?? {})) {
      declared.add(name);
    }
  }

  const versions: Record<string, string> = {};
  for (const name of [...declared].sort()) {
    const entry = lock.packages[`${appName}/${name}`] ?? lock.packages[name];
    const id = typeof entry?.[0] === "string" ? entry[0] : null;
    if (!id) continue;
    const version = id.slice(id.lastIndexOf("@") + 1);
    if (/^[0-9]/.test(version)) versions[name] = version;
  }
  return versions;
}

// ── Commits and file origins ─────────────────────────────────────────────────

const commits = git("log", "--reverse", "--topo-order", "--format=%H", "--", "results")
  .trim()
  .split("\n")
  .filter(Boolean);

type FileRef = { path: string; app: string; file: string; section: Section; blob: string };

/** Commit that first had each `path:blob`, i.e. the run that produced it. */
const origin = new Map<string, string>();
const trees = new Map<string, FileRef[]>();

for (const commit of commits) {
  const refs: FileRef[] = [];
  for (const line of git("ls-tree", "-r", commit, "--", "results").split("\n")) {
    const match = line.match(/^\d+ blob ([0-9a-f]+)\t(results\/([^/]+)\/([^/]+))$/);
    if (!match) continue;
    const [, blob, path, app, file] = match;
    const section = sectionOf(file);
    if (!section) continue;
    refs.push({ path, app, file, section, blob });
    const key = `${path}:${blob}`;
    if (!origin.has(key)) origin.set(key, commit);
  }
  trees.set(commit, refs);
}

// Only commits holding at least one measurement newer than its cutoff matter.
const blobShas = [...new Set([...trees.values()].flat().map((ref) => ref.blob))];
const blobs = readBlobs(blobShas);
const timestampOf = (blob: string): string | null => {
  try {
    const timestamp = JSON.parse(blobs.get(blob) ?? "").timestamp;
    return typeof timestamp === "string" ? new Date(timestamp).toISOString() : null;
  } catch {
    return null;
  }
};

const usable = (ref: FileRef): boolean => {
  const timestamp = timestampOf(ref.blob);
  return !!timestamp && timestamp >= new Date(cutoffOf(ref.section, ref.app)).toISOString();
};

const relevantCommits = commits.filter((commit) => trees.get(commit)!.some(usable));
console.log(
  `${commits.length} commits touch results/, ${relevantCommits.length} hold measurements from the current harness.`,
);

// ── Summarize each commit's results ──────────────────────────────────────────

const workDir = mkdtempSync(join(tmpdir(), "benchmark-history-"));
const plan = new Map<string, Set<string>>();

try {
  for (const commit of relevantCommits) {
    const resultsDir = join(workDir, commit.slice(0, 8), "results");
    let written = 0;

    for (const ref of trees.get(commit)!) {
      if (!usable(ref)) continue;
      const data = JSON.parse(blobs.get(ref.blob)!);
      if (!data.packages) {
        const sourceCommit = origin.get(`${ref.path}:${ref.blob}`)!;
        const lock = lockAt(sourceCommit);
        const packages = lock && lockedVersions(lock, ref.app);
        if (!packages) continue;
        data.packages = packages;
        data.packagesInferredFrom = `bun.lock@${sourceCommit.slice(0, 8)}`;
      }
      const target = join(resultsDir, ref.app, ref.file);
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, JSON.stringify(data));
      written++;
    }
    if (written === 0) continue;

    if (dryRun) {
      const out = spawnSync(
        "bun",
        [join(REPO_ROOT, "report/scripts/summarize.ts"), "--history", join(workDir, "dry-history")],
        { cwd: REPO_ROOT, env: { ...process.env, BENCHMARK_RESULTS_DIR: resultsDir }, encoding: "utf-8" },
      );
      if (out.status !== 0) throw new Error(out.stderr);
      continue;
    }

    const out = spawnSync(
      "bun",
      [join(REPO_ROOT, "report/scripts/summarize.ts"), "--history", historyDir],
      { cwd: REPO_ROOT, env: { ...process.env, BENCHMARK_RESULTS_DIR: resultsDir }, encoding: "utf-8" },
    );
    if (out.status !== 0) throw new Error(out.stderr);
    const wrote = out.stderr.split("\n").filter((l) => l.startsWith("Wrote") && !l.includes("index.json") && !l.includes("/timeline/"));
    console.log(`${commit.slice(0, 8)}: ${written} result files, ${wrote.length} history files updated`);
  }

  const index = JSON.parse(
    readFileSync(join(dryRun ? join(workDir, "dry-history") : historyDir, "index.json"), "utf-8"),
  ) as { libs: Record<string, { versions: { version: string; frameworks: Record<string, string[]> }[] }> };
  for (const [lib, entry] of Object.entries(index.libs)) {
    plan.set(
      lib,
      new Set(entry.versions.map((v) => `${v.version} (${Object.keys(v.frameworks).join(", ")})`)),
    );
  }
  console.log(`\n${dryRun ? "Would file" : "History now holds"}:`);
  for (const [lib, versions] of [...plan].sort()) {
    console.log(`  ${lib}: ${[...versions].join(" · ")}`);
  }
} finally {
  if (existsSync(workDir)) rmSync(workDir, { recursive: true, force: true });
}
