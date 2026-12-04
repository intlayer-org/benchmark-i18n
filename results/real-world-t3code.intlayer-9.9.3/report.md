# T3 Code web — General Translation vs Intlayer (English and French)

## Build

|  | GT | Intlayer | Δ |
| --- | ---: | ---: | ---: |
| `vp build` wall time (median of 3) | 16.3 s | 52.1 s | +218.7% |
| `vp build` + `intlayer build` | 16.3 s | 56.3 s | +244.2% |

Runs: GT 19.7, 14.6, 16.3 s · Intlayer 52.1, 56.0, 41.0 s (+ `intlayer build` 4.2, 4.3, 3.5 s).

## Bundle (static)

Boot = entry + `src/main.tsx` + their static imports. Attribution is on minified, uncompressed bytes.

|  | GT | Intlayer | Δ |
| --- | ---: | ---: | ---: |
| Boot JS (raw) | 5223.3 kB | 5350.4 kB | +2.4% |
| Boot JS (gzip) | 1771.4 kB | 1783.8 kB | +0.7% |
| Boot JS (brotli) | 1515.1 kB | 1518.8 kB | +0.2% |
| Boot files | 220 | 216 | -1.8% |
| i18n runtime in boot (raw) | 114.3 kB | 13.5 kB | -88.2% |
| i18n runtime, lazy chunks (raw) | 2.5 kB | 0.0 kB | -100.0% |
| Translation content inlined in boot JS (raw) | 0.0 kB | 132.6 kB | new |
| English catalog chunks (gzip) | 306.0 kB | 124.4 kB | -59.4% |
| English catalog chunk count | 1 | 122 | +12100.0% |
| French catalog chunks (raw) | 822.0 kB | 391.9 kB | -52.3% |
| French catalog chunks (gzip) | 326.1 kB | 140.8 kB | -56.8% |
| French catalog chunk count | 1 | 122 | +12100.0% |
| All JS (gzip) | 13176.4 kB | 11249.5 kB | -14.6% |
| All JS minus non-en/fr catalogs (gzip) | 10571.5 kB | 10253.9 kB | -3.0% |
| JS chunks | 1019 | 2223 | +118.2% |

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
| `@intlayer/core` | – | 10.1 kB |
| `gt-react` | 7.9 kB | – |
| `react-intlayer` | – | 3.1 kB |
| `@intlayer/types` | – | 0.1 kB |
| `@intlayer/config` | – | 0.1 kB |
| `intlayer` | – | 0.0 kB |

## Runtime

Medians of 7 cold loads per route and locale, alternating builds, CPU throttle ×1, network unthrottled, Apple M1 Pro, Chromium 153.0.8010.12. Servers on 127.0.0.1 (no network latency): byte counts matter more than load times for remote users.

### EN: geometric mean over 16 routes

|  | GT | Intlayer | Δ |
| --- | ---: | ---: | ---: |
| Heading visible | 669 ms | 785 ms | +17.3% |
| FCP | 33 ms | 24 ms | -27.8% |
| LCP | 339 ms | 352 ms | +3.7% |
| Total blocking time | 189 ms | 225 ms | +19.3% |
| Script time | 370 ms | 426 ms | +14.9% |
| JS downloaded before heading | 3344.5 kB | 3464.6 kB | +3.6% |
| Catalog bytes before heading | 0.0 kB | 93.8 kB | +9383272285.9% |
| JS transferred (heading + 500 ms) | 3344.7 kB | 3465.2 kB | +3.6% |
| Catalog bytes transferred | 0.0 kB | 94.3 kB | +9426378528.1% |
| Catalog requests | 0 | 67 | +6700790971.4% |
| JS requests | 332 | 394 | +18.7% |
| JS heap | 32.8 MB | 35.9 MB | +9.6% |

### EN: per route

| Route | Heading GT | Heading Intlayer | Δ | JS before heading GT | Intlayer | Δ | Catalog GT | Catalog Intlayer |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` | 762 ms | 1079 ms | +41.6% | 3292.3 kB | 3412.3 kB | +3.6% | 0.0 kB | 88.8 kB |
| `/settings/general` | 713 ms | 774 ms | +8.5% | 3325.4 kB | 3445.2 kB | +3.6% | 0.0 kB | 94.6 kB |
| `/settings/appearance` | 756 ms | 822 ms | +8.8% | 3587.9 kB | 3708.0 kB | +3.3% | 0.0 kB | 97.1 kB |
| `/settings/chat` | 666 ms | 806 ms | +20.9% | 3325.1 kB | 3444.9 kB | +3.6% | 0.0 kB | 94.6 kB |
| `/settings/diffs` | 628 ms | 810 ms | +29.0% | 3325.1 kB | 3444.9 kB | +3.6% | 0.0 kB | 94.6 kB |
| `/settings/keybindings` | 643 ms | 833 ms | +29.5% | 3340.8 kB | 3460.9 kB | +3.6% | 0.0 kB | 95.8 kB |
| `/settings/providers` | 613 ms | 864 ms | +40.8% | 3418.8 kB | 3548.8 kB | +3.8% | 0.0 kB | 102.7 kB |
| `/settings/threads` | 682 ms | 756 ms | +10.9% | 3325.1 kB | 3444.9 kB | +3.6% | 0.0 kB | 94.6 kB |
| `/settings/worktrees` | 706 ms | 722 ms | +2.3% | 3328.4 kB | 3449.2 kB | +3.6% | 0.0 kB | 95.6 kB |
| `/settings/connections` | 659 ms | 743 ms | +12.8% | 3410.8 kB | 3537.3 kB | +3.7% | 0.0 kB | 101.4 kB |
| `/settings/access` | 637 ms | 771 ms | +21.0% | 3410.8 kB | 3537.3 kB | +3.7% | 0.0 kB | 101.4 kB |
| `/settings/voice` | 673 ms | 763 ms | +13.3% | 3359.0 kB | 3478.4 kB | +3.6% | 0.0 kB | 97.9 kB |
| `/settings/archived` | 685 ms | 730 ms | +6.5% | 3328.6 kB | 3449.7 kB | +3.6% | 0.0 kB | 95.5 kB |
| `/settings/about` | 639 ms | 723 ms | +13.2% | 3325.1 kB | 3444.9 kB | +3.6% | 0.0 kB | 94.6 kB |
| `/workflows` | 658 ms | 707 ms | +7.3% | 3205.3 kB | 3314.4 kB | +3.4% | 0.0 kB | 80.8 kB |
| `/usage` | 607 ms | 722 ms | +18.9% | 3220.7 kB | 3330.1 kB | +3.4% | 0.0 kB | 81.4 kB |

### EN: client-side navigation (settings sidebar)

|  | GT | Intlayer | Δ |
| --- | ---: | ---: | ---: |
| First visit (lazy chunks load) | 34 ms | 48 ms | +41.0% |
| Revisit (cached) | 32 ms | 34 ms | +8.0% |
| Revisit p90 | 36 ms | 43 ms | +20.8% |
| Navigations where the sidebar unmounted | 0 / 64 | 0 / 64 | – |

### FR: geometric mean over 16 routes

|  | GT | Intlayer | Δ |
| --- | ---: | ---: | ---: |
| Heading visible | 679 ms | 777 ms | +14.4% |
| FCP | 33 ms | 25 ms | -24.0% |
| LCP | 417 ms | 435 ms | +4.3% |
| Total blocking time | 185 ms | 222 ms | +19.7% |
| Script time | 373 ms | 427 ms | +14.4% |
| JS downloaded before heading | 3641.9 kB | 3474.5 kB | -4.6% |
| Catalog bytes before heading | 297.3 kB | 103.7 kB | -65.1% |
| JS transferred (heading + 500 ms) | 3642.1 kB | 3475.1 kB | -4.6% |
| Catalog bytes transferred | 297.3 kB | 104.1 kB | -65.0% |
| Catalog requests | 1 | 67 | +6600.8% |
| JS requests | 333 | 394 | +18.3% |
| JS heap | 38.4 MB | 37.0 MB | -3.7% |

### FR: per route

| Route | Heading GT | Heading Intlayer | Δ | JS before heading GT | Intlayer | Δ | Catalog GT | Catalog Intlayer |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` | 742 ms | 1012 ms | +36.4% | 3589.6 kB | 3421.4 kB | -4.7% | 297.3 kB | 97.9 kB |
| `/settings/general` | 654 ms | 748 ms | +14.4% | 3622.7 kB | 3455.1 kB | -4.6% | 297.3 kB | 104.6 kB |
| `/settings/appearance` | 721 ms | 797 ms | +10.5% | 3885.2 kB | 3718.3 kB | -4.3% | 297.3 kB | 107.4 kB |
| `/settings/chat` | 664 ms | 758 ms | +14.2% | 3622.4 kB | 3454.8 kB | -4.6% | 297.3 kB | 104.6 kB |
| `/settings/diffs` | 644 ms | 728 ms | +13.1% | 3622.4 kB | 3454.8 kB | -4.6% | 297.3 kB | 104.6 kB |
| `/settings/keybindings` | 655 ms | 742 ms | +13.3% | 3638.1 kB | 3471.0 kB | -4.6% | 297.3 kB | 105.9 kB |
| `/settings/providers` | 661 ms | 758 ms | +14.7% | 3716.1 kB | 3559.7 kB | -4.2% | 297.3 kB | 113.6 kB |
| `/settings/threads` | 803 ms | 826 ms | +2.9% | 3622.4 kB | 3454.8 kB | -4.6% | 297.3 kB | 104.6 kB |
| `/settings/worktrees` | 736 ms | 724 ms | -1.6% | 3625.7 kB | 3459.2 kB | -4.6% | 297.3 kB | 105.6 kB |
| `/settings/connections` | 661 ms | 867 ms | +31.3% | 3708.1 kB | 3548.2 kB | -4.3% | 297.3 kB | 112.3 kB |
| `/settings/access` | 636 ms | 735 ms | +15.5% | 3708.0 kB | 3548.2 kB | -4.3% | 297.3 kB | 112.3 kB |
| `/settings/voice` | 695 ms | 733 ms | +5.6% | 3656.3 kB | 3488.8 kB | -4.6% | 297.3 kB | 108.2 kB |
| `/settings/archived` | 689 ms | 847 ms | +22.9% | 3625.9 kB | 3459.6 kB | -4.6% | 297.3 kB | 105.5 kB |
| `/settings/about` | 676 ms | 775 ms | +14.8% | 3622.4 kB | 3454.8 kB | -4.6% | 297.3 kB | 104.6 kB |
| `/workflows` | 623 ms | 678 ms | +8.9% | 3502.6 kB | 3322.5 kB | -5.1% | 297.3 kB | 89.0 kB |
| `/usage` | 632 ms | 761 ms | +20.4% | 3518.0 kB | 3338.4 kB | -5.1% | 297.3 kB | 89.7 kB |

### FR: client-side navigation (settings sidebar)

|  | GT | Intlayer | Δ |
| --- | ---: | ---: | ---: |
| First visit (lazy chunks load) | 33 ms | 46 ms | +38.4% |
| Revisit (cached) | 33 ms | 32 ms | -0.8% |
| Revisit p90 | 36 ms | 42 ms | +17.2% |
| Navigations where the sidebar unmounted | 0 / 64 | 0 / 64 | – |

## Locale switch (Settings → General → Language)

Median of 7 runs, each in a fresh context: English → French (catalog not cached), → English, → French again.

|  | GT | Intlayer | Δ |
| --- | ---: | ---: | ---: |
| English → French, first time | 147 ms | 135 ms | -8.2% |
| Bytes fetched by that switch | 297.3 kB | 25.5 kB | -91.4% |
| French → English | 88 ms | 133 ms | +50.3% |
| English → French, cached | 110 ms | 132 ms | +19.5% |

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
| `/usage` | 34 | 34 | 97.1% |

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
| `/usage` | 34 | 34 | 76.5% | 8 | 12 |
