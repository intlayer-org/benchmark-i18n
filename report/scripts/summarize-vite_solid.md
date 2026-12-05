# Vite + Solid — i18n Benchmark Results

_Generated: 2026-12-05_

## Metric Legend

| Column | What it measures |
| :--- | :--- |
| **Lib size (gz)** | Gzip bytes of the minified i18n library via an empty-component build |
| **Page JS avg (gz)** | Average gzip JS bundle per page across all locales |
| **Locale leak %** | % of JS bundle containing strings from locales the user is NOT using |
| **Page leak %** | % of JS bundle containing strings from pages the user is NOT on |
| **Comp avg (gz)** | Average gzip size of individual components compiled in isolation |
| **E2E reactivity** | Median wall-clock time from locale `<select>` change to `html[lang]` DOM update (ms); `×n` = relative to the base app in the same CI job |
| **React Profiler** | Sum of React `actualDuration` during locale-switch re-renders (ms) |
| **Page load** | Median `PerformanceNavigationTiming.duration` — full page load time (ms); `×n` = relative to the base app in the same CI job |
| **Hydration avg** | Custom perf-mark delta for React hydration phase (ms); — = not instrumented |

> **Status icons:** ✅ all data · 🔶 partial · ⬜ missing · ❌ error  
> **⚠ INVALID** = test ran but all measured values were zero (missing instrumentation or broken test)

## Libraries

- [base](#base)
- [i18next](#i18next)
- [intlayer](#intlayer)
- [paraglide-js](#paraglide-js)
- [primitives-i18n](#primitives-i18n)
- [tolgee](#tolgee)

## base

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| — | 0.0 KB | 0.0 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 21.2 KB | 0.0% | 0.0% | 0.8 KB | 0.6 ms | — | 9.5 ms | 2.4 ms |
| Dynamic | ✅ | 21.2 KB | 0.0% | 0.0% | 0.8 KB | 0.6 ms | — | 9.5 ms | 2.4 ms |
| Scoped Static | ✅ | 21.2 KB | 0.0% | 0.0% | 0.8 KB | 0.6 ms | — | 9.5 ms | 2.4 ms |
| Scoped Dynamic | ✅ | 21.2 KB | 0.0% | 0.0% | 0.8 KB | 0.6 ms | — | 9.5 ms | 2.4 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 22.0 KB | 0.0% | 0.0% |
| `/en/about` | 21.3 KB | 0.0% | 0.0% |
| `/en/blog` | 21.0 KB | 0.0% | 0.0% |
| `/en/careers` | 21.4 KB | 0.0% | 0.0% |
| `/en/contact` | 20.7 KB | 0.0% | 0.0% |
| `/en/faq` | 21.2 KB | 0.0% | 0.0% |
| `/en/pricing` | 20.9 KB | 0.0% | 0.0% |
| `/en/products` | 20.8 KB | 0.0% | 0.0% |
| `/en/settings` | 21.9 KB | 0.0% | 0.0% |
| `/en/team` | 20.9 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 22.0 KB | 0.0% | 0.0% |
| `/fr/about` | 21.3 KB | 0.0% | 0.0% |
| `/fr/blog` | 21.0 KB | 0.0% | 0.0% |
| `/fr/careers` | 21.4 KB | 0.0% | 0.0% |
| `/fr/contact` | 20.7 KB | 0.0% | 0.0% |
| `/fr/faq` | 21.2 KB | 0.0% | 0.0% |
| `/fr/pricing` | 20.9 KB | 0.0% | 0.0% |
| `/fr/products` | 20.8 KB | 0.0% | 0.0% |
| `/fr/settings` | 21.9 KB | 0.0% | 0.0% |
| `/fr/team` | 20.9 KB | 0.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-solid-base-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 0.6 ms | 0.5 ms | 1.1 ms | 0.0 ms |
| `fr` | 0.6 ms | 0.5 ms | 1.0 ms | 0.0 ms |

</details>

<details>
<summary><strong>Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 9.6 ms | 2.5 ms | 1.2 ms |
| `fr` | 9.4 ms | 2.3 ms | 1.2 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 22.0 KB | 0.0% | 0.0% |
| `/en/about` | 21.3 KB | 0.0% | 0.0% |
| `/en/blog` | 21.0 KB | 0.0% | 0.0% |
| `/en/careers` | 21.4 KB | 0.0% | 0.0% |
| `/en/contact` | 20.7 KB | 0.0% | 0.0% |
| `/en/faq` | 21.2 KB | 0.0% | 0.0% |
| `/en/pricing` | 20.9 KB | 0.0% | 0.0% |
| `/en/products` | 20.8 KB | 0.0% | 0.0% |
| `/en/settings` | 21.9 KB | 0.0% | 0.0% |
| `/en/team` | 20.9 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 22.0 KB | 0.0% | 0.0% |
| `/fr/about` | 21.3 KB | 0.0% | 0.0% |
| `/fr/blog` | 21.0 KB | 0.0% | 0.0% |
| `/fr/careers` | 21.4 KB | 0.0% | 0.0% |
| `/fr/contact` | 20.7 KB | 0.0% | 0.0% |
| `/fr/faq` | 21.2 KB | 0.0% | 0.0% |
| `/fr/pricing` | 20.9 KB | 0.0% | 0.0% |
| `/fr/products` | 20.8 KB | 0.0% | 0.0% |
| `/fr/settings` | 21.9 KB | 0.0% | 0.0% |
| `/fr/team` | 20.9 KB | 0.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-solid-base-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 0.6 ms | 0.5 ms | 1.1 ms | 0.0 ms |
| `fr` | 0.6 ms | 0.5 ms | 1.0 ms | 0.0 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 9.6 ms | 2.5 ms | 1.2 ms |
| `fr` | 9.4 ms | 2.3 ms | 1.2 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 22.0 KB | 0.0% | 0.0% |
| `/en/about` | 21.3 KB | 0.0% | 0.0% |
| `/en/blog` | 21.0 KB | 0.0% | 0.0% |
| `/en/careers` | 21.4 KB | 0.0% | 0.0% |
| `/en/contact` | 20.7 KB | 0.0% | 0.0% |
| `/en/faq` | 21.2 KB | 0.0% | 0.0% |
| `/en/pricing` | 20.9 KB | 0.0% | 0.0% |
| `/en/products` | 20.8 KB | 0.0% | 0.0% |
| `/en/settings` | 21.9 KB | 0.0% | 0.0% |
| `/en/team` | 20.9 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 22.0 KB | 0.0% | 0.0% |
| `/fr/about` | 21.3 KB | 0.0% | 0.0% |
| `/fr/blog` | 21.0 KB | 0.0% | 0.0% |
| `/fr/careers` | 21.4 KB | 0.0% | 0.0% |
| `/fr/contact` | 20.7 KB | 0.0% | 0.0% |
| `/fr/faq` | 21.2 KB | 0.0% | 0.0% |
| `/fr/pricing` | 20.9 KB | 0.0% | 0.0% |
| `/fr/products` | 20.8 KB | 0.0% | 0.0% |
| `/fr/settings` | 21.9 KB | 0.0% | 0.0% |
| `/fr/team` | 20.9 KB | 0.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-solid-base-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 0.6 ms | 0.5 ms | 1.1 ms | 0.0 ms |
| `fr` | 0.6 ms | 0.5 ms | 1.0 ms | 0.0 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 9.6 ms | 2.5 ms | 1.2 ms |
| `fr` | 9.4 ms | 2.3 ms | 1.2 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 22.0 KB | 0.0% | 0.0% |
| `/en/about` | 21.3 KB | 0.0% | 0.0% |
| `/en/blog` | 21.0 KB | 0.0% | 0.0% |
| `/en/careers` | 21.4 KB | 0.0% | 0.0% |
| `/en/contact` | 20.7 KB | 0.0% | 0.0% |
| `/en/faq` | 21.2 KB | 0.0% | 0.0% |
| `/en/pricing` | 20.9 KB | 0.0% | 0.0% |
| `/en/products` | 20.8 KB | 0.0% | 0.0% |
| `/en/settings` | 21.9 KB | 0.0% | 0.0% |
| `/en/team` | 20.9 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 22.0 KB | 0.0% | 0.0% |
| `/fr/about` | 21.3 KB | 0.0% | 0.0% |
| `/fr/blog` | 21.0 KB | 0.0% | 0.0% |
| `/fr/careers` | 21.4 KB | 0.0% | 0.0% |
| `/fr/contact` | 20.7 KB | 0.0% | 0.0% |
| `/fr/faq` | 21.2 KB | 0.0% | 0.0% |
| `/fr/pricing` | 20.9 KB | 0.0% | 0.0% |
| `/fr/products` | 20.8 KB | 0.0% | 0.0% |
| `/fr/settings` | 21.9 KB | 0.0% | 0.0% |
| `/fr/team` | 20.9 KB | 0.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-solid-base-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 0.6 ms | 0.5 ms | 1.1 ms | 0.0 ms |
| `fr` | 0.6 ms | 0.5 ms | 1.0 ms | 0.0 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 9.6 ms | 2.5 ms | 1.2 ms |
| `fr` | 9.4 ms | 2.3 ms | 1.2 ms |

</details>

---

## i18next

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 27.2.11 | 17.5 KB | 60.9 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 96.5 KB | 50.0% | 90.0% | 79.0 KB | 0.6 ms | — | 12.2 ms | 3.7 ms |
| Dynamic | 🔶 | 46.5 KB | 23.1% | 90.0% | 25.3 KB | — | — | — | — |
| Scoped Static | 🔶 | 61.3 KB | 50.0% | 60.3% | 23.3 KB | — | — | — | — |
| Scoped Dynamic | 🔶 | 40.3 KB | 0.0% | 0.0% | 18.2 KB | — | — | — | — |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 96.8 KB | 53.8% | 81.8% |
| `/en/about` | 96.2 KB | 53.8% | 88.6% |
| `/en/blog` | 96.1 KB | 53.8% | 85.2% |
| `/en/careers` | 96.7 KB | 53.8% | 87.5% |
| `/en/contact` | 96.5 KB | 53.8% | 98.9% |
| `/en/faq` | 96.0 KB | 53.8% | 88.6% |
| `/en/pricing` | 96.5 KB | 53.8% | 95.5% |
| `/en/products` | 96.2 KB | 53.8% | 90.9% |
| `/en/settings` | 97.9 KB | 53.8% | 94.3% |
| `/en/team` | 96.1 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 96.8 KB | 46.2% | 83.5% |
| `/fr/about` | 96.2 KB | 46.2% | 86.4% |
| `/fr/blog` | 96.1 KB | 46.2% | 87.4% |
| `/fr/careers` | 96.7 KB | 46.2% | 87.4% |
| `/fr/contact` | 96.5 KB | 46.2% | 99.0% |
| `/fr/faq` | 96.0 KB | 46.2% | 90.3% |
| `/fr/pricing` | 96.5 KB | 46.2% | 91.3% |
| `/fr/products` | 96.2 KB | 46.2% | 90.3% |
| `/fr/settings` | 97.9 KB | 46.2% | 94.2% |
| `/fr/team` | 96.1 KB | 46.2% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-solid-i18next-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 0.6 ms | 0.4 ms | 1.3 ms | 0.0 ms |
| `fr` | 0.5 ms | 0.4 ms | 0.9 ms | 0.0 ms |

</details>

<details>
<summary><strong>Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 12.2 ms | 3.8 ms | 1.9 ms |
| `fr` | 12.1 ms | 3.6 ms | 1.7 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 43.5 KB | 0.0% | 81.8% |
| `/en/about` | 42.9 KB | 0.0% | 88.6% |
| `/en/blog` | 42.8 KB | 0.0% | 85.2% |
| `/en/careers` | 43.4 KB | 0.0% | 87.5% |
| `/en/contact` | 43.2 KB | 0.0% | 98.9% |
| `/en/faq` | 42.7 KB | 0.0% | 88.6% |
| `/en/pricing` | 43.2 KB | 0.0% | 95.5% |
| `/en/products` | 42.9 KB | 0.0% | 90.9% |
| `/en/settings` | 44.6 KB | 0.0% | 94.3% |
| `/en/team` | 42.8 KB | 0.0% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 50.1 KB | 46.2% | 83.5% |
| `/fr/about` | 49.5 KB | 46.2% | 86.4% |
| `/fr/blog` | 49.4 KB | 46.2% | 87.4% |
| `/fr/careers` | 50.0 KB | 46.2% | 87.4% |
| `/fr/contact` | 49.8 KB | 46.2% | 99.0% |
| `/fr/faq` | 49.3 KB | 46.2% | 90.3% |
| `/fr/pricing` | 49.8 KB | 46.2% | 91.3% |
| `/fr/products` | 49.5 KB | 46.2% | 90.3% |
| `/fr/settings` | 51.2 KB | 46.2% | 94.2% |
| `/fr/team` | 49.4 KB | 46.2% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-solid-i18next-dynamic/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 56.8 KB | 51.3% | 0.0% |
| `/en/about` | 66.5 KB | 54.0% | 61.5% |
| `/en/blog` | 61.9 KB | 50.8% | 55.2% |
| `/en/careers` | 62.6 KB | 52.4% | 59.3% |
| `/en/contact` | 58.5 KB | 51.2% | 94.1% |
| `/en/faq` | 64.8 KB | 50.8% | 61.5% |
| `/en/pricing` | 59.8 KB | 55.8% | 80.0% |
| `/en/products` | 60.7 KB | 52.6% | 66.7% |
| `/en/settings` | 61.0 KB | 52.0% | 76.2% |
| `/en/team` | 60.8 KB | 50.8% | 61.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 56.8 KB | 48.7% | 0.0% |
| `/fr/about` | 66.5 KB | 46.0% | 54.8% |
| `/fr/blog` | 61.9 KB | 49.2% | 56.7% |
| `/fr/careers` | 62.6 KB | 47.6% | 56.7% |
| `/fr/contact` | 58.5 KB | 48.8% | 94.4% |
| `/fr/faq` | 64.8 KB | 49.2% | 63.0% |
| `/fr/pricing` | 59.8 KB | 44.2% | 65.4% |
| `/fr/products` | 60.7 KB | 47.4% | 63.0% |
| `/fr/settings` | 61.0 KB | 48.0% | 73.9% |
| `/fr/team` | 60.8 KB | 49.2% | 63.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-solid-i18next-scoped-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 41.4 KB | 0.0% | 0.0% |
| `/en/about` | 40.3 KB | 0.0% | 0.0% |
| `/en/blog` | 39.8 KB | 0.0% | 0.0% |
| `/en/careers` | 40.4 KB | 0.0% | 0.0% |
| `/en/contact` | 39.7 KB | 0.0% | 0.0% |
| `/en/faq` | 39.9 KB | 0.0% | 0.0% |
| `/en/pricing` | 39.9 KB | 0.0% | 0.0% |
| `/en/products` | 39.7 KB | 0.0% | 0.0% |
| `/en/settings` | 41.3 KB | 0.0% | 0.0% |
| `/en/team` | 39.7 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 41.6 KB | 0.0% | 0.0% |
| `/fr/about` | 40.4 KB | 0.0% | 0.0% |
| `/fr/blog` | 39.9 KB | 0.0% | 0.0% |
| `/fr/careers` | 40.5 KB | 0.0% | 0.0% |
| `/fr/contact` | 39.9 KB | 0.0% | 0.0% |
| `/fr/faq` | 39.8 KB | 0.0% | 0.0% |
| `/fr/pricing` | 40.1 KB | 0.0% | 0.0% |
| `/fr/products` | 39.8 KB | 0.0% | 0.0% |
| `/fr/settings` | 41.5 KB | 0.0% | 0.0% |
| `/fr/team` | 39.8 KB | 0.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-solid-i18next-scoped-dynamic/bundle/rollup-visualizer.html)

</details>

---

## intlayer

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 9.10.0 | 4.5 KB | 12.3 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 36.4 KB | 50.0% | 0.0% | 7.0 KB | 1.2 ms | — | 10.6 ms | 3.4 ms |
| Dynamic | ✅ | 30.4 KB | 0.0% | 0.0% | 9.1 KB | 5.3 ms | — | 9.3 ms | 3.1 ms |
| Scoped Static | ↳ Static | 36.4 KB | 50.0% | 0.0% | 7.0 KB | 1.2 ms | — | 10.6 ms | 3.4 ms |
| Scoped Dynamic | ↳ Dynamic | 30.4 KB | 0.0% | 0.0% | 9.1 KB | 5.3 ms | — | 9.3 ms | 3.1 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 47.5 KB | 50.0% | 0.0% |
| `/en/about` | 40.9 KB | 57.1% | 0.0% |
| `/en/blog` | 35.2 KB | 50.0% | 0.0% |
| `/en/careers` | 35.9 KB | 51.7% | 0.0% |
| `/en/contact` | 31.0 KB | 55.6% | 0.0% |
| `/en/faq` | 38.7 KB | 50.0% | 0.0% |
| `/en/pricing` | 32.3 KB | 65.0% | 0.0% |
| `/en/products` | 33.5 KB | 54.5% | 0.0% |
| `/en/settings` | 34.4 KB | 55.6% | 0.0% |
| `/en/team` | 34.0 KB | 50.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 47.5 KB | 50.0% | 0.0% |
| `/fr/about` | 40.9 KB | 42.9% | 0.0% |
| `/fr/blog` | 35.2 KB | 50.0% | 0.0% |
| `/fr/careers` | 35.9 KB | 48.3% | 0.0% |
| `/fr/contact` | 31.0 KB | 44.4% | 0.0% |
| `/fr/faq` | 38.7 KB | 50.0% | 0.0% |
| `/fr/pricing` | 32.3 KB | 35.0% | 0.0% |
| `/fr/products` | 33.5 KB | 45.5% | 0.0% |
| `/fr/settings` | 34.4 KB | 44.4% | 0.0% |
| `/fr/team` | 34.0 KB | 50.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-solid-intlayer-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 1.6 ms | 0.9 ms | 4.1 ms | 0.0 ms |
| `fr` | 0.9 ms | 0.7 ms | 1.4 ms | 0.0 ms |

</details>

<details>
<summary><strong>Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 11.3 ms | 3.6 ms | 1.3 ms |
| `fr` | 9.9 ms | 3.1 ms | 1.2 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 30.9 KB | 0.0% | 0.0% |
| `/en/about` | 30.1 KB | 0.0% | 0.0% |
| `/en/blog` | 29.8 KB | 0.0% | 0.0% |
| `/en/careers` | 30.7 KB | 0.0% | 0.0% |
| `/en/contact` | 29.5 KB | 0.0% | 0.0% |
| `/en/faq` | 29.9 KB | 0.0% | 0.0% |
| `/en/pricing` | 29.7 KB | 0.0% | 0.0% |
| `/en/products` | 29.6 KB | 0.0% | 0.0% |
| `/en/settings` | 32.5 KB | 0.0% | 0.0% |
| `/en/team` | 29.6 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 31.4 KB | 0.0% | 0.0% |
| `/fr/about` | 30.4 KB | 0.0% | 0.0% |
| `/fr/blog` | 29.9 KB | 0.0% | 0.0% |
| `/fr/careers` | 30.9 KB | 0.0% | 0.0% |
| `/fr/contact` | 29.7 KB | 0.0% | 0.0% |
| `/fr/faq` | 30.2 KB | 0.0% | 0.0% |
| `/fr/pricing` | 29.9 KB | 0.0% | 0.0% |
| `/fr/products` | 29.8 KB | 0.0% | 0.0% |
| `/fr/settings` | 32.7 KB | 0.0% | 0.0% |
| `/fr/team` | 29.8 KB | 0.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-solid-intlayer-dynamic/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 4.7 ms | 3.7 ms | 6.4 ms | 0.0 ms |
| `fr` | 5.9 ms | 4.5 ms | 8.6 ms | 0.0 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 9.7 ms | 3.2 ms | 1.2 ms |
| `fr` | 8.8 ms | 3.1 ms | 1.4 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 47.5 KB | 50.0% | 0.0% |
| `/en/about` | 40.9 KB | 57.1% | 0.0% |
| `/en/blog` | 35.2 KB | 50.0% | 0.0% |
| `/en/careers` | 35.9 KB | 51.7% | 0.0% |
| `/en/contact` | 31.0 KB | 55.6% | 0.0% |
| `/en/faq` | 38.7 KB | 50.0% | 0.0% |
| `/en/pricing` | 32.3 KB | 65.0% | 0.0% |
| `/en/products` | 33.5 KB | 54.5% | 0.0% |
| `/en/settings` | 34.4 KB | 55.6% | 0.0% |
| `/en/team` | 34.0 KB | 50.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 47.5 KB | 50.0% | 0.0% |
| `/fr/about` | 40.9 KB | 42.9% | 0.0% |
| `/fr/blog` | 35.2 KB | 50.0% | 0.0% |
| `/fr/careers` | 35.9 KB | 48.3% | 0.0% |
| `/fr/contact` | 31.0 KB | 44.4% | 0.0% |
| `/fr/faq` | 38.7 KB | 50.0% | 0.0% |
| `/fr/pricing` | 32.3 KB | 35.0% | 0.0% |
| `/fr/products` | 33.5 KB | 45.5% | 0.0% |
| `/fr/settings` | 34.4 KB | 44.4% | 0.0% |
| `/fr/team` | 34.0 KB | 50.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-solid-intlayer-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 1.6 ms | 0.9 ms | 4.1 ms | 0.0 ms |
| `fr` | 0.9 ms | 0.7 ms | 1.4 ms | 0.0 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 11.3 ms | 3.6 ms | 1.3 ms |
| `fr` | 9.9 ms | 3.1 ms | 1.2 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 30.9 KB | 0.0% | 0.0% |
| `/en/about` | 30.1 KB | 0.0% | 0.0% |
| `/en/blog` | 29.8 KB | 0.0% | 0.0% |
| `/en/careers` | 30.7 KB | 0.0% | 0.0% |
| `/en/contact` | 29.5 KB | 0.0% | 0.0% |
| `/en/faq` | 29.9 KB | 0.0% | 0.0% |
| `/en/pricing` | 29.7 KB | 0.0% | 0.0% |
| `/en/products` | 29.6 KB | 0.0% | 0.0% |
| `/en/settings` | 32.5 KB | 0.0% | 0.0% |
| `/en/team` | 29.6 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 31.4 KB | 0.0% | 0.0% |
| `/fr/about` | 30.4 KB | 0.0% | 0.0% |
| `/fr/blog` | 29.9 KB | 0.0% | 0.0% |
| `/fr/careers` | 30.9 KB | 0.0% | 0.0% |
| `/fr/contact` | 29.7 KB | 0.0% | 0.0% |
| `/fr/faq` | 30.2 KB | 0.0% | 0.0% |
| `/fr/pricing` | 29.9 KB | 0.0% | 0.0% |
| `/fr/products` | 29.8 KB | 0.0% | 0.0% |
| `/fr/settings` | 32.7 KB | 0.0% | 0.0% |
| `/fr/team` | 29.8 KB | 0.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-solid-intlayer-dynamic/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 4.7 ms | 3.7 ms | 6.4 ms | 0.0 ms |
| `fr` | 5.9 ms | 4.5 ms | 8.6 ms | 0.0 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 9.7 ms | 3.2 ms | 1.2 ms |
| `fr` | 8.8 ms | 3.1 ms | 1.4 ms |

</details>

---

## paraglide-js

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 3.5.0 | 1.7 KB | 4.0 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 41.1 KB | 50.0% | 8.9% | 6.6 KB | 0.7 ms | — | 13.4 ms | 5.8 ms |
| Dynamic | ↳ Static | 41.1 KB | 50.0% | 8.9% | 6.6 KB | 0.7 ms | — | 13.4 ms | 5.8 ms |
| Scoped Static | ↳ Static | 41.1 KB | 50.0% | 8.9% | 6.6 KB | 0.7 ms | — | 13.4 ms | 5.8 ms |
| Scoped Dynamic | ↳ Static | 41.1 KB | 50.0% | 8.9% | 6.6 KB | 0.7 ms | — | 13.4 ms | 5.8 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 44.4 KB | 51.5% | 0.0% |
| `/en/about` | 37.9 KB | 58.3% | 0.0% |
| `/en/blog` | 33.2 KB | 50.0% | 0.0% |
| `/en/careers` | 34.2 KB | 53.8% | 0.0% |
| `/en/contact` | 29.4 KB | 50.0% | 0.0% |
| `/en/faq` | 105.1 KB | 53.9% | 88.6% |
| `/en/pricing` | 30.8 KB | 66.7% | 0.0% |
| `/en/products` | 31.7 KB | 55.0% | 0.0% |
| `/en/settings` | 32.8 KB | 53.8% | 0.0% |
| `/en/team` | 31.9 KB | 50.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 44.4 KB | 48.5% | 0.0% |
| `/fr/about` | 37.9 KB | 41.7% | 0.0% |
| `/fr/blog` | 33.2 KB | 50.0% | 0.0% |
| `/fr/careers` | 34.2 KB | 46.2% | 0.0% |
| `/fr/contact` | 29.4 KB | 50.0% | 0.0% |
| `/fr/faq` | 105.1 KB | 46.1% | 90.3% |
| `/fr/pricing` | 30.8 KB | 33.3% | 0.0% |
| `/fr/products` | 31.7 KB | 45.0% | 0.0% |
| `/fr/settings` | 32.8 KB | 46.2% | 0.0% |
| `/fr/team` | 31.9 KB | 50.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-solid-paraglide-js-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 0.7 ms | 0.5 ms | 1.5 ms | 0.0 ms |
| `fr` | 0.7 ms | 0.5 ms | 1.1 ms | 0.0 ms |

</details>

<details>
<summary><strong>Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 14.0 ms | 6.1 ms | 2.9 ms |
| `fr` | 12.7 ms | 5.5 ms | 2.7 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 44.4 KB | 51.5% | 0.0% |
| `/en/about` | 37.9 KB | 58.3% | 0.0% |
| `/en/blog` | 33.2 KB | 50.0% | 0.0% |
| `/en/careers` | 34.2 KB | 53.8% | 0.0% |
| `/en/contact` | 29.4 KB | 50.0% | 0.0% |
| `/en/faq` | 105.1 KB | 53.9% | 88.6% |
| `/en/pricing` | 30.8 KB | 66.7% | 0.0% |
| `/en/products` | 31.7 KB | 55.0% | 0.0% |
| `/en/settings` | 32.8 KB | 53.8% | 0.0% |
| `/en/team` | 31.9 KB | 50.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 44.4 KB | 48.5% | 0.0% |
| `/fr/about` | 37.9 KB | 41.7% | 0.0% |
| `/fr/blog` | 33.2 KB | 50.0% | 0.0% |
| `/fr/careers` | 34.2 KB | 46.2% | 0.0% |
| `/fr/contact` | 29.4 KB | 50.0% | 0.0% |
| `/fr/faq` | 105.1 KB | 46.1% | 90.3% |
| `/fr/pricing` | 30.8 KB | 33.3% | 0.0% |
| `/fr/products` | 31.7 KB | 45.0% | 0.0% |
| `/fr/settings` | 32.8 KB | 46.2% | 0.0% |
| `/fr/team` | 31.9 KB | 50.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-solid-paraglide-js-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 0.7 ms | 0.5 ms | 1.5 ms | 0.0 ms |
| `fr` | 0.7 ms | 0.5 ms | 1.1 ms | 0.0 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 14.0 ms | 6.1 ms | 2.9 ms |
| `fr` | 12.7 ms | 5.5 ms | 2.7 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 44.4 KB | 51.5% | 0.0% |
| `/en/about` | 37.9 KB | 58.3% | 0.0% |
| `/en/blog` | 33.2 KB | 50.0% | 0.0% |
| `/en/careers` | 34.2 KB | 53.8% | 0.0% |
| `/en/contact` | 29.4 KB | 50.0% | 0.0% |
| `/en/faq` | 105.1 KB | 53.9% | 88.6% |
| `/en/pricing` | 30.8 KB | 66.7% | 0.0% |
| `/en/products` | 31.7 KB | 55.0% | 0.0% |
| `/en/settings` | 32.8 KB | 53.8% | 0.0% |
| `/en/team` | 31.9 KB | 50.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 44.4 KB | 48.5% | 0.0% |
| `/fr/about` | 37.9 KB | 41.7% | 0.0% |
| `/fr/blog` | 33.2 KB | 50.0% | 0.0% |
| `/fr/careers` | 34.2 KB | 46.2% | 0.0% |
| `/fr/contact` | 29.4 KB | 50.0% | 0.0% |
| `/fr/faq` | 105.1 KB | 46.1% | 90.3% |
| `/fr/pricing` | 30.8 KB | 33.3% | 0.0% |
| `/fr/products` | 31.7 KB | 45.0% | 0.0% |
| `/fr/settings` | 32.8 KB | 46.2% | 0.0% |
| `/fr/team` | 31.9 KB | 50.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-solid-paraglide-js-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 0.7 ms | 0.5 ms | 1.5 ms | 0.0 ms |
| `fr` | 0.7 ms | 0.5 ms | 1.1 ms | 0.0 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 14.0 ms | 6.1 ms | 2.9 ms |
| `fr` | 12.7 ms | 5.5 ms | 2.7 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 44.4 KB | 51.5% | 0.0% |
| `/en/about` | 37.9 KB | 58.3% | 0.0% |
| `/en/blog` | 33.2 KB | 50.0% | 0.0% |
| `/en/careers` | 34.2 KB | 53.8% | 0.0% |
| `/en/contact` | 29.4 KB | 50.0% | 0.0% |
| `/en/faq` | 105.1 KB | 53.9% | 88.6% |
| `/en/pricing` | 30.8 KB | 66.7% | 0.0% |
| `/en/products` | 31.7 KB | 55.0% | 0.0% |
| `/en/settings` | 32.8 KB | 53.8% | 0.0% |
| `/en/team` | 31.9 KB | 50.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 44.4 KB | 48.5% | 0.0% |
| `/fr/about` | 37.9 KB | 41.7% | 0.0% |
| `/fr/blog` | 33.2 KB | 50.0% | 0.0% |
| `/fr/careers` | 34.2 KB | 46.2% | 0.0% |
| `/fr/contact` | 29.4 KB | 50.0% | 0.0% |
| `/fr/faq` | 105.1 KB | 46.1% | 90.3% |
| `/fr/pricing` | 30.8 KB | 33.3% | 0.0% |
| `/fr/products` | 31.7 KB | 45.0% | 0.0% |
| `/fr/settings` | 32.8 KB | 46.2% | 0.0% |
| `/fr/team` | 31.9 KB | 50.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-solid-paraglide-js-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 0.7 ms | 0.5 ms | 1.5 ms | 0.0 ms |
| `fr` | 0.7 ms | 0.5 ms | 1.1 ms | 0.0 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 14.0 ms | 6.1 ms | 2.9 ms |
| `fr` | 12.7 ms | 5.5 ms | 2.7 ms |

</details>

---

## primitives-i18n

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 2.2.1 | 0.6 KB | 1.2 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 80.8 KB | 50.0% | 90.0% | 62.1 KB | 0.8 ms | — | 11.6 ms | 4.0 ms |
| Dynamic | ↳ Static | 80.8 KB | 50.0% | 90.0% | 62.1 KB | 0.8 ms | — | 11.6 ms | 4.0 ms |
| Scoped Static | ↳ Static | 80.8 KB | 50.0% | 90.0% | 62.1 KB | 0.8 ms | — | 11.6 ms | 4.0 ms |
| Scoped Dynamic | ↳ Static | 80.8 KB | 50.0% | 90.0% | 62.1 KB | 0.8 ms | — | 11.6 ms | 4.0 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 81.1 KB | 53.9% | 81.8% |
| `/en/about` | 80.6 KB | 53.9% | 88.6% |
| `/en/blog` | 80.4 KB | 53.9% | 85.2% |
| `/en/careers` | 81.0 KB | 53.9% | 87.5% |
| `/en/contact` | 80.8 KB | 53.9% | 98.9% |
| `/en/faq` | 80.3 KB | 53.9% | 88.6% |
| `/en/pricing` | 80.7 KB | 53.9% | 95.5% |
| `/en/products` | 80.4 KB | 53.9% | 90.9% |
| `/en/settings` | 82.2 KB | 53.9% | 94.3% |
| `/en/team` | 80.4 KB | 53.9% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 81.1 KB | 46.1% | 83.5% |
| `/fr/about` | 80.6 KB | 46.1% | 86.4% |
| `/fr/blog` | 80.4 KB | 46.1% | 87.4% |
| `/fr/careers` | 81.0 KB | 46.1% | 87.4% |
| `/fr/contact` | 80.8 KB | 46.1% | 99.0% |
| `/fr/faq` | 80.3 KB | 46.1% | 90.3% |
| `/fr/pricing` | 80.7 KB | 46.1% | 91.3% |
| `/fr/products` | 80.4 KB | 46.1% | 90.3% |
| `/fr/settings` | 82.2 KB | 46.1% | 94.2% |
| `/fr/team` | 80.4 KB | 46.1% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-solid-primitives-i18n-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 0.8 ms | 0.6 ms | 1.5 ms | 0.0 ms |
| `fr` | 0.7 ms | 0.6 ms | 1.1 ms | 0.0 ms |

</details>

<details>
<summary><strong>Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 12.0 ms | 4.2 ms | 1.3 ms |
| `fr` | 11.3 ms | 3.8 ms | 1.3 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 81.1 KB | 53.9% | 81.8% |
| `/en/about` | 80.6 KB | 53.9% | 88.6% |
| `/en/blog` | 80.4 KB | 53.9% | 85.2% |
| `/en/careers` | 81.0 KB | 53.9% | 87.5% |
| `/en/contact` | 80.8 KB | 53.9% | 98.9% |
| `/en/faq` | 80.3 KB | 53.9% | 88.6% |
| `/en/pricing` | 80.7 KB | 53.9% | 95.5% |
| `/en/products` | 80.4 KB | 53.9% | 90.9% |
| `/en/settings` | 82.2 KB | 53.9% | 94.3% |
| `/en/team` | 80.4 KB | 53.9% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 81.1 KB | 46.1% | 83.5% |
| `/fr/about` | 80.6 KB | 46.1% | 86.4% |
| `/fr/blog` | 80.4 KB | 46.1% | 87.4% |
| `/fr/careers` | 81.0 KB | 46.1% | 87.4% |
| `/fr/contact` | 80.8 KB | 46.1% | 99.0% |
| `/fr/faq` | 80.3 KB | 46.1% | 90.3% |
| `/fr/pricing` | 80.7 KB | 46.1% | 91.3% |
| `/fr/products` | 80.4 KB | 46.1% | 90.3% |
| `/fr/settings` | 82.2 KB | 46.1% | 94.2% |
| `/fr/team` | 80.4 KB | 46.1% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-solid-primitives-i18n-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 0.8 ms | 0.6 ms | 1.5 ms | 0.0 ms |
| `fr` | 0.7 ms | 0.6 ms | 1.1 ms | 0.0 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 12.0 ms | 4.2 ms | 1.3 ms |
| `fr` | 11.3 ms | 3.8 ms | 1.3 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 81.1 KB | 53.9% | 81.8% |
| `/en/about` | 80.6 KB | 53.9% | 88.6% |
| `/en/blog` | 80.4 KB | 53.9% | 85.2% |
| `/en/careers` | 81.0 KB | 53.9% | 87.5% |
| `/en/contact` | 80.8 KB | 53.9% | 98.9% |
| `/en/faq` | 80.3 KB | 53.9% | 88.6% |
| `/en/pricing` | 80.7 KB | 53.9% | 95.5% |
| `/en/products` | 80.4 KB | 53.9% | 90.9% |
| `/en/settings` | 82.2 KB | 53.9% | 94.3% |
| `/en/team` | 80.4 KB | 53.9% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 81.1 KB | 46.1% | 83.5% |
| `/fr/about` | 80.6 KB | 46.1% | 86.4% |
| `/fr/blog` | 80.4 KB | 46.1% | 87.4% |
| `/fr/careers` | 81.0 KB | 46.1% | 87.4% |
| `/fr/contact` | 80.8 KB | 46.1% | 99.0% |
| `/fr/faq` | 80.3 KB | 46.1% | 90.3% |
| `/fr/pricing` | 80.7 KB | 46.1% | 91.3% |
| `/fr/products` | 80.4 KB | 46.1% | 90.3% |
| `/fr/settings` | 82.2 KB | 46.1% | 94.2% |
| `/fr/team` | 80.4 KB | 46.1% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-solid-primitives-i18n-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 0.8 ms | 0.6 ms | 1.5 ms | 0.0 ms |
| `fr` | 0.7 ms | 0.6 ms | 1.1 ms | 0.0 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 12.0 ms | 4.2 ms | 1.3 ms |
| `fr` | 11.3 ms | 3.8 ms | 1.3 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 81.1 KB | 53.9% | 81.8% |
| `/en/about` | 80.6 KB | 53.9% | 88.6% |
| `/en/blog` | 80.4 KB | 53.9% | 85.2% |
| `/en/careers` | 81.0 KB | 53.9% | 87.5% |
| `/en/contact` | 80.8 KB | 53.9% | 98.9% |
| `/en/faq` | 80.3 KB | 53.9% | 88.6% |
| `/en/pricing` | 80.7 KB | 53.9% | 95.5% |
| `/en/products` | 80.4 KB | 53.9% | 90.9% |
| `/en/settings` | 82.2 KB | 53.9% | 94.3% |
| `/en/team` | 80.4 KB | 53.9% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 81.1 KB | 46.1% | 83.5% |
| `/fr/about` | 80.6 KB | 46.1% | 86.4% |
| `/fr/blog` | 80.4 KB | 46.1% | 87.4% |
| `/fr/careers` | 81.0 KB | 46.1% | 87.4% |
| `/fr/contact` | 80.8 KB | 46.1% | 99.0% |
| `/fr/faq` | 80.3 KB | 46.1% | 90.3% |
| `/fr/pricing` | 80.7 KB | 46.1% | 91.3% |
| `/fr/products` | 80.4 KB | 46.1% | 90.3% |
| `/fr/settings` | 82.2 KB | 46.1% | 94.2% |
| `/fr/team` | 80.4 KB | 46.1% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-solid-primitives-i18n-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 0.8 ms | 0.6 ms | 1.5 ms | 0.0 ms |
| `fr` | 0.7 ms | 0.6 ms | 1.1 ms | 0.0 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 12.0 ms | 4.2 ms | 1.3 ms |
| `fr` | 11.3 ms | 3.8 ms | 1.3 ms |

</details>

---

## tolgee

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 7.4.0 | 12.6 KB | 39.9 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 92.3 KB | 50.0% | 90.0% | 75.0 KB | 0.6 ms | — | 12.8 ms | 5.6 ms |
| Dynamic | 🔶 | 38.1 KB | 0.0% | 90.0% | 20.1 KB | — | — | — | — |
| Scoped Static | ↳ Static | 92.3 KB | 50.0% | 90.0% | 75.0 KB | 0.6 ms | — | 12.8 ms | 5.6 ms |
| Scoped Dynamic | ↳ Dynamic | 38.1 KB | 0.0% | 90.0% | 20.1 KB | — | — | — | — |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 92.6 KB | 53.8% | 81.8% |
| `/en/about` | 92.0 KB | 53.8% | 88.6% |
| `/en/blog` | 91.9 KB | 53.8% | 85.2% |
| `/en/careers` | 92.5 KB | 53.8% | 87.5% |
| `/en/contact` | 92.3 KB | 53.8% | 98.9% |
| `/en/faq` | 91.8 KB | 53.8% | 88.6% |
| `/en/pricing` | 92.3 KB | 53.8% | 95.5% |
| `/en/products` | 92.0 KB | 53.8% | 90.9% |
| `/en/settings` | 93.7 KB | 53.8% | 94.3% |
| `/en/team` | 91.9 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 92.6 KB | 46.2% | 83.5% |
| `/fr/about` | 92.0 KB | 46.2% | 86.4% |
| `/fr/blog` | 91.9 KB | 46.2% | 87.4% |
| `/fr/careers` | 92.5 KB | 46.2% | 87.4% |
| `/fr/contact` | 92.3 KB | 46.2% | 99.0% |
| `/fr/faq` | 91.8 KB | 46.2% | 90.3% |
| `/fr/pricing` | 92.3 KB | 46.2% | 91.3% |
| `/fr/products` | 92.0 KB | 46.2% | 90.3% |
| `/fr/settings` | 93.7 KB | 46.2% | 94.2% |
| `/fr/team` | 91.9 KB | 46.2% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-solid-tolgee-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 0.6 ms | 0.4 ms | 1.1 ms | 0.0 ms |
| `fr` | 0.6 ms | 0.5 ms | 0.9 ms | 0.0 ms |

</details>

<details>
<summary><strong>Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 12.5 ms | 5.5 ms | 1.3 ms |
| `fr` | 13.1 ms | 5.6 ms | 1.3 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 38.4 KB | 0.0% | 81.8% |
| `/en/about` | 37.8 KB | 0.0% | 88.6% |
| `/en/blog` | 37.7 KB | 0.0% | 85.2% |
| `/en/careers` | 38.4 KB | 0.0% | 87.5% |
| `/en/contact` | 38.1 KB | 0.0% | 98.9% |
| `/en/faq` | 37.6 KB | 0.0% | 88.6% |
| `/en/pricing` | 38.1 KB | 0.0% | 95.5% |
| `/en/products` | 37.8 KB | 0.0% | 90.9% |
| `/en/settings` | 39.5 KB | 0.0% | 94.3% |
| `/en/team` | 37.7 KB | 0.0% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 38.4 KB | 0.0% | 83.5% |
| `/fr/about` | 37.8 KB | 0.0% | 86.4% |
| `/fr/blog` | 37.7 KB | 0.0% | 87.4% |
| `/fr/careers` | 38.3 KB | 0.0% | 87.4% |
| `/fr/contact` | 38.1 KB | 0.0% | 99.0% |
| `/fr/faq` | 37.6 KB | 0.0% | 90.3% |
| `/fr/pricing` | 38.1 KB | 0.0% | 91.3% |
| `/fr/products` | 37.8 KB | 0.0% | 90.3% |
| `/fr/settings` | 39.5 KB | 0.0% | 94.2% |
| `/fr/team` | 37.6 KB | 0.0% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-solid-tolgee-dynamic/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 92.6 KB | 53.8% | 81.8% |
| `/en/about` | 92.0 KB | 53.8% | 88.6% |
| `/en/blog` | 91.9 KB | 53.8% | 85.2% |
| `/en/careers` | 92.5 KB | 53.8% | 87.5% |
| `/en/contact` | 92.3 KB | 53.8% | 98.9% |
| `/en/faq` | 91.8 KB | 53.8% | 88.6% |
| `/en/pricing` | 92.3 KB | 53.8% | 95.5% |
| `/en/products` | 92.0 KB | 53.8% | 90.9% |
| `/en/settings` | 93.7 KB | 53.8% | 94.3% |
| `/en/team` | 91.9 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 92.6 KB | 46.2% | 83.5% |
| `/fr/about` | 92.0 KB | 46.2% | 86.4% |
| `/fr/blog` | 91.9 KB | 46.2% | 87.4% |
| `/fr/careers` | 92.5 KB | 46.2% | 87.4% |
| `/fr/contact` | 92.3 KB | 46.2% | 99.0% |
| `/fr/faq` | 91.8 KB | 46.2% | 90.3% |
| `/fr/pricing` | 92.3 KB | 46.2% | 91.3% |
| `/fr/products` | 92.0 KB | 46.2% | 90.3% |
| `/fr/settings` | 93.7 KB | 46.2% | 94.2% |
| `/fr/team` | 91.9 KB | 46.2% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-solid-tolgee-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 0.6 ms | 0.4 ms | 1.1 ms | 0.0 ms |
| `fr` | 0.6 ms | 0.5 ms | 0.9 ms | 0.0 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 12.5 ms | 5.5 ms | 1.3 ms |
| `fr` | 13.1 ms | 5.6 ms | 1.3 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 38.4 KB | 0.0% | 81.8% |
| `/en/about` | 37.8 KB | 0.0% | 88.6% |
| `/en/blog` | 37.7 KB | 0.0% | 85.2% |
| `/en/careers` | 38.4 KB | 0.0% | 87.5% |
| `/en/contact` | 38.1 KB | 0.0% | 98.9% |
| `/en/faq` | 37.6 KB | 0.0% | 88.6% |
| `/en/pricing` | 38.1 KB | 0.0% | 95.5% |
| `/en/products` | 37.8 KB | 0.0% | 90.9% |
| `/en/settings` | 39.5 KB | 0.0% | 94.3% |
| `/en/team` | 37.7 KB | 0.0% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 38.4 KB | 0.0% | 83.5% |
| `/fr/about` | 37.8 KB | 0.0% | 86.4% |
| `/fr/blog` | 37.7 KB | 0.0% | 87.4% |
| `/fr/careers` | 38.3 KB | 0.0% | 87.4% |
| `/fr/contact` | 38.1 KB | 0.0% | 99.0% |
| `/fr/faq` | 37.6 KB | 0.0% | 90.3% |
| `/fr/pricing` | 38.1 KB | 0.0% | 91.3% |
| `/fr/products` | 37.8 KB | 0.0% | 90.3% |
| `/fr/settings` | 39.5 KB | 0.0% | 94.2% |
| `/fr/team` | 37.6 KB | 0.0% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-solid-tolgee-dynamic/bundle/rollup-visualizer.html)

</details>

---

## Coverage

| Metric | Count |
| :--- | :--- |
| Total libraries | 6 |
| Total app entries | 11 |
| With lib size data | 6 |
| With page bundle data | 24 |
| With component data | 24 |
| With reactivity data | 19 |
| With rendering data | 19 |
