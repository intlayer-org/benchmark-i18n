# T3 Code web — General Translation vs Intlayer (English and French)

## Build

|  | GT | Intlayer | Δ |
| --- | ---: | ---: | ---: |
| `vp build` wall time (median of 3) | 10.7 s | 32.3 s | +202.7% |
| `vp build` + `intlayer build` | 10.7 s | 33.9 s | +218.1% |

Runs: GT 10.7, 14.9, 10.7 s · Intlayer 34.3, 32.3, 31.2 s (+ `intlayer build` 1.6, 1.7, 1.6 s).

## Bundle (static)

Boot = entry + `src/main.tsx` + their static imports. Attribution is on minified, uncompressed bytes.

|  | GT | Intlayer | Δ |
| --- | ---: | ---: | ---: |
| Boot JS (raw) | 5223.3 kB | 5289.3 kB | +1.3% |
| Boot JS (gzip) | 1771.4 kB | 1788.8 kB | +1.0% |
| Boot JS (brotli) | 1515.1 kB | 1525.8 kB | +0.7% |
| Boot files | 220 | 216 | -1.8% |
| i18n runtime in boot (raw) | 114.3 kB | 10.4 kB | -90.9% |
| i18n runtime, lazy chunks (raw) | 2.5 kB | 0.0 kB | -100.0% |
| Translation content inlined in boot JS (raw) | 0.0 kB | 0.3 kB | new |
| English catalog chunks (gzip) | 306.0 kB | 0.0 kB | -100.0% |
| English catalog chunk count | 1 | 0 | -100.0% |
| French catalog chunks (raw) | 822.0 kB | 0.0 kB | -100.0% |
| French catalog chunks (gzip) | 326.1 kB | 0.0 kB | -100.0% |
| French catalog chunk count | 1 | 0 | -100.0% |
| All JS (gzip) | 13176.4 kB | 10077.2 kB | -23.5% |
| All JS minus non-en/fr catalogs (gzip) | 10571.5 kB | 10077.2 kB | -4.7% |
| JS chunks | 1019 | 1003 | -1.6% |

GT's other 8 locales are real translations; Intlayer's are copies of English (only en and fr are filled), so totals are compared without them.

### i18n runtime by package (raw, all chunks)

| Package | GT | Intlayer |
| --- | ---: | ---: |
| `@generaltranslation/react-core` | 23.1 kB | – |
| `gt-i18n` | 22.8 kB | – |
| `@generaltranslation/icu` | 19.5 kB | – |
| `generaltranslation` | 15.8 kB | – |
| `@generaltranslation/format` | 15.6 kB | – |
| `@generaltranslation/api` | 12.1 kB | – |
| `gt-react` | 7.9 kB | – |
| `@intlayer/core` | – | 7.5 kB |
| `react-intlayer` | – | 2.7 kB |
| `@intlayer/types` | – | 0.1 kB |
| `@intlayer/config` | – | 0.1 kB |
| `intlayer` | – | 0.0 kB |

## Runtime

Medians of 7 cold loads per route and locale, alternating builds, CPU throttle ×1, network unthrottled, Apple M1 Pro, Chromium 153.0.8010.12. Servers on 127.0.0.1 (no network latency): byte counts matter more than load times for remote users.

### EN: geometric mean over 16 routes

|  | GT | Intlayer | Δ |
| --- | ---: | ---: | ---: |
| Heading visible | 636 ms | 632 ms | -0.6% |
| FCP | 32 ms | 32 ms | +0.7% |
| LCP | 324 ms | 390 ms | +20.2% |
| Total blocking time | 182 ms | 169 ms | -7.3% |
| Script time | 360 ms | 351 ms | -2.4% |
| JS downloaded before heading | 3344.5 kB | 3426.2 kB | +2.4% |
| Catalog bytes before heading | 0.0 kB | 0.0 kB | 0.0% |
| JS transferred (heading + 500 ms) | 3344.7 kB | 3426.4 kB | +2.4% |
| Catalog bytes transferred | 0.0 kB | 0.0 kB | 0.0% |
| Catalog requests | 0 | 0 | 0.0% |
| JS requests | 332 | 327 | -1.5% |
| JS heap | 32.7 MB | 36.6 MB | +12.0% |

### EN: per route

| Route | Heading GT | Heading Intlayer | Δ | JS before heading GT | Intlayer | Δ | Catalog GT | Catalog Intlayer |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` | 748 ms | 762 ms | +1.8% | 3292.3 kB | 3373.4 kB | +2.5% | 0.0 kB | 0.0 kB |
| `/settings/general` | 645 ms | 605 ms | -6.2% | 3325.4 kB | 3406.2 kB | +2.4% | 0.0 kB | 0.0 kB |
| `/settings/appearance` | 693 ms | 701 ms | +1.2% | 3587.9 kB | 3669.2 kB | +2.3% | 0.0 kB | 0.0 kB |
| `/settings/chat` | 595 ms | 648 ms | +8.9% | 3325.1 kB | 3406.0 kB | +2.4% | 0.0 kB | 0.0 kB |
| `/settings/diffs` | 635 ms | 599 ms | -5.6% | 3325.1 kB | 3406.0 kB | +2.4% | 0.0 kB | 0.0 kB |
| `/settings/keybindings` | 644 ms | 609 ms | -5.4% | 3340.8 kB | 3421.6 kB | +2.4% | 0.0 kB | 0.0 kB |
| `/settings/providers` | 657 ms | 620 ms | -5.6% | 3418.8 kB | 3509.3 kB | +2.6% | 0.0 kB | 0.0 kB |
| `/settings/threads` | 652 ms | 671 ms | +3.0% | 3325.1 kB | 3406.0 kB | +2.4% | 0.0 kB | 0.0 kB |
| `/settings/worktrees` | 626 ms | 607 ms | -3.0% | 3328.4 kB | 3409.2 kB | +2.4% | 0.0 kB | 0.0 kB |
| `/settings/connections` | 601 ms | 618 ms | +2.7% | 3410.8 kB | 3501.5 kB | +2.7% | 0.0 kB | 0.0 kB |
| `/settings/access` | 627 ms | 639 ms | +1.9% | 3410.8 kB | 3501.5 kB | +2.7% | 0.0 kB | 0.0 kB |
| `/settings/voice` | 649 ms | 615 ms | -5.3% | 3359.0 kB | 3440.9 kB | +2.4% | 0.0 kB | 0.0 kB |
| `/settings/archived` | 603 ms | 622 ms | +3.3% | 3328.6 kB | 3409.8 kB | +2.4% | 0.0 kB | 0.0 kB |
| `/settings/about` | 613 ms | 603 ms | -1.6% | 3325.1 kB | 3406.0 kB | +2.4% | 0.0 kB | 0.0 kB |
| `/workflows` | 587 ms | 590 ms | +0.5% | 3205.3 kB | 3277.0 kB | +2.2% | 0.0 kB | 0.0 kB |
| `/usage` | 615 ms | 624 ms | +1.4% | 3220.7 kB | 3293.4 kB | +2.3% | 0.0 kB | 0.0 kB |

### EN: client-side navigation (settings sidebar)

|  | GT | Intlayer | Δ |
| --- | ---: | ---: | ---: |
| First visit (lazy chunks load) | 38 ms | 38 ms | -0.1% |
| Revisit (cached) | 35 ms | 31 ms | -12.3% |
| Revisit p90 | 39 ms | 38 ms | -3.6% |
| Navigations where the sidebar unmounted | 0 / 64 | 0 / 64 | – |

### FR: geometric mean over 16 routes

|  | GT | Intlayer | Δ |
| --- | ---: | ---: | ---: |
| Heading visible | 643 ms | 633 ms | -1.6% |
| FCP | 32 ms | 32 ms | +0.7% |
| LCP | 397 ms | 479 ms | +20.6% |
| Total blocking time | 181 ms | 171 ms | -5.3% |
| Script time | 366 ms | 351 ms | -4.2% |
| JS downloaded before heading | 3641.9 kB | 3426.2 kB | -5.9% |
| Catalog bytes before heading | 297.3 kB | 0.0 kB | -100.0% |
| JS transferred (heading + 500 ms) | 3642.1 kB | 3426.4 kB | -5.9% |
| Catalog bytes transferred | 297.3 kB | 0.0 kB | -100.0% |
| Catalog requests | 1 | 0 | -100.0% |
| JS requests | 333 | 327 | -1.8% |
| JS heap | 38.8 MB | 34.7 MB | -10.7% |

### FR: per route

| Route | Heading GT | Heading Intlayer | Δ | JS before heading GT | Intlayer | Δ | Catalog GT | Catalog Intlayer |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` | 686 ms | 645 ms | -6.0% | 3589.6 kB | 3373.4 kB | -6.0% | 297.3 kB | 0.0 kB |
| `/settings/general` | 627 ms | 613 ms | -2.3% | 3622.7 kB | 3406.2 kB | -6.0% | 297.3 kB | 0.0 kB |
| `/settings/appearance` | 696 ms | 714 ms | +2.5% | 3885.2 kB | 3669.2 kB | -5.6% | 297.3 kB | 0.0 kB |
| `/settings/chat` | 633 ms | 596 ms | -5.8% | 3622.4 kB | 3406.0 kB | -6.0% | 297.3 kB | 0.0 kB |
| `/settings/diffs` | 618 ms | 614 ms | -0.7% | 3622.4 kB | 3406.0 kB | -6.0% | 297.3 kB | 0.0 kB |
| `/settings/keybindings` | 639 ms | 653 ms | +2.2% | 3638.1 kB | 3421.6 kB | -5.9% | 297.3 kB | 0.0 kB |
| `/settings/providers` | 603 ms | 616 ms | +2.2% | 3716.1 kB | 3509.3 kB | -5.6% | 297.3 kB | 0.0 kB |
| `/settings/threads` | 683 ms | 670 ms | -2.0% | 3622.4 kB | 3406.0 kB | -6.0% | 297.3 kB | 0.0 kB |
| `/settings/worktrees` | 652 ms | 648 ms | -0.6% | 3625.7 kB | 3409.2 kB | -6.0% | 297.3 kB | 0.0 kB |
| `/settings/connections` | 619 ms | 615 ms | -0.6% | 3708.1 kB | 3501.5 kB | -5.6% | 297.3 kB | 0.0 kB |
| `/settings/access` | 617 ms | 690 ms | +11.9% | 3708.0 kB | 3501.5 kB | -5.6% | 297.3 kB | 0.0 kB |
| `/settings/voice` | 661 ms | 650 ms | -1.5% | 3656.3 kB | 3440.9 kB | -5.9% | 297.3 kB | 0.0 kB |
| `/settings/archived` | 659 ms | 604 ms | -8.3% | 3625.9 kB | 3409.8 kB | -6.0% | 297.3 kB | 0.0 kB |
| `/settings/about` | 667 ms | 604 ms | -9.5% | 3622.4 kB | 3406.0 kB | -6.0% | 297.3 kB | 0.0 kB |
| `/workflows` | 585 ms | 614 ms | +5.0% | 3502.6 kB | 3277.0 kB | -6.4% | 297.3 kB | 0.0 kB |
| `/usage` | 661 ms | 594 ms | -10.1% | 3518.0 kB | 3293.4 kB | -6.4% | 297.3 kB | 0.0 kB |

### FR: client-side navigation (settings sidebar)

|  | GT | Intlayer | Δ |
| --- | ---: | ---: | ---: |
| First visit (lazy chunks load) | 40 ms | 34 ms | -13.5% |
| Revisit (cached) | 34 ms | 32 ms | -4.9% |
| Revisit p90 | 37 ms | 37 ms | +0.4% |
| Navigations where the sidebar unmounted | 0 / 64 | 0 / 64 | – |

### Broken routes

- **intlayer** en `/settings/connections` cold load rendered the error boundary in 7/7 runs

- **intlayer** fr `/settings/connections` cold load rendered the error boundary in 5/7 runs

## Locale switch (Settings → General → Language)

Median of 7 runs, each in a fresh context: English → French (catalog not cached), → English, → French again.

|  | GT | Intlayer | Δ |
| --- | ---: | ---: | ---: |
| English → French, first time | 149 ms | 124 ms | -16.7% |
| Bytes fetched by that switch | 297.3 kB | 0.0 kB | -100.0% |
| French → English | 110 ms | 109 ms | -1.0% |
| English → French, cached | 114 ms | 108 ms | -5.0% |

## Content (EN): visible text of each page

Lines of visible text, and the share of GT's lines Intlayer renders identically.

| Route | GT lines | Intlayer lines | Same text |
| --- | ---: | ---: | ---: |
| `/` | 14 | 14 | 100.0% |
| `/settings/general` | 65 | 64 | 98.5% |
| `/settings/appearance` | 87 | 87 | 100.0% |
| `/settings/chat` | 59 | 59 | 100.0% |
| `/settings/diffs` | 51 | 51 | 100.0% |
| `/settings/keybindings` | 545 | 545 | 100.0% |
| `/settings/providers` | 112 | 112 | 100.0% |
| `/settings/threads` | 97 | 97 | 97.9% |
| `/settings/worktrees` | 59 | 59 | 100.0% |
| `/settings/connections` | 49 | 49 | 100.0% |
| `/settings/access` | 48 | 48 | 97.9% |
| `/settings/voice` | 68 | 68 | 100.0% |
| `/settings/archived` | 41 | 41 | 100.0% |
| `/settings/about` | 52 | 52 | 100.0% |
| `/workflows` | 8 | 8 | 100.0% |
| `/usage` | 34 | 34 | 88.2% |

## Content (FR): visible text of each page

Untranslated = a line with words that is identical on the English page of the same build (brand names, "Code", "Worktrees" count too).

| Route | GT lines | Intlayer lines | Same text | Untranslated GT | Untranslated Intlayer |
| --- | ---: | ---: | ---: | ---: | ---: |
| `/` | 14 | 14 | 78.6% | 3 | 4 |
| `/settings/general` | 65 | 64 | 95.4% | 9 | 10 |
| `/settings/appearance` | 87 | 87 | 86.2% | 21 | 31 |
| `/settings/chat` | 59 | 59 | 86.4% | 8 | 14 |
| `/settings/diffs` | 51 | 51 | 84.3% | 9 | 15 |
| `/settings/keybindings` | 545 | 637 | 96.1% | 94 | 114 |
| `/settings/providers` | 112 | 112 | 83.0% | 29 | 44 |
| `/settings/threads` | 97 | 97 | 70.1% | 11 | 28 |
| `/settings/worktrees` | 59 | 59 | 83.1% | 9 | 18 |
| `/settings/connections` | 49 | 49 | 95.9% | 9 | 9 |
| `/settings/access` | 48 | 48 | 93.8% | 11 | 12 |
| `/settings/voice` | 68 | 68 | 89.7% | 9 | 15 |
| `/settings/archived` | 41 | 41 | 92.7% | 7 | 9 |
| `/settings/about` | 52 | 52 | 90.4% | 10 | 14 |
| `/workflows` | 8 | 8 | 87.5% | 2 | 3 |
| `/usage` | 34 | 34 | 70.6% | 8 | 12 |
