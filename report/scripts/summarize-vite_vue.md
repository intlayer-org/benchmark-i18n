# Vite + Vue — i18n Benchmark Results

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

- [@intlayer/vue-i18n](#intlayer-vue-i18n)
- [base](#base)
- [fluent-vue](#fluent-vue)
- [intlayer](#intlayer)
- [paraglide-js](#paraglide-js)
- [tolgee](#tolgee)
- [vue-i18n](#vue-i18n)

## @intlayer/vue-i18n

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 9.8.3 | 12.5 KB | 38.4 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 121.8 KB | 50.0% | 90.0% | 84.3 KB | 2.2 ms | — | 13.0 ms | 5.3 ms |
| Dynamic | ↳ Static | 121.8 KB | 50.0% | 90.0% | 84.3 KB | 2.2 ms | — | 13.0 ms | 5.3 ms |
| Scoped Static | ↳ Static | 121.8 KB | 50.0% | 90.0% | 84.3 KB | 2.2 ms | — | 13.0 ms | 5.3 ms |
| Scoped Dynamic | ↳ Static | 121.8 KB | 50.0% | 90.0% | 84.3 KB | 2.2 ms | — | 13.0 ms | 5.3 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 122.0 KB | 53.8% | 81.8% |
| `/en/about` | 121.6 KB | 53.8% | 88.6% |
| `/en/blog` | 121.5 KB | 53.8% | 85.2% |
| `/en/careers` | 122.1 KB | 53.8% | 87.5% |
| `/en/contact` | 121.8 KB | 53.8% | 98.9% |
| `/en/faq` | 121.3 KB | 53.8% | 88.6% |
| `/en/pricing` | 121.7 KB | 53.8% | 95.5% |
| `/en/products` | 121.4 KB | 53.8% | 90.9% |
| `/en/settings` | 123.2 KB | 53.8% | 94.3% |
| `/en/team` | 121.4 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 122.0 KB | 46.2% | 83.5% |
| `/fr/about` | 121.6 KB | 46.2% | 86.4% |
| `/fr/blog` | 121.5 KB | 46.2% | 87.4% |
| `/fr/careers` | 122.1 KB | 46.2% | 87.4% |
| `/fr/contact` | 121.8 KB | 46.2% | 99.0% |
| `/fr/faq` | 121.3 KB | 46.2% | 90.3% |
| `/fr/pricing` | 121.7 KB | 46.2% | 91.3% |
| `/fr/products` | 121.4 KB | 46.2% | 90.3% |
| `/fr/settings` | 123.2 KB | 46.2% | 94.2% |
| `/fr/team` | 121.4 KB | 46.2% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-vue-intlayer-compat-vue-i18n-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 2.4 ms | 1.6 ms | 5.4 ms | 0.0 ms |
| `fr` | 2.0 ms | 1.6 ms | 3.0 ms | 0.0 ms |

</details>

<details>
<summary><strong>Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 13.3 ms | 5.6 ms | 1.9 ms |
| `fr` | 12.7 ms | 4.9 ms | 1.8 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 122.0 KB | 53.8% | 81.8% |
| `/en/about` | 121.6 KB | 53.8% | 88.6% |
| `/en/blog` | 121.5 KB | 53.8% | 85.2% |
| `/en/careers` | 122.1 KB | 53.8% | 87.5% |
| `/en/contact` | 121.8 KB | 53.8% | 98.9% |
| `/en/faq` | 121.3 KB | 53.8% | 88.6% |
| `/en/pricing` | 121.7 KB | 53.8% | 95.5% |
| `/en/products` | 121.4 KB | 53.8% | 90.9% |
| `/en/settings` | 123.2 KB | 53.8% | 94.3% |
| `/en/team` | 121.4 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 122.0 KB | 46.2% | 83.5% |
| `/fr/about` | 121.6 KB | 46.2% | 86.4% |
| `/fr/blog` | 121.5 KB | 46.2% | 87.4% |
| `/fr/careers` | 122.1 KB | 46.2% | 87.4% |
| `/fr/contact` | 121.8 KB | 46.2% | 99.0% |
| `/fr/faq` | 121.3 KB | 46.2% | 90.3% |
| `/fr/pricing` | 121.7 KB | 46.2% | 91.3% |
| `/fr/products` | 121.4 KB | 46.2% | 90.3% |
| `/fr/settings` | 123.2 KB | 46.2% | 94.2% |
| `/fr/team` | 121.4 KB | 46.2% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-vue-intlayer-compat-vue-i18n-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 2.4 ms | 1.6 ms | 5.4 ms | 0.0 ms |
| `fr` | 2.0 ms | 1.6 ms | 3.0 ms | 0.0 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 13.3 ms | 5.6 ms | 1.9 ms |
| `fr` | 12.7 ms | 4.9 ms | 1.8 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 122.0 KB | 53.8% | 81.8% |
| `/en/about` | 121.6 KB | 53.8% | 88.6% |
| `/en/blog` | 121.5 KB | 53.8% | 85.2% |
| `/en/careers` | 122.1 KB | 53.8% | 87.5% |
| `/en/contact` | 121.8 KB | 53.8% | 98.9% |
| `/en/faq` | 121.3 KB | 53.8% | 88.6% |
| `/en/pricing` | 121.7 KB | 53.8% | 95.5% |
| `/en/products` | 121.4 KB | 53.8% | 90.9% |
| `/en/settings` | 123.2 KB | 53.8% | 94.3% |
| `/en/team` | 121.4 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 122.0 KB | 46.2% | 83.5% |
| `/fr/about` | 121.6 KB | 46.2% | 86.4% |
| `/fr/blog` | 121.5 KB | 46.2% | 87.4% |
| `/fr/careers` | 122.1 KB | 46.2% | 87.4% |
| `/fr/contact` | 121.8 KB | 46.2% | 99.0% |
| `/fr/faq` | 121.3 KB | 46.2% | 90.3% |
| `/fr/pricing` | 121.7 KB | 46.2% | 91.3% |
| `/fr/products` | 121.4 KB | 46.2% | 90.3% |
| `/fr/settings` | 123.2 KB | 46.2% | 94.2% |
| `/fr/team` | 121.4 KB | 46.2% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-vue-intlayer-compat-vue-i18n-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 2.4 ms | 1.6 ms | 5.4 ms | 0.0 ms |
| `fr` | 2.0 ms | 1.6 ms | 3.0 ms | 0.0 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 13.3 ms | 5.6 ms | 1.9 ms |
| `fr` | 12.7 ms | 4.9 ms | 1.8 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 122.0 KB | 53.8% | 81.8% |
| `/en/about` | 121.6 KB | 53.8% | 88.6% |
| `/en/blog` | 121.5 KB | 53.8% | 85.2% |
| `/en/careers` | 122.1 KB | 53.8% | 87.5% |
| `/en/contact` | 121.8 KB | 53.8% | 98.9% |
| `/en/faq` | 121.3 KB | 53.8% | 88.6% |
| `/en/pricing` | 121.7 KB | 53.8% | 95.5% |
| `/en/products` | 121.4 KB | 53.8% | 90.9% |
| `/en/settings` | 123.2 KB | 53.8% | 94.3% |
| `/en/team` | 121.4 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 122.0 KB | 46.2% | 83.5% |
| `/fr/about` | 121.6 KB | 46.2% | 86.4% |
| `/fr/blog` | 121.5 KB | 46.2% | 87.4% |
| `/fr/careers` | 122.1 KB | 46.2% | 87.4% |
| `/fr/contact` | 121.8 KB | 46.2% | 99.0% |
| `/fr/faq` | 121.3 KB | 46.2% | 90.3% |
| `/fr/pricing` | 121.7 KB | 46.2% | 91.3% |
| `/fr/products` | 121.4 KB | 46.2% | 90.3% |
| `/fr/settings` | 123.2 KB | 46.2% | 94.2% |
| `/fr/team` | 121.4 KB | 46.2% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-vue-intlayer-compat-vue-i18n-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 2.4 ms | 1.6 ms | 5.4 ms | 0.0 ms |
| `fr` | 2.0 ms | 1.6 ms | 3.0 ms | 0.0 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 13.3 ms | 5.6 ms | 1.9 ms |
| `fr` | 12.7 ms | 4.9 ms | 1.8 ms |

</details>

---

## base

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| — | 0.0 KB | 0.0 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 41.3 KB | 0.0% | 0.0% | 0.9 KB | 1.6 ms | — | 13.4 ms | 5.3 ms |
| Dynamic | ✅ | 41.3 KB | 0.0% | 0.0% | 0.9 KB | 1.6 ms | — | 13.4 ms | 5.3 ms |
| Scoped Static | ✅ | 41.3 KB | 0.0% | 0.0% | 0.9 KB | 1.6 ms | — | 13.4 ms | 5.3 ms |
| Scoped Dynamic | ✅ | 41.3 KB | 0.0% | 0.0% | 0.9 KB | 1.6 ms | — | 13.4 ms | 5.3 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 42.2 KB | 0.0% | 0.0% |
| `/en/about` | 41.4 KB | 0.0% | 0.0% |
| `/en/blog` | 41.0 KB | 0.0% | 0.0% |
| `/en/careers` | 41.5 KB | 0.0% | 0.0% |
| `/en/contact` | 40.8 KB | 0.0% | 0.0% |
| `/en/faq` | 41.3 KB | 0.0% | 0.0% |
| `/en/pricing` | 40.9 KB | 0.0% | 0.0% |
| `/en/products` | 40.9 KB | 0.0% | 0.0% |
| `/en/settings` | 42.1 KB | 0.0% | 0.0% |
| `/en/team` | 41.0 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 42.2 KB | 0.0% | 0.0% |
| `/fr/about` | 41.4 KB | 0.0% | 0.0% |
| `/fr/blog` | 41.0 KB | 0.0% | 0.0% |
| `/fr/careers` | 41.5 KB | 0.0% | 0.0% |
| `/fr/contact` | 40.8 KB | 0.0% | 0.0% |
| `/fr/faq` | 41.3 KB | 0.0% | 0.0% |
| `/fr/pricing` | 40.9 KB | 0.0% | 0.0% |
| `/fr/products` | 40.9 KB | 0.0% | 0.0% |
| `/fr/settings` | 42.1 KB | 0.0% | 0.0% |
| `/fr/team` | 41.0 KB | 0.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-vue-base-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 1.8 ms | 1.1 ms | 3.9 ms | 0.0 ms |
| `fr` | 1.4 ms | 1.1 ms | 2.2 ms | 0.0 ms |

</details>

<details>
<summary><strong>Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 14.1 ms | 5.6 ms | 1.6 ms |
| `fr` | 12.8 ms | 5.0 ms | 1.8 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 42.2 KB | 0.0% | 0.0% |
| `/en/about` | 41.4 KB | 0.0% | 0.0% |
| `/en/blog` | 41.0 KB | 0.0% | 0.0% |
| `/en/careers` | 41.5 KB | 0.0% | 0.0% |
| `/en/contact` | 40.8 KB | 0.0% | 0.0% |
| `/en/faq` | 41.3 KB | 0.0% | 0.0% |
| `/en/pricing` | 40.9 KB | 0.0% | 0.0% |
| `/en/products` | 40.9 KB | 0.0% | 0.0% |
| `/en/settings` | 42.1 KB | 0.0% | 0.0% |
| `/en/team` | 41.0 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 42.2 KB | 0.0% | 0.0% |
| `/fr/about` | 41.4 KB | 0.0% | 0.0% |
| `/fr/blog` | 41.0 KB | 0.0% | 0.0% |
| `/fr/careers` | 41.5 KB | 0.0% | 0.0% |
| `/fr/contact` | 40.8 KB | 0.0% | 0.0% |
| `/fr/faq` | 41.3 KB | 0.0% | 0.0% |
| `/fr/pricing` | 40.9 KB | 0.0% | 0.0% |
| `/fr/products` | 40.9 KB | 0.0% | 0.0% |
| `/fr/settings` | 42.1 KB | 0.0% | 0.0% |
| `/fr/team` | 41.0 KB | 0.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-vue-base-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 1.8 ms | 1.1 ms | 3.9 ms | 0.0 ms |
| `fr` | 1.4 ms | 1.1 ms | 2.2 ms | 0.0 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 14.1 ms | 5.6 ms | 1.6 ms |
| `fr` | 12.8 ms | 5.0 ms | 1.8 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 42.2 KB | 0.0% | 0.0% |
| `/en/about` | 41.4 KB | 0.0% | 0.0% |
| `/en/blog` | 41.0 KB | 0.0% | 0.0% |
| `/en/careers` | 41.5 KB | 0.0% | 0.0% |
| `/en/contact` | 40.8 KB | 0.0% | 0.0% |
| `/en/faq` | 41.3 KB | 0.0% | 0.0% |
| `/en/pricing` | 40.9 KB | 0.0% | 0.0% |
| `/en/products` | 40.9 KB | 0.0% | 0.0% |
| `/en/settings` | 42.1 KB | 0.0% | 0.0% |
| `/en/team` | 41.0 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 42.2 KB | 0.0% | 0.0% |
| `/fr/about` | 41.4 KB | 0.0% | 0.0% |
| `/fr/blog` | 41.0 KB | 0.0% | 0.0% |
| `/fr/careers` | 41.5 KB | 0.0% | 0.0% |
| `/fr/contact` | 40.8 KB | 0.0% | 0.0% |
| `/fr/faq` | 41.3 KB | 0.0% | 0.0% |
| `/fr/pricing` | 40.9 KB | 0.0% | 0.0% |
| `/fr/products` | 40.9 KB | 0.0% | 0.0% |
| `/fr/settings` | 42.1 KB | 0.0% | 0.0% |
| `/fr/team` | 41.0 KB | 0.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-vue-base-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 1.8 ms | 1.1 ms | 3.9 ms | 0.0 ms |
| `fr` | 1.4 ms | 1.1 ms | 2.2 ms | 0.0 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 14.1 ms | 5.6 ms | 1.6 ms |
| `fr` | 12.8 ms | 5.0 ms | 1.8 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 42.2 KB | 0.0% | 0.0% |
| `/en/about` | 41.4 KB | 0.0% | 0.0% |
| `/en/blog` | 41.0 KB | 0.0% | 0.0% |
| `/en/careers` | 41.5 KB | 0.0% | 0.0% |
| `/en/contact` | 40.8 KB | 0.0% | 0.0% |
| `/en/faq` | 41.3 KB | 0.0% | 0.0% |
| `/en/pricing` | 40.9 KB | 0.0% | 0.0% |
| `/en/products` | 40.9 KB | 0.0% | 0.0% |
| `/en/settings` | 42.1 KB | 0.0% | 0.0% |
| `/en/team` | 41.0 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 42.2 KB | 0.0% | 0.0% |
| `/fr/about` | 41.4 KB | 0.0% | 0.0% |
| `/fr/blog` | 41.0 KB | 0.0% | 0.0% |
| `/fr/careers` | 41.5 KB | 0.0% | 0.0% |
| `/fr/contact` | 40.8 KB | 0.0% | 0.0% |
| `/fr/faq` | 41.3 KB | 0.0% | 0.0% |
| `/fr/pricing` | 40.9 KB | 0.0% | 0.0% |
| `/fr/products` | 40.9 KB | 0.0% | 0.0% |
| `/fr/settings` | 42.1 KB | 0.0% | 0.0% |
| `/fr/team` | 41.0 KB | 0.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-vue-base-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 1.8 ms | 1.1 ms | 3.9 ms | 0.0 ms |
| `fr` | 1.4 ms | 1.1 ms | 2.2 ms | 0.0 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 14.1 ms | 5.6 ms | 1.6 ms |
| `fr` | 12.8 ms | 5.0 ms | 1.8 ms |

</details>

---

## fluent-vue

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 3.8.2 | 29.5 KB | 98.3 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 171.8 KB | 50.0% | 90.0% | 156.3 KB | 2.5 ms | — | 24.9 ms | 18.3 ms |
| Dynamic | ↳ Static | 171.8 KB | 50.0% | 90.0% | 156.3 KB | 2.5 ms | — | 24.9 ms | 18.3 ms |
| Scoped Static | 🔶 | 72.9 KB | 50.0% | 60.3% | 36.9 KB | — | — | — | — |
| Scoped Dynamic | 🔶 | 51.3 KB | 0.0% | 0.0% | 29.9 KB | — | — | — | — |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 172.1 KB | 53.8% | 81.8% |
| `/en/about` | 171.6 KB | 53.8% | 88.6% |
| `/en/blog` | 171.5 KB | 53.8% | 85.2% |
| `/en/careers` | 172.2 KB | 53.8% | 87.5% |
| `/en/contact` | 171.8 KB | 53.8% | 98.9% |
| `/en/faq` | 171.0 KB | 53.8% | 88.6% |
| `/en/pricing` | 171.8 KB | 53.8% | 95.5% |
| `/en/products` | 171.6 KB | 53.8% | 90.9% |
| `/en/settings` | 173.5 KB | 53.8% | 94.3% |
| `/en/team` | 171.1 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 172.1 KB | 46.2% | 83.5% |
| `/fr/about` | 171.6 KB | 46.2% | 86.4% |
| `/fr/blog` | 171.5 KB | 46.2% | 87.4% |
| `/fr/careers` | 172.2 KB | 46.2% | 87.4% |
| `/fr/contact` | 171.8 KB | 46.2% | 99.0% |
| `/fr/faq` | 171.0 KB | 46.2% | 90.3% |
| `/fr/pricing` | 171.8 KB | 46.2% | 91.3% |
| `/fr/products` | 171.6 KB | 46.2% | 90.3% |
| `/fr/settings` | 173.5 KB | 46.2% | 94.2% |
| `/fr/team` | 171.1 KB | 46.2% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-vue-fluent-vue-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 2.5 ms | 1.8 ms | 4.9 ms | 0.0 ms |
| `fr` | 2.4 ms | 1.8 ms | 3.4 ms | 0.0 ms |

</details>

<details>
<summary><strong>Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 24.3 ms | 17.7 ms | 1.9 ms |
| `fr` | 25.4 ms | 18.8 ms | 2.0 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 172.1 KB | 53.8% | 81.8% |
| `/en/about` | 171.6 KB | 53.8% | 88.6% |
| `/en/blog` | 171.5 KB | 53.8% | 85.2% |
| `/en/careers` | 172.2 KB | 53.8% | 87.5% |
| `/en/contact` | 171.8 KB | 53.8% | 98.9% |
| `/en/faq` | 171.0 KB | 53.8% | 88.6% |
| `/en/pricing` | 171.8 KB | 53.8% | 95.5% |
| `/en/products` | 171.6 KB | 53.8% | 90.9% |
| `/en/settings` | 173.5 KB | 53.8% | 94.3% |
| `/en/team` | 171.1 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 172.1 KB | 46.2% | 83.5% |
| `/fr/about` | 171.6 KB | 46.2% | 86.4% |
| `/fr/blog` | 171.5 KB | 46.2% | 87.4% |
| `/fr/careers` | 172.2 KB | 46.2% | 87.4% |
| `/fr/contact` | 171.8 KB | 46.2% | 99.0% |
| `/fr/faq` | 171.0 KB | 46.2% | 90.3% |
| `/fr/pricing` | 171.8 KB | 46.2% | 91.3% |
| `/fr/products` | 171.6 KB | 46.2% | 90.3% |
| `/fr/settings` | 173.5 KB | 46.2% | 94.2% |
| `/fr/team` | 171.1 KB | 46.2% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-vue-fluent-vue-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 2.5 ms | 1.8 ms | 4.9 ms | 0.0 ms |
| `fr` | 2.4 ms | 1.8 ms | 3.4 ms | 0.0 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 24.3 ms | 17.7 ms | 1.9 ms |
| `fr` | 25.4 ms | 18.8 ms | 2.0 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 68.2 KB | 51.3% | 0.0% |
| `/en/about` | 78.2 KB | 54.0% | 61.5% |
| `/en/blog` | 73.6 KB | 50.8% | 55.2% |
| `/en/careers` | 74.4 KB | 52.4% | 59.3% |
| `/en/contact` | 70.0 KB | 51.2% | 94.1% |
| `/en/faq` | 76.2 KB | 50.8% | 61.5% |
| `/en/pricing` | 71.4 KB | 55.8% | 80.0% |
| `/en/products` | 72.3 KB | 52.7% | 66.7% |
| `/en/settings` | 72.6 KB | 52.0% | 76.2% |
| `/en/team` | 72.1 KB | 50.8% | 61.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 68.2 KB | 48.7% | 0.0% |
| `/fr/about` | 78.2 KB | 46.0% | 54.8% |
| `/fr/blog` | 73.6 KB | 49.2% | 56.7% |
| `/fr/careers` | 74.4 KB | 47.6% | 56.7% |
| `/fr/contact` | 70.0 KB | 48.8% | 94.4% |
| `/fr/faq` | 76.2 KB | 49.2% | 63.0% |
| `/fr/pricing` | 71.4 KB | 44.2% | 65.4% |
| `/fr/products` | 72.3 KB | 47.3% | 63.0% |
| `/fr/settings` | 72.6 KB | 48.0% | 73.9% |
| `/fr/team` | 72.1 KB | 49.2% | 63.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-vue-fluent-vue-scoped-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 52.4 KB | 0.0% | 0.0% |
| `/en/about` | 51.4 KB | 0.0% | 0.0% |
| `/en/blog` | 50.9 KB | 0.0% | 0.0% |
| `/en/careers` | 51.5 KB | 0.0% | 0.0% |
| `/en/contact` | 50.8 KB | 0.0% | 0.0% |
| `/en/faq` | 50.8 KB | 0.0% | 0.0% |
| `/en/pricing` | 50.9 KB | 0.0% | 0.0% |
| `/en/products` | 50.8 KB | 0.0% | 0.0% |
| `/en/settings` | 52.3 KB | 0.0% | 0.0% |
| `/en/team` | 50.5 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 52.6 KB | 0.0% | 0.0% |
| `/fr/about` | 51.5 KB | 0.0% | 0.0% |
| `/fr/blog` | 51.0 KB | 0.0% | 0.0% |
| `/fr/careers` | 51.7 KB | 0.0% | 0.0% |
| `/fr/contact` | 50.9 KB | 0.0% | 0.0% |
| `/fr/faq` | 50.7 KB | 0.0% | 0.0% |
| `/fr/pricing` | 51.0 KB | 0.0% | 0.0% |
| `/fr/products` | 50.9 KB | 0.0% | 0.0% |
| `/fr/settings` | 52.5 KB | 0.0% | 0.0% |
| `/fr/team` | 50.6 KB | 0.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-vue-fluent-vue-scoped-dynamic/bundle/rollup-visualizer.html)

</details>

---

## intlayer

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 9.8.3 | 5.2 KB | 15.6 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 120.6 KB | 50.0% | 90.0% | 75.1 KB | 2.5 ms | — | 13.7 ms | 5.8 ms |
| Dynamic | ✅ | 120.6 KB | 50.0% | 90.0% | 75.1 KB | 2.5 ms | — | 15.4 ms | 6.6 ms |
| Scoped Static | ↳ Static | 120.6 KB | 50.0% | 90.0% | 75.1 KB | 2.5 ms | — | 13.7 ms | 5.8 ms |
| Scoped Dynamic | ↳ Dynamic | 120.6 KB | 50.0% | 90.0% | 75.1 KB | 2.5 ms | — | 15.4 ms | 6.6 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 120.9 KB | 53.7% | 82.6% |
| `/en/about` | 120.3 KB | 53.7% | 88.4% |
| `/en/blog` | 120.3 KB | 53.7% | 84.9% |
| `/en/careers` | 120.9 KB | 53.7% | 87.2% |
| `/en/contact` | 120.6 KB | 53.7% | 98.8% |
| `/en/faq` | 120.2 KB | 53.7% | 88.4% |
| `/en/pricing` | 120.6 KB | 53.7% | 95.3% |
| `/en/products` | 120.3 KB | 53.7% | 90.7% |
| `/en/settings` | 122.1 KB | 53.7% | 95.3% |
| `/en/team` | 120.2 KB | 53.7% | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 120.9 KB | 46.3% | 84.0% |
| `/fr/about` | 120.3 KB | 46.3% | 86.0% |
| `/fr/blog` | 120.3 KB | 46.3% | 87.0% |
| `/fr/careers` | 120.9 KB | 46.3% | 88.0% |
| `/fr/contact` | 120.6 KB | 46.3% | 99.0% |
| `/fr/faq` | 120.2 KB | 46.3% | 90.0% |
| `/fr/pricing` | 120.6 KB | 46.3% | 91.0% |
| `/fr/products` | 120.3 KB | 46.3% | 90.0% |
| `/fr/settings` | 122.1 KB | 46.3% | 95.0% |
| `/fr/team` | 120.2 KB | 46.3% | 90.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-vue-intlayer-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 2.6 ms | 1.8 ms | 5.2 ms | 0.0 ms |
| `fr` | 2.5 ms | 1.9 ms | 4.3 ms | 0.0 ms |

</details>

<details>
<summary><strong>Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 14.2 ms | 6.1 ms | 2.1 ms |
| `fr` | 13.1 ms | 5.6 ms | 2.1 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 120.9 KB | 53.7% | 82.6% |
| `/en/about` | 120.3 KB | 53.7% | 88.4% |
| `/en/blog` | 120.3 KB | 53.7% | 84.9% |
| `/en/careers` | 120.9 KB | 53.7% | 87.2% |
| `/en/contact` | 120.6 KB | 53.7% | 98.8% |
| `/en/faq` | 120.2 KB | 53.7% | 88.4% |
| `/en/pricing` | 120.6 KB | 53.7% | 95.3% |
| `/en/products` | 120.3 KB | 53.7% | 90.7% |
| `/en/settings` | 122.1 KB | 53.7% | 95.3% |
| `/en/team` | 120.2 KB | 53.7% | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 120.9 KB | 46.3% | 84.0% |
| `/fr/about` | 120.3 KB | 46.3% | 86.0% |
| `/fr/blog` | 120.3 KB | 46.3% | 87.0% |
| `/fr/careers` | 120.9 KB | 46.3% | 88.0% |
| `/fr/contact` | 120.6 KB | 46.3% | 99.0% |
| `/fr/faq` | 120.2 KB | 46.3% | 90.0% |
| `/fr/pricing` | 120.6 KB | 46.3% | 91.0% |
| `/fr/products` | 120.3 KB | 46.3% | 90.0% |
| `/fr/settings` | 122.1 KB | 46.3% | 95.0% |
| `/fr/team` | 120.2 KB | 46.3% | 90.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-vue-intlayer-dynamic/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 2.6 ms | 1.7 ms | 5.5 ms | 0.0 ms |
| `fr` | 2.5 ms | 1.9 ms | 4.0 ms | 0.0 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 16.9 ms | 8.0 ms | 2.8 ms |
| `fr` | 13.8 ms | 5.3 ms | 2.1 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 120.9 KB | 53.7% | 82.6% |
| `/en/about` | 120.3 KB | 53.7% | 88.4% |
| `/en/blog` | 120.3 KB | 53.7% | 84.9% |
| `/en/careers` | 120.9 KB | 53.7% | 87.2% |
| `/en/contact` | 120.6 KB | 53.7% | 98.8% |
| `/en/faq` | 120.2 KB | 53.7% | 88.4% |
| `/en/pricing` | 120.6 KB | 53.7% | 95.3% |
| `/en/products` | 120.3 KB | 53.7% | 90.7% |
| `/en/settings` | 122.1 KB | 53.7% | 95.3% |
| `/en/team` | 120.2 KB | 53.7% | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 120.9 KB | 46.3% | 84.0% |
| `/fr/about` | 120.3 KB | 46.3% | 86.0% |
| `/fr/blog` | 120.3 KB | 46.3% | 87.0% |
| `/fr/careers` | 120.9 KB | 46.3% | 88.0% |
| `/fr/contact` | 120.6 KB | 46.3% | 99.0% |
| `/fr/faq` | 120.2 KB | 46.3% | 90.0% |
| `/fr/pricing` | 120.6 KB | 46.3% | 91.0% |
| `/fr/products` | 120.3 KB | 46.3% | 90.0% |
| `/fr/settings` | 122.1 KB | 46.3% | 95.0% |
| `/fr/team` | 120.2 KB | 46.3% | 90.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-vue-intlayer-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 2.6 ms | 1.8 ms | 5.2 ms | 0.0 ms |
| `fr` | 2.5 ms | 1.9 ms | 4.3 ms | 0.0 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 14.2 ms | 6.1 ms | 2.1 ms |
| `fr` | 13.1 ms | 5.6 ms | 2.1 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 120.9 KB | 53.7% | 82.6% |
| `/en/about` | 120.3 KB | 53.7% | 88.4% |
| `/en/blog` | 120.3 KB | 53.7% | 84.9% |
| `/en/careers` | 120.9 KB | 53.7% | 87.2% |
| `/en/contact` | 120.6 KB | 53.7% | 98.8% |
| `/en/faq` | 120.2 KB | 53.7% | 88.4% |
| `/en/pricing` | 120.6 KB | 53.7% | 95.3% |
| `/en/products` | 120.3 KB | 53.7% | 90.7% |
| `/en/settings` | 122.1 KB | 53.7% | 95.3% |
| `/en/team` | 120.2 KB | 53.7% | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 120.9 KB | 46.3% | 84.0% |
| `/fr/about` | 120.3 KB | 46.3% | 86.0% |
| `/fr/blog` | 120.3 KB | 46.3% | 87.0% |
| `/fr/careers` | 120.9 KB | 46.3% | 88.0% |
| `/fr/contact` | 120.6 KB | 46.3% | 99.0% |
| `/fr/faq` | 120.2 KB | 46.3% | 90.0% |
| `/fr/pricing` | 120.6 KB | 46.3% | 91.0% |
| `/fr/products` | 120.3 KB | 46.3% | 90.0% |
| `/fr/settings` | 122.1 KB | 46.3% | 95.0% |
| `/fr/team` | 120.2 KB | 46.3% | 90.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-vue-intlayer-dynamic/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 2.6 ms | 1.7 ms | 5.5 ms | 0.0 ms |
| `fr` | 2.5 ms | 1.9 ms | 4.0 ms | 0.0 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 16.9 ms | 8.0 ms | 2.8 ms |
| `fr` | 13.8 ms | 5.3 ms | 2.1 ms |

</details>

---

## paraglide-js

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 2.25.1 | 72.6 KB | 249.5 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | 🔶 | 120.7 KB | 50.0% | 90.0% | 72.5 KB | — | — | — | — |
| Dynamic | ↳ Static | 120.7 KB | 50.0% | 90.0% | 72.5 KB | — | — | — | — |
| Scoped Static | ↳ Static | 120.7 KB | 50.0% | 90.0% | 72.5 KB | — | — | — | — |
| Scoped Dynamic | ↳ Static | 120.7 KB | 50.0% | 90.0% | 72.5 KB | — | — | — | — |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 120.9 KB | 53.8% | 81.8% |
| `/en/about` | 120.4 KB | 53.8% | 88.6% |
| `/en/blog` | 120.4 KB | 53.8% | 85.2% |
| `/en/careers` | 120.9 KB | 53.8% | 87.5% |
| `/en/contact` | 120.7 KB | 53.8% | 98.9% |
| `/en/faq` | 120.2 KB | 53.8% | 88.6% |
| `/en/pricing` | 120.6 KB | 53.8% | 95.5% |
| `/en/products` | 120.4 KB | 53.8% | 90.9% |
| `/en/settings` | 122.0 KB | 53.8% | 94.3% |
| `/en/team` | 120.3 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 120.9 KB | 46.2% | 83.5% |
| `/fr/about` | 120.4 KB | 46.2% | 86.4% |
| `/fr/blog` | 120.4 KB | 46.2% | 87.4% |
| `/fr/careers` | 120.9 KB | 46.2% | 87.4% |
| `/fr/contact` | 120.7 KB | 46.2% | 99.0% |
| `/fr/faq` | 120.2 KB | 46.2% | 90.3% |
| `/fr/pricing` | 120.6 KB | 46.2% | 91.3% |
| `/fr/products` | 120.4 KB | 46.2% | 90.3% |
| `/fr/settings` | 122.0 KB | 46.2% | 94.2% |
| `/fr/team` | 120.3 KB | 46.2% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-vue-paraglide-js-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 120.9 KB | 53.8% | 81.8% |
| `/en/about` | 120.4 KB | 53.8% | 88.6% |
| `/en/blog` | 120.4 KB | 53.8% | 85.2% |
| `/en/careers` | 120.9 KB | 53.8% | 87.5% |
| `/en/contact` | 120.7 KB | 53.8% | 98.9% |
| `/en/faq` | 120.2 KB | 53.8% | 88.6% |
| `/en/pricing` | 120.6 KB | 53.8% | 95.5% |
| `/en/products` | 120.4 KB | 53.8% | 90.9% |
| `/en/settings` | 122.0 KB | 53.8% | 94.3% |
| `/en/team` | 120.3 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 120.9 KB | 46.2% | 83.5% |
| `/fr/about` | 120.4 KB | 46.2% | 86.4% |
| `/fr/blog` | 120.4 KB | 46.2% | 87.4% |
| `/fr/careers` | 120.9 KB | 46.2% | 87.4% |
| `/fr/contact` | 120.7 KB | 46.2% | 99.0% |
| `/fr/faq` | 120.2 KB | 46.2% | 90.3% |
| `/fr/pricing` | 120.6 KB | 46.2% | 91.3% |
| `/fr/products` | 120.4 KB | 46.2% | 90.3% |
| `/fr/settings` | 122.0 KB | 46.2% | 94.2% |
| `/fr/team` | 120.3 KB | 46.2% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-vue-paraglide-js-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 120.9 KB | 53.8% | 81.8% |
| `/en/about` | 120.4 KB | 53.8% | 88.6% |
| `/en/blog` | 120.4 KB | 53.8% | 85.2% |
| `/en/careers` | 120.9 KB | 53.8% | 87.5% |
| `/en/contact` | 120.7 KB | 53.8% | 98.9% |
| `/en/faq` | 120.2 KB | 53.8% | 88.6% |
| `/en/pricing` | 120.6 KB | 53.8% | 95.5% |
| `/en/products` | 120.4 KB | 53.8% | 90.9% |
| `/en/settings` | 122.0 KB | 53.8% | 94.3% |
| `/en/team` | 120.3 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 120.9 KB | 46.2% | 83.5% |
| `/fr/about` | 120.4 KB | 46.2% | 86.4% |
| `/fr/blog` | 120.4 KB | 46.2% | 87.4% |
| `/fr/careers` | 120.9 KB | 46.2% | 87.4% |
| `/fr/contact` | 120.7 KB | 46.2% | 99.0% |
| `/fr/faq` | 120.2 KB | 46.2% | 90.3% |
| `/fr/pricing` | 120.6 KB | 46.2% | 91.3% |
| `/fr/products` | 120.4 KB | 46.2% | 90.3% |
| `/fr/settings` | 122.0 KB | 46.2% | 94.2% |
| `/fr/team` | 120.3 KB | 46.2% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-vue-paraglide-js-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 120.9 KB | 53.8% | 81.8% |
| `/en/about` | 120.4 KB | 53.8% | 88.6% |
| `/en/blog` | 120.4 KB | 53.8% | 85.2% |
| `/en/careers` | 120.9 KB | 53.8% | 87.5% |
| `/en/contact` | 120.7 KB | 53.8% | 98.9% |
| `/en/faq` | 120.2 KB | 53.8% | 88.6% |
| `/en/pricing` | 120.6 KB | 53.8% | 95.5% |
| `/en/products` | 120.4 KB | 53.8% | 90.9% |
| `/en/settings` | 122.0 KB | 53.8% | 94.3% |
| `/en/team` | 120.3 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 120.9 KB | 46.2% | 83.5% |
| `/fr/about` | 120.4 KB | 46.2% | 86.4% |
| `/fr/blog` | 120.4 KB | 46.2% | 87.4% |
| `/fr/careers` | 120.9 KB | 46.2% | 87.4% |
| `/fr/contact` | 120.7 KB | 46.2% | 99.0% |
| `/fr/faq` | 120.2 KB | 46.2% | 90.3% |
| `/fr/pricing` | 120.6 KB | 46.2% | 91.3% |
| `/fr/products` | 120.4 KB | 46.2% | 90.3% |
| `/fr/settings` | 122.0 KB | 46.2% | 94.2% |
| `/fr/team` | 120.3 KB | 46.2% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-vue-paraglide-js-static/bundle/rollup-visualizer.html)

</details>

---

## tolgee

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 7.2.0 | 13.8 KB | 43.9 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 112.9 KB | 50.0% | 90.0% | 76.1 KB | 1.6 ms | — | 18.7 ms | 9.2 ms |
| Dynamic | ✅ | 58.8 KB | 0.0% | 90.0% | 21.2 KB | 1.7 ms | — | 11.3 ms | 10.8 ms |
| Scoped Static | ↳ Static | 112.9 KB | 50.0% | 90.0% | 76.1 KB | 1.6 ms | — | 18.7 ms | 9.2 ms |
| Scoped Dynamic | ↳ Dynamic | 58.8 KB | 0.0% | 90.0% | 21.2 KB | 1.7 ms | — | 11.3 ms | 10.8 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 113.1 KB | 53.8% | 81.8% |
| `/en/about` | 112.6 KB | 53.8% | 88.6% |
| `/en/blog` | 112.5 KB | 53.8% | 85.2% |
| `/en/careers` | 113.1 KB | 53.8% | 87.5% |
| `/en/contact` | 112.8 KB | 53.8% | 98.9% |
| `/en/faq` | 112.4 KB | 53.8% | 88.6% |
| `/en/pricing` | 112.8 KB | 53.8% | 95.5% |
| `/en/products` | 112.5 KB | 53.8% | 90.9% |
| `/en/settings` | 114.2 KB | 53.8% | 94.3% |
| `/en/team` | 112.4 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 113.1 KB | 46.2% | 83.5% |
| `/fr/about` | 112.6 KB | 46.2% | 86.4% |
| `/fr/blog` | 112.5 KB | 46.2% | 87.4% |
| `/fr/careers` | 113.1 KB | 46.2% | 87.4% |
| `/fr/contact` | 112.8 KB | 46.2% | 99.0% |
| `/fr/faq` | 112.4 KB | 46.2% | 90.3% |
| `/fr/pricing` | 112.8 KB | 46.2% | 91.3% |
| `/fr/products` | 112.5 KB | 46.2% | 90.3% |
| `/fr/settings` | 114.2 KB | 46.2% | 94.2% |
| `/fr/team` | 112.4 KB | 46.2% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-vue-tolgee-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 1.9 ms | 1.1 ms | 4.6 ms | 0.0 ms |
| `fr` | 1.3 ms | 1.1 ms | 2.1 ms | 0.0 ms |

</details>

<details>
<summary><strong>Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 18.1 ms | 9.3 ms | 1.6 ms |
| `fr` | 19.4 ms | 9.1 ms | 1.5 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 59.0 KB | 0.0% | 81.8% |
| `/en/about` | 58.6 KB | 0.0% | 88.6% |
| `/en/blog` | 58.5 KB | 0.0% | 85.2% |
| `/en/careers` | 59.1 KB | 0.0% | 87.5% |
| `/en/contact` | 58.8 KB | 0.0% | 98.9% |
| `/en/faq` | 58.3 KB | 0.0% | 88.6% |
| `/en/pricing` | 58.7 KB | 0.0% | 95.5% |
| `/en/products` | 58.4 KB | 0.0% | 90.9% |
| `/en/settings` | 60.2 KB | 0.0% | 94.3% |
| `/en/team` | 58.4 KB | 0.0% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 59.0 KB | 0.0% | 83.5% |
| `/fr/about` | 58.5 KB | 0.0% | 86.4% |
| `/fr/blog` | 58.4 KB | 0.0% | 87.4% |
| `/fr/careers` | 59.0 KB | 0.0% | 87.4% |
| `/fr/contact` | 58.7 KB | 0.0% | 99.0% |
| `/fr/faq` | 58.3 KB | 0.0% | 90.3% |
| `/fr/pricing` | 58.7 KB | 0.0% | 91.3% |
| `/fr/products` | 58.4 KB | 0.0% | 90.3% |
| `/fr/settings` | 60.1 KB | 0.0% | 94.2% |
| `/fr/team` | 58.3 KB | 0.0% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-vue-tolgee-dynamic/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 1.8 ms | 1.1 ms | 4.4 ms | 0.0 ms |
| `fr` | 1.5 ms | 1.2 ms | 2.4 ms | 0.0 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 12.9 ms | 11.8 ms | 2.0 ms |
| `fr` | 9.7 ms | 9.8 ms | 1.9 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 113.1 KB | 53.8% | 81.8% |
| `/en/about` | 112.6 KB | 53.8% | 88.6% |
| `/en/blog` | 112.5 KB | 53.8% | 85.2% |
| `/en/careers` | 113.1 KB | 53.8% | 87.5% |
| `/en/contact` | 112.8 KB | 53.8% | 98.9% |
| `/en/faq` | 112.4 KB | 53.8% | 88.6% |
| `/en/pricing` | 112.8 KB | 53.8% | 95.5% |
| `/en/products` | 112.5 KB | 53.8% | 90.9% |
| `/en/settings` | 114.2 KB | 53.8% | 94.3% |
| `/en/team` | 112.4 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 113.1 KB | 46.2% | 83.5% |
| `/fr/about` | 112.6 KB | 46.2% | 86.4% |
| `/fr/blog` | 112.5 KB | 46.2% | 87.4% |
| `/fr/careers` | 113.1 KB | 46.2% | 87.4% |
| `/fr/contact` | 112.8 KB | 46.2% | 99.0% |
| `/fr/faq` | 112.4 KB | 46.2% | 90.3% |
| `/fr/pricing` | 112.8 KB | 46.2% | 91.3% |
| `/fr/products` | 112.5 KB | 46.2% | 90.3% |
| `/fr/settings` | 114.2 KB | 46.2% | 94.2% |
| `/fr/team` | 112.4 KB | 46.2% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-vue-tolgee-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 1.9 ms | 1.1 ms | 4.6 ms | 0.0 ms |
| `fr` | 1.3 ms | 1.1 ms | 2.1 ms | 0.0 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 18.1 ms | 9.3 ms | 1.6 ms |
| `fr` | 19.4 ms | 9.1 ms | 1.5 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 59.0 KB | 0.0% | 81.8% |
| `/en/about` | 58.6 KB | 0.0% | 88.6% |
| `/en/blog` | 58.5 KB | 0.0% | 85.2% |
| `/en/careers` | 59.1 KB | 0.0% | 87.5% |
| `/en/contact` | 58.8 KB | 0.0% | 98.9% |
| `/en/faq` | 58.3 KB | 0.0% | 88.6% |
| `/en/pricing` | 58.7 KB | 0.0% | 95.5% |
| `/en/products` | 58.4 KB | 0.0% | 90.9% |
| `/en/settings` | 60.2 KB | 0.0% | 94.3% |
| `/en/team` | 58.4 KB | 0.0% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 59.0 KB | 0.0% | 83.5% |
| `/fr/about` | 58.5 KB | 0.0% | 86.4% |
| `/fr/blog` | 58.4 KB | 0.0% | 87.4% |
| `/fr/careers` | 59.0 KB | 0.0% | 87.4% |
| `/fr/contact` | 58.7 KB | 0.0% | 99.0% |
| `/fr/faq` | 58.3 KB | 0.0% | 90.3% |
| `/fr/pricing` | 58.7 KB | 0.0% | 91.3% |
| `/fr/products` | 58.4 KB | 0.0% | 90.3% |
| `/fr/settings` | 60.1 KB | 0.0% | 94.2% |
| `/fr/team` | 58.3 KB | 0.0% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-vue-tolgee-dynamic/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 1.8 ms | 1.1 ms | 4.4 ms | 0.0 ms |
| `fr` | 1.5 ms | 1.2 ms | 2.4 ms | 0.0 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 12.9 ms | 11.8 ms | 2.0 ms |
| `fr` | 9.7 ms | 9.8 ms | 1.9 ms |

</details>

---

## vue-i18n

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 11.4.0 | 24.1 KB | 82.5 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 134.9 KB | 50.0% | 90.0% | 104.8 KB | 2.5 ms | — | 12.1 ms | 5.3 ms |
| Dynamic | 🔶 | 78.8 KB | 0.0% | 90.0% | 24.6 KB | — | — | — | — |
| Scoped Static | 🔶 | 99.3 KB | 50.0% | 60.3% | 30.3 KB | — | — | — | — |
| Scoped Dynamic | 🔶 | 76.0 KB | 0.0% | 0.0% | 24.6 KB | — | — | — | — |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 135.1 KB | 53.8% | 81.8% |
| `/en/about` | 134.7 KB | 53.8% | 88.6% |
| `/en/blog` | 134.6 KB | 53.8% | 85.2% |
| `/en/careers` | 135.2 KB | 53.8% | 87.5% |
| `/en/contact` | 134.9 KB | 53.8% | 98.9% |
| `/en/faq` | 134.4 KB | 53.8% | 88.6% |
| `/en/pricing` | 134.8 KB | 53.8% | 95.5% |
| `/en/products` | 134.6 KB | 53.8% | 90.9% |
| `/en/settings` | 136.3 KB | 53.8% | 94.3% |
| `/en/team` | 134.5 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 135.1 KB | 46.2% | 83.5% |
| `/fr/about` | 134.7 KB | 46.2% | 86.4% |
| `/fr/blog` | 134.6 KB | 46.2% | 87.4% |
| `/fr/careers` | 135.2 KB | 46.2% | 87.4% |
| `/fr/contact` | 134.9 KB | 46.2% | 99.0% |
| `/fr/faq` | 134.4 KB | 46.2% | 90.3% |
| `/fr/pricing` | 134.8 KB | 46.2% | 91.3% |
| `/fr/products` | 134.6 KB | 46.2% | 90.3% |
| `/fr/settings` | 136.3 KB | 46.2% | 94.2% |
| `/fr/team` | 134.5 KB | 46.2% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-vue-i18n-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 2.8 ms | 1.9 ms | 6.0 ms | 0.0 ms |
| `fr` | 2.3 ms | 1.9 ms | 3.5 ms | 0.0 ms |

</details>

<details>
<summary><strong>Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 12.4 ms | 5.5 ms | 2.0 ms |
| `fr` | 11.8 ms | 5.2 ms | 1.9 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 79.1 KB | 0.0% | 81.8% |
| `/en/about` | 78.6 KB | 0.0% | 88.6% |
| `/en/blog` | 78.5 KB | 0.0% | 85.2% |
| `/en/careers` | 79.1 KB | 0.0% | 87.5% |
| `/en/contact` | 78.8 KB | 0.0% | 98.9% |
| `/en/faq` | 78.4 KB | 0.0% | 88.6% |
| `/en/pricing` | 78.8 KB | 0.0% | 95.5% |
| `/en/products` | 78.5 KB | 0.0% | 90.9% |
| `/en/settings` | 80.2 KB | 0.0% | 94.3% |
| `/en/team` | 78.5 KB | 0.0% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 79.0 KB | 0.0% | 83.5% |
| `/fr/about` | 78.6 KB | 0.0% | 86.4% |
| `/fr/blog` | 78.5 KB | 0.0% | 87.4% |
| `/fr/careers` | 79.1 KB | 0.0% | 87.4% |
| `/fr/contact` | 78.8 KB | 0.0% | 99.0% |
| `/fr/faq` | 78.3 KB | 0.0% | 90.3% |
| `/fr/pricing` | 78.7 KB | 0.0% | 91.3% |
| `/fr/products` | 78.5 KB | 0.0% | 90.3% |
| `/fr/settings` | 80.2 KB | 0.0% | 94.2% |
| `/fr/team` | 78.4 KB | 0.0% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-vue-i18n-dynamic/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 93.9 KB | 51.3% | 0.0% |
| `/en/about` | 105.3 KB | 54.0% | 61.5% |
| `/en/blog` | 100.2 KB | 50.8% | 55.2% |
| `/en/careers` | 100.9 KB | 52.4% | 59.3% |
| `/en/contact` | 96.1 KB | 51.2% | 94.1% |
| `/en/faq` | 103.4 KB | 50.8% | 61.5% |
| `/en/pricing` | 97.6 KB | 55.8% | 80.0% |
| `/en/products` | 98.6 KB | 52.6% | 66.7% |
| `/en/settings` | 98.8 KB | 52.0% | 76.2% |
| `/en/team` | 98.7 KB | 50.8% | 61.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 93.9 KB | 48.7% | 0.0% |
| `/fr/about` | 105.3 KB | 46.0% | 54.8% |
| `/fr/blog` | 100.2 KB | 49.2% | 56.7% |
| `/fr/careers` | 100.9 KB | 47.6% | 56.7% |
| `/fr/contact` | 96.1 KB | 48.8% | 94.4% |
| `/fr/faq` | 103.4 KB | 49.2% | 63.0% |
| `/fr/pricing` | 97.6 KB | 44.2% | 65.4% |
| `/fr/products` | 98.6 KB | 47.4% | 63.0% |
| `/fr/settings` | 98.8 KB | 48.0% | 73.9% |
| `/fr/team` | 98.7 KB | 49.2% | 63.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-vue-i18n-scoped-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 77.0 KB | 0.0% | 0.0% |
| `/en/about` | 76.1 KB | 0.0% | 0.0% |
| `/en/blog` | 75.6 KB | 0.0% | 0.0% |
| `/en/careers` | 76.2 KB | 0.0% | 0.0% |
| `/en/contact` | 75.4 KB | 0.0% | 0.0% |
| `/en/faq` | 75.7 KB | 0.0% | 0.0% |
| `/en/pricing` | 75.6 KB | 0.0% | 0.0% |
| `/en/products` | 75.4 KB | 0.0% | 0.0% |
| `/en/settings` | 77.0 KB | 0.0% | 0.0% |
| `/en/team` | 75.4 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 77.3 KB | 0.0% | 0.0% |
| `/fr/about` | 76.2 KB | 0.0% | 0.0% |
| `/fr/blog` | 75.7 KB | 0.0% | 0.0% |
| `/fr/careers` | 76.3 KB | 0.0% | 0.0% |
| `/fr/contact` | 75.6 KB | 0.0% | 0.0% |
| `/fr/faq` | 75.6 KB | 0.0% | 0.0% |
| `/fr/pricing` | 75.8 KB | 0.0% | 0.0% |
| `/fr/products` | 75.5 KB | 0.0% | 0.0% |
| `/fr/settings` | 77.2 KB | 0.0% | 0.0% |
| `/fr/team` | 75.5 KB | 0.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-vue-i18n-scoped-dynamic/bundle/rollup-visualizer.html)

</details>

---

## Coverage

| Metric | Count |
| :--- | :--- |
| Total libraries | 7 |
| Total app entries | 14 |
| With lib size data | 7 |
| With page bundle data | 28 |
| With component data | 28 |
| With reactivity data | 19 |
| With rendering data | 19 |
