/**
 * measure-components.ts — Per-component bundle size measurement via Vite
 *
 * WHAT THIS MEASURES
 * ──────────────────
 * Each React component (.tsx) in the app is compiled individually by Vite in
 * library mode. We record two size metrics:
 *
 * Minified  — byte length of the compiled, minified ES module output.
 * This is what gets shipped to users after the build step.
 *
 * Gzipped   — byte length of the minified output after gzip compression.
 * This approximates the over-the-wire transfer size, which is
 * the number that actually matters for real-world performance.
 *
 * WHY BUILD EACH COMPONENT SEPARATELY
 * ─────────────────────────────────────
 * Building the whole app gives one large bundle where it is impossible to
 * attribute bytes to individual components or to the i18n library overhead.
 * Building each component in isolation lets us answer: "how much does this
 * particular component grow when we add i18n library X?"
 *
 * WHY WE DO NOT USE THE APP'S VITE CONFIG
 * ─────────────────────────────────────────
 * The full app config includes `tanstackStart()`, which overrides Vite's
 * library mode and triggers a full app build for every component entry. This
 * causes every component to report the same full-bundle size, making the
 * measurement useless. Using `configFile: false` with esbuild's built-in JSX
 * transform correctly isolates each component's own code and i18n runtime.
 *
 * WHY EXTERNALIZE REACT AND ROUTER
 * ──────────────────────────────────
 * React, ReactDOM and the router are always bundled once at the app level and
 * shared across all components via the host. Externalising them from each
 * component build ensures we measure only the component's own code plus any
 * i18n runtime it pulls in — not React itself, which is identical for every app.
 *
 * Usage in each app's scripts/measure-components.ts:
 * import { measureComponents } from "test-utils/measure-components";
 * import pkg from "../package.json" with { type: "json" };
 * measureComponents({ appName: pkg.name });
 */

import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { benchmarkBloomRoot } from "./repo-root";
import {
  build,
  loadConfigFromFile,
  resolveConfig,
  type PluginOption,
} from "vite";
import tsconfigPaths from "vite-tsconfig-paths";
import type { RolldownOutput } from "rolldown";
import { resolvePackageVersions } from "./package-versions";

// ─── Types ───────────────────────────────────────────────────────────────────

/** Configuration accepted by {@link measureComponents}. */
export interface MeasureConfig {
  /** Package name of the app under test — used to name the output JSON file. */
  appName: string;
  /**
   * Directories to scan for `.tsx` component files.
   * Paths are resolved relative to `process.cwd()` (the app root).
   * Default: ["./src/components", "./src/components/pages"]
   */
  componentDirectories?: string[];
  /**
   * Additional package names to mark as external during each component build,
   * on top of the base set (React, ReactDOM, TanStack Router, lucide-react).
   * Use this when you want to exclude an i18n library from the measurement to
   * isolate pure component logic.
   */
  additionalExternalPackages?: (
    | string
    | RegExp
    | ((id: string, importer?: string, isResolved?: boolean) => boolean)
  )[];
  /**
   * Subfolder name under `<repo-root>/results/` that groups results by
   * benchmark category, e.g. `"tanstack-start-react-static"`.
   * Produces: `<repo-root>/results/<benchmarkCategory>/<appName>/`
   */
  benchmarkCategory: string;
  /**
   * Optional function to wrap the component code on the fly.
   * Returns the source code for a virtual module that imports the component.
   */
  wrapperTemplate?: (componentPath: string) => string;
  /**
   * Additional Vite plugins or Babel plugins to apply during the build.
   * Babel plugins should be passed as [plugin, options].
   */
  additionalPlugins?: any[];
  /**
   * Absolute path to the app root directory. Overrides `process.cwd()` for
   * all path resolution in {@link measureLibSize} (EmptyComponent,
   * results dir, Vite config lookup). Useful when the test runner's cwd differs
   * from the app directory (e.g. Playwright invoked from the repo root).
   */
  appDir?: string;
  /**
   * When true, skips loading the app's vite.config.ts entirely. Use for libs
   * whose vite plugin performs transforms incompatible with isolated lib builds
   * (e.g. intlayer's dictionary injection). Provide all necessary plugins via
   * additionalPlugins instead.
   */
  skipViteConfig?: boolean;
  /**
   * Merged into Vite's `esbuild` option for the component library build.
   * Use `{ jsx: "preserve" }` with `vite-plugin-solid` for Solid `.tsx` files.
   */
  esbuild?: {
    jsx?: "automatic" | "preserve" | "transform";
    jsxImportSource?: string;
  };
  /**
   * Path (relative to the app root) to the empty component used by
   * {@link measureLibSize}. Defaults to `"scripts/EmptyComponent.tsx"`.
   * For Vue apps point this at `"scripts/EmptyComponent.vue"`.
   */
  emptyComponentFile?: string;
}

/** Size measurements for a single compiled component. */
interface ComponentSizeStats {
  name: string;
  category: string;
  unminifiedBytes: number;
  unminifiedGzipBytes: number;
  minifiedBytes: number;
  minifiedGzipBytes: number;
}

// ─── Defaults ────────────────────────────────────────────────────────────────

/** Directories scanned when none are provided in the config. */
const DEFAULT_COMPONENT_DIRECTORIES = [
  "./src/components",
  "./src/components/pages",
];

/**
 * Packages shared by every TanStack Start app that are irrelevant to compare
 * across i18n libraries. Externalising them ensures each component's measured
 * size reflects only its own logic plus any i18n runtime it pulls in.
 */
const BASE_EXTERNAL_PACKAGES: (
  | string
  | RegExp
  | ((id: string, importer?: string, isResolved?: boolean) => boolean)
)[] = [
  "react",
  "react-dom",
  "react/jsx-runtime",
  "react/jsx-dev-runtime",
  "@tanstack/react-router",
  new RegExp("^@tanstack/start"),
  "lucide-react",
  /^next(\/.*)?$/,
];

/**
 * Filter that externalizes all JSON files except those belonging to the English locale.
 * Used in dynamic/scoped-dynamic benchmarks to measure component + English baseline.
 */
const ENGLISH_ONLY_JSON_FILTER = (id: string) => {
  if (id.endsWith(".json")) {
    const segments = id.split("/");
    const isEnglish = segments.some((s) => s === "en" || s === "en.json");
    return !isEnglish;
  }
  return false;
};

/**
 * Directory names an app keeps its translation catalogs in.
 *
 * `measureLibSize` externalizes catalogs living under one of these, because the
 * metric is the i18n runtime cost — provider plus translation hook — and not the
 * size of the benchmark's own copy.
 *
 * Matching the directory rather than the file extension is what makes the number
 * comparable across libraries: next-intl keeps `messages/en.json`, but lingui
 * compiles to `locales/en/messages.mjs`, use-intl authors `messages/de.ts` and
 * fluent-vue ships `locales/en.ftl`. Keying off `.json` alone left the full
 * ten-locale catalog inside the measurement for every library that does not use
 * JSON — around 200 KB of translated strings reported as library overhead.
 */
const CATALOG_DIRECTORY_NAMES = new Set([
  "messages",
  "locales",
  "locale",
  "translations",
  "translation",
  "lang",
  "langs",
  "dictionary",
  "dictionaries",
]);

/**
 * A locale tag used as a file or directory name: `en`, `zh-CN`, `pt_BR`.
 *
 * Deliberately narrow. A catalog directory also holds the library's own wiring
 * — next-international keeps `locales/client.ts` and `locales/locales-map.ts`
 * next to `locales/en.ts` — and externalizing that would delete the runtime
 * being measured.
 */
const LOCALE_NAME_PATTERN = /^[a-z]{2,3}([-_][A-Za-z0-9]{2,8})*$/;

/**
 * True when `id` points at a translation catalog authored by the app.
 *
 * A catalog is a locale-named file under a catalog directory — `messages/de.ts`,
 * `locales/en.ftl` — or a file inside a locale-named subdirectory of one, which
 * is how lingui compiles (`locales/en/messages.mjs`).
 *
 * Only app-relative sources qualify. A dependency shipping its own `locales/`
 * folder (zod's error messages, `@formatjs`'s data) is library code and has to
 * stay in the measurement, so bare specifiers and anything under `node_modules`
 * are excluded.
 */
const isTranslationCatalog = (id: string): boolean => {
  // Vite hands over ids carrying its own query, and those queries contain dots
  // that would otherwise be read as the file extension — fluent-vue's catalogs
  // arrive as `../src/locales/de.ftl?vue&type=fluent&...&lang.fluent`.
  const normalized = id.split(path.sep).join("/").split(/[?#]/)[0] ?? "";

  if (normalized.includes("/node_modules/")) return false;
  // Bare package specifiers (`some-lib/locales/en.js`) are dependencies.
  if (!normalized.startsWith(".") && !normalized.startsWith("/")) return false;

  const segments = normalized.split("/");
  const fileName = segments[segments.length - 1] ?? "";
  const directories = segments.slice(0, -1);

  const isUnderCatalogDirectory = directories.some((segment) =>
    CATALOG_DIRECTORY_NAMES.has(segment.toLowerCase()),
  );
  if (!isUnderCatalogDirectory) return false;

  const baseName = fileName.replace(/\.[^.]+$/, "");
  const parentDirectory = directories[directories.length - 1] ?? "";

  return (
    LOCALE_NAME_PATTERN.test(baseName) ||
    LOCALE_NAME_PATTERN.test(parentDirectory)
  );
};

const BLOCKED_PLUGIN_SUBSTRINGS = [
  "tanstack", // Strips tanstack-react-start:config and nested router plugins
  "vite:react", // Strips vite:react-babel, vite:react-refresh, etc.
  "tailwind", // Strips @tailwindcss/vite:*
  "visualizer", // Strips rollup-plugin-visualizer
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

/**
 * Derives a human-readable category label from a component's relative file path.
 *
 * Files directly in the scanned directory root (e.g. `Header.tsx`) are
 * labelled `"Shared"`. Files in subdirectories use the first directory segment
 * as the category (e.g. `pages/home/HeroSection.tsx` → `"pages"`).
 *
 * @param relativeFilePath - File path relative to the scanned directory root.
 * @returns Category label for use in the report table.
 */
const deriveComponentCategory = (relativeFilePath: string): string =>
  path.dirname(relativeFilePath) === "."
    ? "Shared"
    : path.dirname(relativeFilePath).split(path.sep)[0];

/**
 * Builds a single component with Vite in library mode (in-memory, no disk
 * write) and returns its minified code, minified byte size, and gzipped byte size.
 *
 * @param componentFilePath - Absolute path to the .tsx component file.
 * @param externalPackages - Package names to exclude from the build output.
 * @param wrapperTemplate - Optional function to generate a wrapper component.
 * @returns Minified code string, minified bytes, and gzipped bytes.
 * @throws If Vite fails to build the component (caller should catch and skip).
 */
/**
 * Loads the Vite configuration from the app root.
 * Optimized to handle ESM projects and various config file names.
 */
const loadAppConfig = async (configRoot: string) => {
  try {
    const loaded = await loadConfigFromFile(
      { command: "build", mode: "production" },
      undefined,
      configRoot,
    );

    // Also resolve the config to get the final 'define' values and other resolved properties.
    // The fourth argument is `defaultNodeEnv`: left out, Vite sets
    // process.env.NODE_ENV to "development" for the rest of the process, so every
    // later build emits jsxDEV calls and resolves packages' development export
    // condition (@tolgee/web's development entry tree-shakes to an empty chunk).
    const resolved = await resolveConfig(
      { root: configRoot },
      "build",
      "production",
      "production",
    );

    return {
      ...(loaded?.config || {}),
      // Use the resolved define values which include those added by plugins
      define: {
        ...(loaded?.config.define || {}),
        ...(resolved.define || {}),
      },
      // Ensure we have the user plugins from the config file
      // Cast through unknown[]: Vite's PluginOption is recursively nested, and
      // flattening it directly exceeds TypeScript's instantiation depth limit.
      userPlugins: ((loaded?.config.plugins || []) as unknown[]).flat(
        Infinity,
      ) as PluginOption[],
    };
  } catch (error) {
    console.error(`Failed to resolve Vite config at ${configRoot}:`, error);
    return { userPlugins: [] };
  }
};

/**
 * Builds a single component with Vite in library mode (in-memory, no disk
 * write) and returns its minified code, minified byte size, and gzipped byte size.
 *
 * @param componentFilePath - Absolute path to the .tsx component file.
 * @param externalPackages - Package names to exclude from the build output.
 * @param wrapperTemplate - Optional function to generate a wrapper component.
 * @returns Minified code string, minified bytes, and gzipped bytes.
 * @throws If Vite fails to build the component (caller should catch and skip).
 */
const buildComponentBundle = async (
  componentFilePath: string,
  externalPackages: (
    | string
    | RegExp
    | ((id: string, importer?: string, isResolved?: boolean) => boolean)
  )[],
  minify: boolean,
  wrapperTemplate?: (componentPath: string) => string,
  additionalPlugins: any[] = [],
  configRoot?: string,
  skipViteConfig?: boolean,
  esbuildOptions?: MeasureConfig["esbuild"],
  appConfig: any = {},
): Promise<{ bytes: number; gzipBytes: number; code: string }> => {
  const appPlugins = appConfig.userPlugins || appConfig.plugins || [];

  // Filter out plugins that interfere with isolated library mode.
  const filteredPlugins: PluginOption[] = (appPlugins as any[])
    .flat(Infinity)
    .filter((plugin: any) => {
      if (!plugin?.name) return true;

      // Keep the plugin ONLY if its name does NOT match any of the blocked substrings
      return !BLOCKED_PLUGIN_SUBSTRINGS.some((blockedSubstring) =>
        plugin.name.includes(blockedSubstring),
      );
    });

  // Ensure Vite can resolve Next.js tsconfig paths (e.g. @/*)
  filteredPlugins.push(tsconfigPaths());

  // Add this custom plugin to strip JSDoc and other block comments
  filteredPlugins.push({
    name: "strip-comments",
    enforce: "post",
    renderChunk(code) {
      return (
        code
          // 1. Strip standard block comments and JSDoc
          .replace(/\/\*[\s\S]*?\*\//g, "")
          // 2. Strip bundler-injected region markers (//#region, //#endregion)
          .replace(/\/\/#.*?$/gm, "")
          // 3. Strip standalone single-line comments safely
          .replace(/^\s*\/\/.*$/gm, "")
      );
    },
  });

  // Add additional plugins provided via config
  for (const plugin of additionalPlugins) {
    if (!plugin) continue;

    if (Array.isArray(plugin) && typeof plugin[0] === "function") {
      const [babelPlugin, options] = plugin;
      // Wrap Babel plugin in a simple Vite plugin
      filteredPlugins.push({
        name: `babel-plugin-wrapper-${babelPlugin.name || "anonymous"}`,
        async transform(code: string, id: string) {
          if (!id.endsWith(".tsx") && !id.endsWith(".ts")) return null;

          try {
            // Dynamically import @babel/core to avoid it being a hard dependency of test-utils
            const babel = await import("@babel/core");
            const result = await babel.transformAsync(code, {
              filename: id,
              plugins: [[babelPlugin, options]],
              // Ensure we don't process JSX if esbuild is going to do it,
              // OR if we want babel to do it, we should add the react preset.
              // For now, let's just run the requested plugin.
              babelrc: false,
              configFile: false,
              comments: false,
            });
            return result?.code || null;
          } catch (e) {
            console.error(
              `Error applying Babel plugin ${babelPlugin.name}:`,
              e,
            );
            return null;
          }
        },
      });
    } else if (Array.isArray(plugin)) {
      // It's a list of Vite plugins, flatten and add them
      filteredPlugins.push(...plugin.flat(Infinity));
    } else {
      // It's a single Vite plugin
      filteredPlugins.push(plugin);
    }
  }

  // --- TEMPORARY FILE STRATEGY ---
  let entryFilePath = componentFilePath;
  let isTempFile = false;

  if (wrapperTemplate) {
    // Create a temporary physical file next to the actual component
    // Use .wrapper.js for Vue components to avoid vite-plugin-vue trying to parse it as an SFC
    // Use .wrapper.tsx for React components to ensure esbuild processes the JSX
    const ext = componentFilePath.endsWith(".vue")
      ? ".wrapper.js"
      : ".wrapper.tsx";
    entryFilePath = componentFilePath.replace(/\.(tsx|vue)$/, ext);
    const normalizedPath = componentFilePath.replace(/\\/g, "/");
    fs.writeFileSync(entryFilePath, wrapperTemplate(normalizedPath), "utf-8");
    isTempFile = true;
  }

  try {
    const buildOutput = (await build({
      ...appConfig, // Inherit everything from vite.config (base, css, etc.)
      root: configRoot, // Ensure Vite uses the app root
      configFile: false, // We already loaded and filtered it
      logLevel: "silent",
      plugins: filteredPlugins,
      resolve: {
        ...appConfig.resolve,
      },
      define: {
        ...appConfig.define,
      },
      esbuild: {
        jsx: "automatic",
        legalComments: "none",
        ...appConfig.esbuild, // Inherit from config
        ...esbuildOptions, // Inherit from measure config
      },
      build: {
        ...appConfig.build, // Inherit build options (target, etc.)
        write: false,
        minify,
        lib: {
          entry: entryFilePath,
          formats: ["es"],
          fileName: "component",
        },
        rollupOptions: {
          ...appConfig.build?.rollupOptions,
          external: (
            id: string,
            importer: string | undefined,
            isResolved: boolean,
          ) => {
            return externalPackages.some((pkg) => {
              if (typeof pkg === "string") {
                return id === pkg || id.startsWith(`${pkg}/`);
              }
              if (pkg instanceof RegExp) {
                return pkg.test(id);
              }
              if (typeof pkg === "function") {
                return pkg(id, importer, isResolved);
              }
              return false;
            });
          },
        },
      },
    })) as RolldownOutput[];

    const outputChunks = buildOutput[0]?.output ?? [];
    const code = outputChunks
      .map((outputChunk) => ("code" in outputChunk ? outputChunk.code : ""))
      .join("");

    const codeBuffer = Buffer.from(code);

    return {
      bytes: codeBuffer.byteLength,
      gzipBytes: zlib.gzipSync(codeBuffer).length,
      code,
    };
  } finally {
    // ALWAYS clean up the temporary file, even if the build fails
    if (isTempFile && fs.existsSync(entryFilePath)) {
      fs.unlinkSync(entryFilePath);
    }
  }
};

/**
 * Scans a single directory for `.tsx` files, builds each component with Vite,
 * writes the resulting bundle to disk for inspection, and returns size stats.
 *
 * @param directoryPath - Absolute path to the directory to scan.
 * @param externalPackages - Package names to exclude from each build.
 * @param bundlesOutputDir - Absolute path to the directory where bundles should be saved.
 * @returns Size statistics for every successfully built component in the directory.
 */
const scanAndMeasureDirectory = async (
  directoryPath: string,
  externalPackages: (
    | string
    | RegExp
    | ((id: string, importer?: string, isResolved?: boolean) => boolean)
  )[],
  bundlesOutputDir: string,
  wrapperTemplate?: (componentPath: string) => string,
  additionalPlugins: any[] = [],
  configRoot?: string,
  skipViteConfig?: boolean,
  esbuildOptions?: MeasureConfig["esbuild"],
  appConfig: any = {},
): Promise<ComponentSizeStats[]> => {
  const componentStats: ComponentSizeStats[] = [];

  const collectTsx = (dir: string, base: string): string[] => {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    return entries.flatMap((e) => {
      const rel = base ? `${base}/${e.name}` : e.name;
      if (e.isDirectory()) return collectTsx(path.join(dir, e.name), rel);
      return e.name.endsWith(".tsx") || e.name.endsWith(".vue") ? [rel] : [];
    });
  };

  console.log(`Scanning directory: ${directoryPath}`);
  for (const relativeFilePath of collectTsx(directoryPath, "")) {
    console.log(`  - Processing component: ${relativeFilePath}`);
    const absoluteFilePath = path.join(directoryPath, relativeFilePath);
    const category = deriveComponentCategory(relativeFilePath);
    const componentName = path.basename(relativeFilePath);

    try {
      // Build 1: Unminified
      const unminified = await buildComponentBundle(
        absoluteFilePath,
        externalPackages,
        false,
        wrapperTemplate,
        additionalPlugins,
        configRoot,
        skipViteConfig,
        esbuildOptions,
        appConfig,
      );

      // Build 2: Minified
      const minified = await buildComponentBundle(
        absoluteFilePath,
        externalPackages,
        true,
        wrapperTemplate,
        additionalPlugins,
        configRoot,
        skipViteConfig,
        esbuildOptions,
        appConfig,
      );

      // Write both bundled code versions to disk for inspection
      const componentBundleDir = path.join(bundlesOutputDir, category);
      if (!fs.existsSync(componentBundleDir)) {
        fs.mkdirSync(componentBundleDir, { recursive: true });
      }
      const componentBaseName = path.parse(componentName).name;

      const unminifiedPath = path.join(
        componentBundleDir,
        `${componentBaseName}.js`,
      );
      fs.writeFileSync(unminifiedPath, unminified.code, "utf-8");

      const minifiedPath = path.join(
        componentBundleDir,
        `${componentBaseName}_min.js`,
      );
      fs.writeFileSync(minifiedPath, minified.code, "utf-8");

      componentStats.push({
        name: componentName,
        category,
        unminifiedBytes: unminified.bytes,
        unminifiedGzipBytes: unminified.gzipBytes,
        minifiedBytes: minified.bytes,
        minifiedGzipBytes: minified.gzipBytes,
      });

      console.log(
        `    ✓ ${componentName}: Unminified=${(unminified.bytes / 1024).toFixed(2)}KB | Minified=${(minified.bytes / 1024).toFixed(2)}KB`,
      );
    } catch (buildError) {
      console.error(`\nFailed to build ${componentName}:`, buildError);
      continue; // skip rather than recording misleading sizes
    }
  }

  console.log(
    `Finished scanning ${directoryPath}. Measured ${componentStats.length} components.\n`,
  );

  return componentStats;
};

// ─── Reporting ────────────────────────────────────────────────────────────────

/**
 * Prints the component size table to the console, sorted by minified size
 * (largest first) so the most impactful components are immediately visible.
 *
 * @param componentStatsList - All collected component measurements.
 */
const printComponentSizeTable = (
  componentStatsList: ComponentSizeStats[],
): void => {
  console.log(`\n\n--- INDIVIDUAL COMPONENT SIZES ---`);
  console.table(
    componentStatsList.map((c) => ({
      Component: c.name,
      Category: c.category,
      "Raw (KB)": (c.unminifiedBytes / 1024).toFixed(2),
      "Raw GZ (KB)": (c.unminifiedGzipBytes / 1024).toFixed(2),
      "Min (KB)": (c.minifiedBytes / 1024).toFixed(2),
      "Min GZ (KB)": (c.minifiedGzipBytes / 1024).toFixed(2),
    })),
  );
};

// ─── Persistence ──────────────────────────────────────────────────────────────

/**
 * Writes all component size measurements to a JSON file in the shared results
 * directory (`<workspace-root>/results/<appName>/components-size.json`).
 *
 * @param resultsDirectory - Absolute path to the output directory (created if needed).
 * @param appName - Package name of the app under test.
 * @param componentStatsList - All collected component measurements.
 */
const saveComponentMeasurements = (
  resultsDirectory: string,
  outputFileName: string,
  appName: string,
  componentStatsList: ComponentSizeStats[],
  appDir: string,
): void => {
  try {
    if (!fs.existsSync(resultsDirectory)) {
      fs.mkdirSync(resultsDirectory, { recursive: true });
    }

    const outputFilePath = path.join(resultsDirectory, outputFileName);
    fs.writeFileSync(
      outputFilePath,
      JSON.stringify(
        {
          timestamp: new Date().toISOString(),
          packageName: appName,
          packages: resolvePackageVersions(appDir),
          summary: {
            totalComponents: componentStatsList.length,
            totalUnminifiedBytes: componentStatsList.reduce(
              (totalBytes, component) => totalBytes + component.unminifiedBytes,
              0,
            ),
            totalMinifiedBytes: componentStatsList.reduce(
              (totalBytes, component) => totalBytes + component.minifiedBytes,
              0,
            ),
            totalGzipBytes: componentStatsList.reduce(
              (totalBytes, component) =>
                totalBytes + component.minifiedGzipBytes,
              0,
            ),
          },
          components: componentStatsList,
        },
        null,
        2,
      ),
    );

    console.log(`\nResults saved to: ${outputFilePath}\n`);
  } catch (err) {
    console.error(
      `Failed to save component measurements to ${resultsDirectory}:`,
      err,
    );
  }
};

// ─── Entry point ──────────────────────────────────────────────────────────────

/**
 * Scans all component directories, builds each `.tsx` file with Vite, and
 * writes a size report to the shared results directory.
 *
 * All paths are resolved relative to `process.cwd()`, which is the app root
 * when the script is invoked via `bun scripts/measure-components.ts`.
 *
 * @param config - Measurement configuration for the app under test.
 */
export const measureComponents = async ({
  appName,
  benchmarkCategory,
  componentDirectories = DEFAULT_COMPONENT_DIRECTORIES,
  additionalExternalPackages = [],
  wrapperTemplate,
  additionalPlugins = [],
  appDir,
  skipViteConfig,
  esbuild: esbuildOptions,
}: MeasureConfig): Promise<void> => {
  const effectiveDir = appDir ?? process.cwd();
  const allExternalPackages = [
    ...BASE_EXTERNAL_PACKAGES,
    ...additionalExternalPackages,
  ];

  // Only apply English-only JSON filtering for dynamic/scoped-dynamic benchmarks.
  // Static benchmarks should bundle their JSON as per their normal build process.
  if (
    benchmarkCategory.includes("dynamic") ||
    benchmarkCategory.includes("scoped-dynamic")
  ) {
    allExternalPackages.push(ENGLISH_ONLY_JSON_FILTER);
  }

  // Load the host application's Vite config once (unless caller opts out)
  const appConfig =
    skipViteConfig || !effectiveDir ? {} : await loadAppConfig(effectiveDir);

  const resultsDirectory = path.join(
    benchmarkBloomRoot(effectiveDir),
    "results",
    appName,
  );

  const bundlesOutputDir = path.join(resultsDirectory, "bundle");

  console.log(`\n--- COMPONENT SIZE MEASUREMENT CONFIG ---`);
  console.log(`App Name: ${appName}`);
  console.log(`Benchmark Category: ${benchmarkCategory}`);
  console.log(`Results Dir: ${resultsDirectory}`);
  console.log(`Bundles Output Dir: ${bundlesOutputDir}`);
  console.log(`External Packages: ${allExternalPackages.join(", ")}`);
  console.log(`------------------------------------------\n`);

  console.log(`Measuring component sizes via Vite...`);

  const allComponentStats: ComponentSizeStats[] = [];

  const resolvedComponentDirectories = componentDirectories.map((d) =>
    path.resolve(effectiveDir, d),
  );

  for (const directoryPath of resolvedComponentDirectories) {
    if (!fs.existsSync(directoryPath)) continue;

    const directoryStats = await scanAndMeasureDirectory(
      directoryPath,
      allExternalPackages,
      bundlesOutputDir,
      wrapperTemplate,
      additionalPlugins,
      effectiveDir,
      skipViteConfig,
      esbuildOptions,
      appConfig,
    );
    allComponentStats.push(...directoryStats);
  }

  // Sort largest-first so the most impactful components appear at the top.
  allComponentStats.sort(
    (componentA, componentB) =>
      componentB.minifiedBytes - componentA.minifiedBytes,
  );

  printComponentSizeTable(allComponentStats);
  saveComponentMeasurements(
    resultsDirectory,
    "components-size.json",
    appName,
    allComponentStats,
    effectiveDir,
  );
};

// ─── Library size measurement ─────────────────────────────────────────────────

/**
 * Builds `scripts/EmptyComponent.tsx` in isolation to measure the pure i18n
 * library overhead — the bytes added to a component that uses the library's
 * hooks/APIs but renders nothing and loads no translation JSON.
 *
 * Saves results to `<results-dir>/empty-component-size.json`.
 *
 * Call this from a dedicated `scripts/measure-lib-size.ts` entry point so it
 * runs independently of the per-component scan.
 */
export const measureLibSize = async ({
  appName,
  benchmarkCategory,
  additionalExternalPackages = [],
  wrapperTemplate,
  additionalPlugins = [],
  appDir,
  skipViteConfig,
  esbuild: esbuildOptions,
  emptyComponentFile = "scripts/EmptyComponent.tsx",
}: MeasureConfig): Promise<void> => {
  const effectiveDir = appDir ?? process.cwd();

  // Load the host application's Vite config once (unless caller opts out)
  const appConfig =
    skipViteConfig || !effectiveDir ? {} : await loadAppConfig(effectiveDir);

  const emptyComponentPath = path.resolve(effectiveDir, emptyComponentFile);
  const emptyComponentName = path.basename(emptyComponentPath);
  if (!fs.existsSync(emptyComponentPath)) {
    return;
  }

  const allExternalPackages = [
    ...BASE_EXTERNAL_PACKAGES,
    ...additionalExternalPackages,
    /\.json$/,
    isTranslationCatalog,
  ];

  const resultsDirectory = path.join(
    benchmarkBloomRoot(effectiveDir),
    "results",
    appName,
  );

  // EmptyComponent.tsx already includes the provider context and the hook usage
  // (as refactored in previous steps), so we build it directly without any
  // additional wrapping.
  const resolvedWrapperTemplate = wrapperTemplate;

  console.log(`\n--- LIB SIZE MEASUREMENT ---`);
  console.log(`App Name: ${appName}`);
  console.log(`Benchmark Category: ${benchmarkCategory}`);
  console.log(`EmptyComponent: ${emptyComponentPath}`);
  console.log(`----------------------------\n`);

  try {
    const unminified = await buildComponentBundle(
      emptyComponentPath,
      allExternalPackages,
      false,
      resolvedWrapperTemplate,
      additionalPlugins,
      effectiveDir,
      skipViteConfig,
      esbuildOptions,
      appConfig,
    );

    const minified = await buildComponentBundle(
      emptyComponentPath,
      allExternalPackages,
      true,
      resolvedWrapperTemplate,
      additionalPlugins,
      effectiveDir,
      skipViteConfig,
      esbuildOptions,
      appConfig,
    );

    console.log(
      `${emptyComponentName}: Unminified=${(unminified.bytes / 1024).toFixed(2)}KB | Minified=${(minified.bytes / 1024).toFixed(2)}KB | Gzip=${(minified.gzipBytes / 1024).toFixed(2)}KB`,
    );

    // Save the bundled code to disk for inspection
    const bundlesOutputDir = path.join(resultsDirectory, "bundle", "Lib");
    if (!fs.existsSync(bundlesOutputDir)) {
      fs.mkdirSync(bundlesOutputDir, { recursive: true });
    }

    const unminifiedPath = path.join(bundlesOutputDir, "index.js");
    fs.writeFileSync(unminifiedPath, unminified.code, "utf-8");

    const minifiedPath = path.join(bundlesOutputDir, "index_min.js");
    fs.writeFileSync(minifiedPath, minified.code, "utf-8");

    const stats: ComponentSizeStats[] = [
      {
        name: emptyComponentName,
        category: "Synthetic",
        unminifiedBytes: unminified.bytes,
        unminifiedGzipBytes: unminified.gzipBytes,
        minifiedBytes: minified.bytes,
        minifiedGzipBytes: minified.gzipBytes,
      },
    ];

    saveComponentMeasurements(
      resultsDirectory,
      "empty-component-size.json",
      appName,
      stats,
      effectiveDir,
    );
  } catch (err) {
    console.error("[measureLibSize] Build or save failed:", err);
  }
};
