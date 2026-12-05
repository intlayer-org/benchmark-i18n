# Vite + Svelte — i18n Benchmark Results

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

- [@intlayer/svelte-i18n](#intlayer-svelte-i18n)
- [base](#base)
- [intlayer](#intlayer)
- [paraglide-js](#paraglide-js)
- [svelte-i18n](#svelte-i18n)
- [tolgee](#tolgee)
- [wuchale](#wuchale)

## @intlayer/svelte-i18n

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 9.10.0 | 7.2 KB | 21.3 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | 🔶 | 99.5 KB | 50.0% | 90.0% | 69.8 KB | — | — | — | — |
| Dynamic | ↳ Static | 99.5 KB | 50.0% | 90.0% | 69.8 KB | — | — | — | — |
| Scoped Static | ↳ Static | 99.5 KB | 50.0% | 90.0% | 69.8 KB | — | — | — | — |
| Scoped Dynamic | ↳ Static | 99.5 KB | 50.0% | 90.0% | 69.8 KB | — | — | — | — |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 98.3 KB | 53.8% | 81.8% |
| `/en/about` | 99.3 KB | 53.8% | 88.6% |
| `/en/blog` | 99.4 KB | 53.8% | 85.2% |
| `/en/careers` | 99.9 KB | 53.8% | 87.5% |
| `/en/contact` | 99.9 KB | 53.8% | 98.9% |
| `/en/faq` | 99.3 KB | 53.8% | 88.6% |
| `/en/pricing` | 99.8 KB | 53.8% | 95.5% |
| `/en/products` | 99.6 KB | 53.8% | 90.9% |
| `/en/settings` | 100.5 KB | 53.8% | 94.3% |
| `/en/team` | 99.4 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 98.3 KB | 46.2% | 83.5% |
| `/fr/about` | 99.3 KB | 46.2% | 86.4% |
| `/fr/blog` | 99.4 KB | 46.2% | 87.4% |
| `/fr/careers` | 99.9 KB | 46.2% | 87.4% |
| `/fr/contact` | 99.9 KB | 46.2% | 99.0% |
| `/fr/faq` | 99.3 KB | 46.2% | 90.3% |
| `/fr/pricing` | 99.8 KB | 46.2% | 91.3% |
| `/fr/products` | 99.6 KB | 46.2% | 90.3% |
| `/fr/settings` | 100.5 KB | 46.2% | 94.2% |
| `/fr/team` | 99.4 KB | 46.2% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-svelte-intlayer-compat-svelte-i18n-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 98.3 KB | 53.8% | 81.8% |
| `/en/about` | 99.3 KB | 53.8% | 88.6% |
| `/en/blog` | 99.4 KB | 53.8% | 85.2% |
| `/en/careers` | 99.9 KB | 53.8% | 87.5% |
| `/en/contact` | 99.9 KB | 53.8% | 98.9% |
| `/en/faq` | 99.3 KB | 53.8% | 88.6% |
| `/en/pricing` | 99.8 KB | 53.8% | 95.5% |
| `/en/products` | 99.6 KB | 53.8% | 90.9% |
| `/en/settings` | 100.5 KB | 53.8% | 94.3% |
| `/en/team` | 99.4 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 98.3 KB | 46.2% | 83.5% |
| `/fr/about` | 99.3 KB | 46.2% | 86.4% |
| `/fr/blog` | 99.4 KB | 46.2% | 87.4% |
| `/fr/careers` | 99.9 KB | 46.2% | 87.4% |
| `/fr/contact` | 99.9 KB | 46.2% | 99.0% |
| `/fr/faq` | 99.3 KB | 46.2% | 90.3% |
| `/fr/pricing` | 99.8 KB | 46.2% | 91.3% |
| `/fr/products` | 99.6 KB | 46.2% | 90.3% |
| `/fr/settings` | 100.5 KB | 46.2% | 94.2% |
| `/fr/team` | 99.4 KB | 46.2% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-svelte-intlayer-compat-svelte-i18n-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 98.3 KB | 53.8% | 81.8% |
| `/en/about` | 99.3 KB | 53.8% | 88.6% |
| `/en/blog` | 99.4 KB | 53.8% | 85.2% |
| `/en/careers` | 99.9 KB | 53.8% | 87.5% |
| `/en/contact` | 99.9 KB | 53.8% | 98.9% |
| `/en/faq` | 99.3 KB | 53.8% | 88.6% |
| `/en/pricing` | 99.8 KB | 53.8% | 95.5% |
| `/en/products` | 99.6 KB | 53.8% | 90.9% |
| `/en/settings` | 100.5 KB | 53.8% | 94.3% |
| `/en/team` | 99.4 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 98.3 KB | 46.2% | 83.5% |
| `/fr/about` | 99.3 KB | 46.2% | 86.4% |
| `/fr/blog` | 99.4 KB | 46.2% | 87.4% |
| `/fr/careers` | 99.9 KB | 46.2% | 87.4% |
| `/fr/contact` | 99.9 KB | 46.2% | 99.0% |
| `/fr/faq` | 99.3 KB | 46.2% | 90.3% |
| `/fr/pricing` | 99.8 KB | 46.2% | 91.3% |
| `/fr/products` | 99.6 KB | 46.2% | 90.3% |
| `/fr/settings` | 100.5 KB | 46.2% | 94.2% |
| `/fr/team` | 99.4 KB | 46.2% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-svelte-intlayer-compat-svelte-i18n-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 98.3 KB | 53.8% | 81.8% |
| `/en/about` | 99.3 KB | 53.8% | 88.6% |
| `/en/blog` | 99.4 KB | 53.8% | 85.2% |
| `/en/careers` | 99.9 KB | 53.8% | 87.5% |
| `/en/contact` | 99.9 KB | 53.8% | 98.9% |
| `/en/faq` | 99.3 KB | 53.8% | 88.6% |
| `/en/pricing` | 99.8 KB | 53.8% | 95.5% |
| `/en/products` | 99.6 KB | 53.8% | 90.9% |
| `/en/settings` | 100.5 KB | 53.8% | 94.3% |
| `/en/team` | 99.4 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 98.3 KB | 46.2% | 83.5% |
| `/fr/about` | 99.3 KB | 46.2% | 86.4% |
| `/fr/blog` | 99.4 KB | 46.2% | 87.4% |
| `/fr/careers` | 99.9 KB | 46.2% | 87.4% |
| `/fr/contact` | 99.9 KB | 46.2% | 99.0% |
| `/fr/faq` | 99.3 KB | 46.2% | 90.3% |
| `/fr/pricing` | 99.8 KB | 46.2% | 91.3% |
| `/fr/products` | 99.6 KB | 46.2% | 90.3% |
| `/fr/settings` | 100.5 KB | 46.2% | 94.2% |
| `/fr/team` | 99.4 KB | 46.2% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-svelte-intlayer-compat-svelte-i18n-static/bundle/rollup-visualizer.html)

</details>

---

## base

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| — | 0.0 KB | 0.0 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 31.5 KB | 0.0% | 61.6% | 0.9 KB | 0.8 ms | — | 10.4 ms | 3.0 ms |
| Dynamic | ✅ | 31.5 KB | 0.0% | 61.6% | 0.9 KB | 0.8 ms | — | 10.4 ms | 3.0 ms |
| Scoped Static | ✅ | 31.5 KB | 0.0% | 61.6% | 0.9 KB | 0.8 ms | — | 10.4 ms | 3.0 ms |
| Scoped Dynamic | ✅ | 31.5 KB | 0.0% | 61.6% | 0.9 KB | 0.8 ms | — | 10.4 ms | 3.0 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 30.1 KB | 0.0% | 0.0% |
| `/en/about` | 31.8 KB | 0.0% | 61.5% |
| `/en/blog` | 31.7 KB | 0.0% | 55.2% |
| `/en/careers` | 31.8 KB | 0.0% | 59.3% |
| `/en/contact` | 31.4 KB | 0.0% | 94.1% |
| `/en/faq` | 31.8 KB | 0.0% | 61.5% |
| `/en/pricing` | 31.5 KB | 0.0% | 80.0% |
| `/en/products` | 31.5 KB | 0.0% | 66.7% |
| `/en/settings` | 31.6 KB | 0.0% | 76.2% |
| `/en/team` | 31.6 KB | 0.0% | 61.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 30.1 KB | 0.0% | 0.0% |
| `/fr/about` | 31.8 KB | 0.0% | 61.5% |
| `/fr/blog` | 31.7 KB | 0.0% | 55.2% |
| `/fr/careers` | 31.8 KB | 0.0% | 59.3% |
| `/fr/contact` | 31.4 KB | 0.0% | 94.1% |
| `/fr/faq` | 31.8 KB | 0.0% | 61.5% |
| `/fr/pricing` | 31.5 KB | 0.0% | 80.0% |
| `/fr/products` | 31.5 KB | 0.0% | 66.7% |
| `/fr/settings` | 31.6 KB | 0.0% | 76.2% |
| `/fr/team` | 31.6 KB | 0.0% | 61.5% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-svelte-base-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 1.0 ms | 0.5 ms | 2.9 ms | 0.0 ms |
| `fr` | 0.6 ms | 0.5 ms | 1.0 ms | 0.0 ms |

</details>

<details>
<summary><strong>Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 10.2 ms | 2.8 ms | 1.9 ms |
| `fr` | 10.7 ms | 3.2 ms | 1.9 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 30.1 KB | 0.0% | 0.0% |
| `/en/about` | 31.8 KB | 0.0% | 61.5% |
| `/en/blog` | 31.7 KB | 0.0% | 55.2% |
| `/en/careers` | 31.8 KB | 0.0% | 59.3% |
| `/en/contact` | 31.4 KB | 0.0% | 94.1% |
| `/en/faq` | 31.8 KB | 0.0% | 61.5% |
| `/en/pricing` | 31.5 KB | 0.0% | 80.0% |
| `/en/products` | 31.5 KB | 0.0% | 66.7% |
| `/en/settings` | 31.6 KB | 0.0% | 76.2% |
| `/en/team` | 31.6 KB | 0.0% | 61.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 30.1 KB | 0.0% | 0.0% |
| `/fr/about` | 31.8 KB | 0.0% | 61.5% |
| `/fr/blog` | 31.7 KB | 0.0% | 55.2% |
| `/fr/careers` | 31.8 KB | 0.0% | 59.3% |
| `/fr/contact` | 31.4 KB | 0.0% | 94.1% |
| `/fr/faq` | 31.8 KB | 0.0% | 61.5% |
| `/fr/pricing` | 31.5 KB | 0.0% | 80.0% |
| `/fr/products` | 31.5 KB | 0.0% | 66.7% |
| `/fr/settings` | 31.6 KB | 0.0% | 76.2% |
| `/fr/team` | 31.6 KB | 0.0% | 61.5% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-svelte-base-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 1.0 ms | 0.5 ms | 2.9 ms | 0.0 ms |
| `fr` | 0.6 ms | 0.5 ms | 1.0 ms | 0.0 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 10.2 ms | 2.8 ms | 1.9 ms |
| `fr` | 10.7 ms | 3.2 ms | 1.9 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 30.1 KB | 0.0% | 0.0% |
| `/en/about` | 31.8 KB | 0.0% | 61.5% |
| `/en/blog` | 31.7 KB | 0.0% | 55.2% |
| `/en/careers` | 31.8 KB | 0.0% | 59.3% |
| `/en/contact` | 31.4 KB | 0.0% | 94.1% |
| `/en/faq` | 31.8 KB | 0.0% | 61.5% |
| `/en/pricing` | 31.5 KB | 0.0% | 80.0% |
| `/en/products` | 31.5 KB | 0.0% | 66.7% |
| `/en/settings` | 31.6 KB | 0.0% | 76.2% |
| `/en/team` | 31.6 KB | 0.0% | 61.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 30.1 KB | 0.0% | 0.0% |
| `/fr/about` | 31.8 KB | 0.0% | 61.5% |
| `/fr/blog` | 31.7 KB | 0.0% | 55.2% |
| `/fr/careers` | 31.8 KB | 0.0% | 59.3% |
| `/fr/contact` | 31.4 KB | 0.0% | 94.1% |
| `/fr/faq` | 31.8 KB | 0.0% | 61.5% |
| `/fr/pricing` | 31.5 KB | 0.0% | 80.0% |
| `/fr/products` | 31.5 KB | 0.0% | 66.7% |
| `/fr/settings` | 31.6 KB | 0.0% | 76.2% |
| `/fr/team` | 31.6 KB | 0.0% | 61.5% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-svelte-base-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 1.0 ms | 0.5 ms | 2.9 ms | 0.0 ms |
| `fr` | 0.6 ms | 0.5 ms | 1.0 ms | 0.0 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 10.2 ms | 2.8 ms | 1.9 ms |
| `fr` | 10.7 ms | 3.2 ms | 1.9 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 30.1 KB | 0.0% | 0.0% |
| `/en/about` | 31.8 KB | 0.0% | 61.5% |
| `/en/blog` | 31.7 KB | 0.0% | 55.2% |
| `/en/careers` | 31.8 KB | 0.0% | 59.3% |
| `/en/contact` | 31.4 KB | 0.0% | 94.1% |
| `/en/faq` | 31.8 KB | 0.0% | 61.5% |
| `/en/pricing` | 31.5 KB | 0.0% | 80.0% |
| `/en/products` | 31.5 KB | 0.0% | 66.7% |
| `/en/settings` | 31.6 KB | 0.0% | 76.2% |
| `/en/team` | 31.6 KB | 0.0% | 61.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 30.1 KB | 0.0% | 0.0% |
| `/fr/about` | 31.8 KB | 0.0% | 61.5% |
| `/fr/blog` | 31.7 KB | 0.0% | 55.2% |
| `/fr/careers` | 31.8 KB | 0.0% | 59.3% |
| `/fr/contact` | 31.4 KB | 0.0% | 94.1% |
| `/fr/faq` | 31.8 KB | 0.0% | 61.5% |
| `/fr/pricing` | 31.5 KB | 0.0% | 80.0% |
| `/fr/products` | 31.5 KB | 0.0% | 66.7% |
| `/fr/settings` | 31.6 KB | 0.0% | 76.2% |
| `/fr/team` | 31.6 KB | 0.0% | 61.5% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-svelte-base-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 1.0 ms | 0.5 ms | 2.9 ms | 0.0 ms |
| `fr` | 0.6 ms | 0.5 ms | 1.0 ms | 0.0 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 10.2 ms | 2.8 ms | 1.9 ms |
| `fr` | 10.7 ms | 3.2 ms | 1.9 ms |

</details>

---

## intlayer

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 9.10.0 | 3.8 KB | 10.4 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 62.2 KB | 50.0% | 58.7% | 7.4 KB | 0.9 ms | — | 13.9 ms | 5.2 ms |
| Dynamic | ✅ | 42.7 KB | 19.3% | 58.7% | 6.5 KB | 1.2 ms | — | 11.8 ms | 4.4 ms |
| Scoped Static | ↳ Static | 62.2 KB | 50.0% | 58.7% | 7.4 KB | 0.9 ms | — | 13.9 ms | 5.2 ms |
| Scoped Dynamic | ↳ Dynamic | 42.7 KB | 19.3% | 58.7% | 6.5 KB | 1.2 ms | — | 11.8 ms | 4.4 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 54.4 KB | 51.4% | 0.0% |
| `/en/about` | 67.7 KB | 54.2% | 60.0% |
| `/en/blog` | 63.8 KB | 50.8% | 53.6% |
| `/en/careers` | 64.1 KB | 50.8% | 57.7% |
| `/en/contact` | 59.3 KB | 52.5% | 93.8% |
| `/en/faq` | 66.5 KB | 50.9% | 60.0% |
| `/en/pricing` | 60.3 KB | 56.0% | 78.9% |
| `/en/products` | 61.9 KB | 52.7% | 65.2% |
| `/en/settings` | 61.4 KB | 53.1% | 75.0% |
| `/en/team` | 62.7 KB | 52.5% | 60.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 54.4 KB | 48.6% | 0.0% |
| `/fr/about` | 67.7 KB | 45.8% | 53.3% |
| `/fr/blog` | 63.8 KB | 49.2% | 55.2% |
| `/fr/careers` | 64.1 KB | 49.2% | 59.3% |
| `/fr/contact` | 59.3 KB | 47.5% | 88.9% |
| `/fr/faq` | 66.5 KB | 49.1% | 61.5% |
| `/fr/pricing` | 60.3 KB | 44.0% | 64.0% |
| `/fr/products` | 61.9 KB | 47.3% | 61.5% |
| `/fr/settings` | 61.4 KB | 46.9% | 69.6% |
| `/fr/team` | 62.7 KB | 47.5% | 57.1% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-svelte-intlayer-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 1.0 ms | 0.8 ms | 1.9 ms | 0.0 ms |
| `fr` | 0.8 ms | 0.7 ms | 1.1 ms | 0.0 ms |

</details>

<details>
<summary><strong>Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 13.5 ms | 5.1 ms | 2.3 ms |
| `fr` | 14.3 ms | 5.2 ms | 2.4 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 38.7 KB | 0.0% | 0.0% |
| `/en/about` | 41.3 KB | 0.0% | 60.0% |
| `/en/blog` | 41.9 KB | 0.0% | 53.6% |
| `/en/careers` | 42.2 KB | 0.0% | 57.7% |
| `/en/contact` | 41.5 KB | 0.0% | 93.8% |
| `/en/faq` | 41.6 KB | 0.0% | 60.0% |
| `/en/pricing` | 41.6 KB | 0.0% | 78.9% |
| `/en/products` | 41.6 KB | 0.0% | 65.2% |
| `/en/settings` | 42.6 KB | 0.0% | 75.0% |
| `/en/team` | 41.7 KB | 0.0% | 60.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 41.1 KB | 48.6% | 0.0% |
| `/fr/about` | 43.9 KB | 34.7% | 53.3% |
| `/fr/blog` | 44.5 KB | 34.7% | 55.2% |
| `/fr/careers` | 44.9 KB | 36.2% | 59.3% |
| `/fr/contact` | 44.1 KB | 44.7% | 88.9% |
| `/fr/faq` | 43.8 KB | 37.0% | 61.5% |
| `/fr/pricing` | 44.2 KB | 37.8% | 64.0% |
| `/fr/products` | 44.2 KB | 37.0% | 61.5% |
| `/fr/settings` | 45.1 KB | 39.5% | 69.6% |
| `/fr/team` | 44.3 KB | 35.4% | 57.1% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-svelte-intlayer-dynamic/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 1.4 ms | 0.9 ms | 2.8 ms | 0.0 ms |
| `fr` | 1.0 ms | 0.7 ms | 1.6 ms | 0.0 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 11.2 ms | 4.1 ms | 2.1 ms |
| `fr` | 12.4 ms | 4.7 ms | 2.4 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 54.4 KB | 51.4% | 0.0% |
| `/en/about` | 67.7 KB | 54.2% | 60.0% |
| `/en/blog` | 63.8 KB | 50.8% | 53.6% |
| `/en/careers` | 64.1 KB | 50.8% | 57.7% |
| `/en/contact` | 59.3 KB | 52.5% | 93.8% |
| `/en/faq` | 66.5 KB | 50.9% | 60.0% |
| `/en/pricing` | 60.3 KB | 56.0% | 78.9% |
| `/en/products` | 61.9 KB | 52.7% | 65.2% |
| `/en/settings` | 61.4 KB | 53.1% | 75.0% |
| `/en/team` | 62.7 KB | 52.5% | 60.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 54.4 KB | 48.6% | 0.0% |
| `/fr/about` | 67.7 KB | 45.8% | 53.3% |
| `/fr/blog` | 63.8 KB | 49.2% | 55.2% |
| `/fr/careers` | 64.1 KB | 49.2% | 59.3% |
| `/fr/contact` | 59.3 KB | 47.5% | 88.9% |
| `/fr/faq` | 66.5 KB | 49.1% | 61.5% |
| `/fr/pricing` | 60.3 KB | 44.0% | 64.0% |
| `/fr/products` | 61.9 KB | 47.3% | 61.5% |
| `/fr/settings` | 61.4 KB | 46.9% | 69.6% |
| `/fr/team` | 62.7 KB | 47.5% | 57.1% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-svelte-intlayer-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 1.0 ms | 0.8 ms | 1.9 ms | 0.0 ms |
| `fr` | 0.8 ms | 0.7 ms | 1.1 ms | 0.0 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 13.5 ms | 5.1 ms | 2.3 ms |
| `fr` | 14.3 ms | 5.2 ms | 2.4 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 38.7 KB | 0.0% | 0.0% |
| `/en/about` | 41.3 KB | 0.0% | 60.0% |
| `/en/blog` | 41.9 KB | 0.0% | 53.6% |
| `/en/careers` | 42.2 KB | 0.0% | 57.7% |
| `/en/contact` | 41.5 KB | 0.0% | 93.8% |
| `/en/faq` | 41.6 KB | 0.0% | 60.0% |
| `/en/pricing` | 41.6 KB | 0.0% | 78.9% |
| `/en/products` | 41.6 KB | 0.0% | 65.2% |
| `/en/settings` | 42.6 KB | 0.0% | 75.0% |
| `/en/team` | 41.7 KB | 0.0% | 60.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 41.1 KB | 48.6% | 0.0% |
| `/fr/about` | 43.9 KB | 34.7% | 53.3% |
| `/fr/blog` | 44.5 KB | 34.7% | 55.2% |
| `/fr/careers` | 44.9 KB | 36.2% | 59.3% |
| `/fr/contact` | 44.1 KB | 44.7% | 88.9% |
| `/fr/faq` | 43.8 KB | 37.0% | 61.5% |
| `/fr/pricing` | 44.2 KB | 37.8% | 64.0% |
| `/fr/products` | 44.2 KB | 37.0% | 61.5% |
| `/fr/settings` | 45.1 KB | 39.5% | 69.6% |
| `/fr/team` | 44.3 KB | 35.4% | 57.1% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-svelte-intlayer-dynamic/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 1.4 ms | 0.9 ms | 2.8 ms | 0.0 ms |
| `fr` | 1.0 ms | 0.7 ms | 1.6 ms | 0.0 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 11.2 ms | 4.1 ms | 2.1 ms |
| `fr` | 12.4 ms | 4.7 ms | 2.4 ms |

</details>

---

## paraglide-js

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 3.5.0 | 1.8 KB | 4.2 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 60.9 KB | 50.0% | 63.1% | 6.9 KB | 1.1 ms | — | 12.0 ms | 4.1 ms |
| Dynamic | ↳ Static | 60.9 KB | 50.0% | 63.1% | 6.9 KB | 1.1 ms | — | 12.0 ms | 4.1 ms |
| Scoped Static | ↳ Static | 60.9 KB | 50.0% | 63.1% | 6.9 KB | 1.1 ms | — | 12.0 ms | 4.1 ms |
| Scoped Dynamic | ↳ Static | 60.9 KB | 50.0% | 63.1% | 6.9 KB | 1.1 ms | — | 12.0 ms | 4.1 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 49.3 KB | 51.4% | 0.0% |
| `/en/about` | 61.0 KB | 54.1% | 61.5% |
| `/en/blog` | 57.7 KB | 50.8% | 55.2% |
| `/en/careers` | 58.0 KB | 52.4% | 59.3% |
| `/en/contact` | 54.0 KB | 51.2% | 94.1% |
| `/en/faq` | 105.6 KB | 53.8% | 88.6% |
| `/en/pricing` | 55.4 KB | 55.8% | 80.0% |
| `/en/products` | 56.2 KB | 52.6% | 66.7% |
| `/en/settings` | 55.8 KB | 52.0% | 76.2% |
| `/en/team` | 56.4 KB | 50.8% | 61.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 49.3 KB | 48.6% | 0.0% |
| `/fr/about` | 61.0 KB | 45.9% | 54.8% |
| `/fr/blog` | 57.7 KB | 49.2% | 56.7% |
| `/fr/careers` | 58.0 KB | 47.6% | 56.7% |
| `/fr/contact` | 54.0 KB | 48.8% | 94.4% |
| `/fr/faq` | 105.6 KB | 46.2% | 90.3% |
| `/fr/pricing` | 55.4 KB | 44.2% | 65.4% |
| `/fr/products` | 56.2 KB | 47.4% | 63.0% |
| `/fr/settings` | 55.8 KB | 48.0% | 73.9% |
| `/fr/team` | 56.4 KB | 49.2% | 63.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-svelte-paraglide-js-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 1.2 ms | 0.8 ms | 2.3 ms | 0.0 ms |
| `fr` | 1.1 ms | 0.7 ms | 2.1 ms | 0.0 ms |

</details>

<details>
<summary><strong>Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 12.3 ms | 4.3 ms | 2.6 ms |
| `fr` | 11.6 ms | 3.8 ms | 2.5 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 49.3 KB | 51.4% | 0.0% |
| `/en/about` | 61.0 KB | 54.1% | 61.5% |
| `/en/blog` | 57.7 KB | 50.8% | 55.2% |
| `/en/careers` | 58.0 KB | 52.4% | 59.3% |
| `/en/contact` | 54.0 KB | 51.2% | 94.1% |
| `/en/faq` | 105.6 KB | 53.8% | 88.6% |
| `/en/pricing` | 55.4 KB | 55.8% | 80.0% |
| `/en/products` | 56.2 KB | 52.6% | 66.7% |
| `/en/settings` | 55.8 KB | 52.0% | 76.2% |
| `/en/team` | 56.4 KB | 50.8% | 61.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 49.3 KB | 48.6% | 0.0% |
| `/fr/about` | 61.0 KB | 45.9% | 54.8% |
| `/fr/blog` | 57.7 KB | 49.2% | 56.7% |
| `/fr/careers` | 58.0 KB | 47.6% | 56.7% |
| `/fr/contact` | 54.0 KB | 48.8% | 94.4% |
| `/fr/faq` | 105.6 KB | 46.2% | 90.3% |
| `/fr/pricing` | 55.4 KB | 44.2% | 65.4% |
| `/fr/products` | 56.2 KB | 47.4% | 63.0% |
| `/fr/settings` | 55.8 KB | 48.0% | 73.9% |
| `/fr/team` | 56.4 KB | 49.2% | 63.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-svelte-paraglide-js-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 1.2 ms | 0.8 ms | 2.3 ms | 0.0 ms |
| `fr` | 1.1 ms | 0.7 ms | 2.1 ms | 0.0 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 12.3 ms | 4.3 ms | 2.6 ms |
| `fr` | 11.6 ms | 3.8 ms | 2.5 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 49.3 KB | 51.4% | 0.0% |
| `/en/about` | 61.0 KB | 54.1% | 61.5% |
| `/en/blog` | 57.7 KB | 50.8% | 55.2% |
| `/en/careers` | 58.0 KB | 52.4% | 59.3% |
| `/en/contact` | 54.0 KB | 51.2% | 94.1% |
| `/en/faq` | 105.6 KB | 53.8% | 88.6% |
| `/en/pricing` | 55.4 KB | 55.8% | 80.0% |
| `/en/products` | 56.2 KB | 52.6% | 66.7% |
| `/en/settings` | 55.8 KB | 52.0% | 76.2% |
| `/en/team` | 56.4 KB | 50.8% | 61.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 49.3 KB | 48.6% | 0.0% |
| `/fr/about` | 61.0 KB | 45.9% | 54.8% |
| `/fr/blog` | 57.7 KB | 49.2% | 56.7% |
| `/fr/careers` | 58.0 KB | 47.6% | 56.7% |
| `/fr/contact` | 54.0 KB | 48.8% | 94.4% |
| `/fr/faq` | 105.6 KB | 46.2% | 90.3% |
| `/fr/pricing` | 55.4 KB | 44.2% | 65.4% |
| `/fr/products` | 56.2 KB | 47.4% | 63.0% |
| `/fr/settings` | 55.8 KB | 48.0% | 73.9% |
| `/fr/team` | 56.4 KB | 49.2% | 63.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-svelte-paraglide-js-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 1.2 ms | 0.8 ms | 2.3 ms | 0.0 ms |
| `fr` | 1.1 ms | 0.7 ms | 2.1 ms | 0.0 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 12.3 ms | 4.3 ms | 2.6 ms |
| `fr` | 11.6 ms | 3.8 ms | 2.5 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 49.3 KB | 51.4% | 0.0% |
| `/en/about` | 61.0 KB | 54.1% | 61.5% |
| `/en/blog` | 57.7 KB | 50.8% | 55.2% |
| `/en/careers` | 58.0 KB | 52.4% | 59.3% |
| `/en/contact` | 54.0 KB | 51.2% | 94.1% |
| `/en/faq` | 105.6 KB | 53.8% | 88.6% |
| `/en/pricing` | 55.4 KB | 55.8% | 80.0% |
| `/en/products` | 56.2 KB | 52.6% | 66.7% |
| `/en/settings` | 55.8 KB | 52.0% | 76.2% |
| `/en/team` | 56.4 KB | 50.8% | 61.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 49.3 KB | 48.6% | 0.0% |
| `/fr/about` | 61.0 KB | 45.9% | 54.8% |
| `/fr/blog` | 57.7 KB | 49.2% | 56.7% |
| `/fr/careers` | 58.0 KB | 47.6% | 56.7% |
| `/fr/contact` | 54.0 KB | 48.8% | 94.4% |
| `/fr/faq` | 105.6 KB | 46.2% | 90.3% |
| `/fr/pricing` | 55.4 KB | 44.2% | 65.4% |
| `/fr/products` | 56.2 KB | 47.4% | 63.0% |
| `/fr/settings` | 55.8 KB | 48.0% | 73.9% |
| `/fr/team` | 56.4 KB | 49.2% | 63.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-svelte-paraglide-js-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 1.2 ms | 0.8 ms | 2.3 ms | 0.0 ms |
| `fr` | 1.1 ms | 0.7 ms | 2.1 ms | 0.0 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 12.3 ms | 4.3 ms | 2.6 ms |
| `fr` | 11.6 ms | 3.8 ms | 2.5 ms |

</details>

---

## svelte-i18n

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 4.0.1 | 16.6 KB | 64.1 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 106.3 KB | 50.0% | 90.0% | 16.1 KB | 0.8 ms | — | 13.9 ms | 5.6 ms |
| Dynamic | 🔶 | 55.9 KB | 23.1% | 90.0% | 16.1 KB | — | — | — | — |
| Scoped Static | ↳ Static | 106.3 KB | 50.0% | 90.0% | 16.1 KB | 0.8 ms | — | 13.9 ms | 5.6 ms |
| Scoped Dynamic | ↳ Dynamic | 55.9 KB | 23.1% | 90.0% | 16.1 KB | — | — | — | — |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 105.1 KB | 53.8% | 81.8% |
| `/en/about` | 106.1 KB | 53.8% | 88.6% |
| `/en/blog` | 106.2 KB | 53.8% | 85.2% |
| `/en/careers` | 106.6 KB | 53.8% | 87.5% |
| `/en/contact` | 106.7 KB | 53.8% | 98.9% |
| `/en/faq` | 106.1 KB | 53.8% | 88.6% |
| `/en/pricing` | 106.6 KB | 53.8% | 95.5% |
| `/en/products` | 106.3 KB | 53.8% | 90.9% |
| `/en/settings` | 107.3 KB | 53.8% | 94.3% |
| `/en/team` | 106.2 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 105.1 KB | 46.2% | 83.5% |
| `/fr/about` | 106.1 KB | 46.2% | 86.4% |
| `/fr/blog` | 106.2 KB | 46.2% | 87.4% |
| `/fr/careers` | 106.6 KB | 46.2% | 87.4% |
| `/fr/contact` | 106.7 KB | 46.2% | 99.0% |
| `/fr/faq` | 106.1 KB | 46.2% | 90.3% |
| `/fr/pricing` | 106.6 KB | 46.2% | 91.3% |
| `/fr/products` | 106.3 KB | 46.2% | 90.3% |
| `/fr/settings` | 107.3 KB | 46.2% | 94.2% |
| `/fr/team` | 106.2 KB | 46.2% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-svelte-i18n-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 1.0 ms | 0.5 ms | 2.6 ms | 0.0 ms |
| `fr` | 0.6 ms | 0.4 ms | 1.1 ms | 0.0 ms |

</details>

<details>
<summary><strong>Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 13.9 ms | 5.6 ms | 2.7 ms |
| `fr` | 13.9 ms | 5.6 ms | 2.6 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 51.3 KB | 0.0% | 81.8% |
| `/en/about` | 52.4 KB | 0.0% | 88.6% |
| `/en/blog` | 52.5 KB | 0.0% | 85.2% |
| `/en/careers` | 52.9 KB | 0.0% | 87.5% |
| `/en/contact` | 52.9 KB | 0.0% | 98.9% |
| `/en/faq` | 52.3 KB | 0.0% | 88.6% |
| `/en/pricing` | 52.8 KB | 0.0% | 95.5% |
| `/en/products` | 52.6 KB | 0.0% | 90.9% |
| `/en/settings` | 53.6 KB | 0.0% | 94.3% |
| `/en/team` | 52.5 KB | 0.0% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 57.9 KB | 46.2% | 83.5% |
| `/fr/about` | 58.9 KB | 46.2% | 86.4% |
| `/fr/blog` | 59.1 KB | 46.2% | 87.4% |
| `/fr/careers` | 59.5 KB | 46.2% | 87.4% |
| `/fr/contact` | 59.5 KB | 46.2% | 99.0% |
| `/fr/faq` | 58.9 KB | 46.2% | 90.3% |
| `/fr/pricing` | 59.4 KB | 46.2% | 91.3% |
| `/fr/products` | 59.2 KB | 46.2% | 90.3% |
| `/fr/settings` | 60.1 KB | 46.2% | 94.2% |
| `/fr/team` | 59.0 KB | 46.2% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-svelte-i18n-dynamic/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 105.1 KB | 53.8% | 81.8% |
| `/en/about` | 106.1 KB | 53.8% | 88.6% |
| `/en/blog` | 106.2 KB | 53.8% | 85.2% |
| `/en/careers` | 106.6 KB | 53.8% | 87.5% |
| `/en/contact` | 106.7 KB | 53.8% | 98.9% |
| `/en/faq` | 106.1 KB | 53.8% | 88.6% |
| `/en/pricing` | 106.6 KB | 53.8% | 95.5% |
| `/en/products` | 106.3 KB | 53.8% | 90.9% |
| `/en/settings` | 107.3 KB | 53.8% | 94.3% |
| `/en/team` | 106.2 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 105.1 KB | 46.2% | 83.5% |
| `/fr/about` | 106.1 KB | 46.2% | 86.4% |
| `/fr/blog` | 106.2 KB | 46.2% | 87.4% |
| `/fr/careers` | 106.6 KB | 46.2% | 87.4% |
| `/fr/contact` | 106.7 KB | 46.2% | 99.0% |
| `/fr/faq` | 106.1 KB | 46.2% | 90.3% |
| `/fr/pricing` | 106.6 KB | 46.2% | 91.3% |
| `/fr/products` | 106.3 KB | 46.2% | 90.3% |
| `/fr/settings` | 107.3 KB | 46.2% | 94.2% |
| `/fr/team` | 106.2 KB | 46.2% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-svelte-i18n-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 1.0 ms | 0.5 ms | 2.6 ms | 0.0 ms |
| `fr` | 0.6 ms | 0.4 ms | 1.1 ms | 0.0 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 13.9 ms | 5.6 ms | 2.7 ms |
| `fr` | 13.9 ms | 5.6 ms | 2.6 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 51.3 KB | 0.0% | 81.8% |
| `/en/about` | 52.4 KB | 0.0% | 88.6% |
| `/en/blog` | 52.5 KB | 0.0% | 85.2% |
| `/en/careers` | 52.9 KB | 0.0% | 87.5% |
| `/en/contact` | 52.9 KB | 0.0% | 98.9% |
| `/en/faq` | 52.3 KB | 0.0% | 88.6% |
| `/en/pricing` | 52.8 KB | 0.0% | 95.5% |
| `/en/products` | 52.6 KB | 0.0% | 90.9% |
| `/en/settings` | 53.6 KB | 0.0% | 94.3% |
| `/en/team` | 52.5 KB | 0.0% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 57.9 KB | 46.2% | 83.5% |
| `/fr/about` | 58.9 KB | 46.2% | 86.4% |
| `/fr/blog` | 59.1 KB | 46.2% | 87.4% |
| `/fr/careers` | 59.5 KB | 46.2% | 87.4% |
| `/fr/contact` | 59.5 KB | 46.2% | 99.0% |
| `/fr/faq` | 58.9 KB | 46.2% | 90.3% |
| `/fr/pricing` | 59.4 KB | 46.2% | 91.3% |
| `/fr/products` | 59.2 KB | 46.2% | 90.3% |
| `/fr/settings` | 60.1 KB | 46.2% | 94.2% |
| `/fr/team` | 59.0 KB | 46.2% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-svelte-i18n-dynamic/bundle/rollup-visualizer.html)

</details>

---

## tolgee

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 7.4.0 | 13.0 KB | 41.1 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 104.1 KB | 50.0% | 90.0% | 73.1 KB | 0.5 ms | — | 13.0 ms | 6.2 ms |
| Dynamic | 🔶 | 49.0 KB | 0.0% | 90.0% | 19.8 KB | — | — | — | — |
| Scoped Static | ↳ Static | 104.1 KB | 50.0% | 90.0% | 73.1 KB | 0.5 ms | — | 13.0 ms | 6.2 ms |
| Scoped Dynamic | ↳ Dynamic | 49.0 KB | 0.0% | 90.0% | 19.8 KB | — | — | — | — |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 102.8 KB | 53.8% | 81.8% |
| `/en/about` | 103.8 KB | 53.8% | 88.6% |
| `/en/blog` | 104.0 KB | 53.8% | 85.2% |
| `/en/careers` | 104.4 KB | 53.8% | 87.5% |
| `/en/contact` | 104.4 KB | 53.8% | 98.9% |
| `/en/faq` | 103.8 KB | 53.8% | 88.6% |
| `/en/pricing` | 104.3 KB | 53.8% | 95.5% |
| `/en/products` | 104.1 KB | 53.8% | 90.9% |
| `/en/settings` | 105.0 KB | 53.8% | 94.3% |
| `/en/team` | 103.9 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 102.8 KB | 46.2% | 83.5% |
| `/fr/about` | 103.8 KB | 46.2% | 86.4% |
| `/fr/blog` | 104.0 KB | 46.2% | 87.4% |
| `/fr/careers` | 104.4 KB | 46.2% | 87.4% |
| `/fr/contact` | 104.4 KB | 46.2% | 99.0% |
| `/fr/faq` | 103.8 KB | 46.2% | 90.3% |
| `/fr/pricing` | 104.3 KB | 46.2% | 91.3% |
| `/fr/products` | 104.1 KB | 46.2% | 90.3% |
| `/fr/settings` | 105.0 KB | 46.2% | 94.2% |
| `/fr/team` | 103.9 KB | 46.2% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-svelte-tolgee-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 0.7 ms | 0.3 ms | 1.9 ms | 0.0 ms |
| `fr` | 0.4 ms | 0.3 ms | 0.6 ms | 0.0 ms |

</details>

<details>
<summary><strong>Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 13.0 ms | 6.2 ms | 2.0 ms |
| `fr` | 13.0 ms | 6.3 ms | 2.0 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 47.8 KB | 0.0% | 81.8% |
| `/en/about` | 48.9 KB | 0.0% | 88.6% |
| `/en/blog` | 49.0 KB | 0.0% | 85.2% |
| `/en/careers` | 49.4 KB | 0.0% | 87.5% |
| `/en/contact` | 49.4 KB | 0.0% | 98.9% |
| `/en/faq` | 48.8 KB | 0.0% | 88.6% |
| `/en/pricing` | 49.3 KB | 0.0% | 95.5% |
| `/en/products` | 49.1 KB | 0.0% | 90.9% |
| `/en/settings` | 50.0 KB | 0.0% | 94.3% |
| `/en/team` | 48.9 KB | 0.0% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 47.8 KB | 0.0% | 83.5% |
| `/fr/about` | 48.8 KB | 0.0% | 86.4% |
| `/fr/blog` | 48.9 KB | 0.0% | 87.4% |
| `/fr/careers` | 49.3 KB | 0.0% | 87.4% |
| `/fr/contact` | 49.4 KB | 0.0% | 99.0% |
| `/fr/faq` | 48.8 KB | 0.0% | 90.3% |
| `/fr/pricing` | 49.3 KB | 0.0% | 91.3% |
| `/fr/products` | 49.0 KB | 0.0% | 90.3% |
| `/fr/settings` | 50.0 KB | 0.0% | 94.2% |
| `/fr/team` | 48.9 KB | 0.0% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-svelte-tolgee-dynamic/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 102.8 KB | 53.8% | 81.8% |
| `/en/about` | 103.8 KB | 53.8% | 88.6% |
| `/en/blog` | 104.0 KB | 53.8% | 85.2% |
| `/en/careers` | 104.4 KB | 53.8% | 87.5% |
| `/en/contact` | 104.4 KB | 53.8% | 98.9% |
| `/en/faq` | 103.8 KB | 53.8% | 88.6% |
| `/en/pricing` | 104.3 KB | 53.8% | 95.5% |
| `/en/products` | 104.1 KB | 53.8% | 90.9% |
| `/en/settings` | 105.0 KB | 53.8% | 94.3% |
| `/en/team` | 103.9 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 102.8 KB | 46.2% | 83.5% |
| `/fr/about` | 103.8 KB | 46.2% | 86.4% |
| `/fr/blog` | 104.0 KB | 46.2% | 87.4% |
| `/fr/careers` | 104.4 KB | 46.2% | 87.4% |
| `/fr/contact` | 104.4 KB | 46.2% | 99.0% |
| `/fr/faq` | 103.8 KB | 46.2% | 90.3% |
| `/fr/pricing` | 104.3 KB | 46.2% | 91.3% |
| `/fr/products` | 104.1 KB | 46.2% | 90.3% |
| `/fr/settings` | 105.0 KB | 46.2% | 94.2% |
| `/fr/team` | 103.9 KB | 46.2% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-svelte-tolgee-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 0.7 ms | 0.3 ms | 1.9 ms | 0.0 ms |
| `fr` | 0.4 ms | 0.3 ms | 0.6 ms | 0.0 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 13.0 ms | 6.2 ms | 2.0 ms |
| `fr` | 13.0 ms | 6.3 ms | 2.0 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 47.8 KB | 0.0% | 81.8% |
| `/en/about` | 48.9 KB | 0.0% | 88.6% |
| `/en/blog` | 49.0 KB | 0.0% | 85.2% |
| `/en/careers` | 49.4 KB | 0.0% | 87.5% |
| `/en/contact` | 49.4 KB | 0.0% | 98.9% |
| `/en/faq` | 48.8 KB | 0.0% | 88.6% |
| `/en/pricing` | 49.3 KB | 0.0% | 95.5% |
| `/en/products` | 49.1 KB | 0.0% | 90.9% |
| `/en/settings` | 50.0 KB | 0.0% | 94.3% |
| `/en/team` | 48.9 KB | 0.0% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 47.8 KB | 0.0% | 83.5% |
| `/fr/about` | 48.8 KB | 0.0% | 86.4% |
| `/fr/blog` | 48.9 KB | 0.0% | 87.4% |
| `/fr/careers` | 49.3 KB | 0.0% | 87.4% |
| `/fr/contact` | 49.4 KB | 0.0% | 99.0% |
| `/fr/faq` | 48.8 KB | 0.0% | 90.3% |
| `/fr/pricing` | 49.3 KB | 0.0% | 91.3% |
| `/fr/products` | 49.0 KB | 0.0% | 90.3% |
| `/fr/settings` | 50.0 KB | 0.0% | 94.2% |
| `/fr/team` | 48.9 KB | 0.0% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-svelte-tolgee-dynamic/bundle/rollup-visualizer.html)

</details>

---

## wuchale

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 0.26.7 | — | — |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | 🔶 | 78.3 KB | — | 89.8% | 48.7 KB | — | — | — | — |
| Dynamic | ↳ Static | 78.3 KB | — | 89.8% | 48.7 KB | — | — | — | — |
| Scoped Static | ↳ Static | 78.3 KB | — | 89.8% | 48.7 KB | — | — | — | — |
| Scoped Dynamic | ↳ Static | 78.3 KB | — | 89.8% | 48.7 KB | — | — | — | — |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 77.0 KB | — | 81.4% |
| `/en/about` | 77.9 KB | — | 88.4% |
| `/en/blog` | 78.2 KB | — | 84.9% |
| `/en/careers` | 78.5 KB | — | 87.4% |
| `/en/contact` | 78.7 KB | — | 98.8% |
| `/en/faq` | 78.2 KB | — | 88.4% |
| `/en/pricing` | 78.5 KB | — | 95.4% |
| `/en/products` | 78.2 KB | — | 90.7% |
| `/en/settings` | 79.2 KB | — | 94.2% |
| `/en/team` | 78.2 KB | — | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 77.0 KB | — | 84.5% |
| `/fr/about` | 77.9 KB | — | 86.4% |
| `/fr/blog` | 78.2 KB | — | 87.4% |
| `/fr/careers` | 78.5 KB | — | 86.5% |
| `/fr/contact` | 78.7 KB | — | 98.1% |
| `/fr/faq` | 78.2 KB | — | 91.3% |
| `/fr/pricing` | 78.5 KB | — | 91.3% |
| `/fr/products` | 78.2 KB | — | 90.3% |
| `/fr/settings` | 79.2 KB | — | 93.2% |
| `/fr/team` | 78.2 KB | — | 89.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-svelte-wuchale-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 77.0 KB | — | 81.4% |
| `/en/about` | 77.9 KB | — | 88.4% |
| `/en/blog` | 78.2 KB | — | 84.9% |
| `/en/careers` | 78.5 KB | — | 87.4% |
| `/en/contact` | 78.7 KB | — | 98.8% |
| `/en/faq` | 78.2 KB | — | 88.4% |
| `/en/pricing` | 78.5 KB | — | 95.4% |
| `/en/products` | 78.2 KB | — | 90.7% |
| `/en/settings` | 79.2 KB | — | 94.2% |
| `/en/team` | 78.2 KB | — | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 77.0 KB | — | 84.5% |
| `/fr/about` | 77.9 KB | — | 86.4% |
| `/fr/blog` | 78.2 KB | — | 87.4% |
| `/fr/careers` | 78.5 KB | — | 86.5% |
| `/fr/contact` | 78.7 KB | — | 98.1% |
| `/fr/faq` | 78.2 KB | — | 91.3% |
| `/fr/pricing` | 78.5 KB | — | 91.3% |
| `/fr/products` | 78.2 KB | — | 90.3% |
| `/fr/settings` | 79.2 KB | — | 93.2% |
| `/fr/team` | 78.2 KB | — | 89.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-svelte-wuchale-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 77.0 KB | — | 81.4% |
| `/en/about` | 77.9 KB | — | 88.4% |
| `/en/blog` | 78.2 KB | — | 84.9% |
| `/en/careers` | 78.5 KB | — | 87.4% |
| `/en/contact` | 78.7 KB | — | 98.8% |
| `/en/faq` | 78.2 KB | — | 88.4% |
| `/en/pricing` | 78.5 KB | — | 95.4% |
| `/en/products` | 78.2 KB | — | 90.7% |
| `/en/settings` | 79.2 KB | — | 94.2% |
| `/en/team` | 78.2 KB | — | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 77.0 KB | — | 84.5% |
| `/fr/about` | 77.9 KB | — | 86.4% |
| `/fr/blog` | 78.2 KB | — | 87.4% |
| `/fr/careers` | 78.5 KB | — | 86.5% |
| `/fr/contact` | 78.7 KB | — | 98.1% |
| `/fr/faq` | 78.2 KB | — | 91.3% |
| `/fr/pricing` | 78.5 KB | — | 91.3% |
| `/fr/products` | 78.2 KB | — | 90.3% |
| `/fr/settings` | 79.2 KB | — | 93.2% |
| `/fr/team` | 78.2 KB | — | 89.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-svelte-wuchale-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 77.0 KB | — | 81.4% |
| `/en/about` | 77.9 KB | — | 88.4% |
| `/en/blog` | 78.2 KB | — | 84.9% |
| `/en/careers` | 78.5 KB | — | 87.4% |
| `/en/contact` | 78.7 KB | — | 98.8% |
| `/en/faq` | 78.2 KB | — | 88.4% |
| `/en/pricing` | 78.5 KB | — | 95.4% |
| `/en/products` | 78.2 KB | — | 90.7% |
| `/en/settings` | 79.2 KB | — | 94.2% |
| `/en/team` | 78.2 KB | — | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 77.0 KB | — | 84.5% |
| `/fr/about` | 77.9 KB | — | 86.4% |
| `/fr/blog` | 78.2 KB | — | 87.4% |
| `/fr/careers` | 78.5 KB | — | 86.5% |
| `/fr/contact` | 78.7 KB | — | 98.1% |
| `/fr/faq` | 78.2 KB | — | 91.3% |
| `/fr/pricing` | 78.5 KB | — | 91.3% |
| `/fr/products` | 78.2 KB | — | 90.3% |
| `/fr/settings` | 79.2 KB | — | 93.2% |
| `/fr/team` | 78.2 KB | — | 89.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-svelte-wuchale-static/bundle/rollup-visualizer.html)

</details>

---

## Coverage

| Metric | Count |
| :--- | :--- |
| Total libraries | 7 |
| Total app entries | 10 |
| With lib size data | 6 |
| With page bundle data | 28 |
| With component data | 28 |
| With reactivity data | 16 |
| With rendering data | 16 |
