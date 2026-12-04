import fs from "node:fs";
import path from "node:path";

const cache = new Map<string, Record<string, string>>();

/**
 * Finds the `package.json` Node would load for `packageName` from `fromDir`,
 * walking up the `node_modules` folders (Bun hoists most packages to the root).
 */
const findInstalledManifest = (
  packageName: string,
  fromDir: string
): string | null => {
  let dir = path.resolve(fromDir);
  for (;;) {
    const manifest = path.join(
      dir,
      "node_modules",
      packageName,
      "package.json"
    );
    if (fs.existsSync(manifest)) return manifest;
    const parent = path.dirname(dir);
    if (parent === dir) return null;
    dir = parent;
  }
};

/**
 * Installed version of every direct dependency of the app in `appDir`.
 *
 * Written into each result file next to its `timestamp`, so a measurement
 * stays tied to the library version it was taken with: the report files
 * results under that version (`report/history/<lib>/<version>.json`) even
 * after `package.json` has moved on. Workspace packages are skipped, and so
 * is a dependency that is not installed (no version can be claimed for it).
 */
export function resolvePackageVersions(appDir: string): Record<string, string> {
  const key = path.resolve(appDir);
  const cached = cache.get(key);
  if (cached) return cached;

  const versions: Record<string, string> = {};
  try {
    const pkg = JSON.parse(
      fs.readFileSync(path.join(key, "package.json"), "utf-8")
    ) as {
      dependencies?: Record<string, string>;
      devDependencies?: Record<string, string>;
    };
    const declared = { ...pkg.devDependencies, ...pkg.dependencies };
    for (const [name, range] of Object.entries(declared)) {
      if (range.startsWith("workspace:")) continue;
      const manifest = findInstalledManifest(name, key);
      if (!manifest) continue;
      const { version } = JSON.parse(fs.readFileSync(manifest, "utf-8")) as {
        version?: string;
      };
      if (version) versions[name] = version;
    }
  } catch (err) {
    console.warn(
      `[package-versions] could not resolve versions in ${key}:`,
      err
    );
  }

  const sorted = Object.fromEntries(
    Object.entries(versions).sort(([a], [b]) => a.localeCompare(b))
  );
  cache.set(key, sorted);
  return sorted;
}
