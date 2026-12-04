/**
 * bundle.ts — static analysis of each `apps/web/dist`
 *
 * WHAT THIS MEASURES
 * ──────────────────
 * 1. Totals: every JS / CSS asset the build emits (raw, gzip, brotli).
 * 2. Boot payload: the entry chunk, `src/main.tsx` and everything they import
 *    statically — what every user downloads before the first route renders.
 * 3. Attribution (from sourcemaps): bytes that belong to the i18n runtime
 *    packages and bytes that are translation content, split between boot and
 *    lazily-loaded chunks. Sourcemap attribution is on minified, uncompressed
 *    bytes.
 *
 * Run `bun src/build.ts` first, or build both checkouts yourself.
 */

import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import explore from "source-map-explorer";
import {
  dictionarySourcePattern,
  i18nPackagePattern,
  resultsDir,
  type Target,
  targets,
  webDist,
} from "./config";

interface ManifestChunk {
  file: string;
  src?: string;
  isEntry?: boolean;
  imports?: string[];
  dynamicImports?: string[];
  css?: string[];
}
type Manifest = Record<string, ManifestChunk>;

interface Sizes {
  raw: number;
  gzip: number;
  brotli: number;
}

const sizesOf = (buffer: Buffer): Sizes => ({
  raw: buffer.length,
  gzip: zlib.gzipSync(buffer, { level: 9 }).length,
  brotli: zlib.brotliCompressSync(buffer).length,
});

const addSizes = (a: Sizes, b: Sizes): Sizes => ({
  raw: a.raw + b.raw,
  gzip: a.gzip + b.gzip,
  brotli: a.brotli + b.brotli,
});

const ZERO: Sizes = { raw: 0, gzip: 0, brotli: 0 };

/** Entry + `src/main.tsx` (the entry's dynamic bootstrap) + their static imports. */
const bootFiles = (manifest: Manifest): Set<string> => {
  const files = new Set<string>();
  const visit = (key: string) => {
    const chunk = manifest[key];
    if (!chunk || files.has(chunk.file)) return;
    files.add(chunk.file);
    for (const css of chunk.css ?? []) files.add(css);
    for (const imported of chunk.imports ?? []) visit(imported);
  };
  for (const [key, chunk] of Object.entries(manifest)) {
    if (!chunk.isEntry) continue;
    visit(key);
    for (const dynamic of chunk.dynamicImports ?? []) {
      if (dynamic.endsWith("src/main.tsx")) visit(dynamic);
    }
  }
  return files;
};

/** `…/node_modules/.pnpm/<id>/node_modules/@scope/name/…` → `@scope/name`. */
const packageOf = (source: string): string | undefined => {
  const parts = source.split("node_modules/");
  const last = parts.at(-1);
  if (parts.length < 2 || !last) return undefined;
  const segments = last.split("/");
  return segments[0]?.startsWith("@")
    ? `${segments[0]}/${segments[1]}`
    : segments[0];
};

const LOCALES = ["en", "de", "es", "fr", "ja", "ko", "pt-BR", "ru", "sv", "zh"];
const DEFAULT_LOCALE = "en";

/**
 * Locale of a translation-catalog chunk, from its manifest key:
 * GT `src/i18n/translations/<locale>.json`, Intlayer `_intlayer-<Component>-<id>-<locale>-<hash>.js`.
 */
const catalogLocale = (key: string): string | undefined => {
  const gt = key.match(/src\/i18n\/translations\/([\w-]+)\.json$/);
  if (gt) return gt[1];
  if (!key.startsWith("_intlayer-")) return undefined;
  return LOCALES.find((locale) => key.includes(`-${locale}-`));
};

interface Attribution {
  i18nRuntime: { boot: number; lazy: number; byPackage: Record<string, number> };
  dictionaries: { boot: number; lazy: number; files: number };
}

const attribute = async (
  distDir: string,
  jsFiles: string[],
  boot: Set<string>,
): Promise<Attribution> => {
  const result: Attribution = {
    i18nRuntime: { boot: 0, lazy: 0, byPackage: {} },
    dictionaries: { boot: 0, lazy: 0, files: 0 },
  };
  const dictionarySources = new Set<string>();
  // One call per file: a failure on one bundle must not drop the others.
  for (const file of jsFiles) {
    const mapPath = path.join(distDir, `${file}.map`);
    if (!fs.existsSync(mapPath)) continue;
    let explored: Awaited<ReturnType<typeof explore>>;
    try {
      explored = await explore(
        { code: path.join(distDir, file), map: mapPath },
        { noBorderChecks: true, output: { format: "json" } },
      );
    } catch {
      continue;
    }
    const isBoot = boot.has(file);
    for (const bundle of explored.bundles) {
      for (const [source, { size }] of Object.entries(bundle.files)) {
        const pkg = packageOf(source);
        if (pkg && i18nPackagePattern.test(pkg)) {
          result.i18nRuntime[isBoot ? "boot" : "lazy"] += size;
          result.i18nRuntime.byPackage[pkg] =
            (result.i18nRuntime.byPackage[pkg] ?? 0) + size;
        } else if (dictionarySourcePattern.test(source)) {
          result.dictionaries[isBoot ? "boot" : "lazy"] += size;
          dictionarySources.add(source);
        }
      }
    }
  }
  result.dictionaries.files = dictionarySources.size;
  return result;
};

const analyze = async (target: Target) => {
  const distDir = webDist(target);
  const manifestPath = path.join(distDir, ".vite/manifest.json");
  if (!fs.existsSync(manifestPath)) {
    throw new Error(`${target.id}: no build at ${distDir} — run bun src/build.ts`);
  }
  const manifest: Manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  const boot = bootFiles(manifest);

  const assets = fs
    .readdirSync(path.join(distDir, "assets"))
    .filter((name) => /\.(js|css)$/.test(name))
    .map((name) => `assets/${name}`);

  let jsTotal = ZERO;
  let cssTotal = ZERO;
  let bootJs = ZERO;
  let bootCss = ZERO;
  let largestChunk = { file: "", raw: 0 };
  for (const file of assets) {
    const sizes = sizesOf(fs.readFileSync(path.join(distDir, file)));
    const isJs = file.endsWith(".js");
    if (isJs) jsTotal = addSizes(jsTotal, sizes);
    else cssTotal = addSizes(cssTotal, sizes);
    if (boot.has(file)) {
      if (isJs) bootJs = addSizes(bootJs, sizes);
      else bootCss = addSizes(bootCss, sizes);
    }
    if (isJs && sizes.raw > largestChunk.raw) largestChunk = { file, raw: sizes.raw };
  }

  const catalogs = {
    defaultLocale: { ...ZERO, files: 0 },
    otherLocales: { ...ZERO, files: 0 },
    /** Other-locale chunks byte-identical to a default-locale chunk (untranslated copies). */
    otherLocalesDuplicatingDefault: 0,
    byLocale: {} as Record<string, Sizes & { files: number }>,
  };
  const defaultLocaleHashes = new Set<string>();
  const otherLocaleChunks: Buffer[] = [];
  for (const [key, chunk] of Object.entries(manifest)) {
    const locale = catalogLocale(key);
    if (!locale) continue;
    const buffer = fs.readFileSync(path.join(distDir, chunk.file));
    const bucket = locale === DEFAULT_LOCALE ? catalogs.defaultLocale : catalogs.otherLocales;
    const localeBucket = (catalogs.byLocale[locale] ??= { ...ZERO, files: 0 });
    Object.assign(localeBucket, addSizes(localeBucket, sizesOf(buffer)), { files: localeBucket.files + 1 });
    Object.assign(bucket, addSizes(bucket, sizesOf(buffer)), { files: bucket.files + 1 });
    if (locale === DEFAULT_LOCALE) defaultLocaleHashes.add(buffer.toString("base64"));
    else otherLocaleChunks.push(buffer);
  }
  catalogs.otherLocalesDuplicatingDefault = otherLocaleChunks.filter((buffer) =>
    defaultLocaleHashes.has(buffer.toString("base64")),
  ).length;

  const jsFiles = assets.filter((file) => file.endsWith(".js"));
  console.log(`  ${target.id}: attributing ${jsFiles.length} chunks from sourcemaps…`);
  const attribution = await attribute(distDir, jsFiles, boot);

  return {
    target: target.id,
    label: target.label,
    root: target.root,
    measuredAt: new Date().toISOString(),
    chunks: { js: jsFiles.length, css: assets.length - jsFiles.length },
    total: { js: jsTotal, css: cssTotal },
    boot: { files: boot.size, js: bootJs, css: bootCss },
    largestChunk,
    catalogs,
    ...attribution,
  };
};

export type BundleResult = Awaited<ReturnType<typeof analyze>>;

if (import.meta.main) {
  fs.mkdirSync(resultsDir, { recursive: true });
  for (const target of targets) {
    console.log(`▶ bundle: ${target.label}`);
    const result = await analyze(target);
    const out = path.join(resultsDir, `bundle-${target.id}.json`);
    fs.writeFileSync(out, `${JSON.stringify(result, null, 2)}\n`);
    console.log(`  → ${path.relative(process.cwd(), out)}`);
  }
}
