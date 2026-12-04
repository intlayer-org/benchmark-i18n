# Real world: T3 Code web, General Translation vs Intlayer

Compares the production web app of [T3 Code](https://github.com/pingdotgg/t3code) on two checkouts:

- `main`, which uses General Translation (`gt-react`)
- a branch that uses the Intlayer compiler (`vite-intlayer`)

Unlike the mock apps in `apps-benchmark/`, this suite measures a real app (about 2,000 modules, 760 dictionaries). Each checkout's own `t3 serve` serves its build.

English and French (`LOCALES`, default `en,fr`). The Intlayer branch's French dictionaries are generated from GT's own `fr.json`, so both builds ship the same French text; strings GT never translated stay English on both.

## Setup

Two t3code worktrees with dependencies installed:

```bash
git -C ~/Downloads/t3code worktree add ../t3code-gt main
(cd ~/Downloads/t3code-gt && corepack pnpm@12.14.0 install)
```

Paths default to `~/Downloads/t3code-gt` (GT) and `~/Downloads/t3code` (Intlayer). Override them with `T3CODE_GT` and `T3CODE_INTLAYER`.

The t3 server runs its TypeScript directly, so it needs Node ≥ 24. If `node` is older, set `NODE_BIN`.

## French dictionaries for the Intlayer branch

```bash
python3 scripts/gen-intlayer-fr-from-gt.py ~/Downloads/t3code-gt/apps/web ~/Downloads/t3code/apps/web --write
python3 scripts/sync-fr-keys.py ~/Downloads/t3code/apps/web    # before every build: the compiler renames colliding keys
python3 scripts/check-intlayer-fr.py ~/Downloads/t3code/apps/web  # after the build: every dictionary has fr, French is in dist
```

## Run

```bash
cd real-world/t3code
bun run build                           # vp build in both checkouts, records build time
bun run bench:bundle                    # static analysis of both dist/
NODE_BIN=~/.nvm/versions/node/v26.8.2/bin/node bun run bench:runtime
bun run report                          # tables → results/real-world-t3code/report.md
```

- `ITERATIONS` sets the number of cold loads per route (default 7).
- `CPU_THROTTLE` applies a CDP CPU slowdown (default 1).
- `ONLY=gt|intlayer` runs one side.
- `LOCALES=en,fr`, `ROUTES=/a,/b` and `PHASES=cold,nav,switch,text` narrow a run.
- `BUILD_RUNS` repeats `bun run build`, alternating checkouts (median reported). The Intlayer side runs `intlayer build` first: vite-intlayer (9.9.3 to 9.9.6) otherwise rebuilds a rewritten dictionary from its English file alone and drops the other locales.

Results stay local (`results/real-world-t3code/` is git-ignored): the pages render this machine's hostname and the agent accounts it finds.

## What is measured

| File | Measures |
| --- | --- |
| `build.ts` | `vp build` wall time (and `intlayer build`, timed apart). |
| `bundle.ts` | JS/CSS totals (raw, gzip, brotli) and the boot payload (entry, `src/main.tsx` and their static imports). It counts catalog chunks per locale and uses sourcemaps to attribute bytes to the i18n runtime packages and to translation content. |
| `runtime.ts` | Per locale, cold loads per route: heading visible, FCP, LCP, TBT, script time, JS and catalog bytes (total and before the heading), heap. Client-side navigation through the settings sidebar, first visit vs cached. Locale switch English → French → English → French. Visible text of each route diffed between builds, plus lines left untranslated on the French page. Routes that render the error boundary are flagged. |

Servers run side by side on throwaway base dirs, and iterations alternate between them so machine drift hits both sides equally.
