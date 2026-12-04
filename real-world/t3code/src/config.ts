/**
 * The two T3 Code checkouts under comparison. Each is a full t3code worktree:
 * its `apps/web` is built, and its own server serves that build.
 *
 *   T3CODE_GT=../t3code-gt T3CODE_INTLAYER=../t3code bun run bench
 */

import path from "node:path";
import { benchmarkBloomRoot } from "test-utils/repo-root";

export interface Target {
  /** Short label used in result files and tables. */
  id: "gt" | "intlayer";
  label: string;
  /** Root of the t3code worktree. */
  root: string;
}

const resolveTarget = (envName: string, fallback: string): string =>
  path.resolve(process.env[envName] ?? fallback);

const allTargets: Target[] = [
  {
    id: "gt",
    label: "General Translation (gt-react)",
    root: resolveTarget(
      "T3CODE_GT",
      path.join(process.env.HOME ?? "", "Downloads/t3code-gt"),
    ),
  },
  {
    id: "intlayer",
    label: "Intlayer (compiler)",
    root: resolveTarget(
      "T3CODE_INTLAYER",
      path.join(process.env.HOME ?? "", "Downloads/t3code"),
    ),
  },
];

/** `ONLY=gt` or `ONLY=intlayer` limits a run to one checkout. */
export const targets = allTargets.filter(
  (target) => !process.env.ONLY || target.id === process.env.ONLY,
);

export const webDist =(target: Target) =>
  path.join(target.root, "apps/web/dist");

/**
 * The t3 server runs its TypeScript sources directly, which needs Node ≥ 24
 * (type stripping). Point NODE_BIN at one when the default `node` is older.
 */
export const nodeBin = process.env.NODE_BIN ?? "node";

export const iterations = Number(process.env.ITERATIONS ?? 7);

export const resultsDir = path.join(
  benchmarkBloomRoot(import.meta.dirname),
  "results",
  `real-world-t3code${process.env.RESULTS_SUFFIX ?? ""}`,
);

/** Locales measured at runtime: `LOCALES=en,fr` (default). */
export const locales = (process.env.LOCALES ?? "en,fr").split(",").map((locale) => locale.trim()).filter(Boolean);

/**
 * Routes rendered on a cold load. Settings pages carry most of the app's
 * translated copy and render without any provider or thread running.
 * `ROUTES=/a,/b` overrides the list.
 */
export const coldRoutes = process.env.ROUTES?.split(",") ?? [
  "/",
  "/settings/general",
  "/settings/appearance",
  "/settings/chat",
  "/settings/diffs",
  "/settings/keybindings",
  "/settings/providers",
  "/settings/threads",
  "/settings/worktrees",
  "/settings/connections",
  "/settings/access",
  "/settings/voice",
  "/settings/archived",
  "/settings/about",
  "/workflows",
  "/usage",
];

/** Settings sections visited in order by the client-side navigation test. */
export const navigationRoutes = [
  "/settings/general",
  "/settings/appearance",
  "/settings/chat",
  "/settings/diffs",
  "/settings/keybindings",
  "/settings/threads",
  "/settings/worktrees",
  "/settings/about",
];

/** Packages whose bytes count as "i18n runtime". */
export const i18nPackagePattern =
  /^(gt-react|gt-i18n|generaltranslation|@generaltranslation\/.+|intlayer|react-intlayer|@intlayer\/.+)$/;

/** Sources whose bytes count as "translation content". */
export const dictionarySourcePattern =
  /(\/\.intlayer\/|\/apps\/web\/locales\/|\/src\/i18n\/translations\/)/;
