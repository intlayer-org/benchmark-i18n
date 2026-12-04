# T3 Code web — General Translation vs Intlayer (English)

## Build

|  | GT | Intlayer | Δ |
| --- | ---: | ---: | ---: |
| `vp build` wall time | 14.3 s | 320.5 s | +2141.3% |

## Bundle

Boot = entry + `src/main.tsx` + their static imports. Attribution is on minified, uncompressed bytes.

|  | GT | Intlayer | Δ |
| --- | ---: | ---: | ---: |
| Boot JS (raw) | 5223.3 kB | 5411.0 kB | +3.6% |
| Boot JS (gzip) | 1771.4 kB | 1802.4 kB | +1.7% |
| Boot JS (brotli) | 1515.1 kB | 1532.6 kB | +1.2% |
| Boot files | 220 | 216 | -1.8% |
| All JS (raw) | 45566.6 kB | 43038.3 kB | -5.5% |
| All JS (gzip) | 13176.4 kB | 11564.9 kB | -12.2% |
| All JS minus other-locale catalogs (gzip) | 10245.4 kB | 10215.3 kB | -0.3% |
| JS chunks | 1019 | 1513 | +48.5% |
| i18n runtime in boot | 114.3 kB | 44.3 kB | -61.2% |
| i18n runtime, lazy chunks | 2.5 kB | 0.0 kB | -100.0% |
| English catalog chunks emitted (gzip) | 306.0 kB | 149.9 kB | -51.0% |
| English catalog chunk count | 1 | 51 | +5000.0% |
| Other-locale catalog chunks emitted (gzip) | 2931.0 kB | 1349.6 kB | -54.0% |
| Translation content in boot (raw) | 0.0 kB | 129.3 kB | – |

GT renders English from source and never fetches its `en` catalog; Intlayer fetches English dictionaries per component. See the runtime JS-transferred rows for what actually downloads.

### i18n runtime by package (raw, all chunks)

| Package | GT | Intlayer |
| --- | ---: | ---: |
| `@generaltranslation/icu` | 19.5 kB | 19.7 kB |
| `gt-i18n` | 22.8 kB | 4.7 kB |
| `@generaltranslation/react-core` | 23.1 kB | – |
| `generaltranslation` | 15.8 kB | 4.1 kB |
| `@generaltranslation/format` | 15.6 kB | 2.3 kB |
| `@generaltranslation/api` | 12.1 kB | – |
| `@intlayer/core` | – | 10.1 kB |
| `gt-react` | 7.9 kB | – |
| `react-intlayer` | – | 3.1 kB |
| `@intlayer/types` | – | 0.1 kB |
| `@intlayer/config` | – | 0.1 kB |
| `intlayer` | – | 0.0 kB |

## Runtime

Medians of 7 cold loads per route, CPU throttle ×1, Apple M1 Pro, Chromium 153.0.8010.12.

### Cold load `/`

|  | GT | Intlayer | Δ |
| --- | ---: | ---: | ---: |
| Heading visible | 828.0 ms | 1307.4 ms | +57.9% |
| LCP | 836.0 ms | 1036.0 ms | +23.9% |
| Total blocking time | 212.0 ms | 228.0 ms | +7.5% |
| Script time | 396.6 ms | 433.4 ms | +9.3% |
| JS transferred | 2177.6 kB | 2304.9 kB | +5.8% |
| JS requests | 247 | 247 | 0.0% |
| JS heap | 30.9 MB | 34.0 MB | +10.1% |

### Cold load `/settings/general`

|  | GT | Intlayer | Δ |
| --- | ---: | ---: | ---: |
| Heading visible | 918.6 ms | 915.0 ms | -0.4% |
| LCP | 996.0 ms | 1008.0 ms | +1.2% |
| Total blocking time | 256.0 ms | 255.0 ms | -0.4% |
| Script time | 438.8 ms | 448.0 ms | +2.1% |
| JS transferred | 2177.6 kB | 2304.9 kB | +5.8% |
| JS requests | 247 | 247 | 0.0% |
| JS heap | 31.9 MB | 35.8 MB | +12.3% |

### Cold load `/settings/appearance`

|  | GT | Intlayer | Δ |
| --- | ---: | ---: | ---: |
| Heading visible | 927.9 ms | 968.2 ms | +4.3% |
| LCP | 1016.0 ms | 1056.0 ms | +3.9% |
| Total blocking time | 335.0 ms | 317.0 ms | -5.4% |
| Script time | 517.3 ms | 520.5 ms | +0.6% |
| JS transferred | 2177.6 kB | 2304.9 kB | +5.8% |
| JS requests | 247 | 247 | 0.0% |
| JS heap | 36.7 MB | 38.6 MB | +5.3% |

### Cold load `/settings/chat`

|  | GT | Intlayer | Δ |
| --- | ---: | ---: | ---: |
| Heading visible | 926.8 ms | 869.0 ms | -6.2% |
| LCP | 1024.0 ms | 976.0 ms | -4.7% |
| Total blocking time | 270.0 ms | 253.0 ms | -6.3% |
| Script time | 448.2 ms | 447.2 ms | -0.2% |
| JS transferred | 2177.6 kB | 2304.9 kB | +5.8% |
| JS requests | 247 | 247 | 0.0% |
| JS heap | 31.8 MB | 34.6 MB | +8.8% |

### Cold load `/settings/keybindings`

|  | GT | Intlayer | Δ |
| --- | ---: | ---: | ---: |
| Heading visible | 913.7 ms | 897.3 ms | -1.8% |
| LCP | 40.0 ms | 40.0 ms | 0.0% |
| Total blocking time | 266.0 ms | 256.0 ms | -3.8% |
| Script time | 581.8 ms | 534.0 ms | -8.2% |
| JS transferred | 2177.6 kB | 2304.9 kB | +5.8% |
| JS requests | 247 | 247 | 0.0% |
| JS heap | 42.7 MB | 43.9 MB | +2.9% |

### Cold load `/settings/providers`

|  | GT | Intlayer | Δ |
| --- | ---: | ---: | ---: |
| Heading visible | 955.5 ms | 982.7 ms | +2.8% |
| LCP | 1108.0 ms | 1088.0 ms | -1.8% |
| Total blocking time | 286.0 ms | 285.0 ms | -0.3% |
| Script time | 493.2 ms | 498.9 ms | +1.2% |
| JS transferred | 2177.6 kB | 2304.9 kB | +5.8% |
| JS requests | 247 | 247 | 0.0% |
| JS heap | 33.1 MB | 43.3 MB | +31.1% |

### Cold load `/settings/about`

|  | GT | Intlayer | Δ |
| --- | ---: | ---: | ---: |
| Heading visible | 908.9 ms | 881.3 ms | -3.0% |
| LCP | 992.0 ms | 956.0 ms | -3.6% |
| Total blocking time | 254.0 ms | 248.0 ms | -2.4% |
| Script time | 434.1 ms | 441.5 ms | +1.7% |
| JS transferred | 2177.6 kB | 2304.9 kB | +5.8% |
| JS requests | 247 | 247 | 0.0% |
| JS heap | 30.9 MB | 34.0 MB | +10.0% |

### Client-side navigation (settings sidebar)

|  | GT | Intlayer | Δ |
| --- | ---: | ---: | ---: |
| First visit (lazy chunks load) | 47.0 ms | 58.1 ms | +23.6% |
| Revisit (cached) | 39.6 ms | 39.1 ms | -1.1% |
| Revisit p90 | 43.7 ms | 50.1 ms | +14.6% |
| Navigations where the sidebar unmounted | 0 / 64 | 0 / 64 | – |

### Broken routes

- **intlayer** `/settings/threads` navigation: evaluate: Error: /settings/threads rendered the error boundary (excluded from navigation timings)

## Content consistency (visible English text of the page)

| Route | GT lines | Intlayer lines | Match | Only in GT | Only in Intlayer |
| --- | ---: | ---: | ---: | ---: | ---: |
| `/` | 14 | 14 | 92.9% | `Setting up a-pineau-xv063.` | `Setting upa-pineau-xv063.` |
| `/settings/general` | 65 | 64 | 98.5% | `System default follows your browser or O` |  |
| `/settings/appearance` | 87 | 83 | 94.3% | `to fix the flaky test in`<br>`surface.test.ts`<br>`and align the header with` | `to fix the flaky test in[surface.test.ts` |
| `/settings/chat` | 59 | 59 | 100.0% |  |  |
| `/settings/keybindings` | 545 | 545 | 100.0% |  |  |
| `/settings/providers` | 117 | 117 | 99.1% | `Authenticated as am.32w9h6@rkmxt.73x` | `Authenticated asam.32w9h6@rkmxt.73x` |
| `/settings/about` | 52 | 52 | 100.0% |  |  |
