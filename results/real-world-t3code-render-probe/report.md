# Static import mode, render cost (React) — study report

2026-12-04. Intlayer repo at `d4d6e907fc` + the changes below. T3 Code measured on a copy-on-write clone
(`~/Downloads/t3code-render-study`, `importMode: "static"`) so the shared checkout and its `dist/` were never touched.
GT is `~/Downloads/t3code-gt`, unchanged.

## Summary

- On t3code, rendering static dictionaries costs **2.5–3.9 ms per cold load** (93–133 transforms, about 1% of script
  time) and **about 2 ms per locale switch**. The two "rendering" gaps in the brief are not rendering costs:
  - **LCP +20% was the React #300 crash page** on `/settings/connections`. Without that route the LCP ratio is 0.99 (EN)
    and 0.997 (FR) in the original results. **Fixed** (compiler, see below): 0/14 crashes, LCP back to GT's.
  - **The EN heap +12% was read without a GC.** After a forced GC the gap on `/settings/general` is +1.6 MB, of which
    Intlayer nodes are about 22 kB. The rest is dictionaries loaded with both locales (French strings alone: 346 kB).
- The per-string cost is still real in isolation (micro-benchmark): today's first transform is 2.4 µs and 2.2 kB
  allocated per string. **Building the node in place** (no element copy) cuts that by 65% (time) and 53% (allocations),
  with no API change. **Prototyped and kept.**
- Plain strings / flat dictionaries (proposals 1–3) reach the floor in the micro-benchmark, but would save about 1 ms
  per cold load on t3code. Not prototyped: the gain does not pay for the API and compiler coordination today.

## Per hypothesis

### 1. The LCP gap is not a rendering cost — confirmed

Method: `render-probe/probe.ts` records every LCP entry with its element, size and time (`buffered: true`), heading
time, heap before and after GC. 4 routes × EN/FR × 5 cold loads, static vs GT, localhost.

| route (EN) | GT LCP | static LCP | LCP element (both) |
|---|---|---|---|
| `/` | 588 ms | 580 ms | `p.mt-auto…` "T3 Code collects anonymous usage data…" |
| `/settings/general` | 652 | 640 | `p.max-w-2xl…` "Fold working and monitoring threads…" |
| `/settings/appearance` | 732 | 740 | `p.max-w-2xl…` "Higher values make menus…" |
| `/settings/connections` | **32** (boot logo) | **652** | GT: `img#boot-shell-logo`; static: the error boundary's `<pre>` (3/5 loads crashed) |

In the original static results, `/settings/connections` is 700 vs 32 ms with 7/7 EN crashes. One route at ×20 is
×1.21 on a 16-route geometric mean: the whole gap. Recomputed without it: **EN 0.99, FR 0.997**.

Other LCP-element differences are layout or content, not time: FR `/` picks another paragraph (different French
text), and FR `/settings/appearance` picks a paragraph Intlayer leaves in English (unextracted `description` prop,
handoff bug 6).

### 2. Per-leaf node allocation drives the EN heap gap — wrong

The harness reads `JSHeapUsedSize` 500 ms after the heading, **without a GC**, so it includes garbage whose amount
depends on when the last collection ran.

| `/settings/general` EN | GT | static | gap |
|---|---|---|---|
| heap, no GC (harness method) | 33.7 MB | 41.7 MB | +8.0 |
| heap after forced GC | 30.5 MB | 32.1 MB | **+1.6** |

(FR goes the other way: 33.1 vs 31.7 MB after GC, GT holds its catalog.)

Heap snapshots after GC (`analyze-snapshot.py`), V8 heap only (Blink `native` excluded):

| category | GT | static | gap | what it is |
|---|---|---|---|---|
| strings | 2.03 MB | 2.74 MB | +0.71 | dictionary strings: EN 278 kB (6,080), **FR 346 kB (5,048)**; GT's EN literals in memory: 55 kB |
| object shapes | 1.90 | 2.20 | +0.30 | maps of 662 dictionary objects with distinct field sets |
| arrays | 3.66 | 3.92 | +0.26 | property/descriptor arrays of the same |
| objects | 5.22 | 5.42 | +0.20 | of which dictionary objects 106 kB (662 roots) |
| code | 11.64 | 11.80 | +0.16 | module bodies building the dictionary literals |
| **Intlayer nodes** | – | 22 kB | | 529 node objects (14 kB) + their props (8 kB) |

662 dictionaries are evaluated on this page (static imports of every loaded chunk), 119 are transformed, 529 strings
rendered. **The retained gap comes from loading (both locales, every imported dictionary), not from rendering**:
nodes and the transform cache are ~2% of it, the non-active locale ~22%. Loading is out of scope here: see the
dynamic study's proposal 3 (default locale inline, other locales lazy).

### 3. The first transform of each dictionary is visible in script time — barely

Method: counters on `globalThis.__intlayerProbe`, patched into the clone's `@intlayer/core` / `react-intlayer` dist
(`instrument-clone.py`, removed afterwards). Median of 3 cold loads.

| route | `useDictionary` calls | `getDictionary` calls (cache hits) | transforms | transform time | nodes |
|---|---|---|---|---|---|
| `/` | 63 | 1,381 (93%) | 93 | 2.5 ms | 284 |
| `/settings/general` | 230 | 1,426 (92%) | 119 | 3.5 ms | 533 |
| `/settings/connections` | 159 | 1,404 (91%) | 125 | 3.3 ms | 543 |
| `/settings/appearance` | 248 | 1,569 (92%) | 133 | 3.1 ms | 486 |
| `/settings/keybindings` | 1,191 | 4,192 (97%) | 117 | 2.9 ms | 400 |

FR is the same within 0.8 ms. Script time on these routes is 290–390 ms: transforms are about 1%.
Locale switch EN→FR on `/settings/general`: 52 transforms, 528 nodes, **1.6–2.1 ms** of a 109–118 ms switch
(19–24 ms of script). Back to EN and FR again: all cache hits.

Most `getDictionary` calls are module-scope accessor getters (`content().x`), nearly all cache hits.

### 4. Hook overhead per call site — negligible

t3code's build already sets `INTLAYER_DICTIONARY_SELECTOR=false`: its `useDictionary` is `useContext` + `useMemo`, no
selector code. 63 to 1,191 calls per render of a route. In the micro-benchmark a re-render of 200 components through
`useDictionary` costs the same as the catalog lookup (1.34–1.38 vs 1.41 ms): nothing to gain from a lighter hook.

## Micro-benchmark

`packages/react-intlayer/benchmark/` (`bun benchmark/runStaticRenderCost.ts`): built with t3code's flags (editor,
analytics and selector off, only translation/insertion plugins), run on Node 26 (V8) with jsdom, `--expose-gc`.
200 components × 12 strings = 2,400 strings, a quarter as JSX children, the rest as attributes (t3code's ratio).
Median of 25 rounds; B = bytes allocated per string (the young generation is large enough that no GC runs during a
measurement).

| variant | first transform | cold mount | warm mount | re-render | first switch | warm switch | retained / string |
|---|---|---|---|---|---|---|---|
| literal (floor) | – | 11.87 ms | 11.10 | 1.25 | – | – | 1,528 B |
| catalog (GT-like) | – | 12.04 | 11.05 | 1.43 | 3.12 | 2.57 | 1,531 B |
| **static, before** | 5.80 ms / 2,171 B | 18.83 | 12.53 | 1.38 | 9.18 | 2.69 | 1,792 B |
| **static, node in place (kept)** | **2.05 / 1,015 B** | **14.45** | 11.59 | 1.34 | **5.47** | 2.70 | 1,800 B |
| plain leaves (proposal 1) | 0.74 / 877 B | 12.89 | 11.54 | 1.33 | 4.03 | 2.63 | 1,608 B |
| flat `translation[locale]` (2+3) | 0.03 / 1 B | 11.98 | 10.76 | 1.32 | 3.00 | 2.38 | 1,540 B |

(The "before" row is from the run before the change, same machine; the others from the run after.)

- Today's cost is entirely the **first transform** per dictionary × locale. Rendering cached nodes is free: warm
  mount and re-render match the literal floor.
- Node in place: cold-mount gap to the floor 5.97 → 2.58 ms, first-switch gap to the catalog 5.64 → 2.35 ms.
- The remaining 877 B/string of the generic transform (`deepTransformNode` child props, key paths) is shared by every
  framework.
- `catalog` is optimistic for GT: its `<T>` is a component per string with `usePrepareT` + `useTranslate` and a hash.

## Prototypes and fixes

### Node built in place (proposal 4c) — kept, no flag

`react-intlayer/src/IntlayerNode.tsx`: a production element is a plain object, so the Fragment the plugin builds for a
string becomes the node itself (value + prototype), instead of a `getOwnPropertyDescriptors` copy. A caller's element
and frozen development elements are still copied. Behavior-preserving, so no flag.

Test: `src/IntlayerNode.production.test.tsx` (production-shaped elements: wrapper reused, value members, extra
members, caller element untouched). `react-intlayer`: 331 tests pass.

Applies as-is to `preact-intlayer` (same spread-and-reprototype pattern, vnodes never frozen): not changed, not measured.
Solid already builds one object per leaf; Vue, Svelte and vanilla build closures per leaf (different design, not studied).

### React #300 on `/settings/connections` — fixed

Cause, found with an unminified production build and a log in React's `finishRenderingHooks`:

```ts
// src/components/settings/EnvironmentsMap.tsx:1292
const COLUMN_TITLES = (): Record<FleetColumn, string> => ({ client: "This device", … });
function FleetScene() { const titles = COLUMN_TITLES(); … }
```

The compiler treated `COLUMN_TITLES` as a component (`/^[A-Z]/`) and injected `useDictionary` into it. The React
Compiler memoizes `COLUMN_TITLES()` in `FleetScene` (no reactive input), so the hook ran on the first render only.
Static mode renders before the environment data arrives, so `FleetScene` re-renders and loses a hook. Dynamic mode
suspends past that point, which hid it.

Fix: `@intlayer/babel/src/extractContent/utils/isComponentFunction.ts`, used in `babelProcessor.ts`. A capitalized
function gets the hook only if it renders JSX or already calls a hook (React's own inference), and is not called
directly (`Name()`) in its file. Otherwise it gets `getIntlayer`, read at call time.
Tests: 4 in `processTsxFile.test.ts` (2 failed before the fix). `@intlayer/babel`: 522 tests pass.
On t3code: 0/14 crashes (EN + FR × 7), LCP = boot logo at 32 ms like GT.

Note for testing: the compiler extraction cache (`.intlayer/cache/compiler`) is invalidated by the Intlayer version,
so a release clears it, but a local dist swap at the same version (9.9.6) does not: clear it by hand.

### Live switch leaves stale text — not fixed

With the repo's module-scope accessor getters (in the clone's dists), `switch-text.ts` still finds 31 / 20 / 20 / 20 /
20 / 25 lines (general, appearance, chat, keybindings, providers, threads). The getters work
(`get "/settings/general"() { return H().dr }`); the readers do not re-render:

- `SettingsSidebarNav` renders `{SETTINGS_SECTION_LABELS[item.to]}`. The React Compiler treats a module value as a
  constant and memoizes that JSX on `item.to` only; the component does not consume the locale. Same for the row titles
  (`settingsSearch.ts` items with `get title()`), read by memoized rows.
- Components declared `memo(function FleetScene() {…})` (or `forwardRef(…)`) are not recognized as components by
  `getComponentName`: they get the non-reactive `getIntlayer` read.

Options, by cost: (a) `getComponentName` should recognize named function expressions and `memo`/`forwardRef`
wrappers (80 such declarations in t3code's `src`). Cheap in code, but their strings would move from the `-module`
dictionary to the component's, so existing translations of those fields must move too; (b) a reader of module-scope content must depend on the locale. GT gets
this from `useMessages()` in each reader; Intlayer would need the compiler to know, across files, which imports carry
module-scope content and to inject a locale dependency where they are read; (c) a remount-on-switch fallback on the
provider, plus the existing build warning for frozen strings.

## Ranked proposals

| # | proposal | gain on t3code | micro-benchmark gain | cost / risk |
|---|---|---|---|---|
| 1 | **#300 classification fix (done)** | LCP geomean −17% (1.20 → ~1.0); no crash | – | low; capitalized non-rendering helpers get `getIntlayer` |
| 2 | **Node in place (done)** | ~0.8 ms per cold load, ~0.8 ms per switch | −65% transform, −53% alloc per string | none (production only; dev unchanged) |
| 3 | Stop carrying non-active locales in static mode (loading, out of scope) | −346 kB heap on an EN settings page, more per extra locale | – | see dynamic study proposal 3 |
| 4 | Live switch: (a) `memo`/`forwardRef` components get the hook, then (b) or (c) | 20–31 stale lines → fewer | – | (a) low; (b) high; (c) loses state |
| 5 | Plain strings + flat read for compiler dictionaries (1–3) | ~1.2 ms per cold load, ~1 ms per switch, ≤140 kB | reaches the floor | high: compiler, optimize and runtime must agree; no editor; `.value` in user code; per framework |
| 6 | Cheaper generic transform (child props, key paths) | <1 ms | up to 877 B/string | medium; shared by every framework |

## Harness results (patched static vs GT)

HARNESS_RESULTS

## Anything in the brief that turned out to be wrong

- LCP +20%: the #300 error page on one route, not a render cost.
- EN heap +12% (3.9 MB): read without a GC; after GC +1.6–1.9 MB, nodes about 22 kB of it.
- "`useDictionary` runs the selector path (check t3code's flag)": t3code sets `INTLAYER_DICTIONARY_SELECTOR=false`.
- "loops over up to 14 plugins": the node plugin is already first, so a plain string stops at the first `canHandle`.
- "GT's French path is `catalog[hash]`": GT's `<T>` is a component with two hooks per string.
- "#300: a hook after an early return or in a branch": it was a capitalized helper memoized by the React Compiler.
- "Stale text: module-scope `getIntlayer` evaluated once at import": the repo now compiles getters; what remains is
  readers that do not re-render.
- Static `dictionary` objects carry only `en` and `fr` (927 of 927), not the 8 other declared locales.

## Also found

- `vp build --mode development` on t3code: `SettingsContentLayout` reads `content.settingsContent` but the bundled
  `chat-settings` dictionary is `{ en: { a: "Route" }, fr: {} }` (TypeError on every settings page), and the dev build
  extracted TanStack Router's fast-refresh anchor (`tsr-fast-refresh-anchor`, from `routes/welcome.tsx`) into a new
  declaration file. Not investigated.

## Files

Intlayer repo:
- `packages/react-intlayer/src/IntlayerNode.tsx` (node in place), `src/IntlayerNode.production.test.tsx` (new)
- `packages/@intlayer/babel/src/extractContent/utils/isComponentFunction.ts` (new), `utils/index.ts`,
  `babelProcessor.ts`, `processTsxFile.test.ts` (+4 tests)
- `packages/react-intlayer/benchmark/` (new): `staticRenderCost.tsx`, `runStaticRenderCost.ts`, `setupDom.ts`,
  `configBuiltStub.ts`

Harness (no existing file changed): `real-world/t3code/render-probe/` (`probe.ts`, `crash.ts`, `crashDebug.ts`).
Results: `results/real-world-t3code-render-probe/`, `results/real-world-t3code-render-patched*`.
