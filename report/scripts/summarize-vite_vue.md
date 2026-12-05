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
| 9.10.0 | 34.9 KB | 113.9 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 145.1 KB | 50.0% | 90.0% | 106.7 KB | 2.2 ms | — | 13.0 ms | 5.3 ms |
| Dynamic | ↳ Static | 145.1 KB | 50.0% | 90.0% | 106.7 KB | 2.2 ms | — | 13.0 ms | 5.3 ms |
| Scoped Static | ↳ Static | 145.1 KB | 50.0% | 90.0% | 106.7 KB | 2.2 ms | — | 13.0 ms | 5.3 ms |
| Scoped Dynamic | ↳ Static | 145.1 KB | 50.0% | 90.0% | 106.7 KB | 2.2 ms | — | 13.0 ms | 5.3 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 145.3 KB | 53.8% | 81.8% |
| `/en/about` | 144.9 KB | 53.8% | 88.6% |
| `/en/blog` | 144.8 KB | 53.8% | 85.2% |
| `/en/careers` | 145.4 KB | 53.8% | 87.5% |
| `/en/contact` | 145.1 KB | 53.8% | 98.9% |
| `/en/faq` | 144.6 KB | 53.8% | 88.6% |
| `/en/pricing` | 145.0 KB | 53.8% | 95.5% |
| `/en/products` | 144.8 KB | 53.8% | 90.9% |
| `/en/settings` | 146.6 KB | 53.8% | 94.3% |
| `/en/team` | 144.7 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 145.3 KB | 46.2% | 83.5% |
| `/fr/about` | 144.9 KB | 46.2% | 86.4% |
| `/fr/blog` | 144.8 KB | 46.2% | 87.4% |
| `/fr/careers` | 145.4 KB | 46.2% | 87.4% |
| `/fr/contact` | 145.1 KB | 46.2% | 99.0% |
| `/fr/faq` | 144.6 KB | 46.2% | 90.3% |
| `/fr/pricing` | 145.0 KB | 46.2% | 91.3% |
| `/fr/products` | 144.8 KB | 46.2% | 90.3% |
| `/fr/settings` | 146.6 KB | 46.2% | 94.2% |
| `/fr/team` | 144.7 KB | 46.2% | 90.3% |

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
| `/en/` | 145.3 KB | 53.8% | 81.8% |
| `/en/about` | 144.9 KB | 53.8% | 88.6% |
| `/en/blog` | 144.8 KB | 53.8% | 85.2% |
| `/en/careers` | 145.4 KB | 53.8% | 87.5% |
| `/en/contact` | 145.1 KB | 53.8% | 98.9% |
| `/en/faq` | 144.6 KB | 53.8% | 88.6% |
| `/en/pricing` | 145.0 KB | 53.8% | 95.5% |
| `/en/products` | 144.8 KB | 53.8% | 90.9% |
| `/en/settings` | 146.6 KB | 53.8% | 94.3% |
| `/en/team` | 144.7 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 145.3 KB | 46.2% | 83.5% |
| `/fr/about` | 144.9 KB | 46.2% | 86.4% |
| `/fr/blog` | 144.8 KB | 46.2% | 87.4% |
| `/fr/careers` | 145.4 KB | 46.2% | 87.4% |
| `/fr/contact` | 145.1 KB | 46.2% | 99.0% |
| `/fr/faq` | 144.6 KB | 46.2% | 90.3% |
| `/fr/pricing` | 145.0 KB | 46.2% | 91.3% |
| `/fr/products` | 144.8 KB | 46.2% | 90.3% |
| `/fr/settings` | 146.6 KB | 46.2% | 94.2% |
| `/fr/team` | 144.7 KB | 46.2% | 90.3% |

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
| `/en/` | 145.3 KB | 53.8% | 81.8% |
| `/en/about` | 144.9 KB | 53.8% | 88.6% |
| `/en/blog` | 144.8 KB | 53.8% | 85.2% |
| `/en/careers` | 145.4 KB | 53.8% | 87.5% |
| `/en/contact` | 145.1 KB | 53.8% | 98.9% |
| `/en/faq` | 144.6 KB | 53.8% | 88.6% |
| `/en/pricing` | 145.0 KB | 53.8% | 95.5% |
| `/en/products` | 144.8 KB | 53.8% | 90.9% |
| `/en/settings` | 146.6 KB | 53.8% | 94.3% |
| `/en/team` | 144.7 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 145.3 KB | 46.2% | 83.5% |
| `/fr/about` | 144.9 KB | 46.2% | 86.4% |
| `/fr/blog` | 144.8 KB | 46.2% | 87.4% |
| `/fr/careers` | 145.4 KB | 46.2% | 87.4% |
| `/fr/contact` | 145.1 KB | 46.2% | 99.0% |
| `/fr/faq` | 144.6 KB | 46.2% | 90.3% |
| `/fr/pricing` | 145.0 KB | 46.2% | 91.3% |
| `/fr/products` | 144.8 KB | 46.2% | 90.3% |
| `/fr/settings` | 146.6 KB | 46.2% | 94.2% |
| `/fr/team` | 144.7 KB | 46.2% | 90.3% |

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
| `/en/` | 145.3 KB | 53.8% | 81.8% |
| `/en/about` | 144.9 KB | 53.8% | 88.6% |
| `/en/blog` | 144.8 KB | 53.8% | 85.2% |
| `/en/careers` | 145.4 KB | 53.8% | 87.5% |
| `/en/contact` | 145.1 KB | 53.8% | 98.9% |
| `/en/faq` | 144.6 KB | 53.8% | 88.6% |
| `/en/pricing` | 145.0 KB | 53.8% | 95.5% |
| `/en/products` | 144.8 KB | 53.8% | 90.9% |
| `/en/settings` | 146.6 KB | 53.8% | 94.3% |
| `/en/team` | 144.7 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 145.3 KB | 46.2% | 83.5% |
| `/fr/about` | 144.9 KB | 46.2% | 86.4% |
| `/fr/blog` | 144.8 KB | 46.2% | 87.4% |
| `/fr/careers` | 145.4 KB | 46.2% | 87.4% |
| `/fr/contact` | 145.1 KB | 46.2% | 99.0% |
| `/fr/faq` | 144.6 KB | 46.2% | 90.3% |
| `/fr/pricing` | 145.0 KB | 46.2% | 91.3% |
| `/fr/products` | 144.8 KB | 46.2% | 90.3% |
| `/fr/settings` | 146.6 KB | 46.2% | 94.2% |
| `/fr/team` | 144.7 KB | 46.2% | 90.3% |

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
| Static | ✅ | 43.4 KB | 0.0% | 0.0% | 0.9 KB | 1.6 ms | — | 13.4 ms | 5.3 ms |
| Dynamic | ✅ | 43.4 KB | 0.0% | 0.0% | 0.9 KB | 1.6 ms | — | 13.4 ms | 5.3 ms |
| Scoped Static | ✅ | 43.4 KB | 0.0% | 0.0% | 0.9 KB | 1.6 ms | — | 13.4 ms | 5.3 ms |
| Scoped Dynamic | ✅ | 43.4 KB | 0.0% | 0.0% | 0.9 KB | 1.6 ms | — | 13.4 ms | 5.3 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 44.3 KB | 0.0% | 0.0% |
| `/en/about` | 43.5 KB | 0.0% | 0.0% |
| `/en/blog` | 43.1 KB | 0.0% | 0.0% |
| `/en/careers` | 43.6 KB | 0.0% | 0.0% |
| `/en/contact` | 42.8 KB | 0.0% | 0.0% |
| `/en/faq` | 43.3 KB | 0.0% | 0.0% |
| `/en/pricing` | 43.0 KB | 0.0% | 0.0% |
| `/en/products` | 43.0 KB | 0.0% | 0.0% |
| `/en/settings` | 44.2 KB | 0.0% | 0.0% |
| `/en/team` | 43.0 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 44.3 KB | 0.0% | 0.0% |
| `/fr/about` | 43.5 KB | 0.0% | 0.0% |
| `/fr/blog` | 43.1 KB | 0.0% | 0.0% |
| `/fr/careers` | 43.6 KB | 0.0% | 0.0% |
| `/fr/contact` | 42.8 KB | 0.0% | 0.0% |
| `/fr/faq` | 43.3 KB | 0.0% | 0.0% |
| `/fr/pricing` | 43.0 KB | 0.0% | 0.0% |
| `/fr/products` | 43.0 KB | 0.0% | 0.0% |
| `/fr/settings` | 44.2 KB | 0.0% | 0.0% |
| `/fr/team` | 43.0 KB | 0.0% | 0.0% |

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
| `/en/` | 44.3 KB | 0.0% | 0.0% |
| `/en/about` | 43.5 KB | 0.0% | 0.0% |
| `/en/blog` | 43.1 KB | 0.0% | 0.0% |
| `/en/careers` | 43.6 KB | 0.0% | 0.0% |
| `/en/contact` | 42.8 KB | 0.0% | 0.0% |
| `/en/faq` | 43.3 KB | 0.0% | 0.0% |
| `/en/pricing` | 43.0 KB | 0.0% | 0.0% |
| `/en/products` | 43.0 KB | 0.0% | 0.0% |
| `/en/settings` | 44.2 KB | 0.0% | 0.0% |
| `/en/team` | 43.0 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 44.3 KB | 0.0% | 0.0% |
| `/fr/about` | 43.5 KB | 0.0% | 0.0% |
| `/fr/blog` | 43.1 KB | 0.0% | 0.0% |
| `/fr/careers` | 43.6 KB | 0.0% | 0.0% |
| `/fr/contact` | 42.8 KB | 0.0% | 0.0% |
| `/fr/faq` | 43.3 KB | 0.0% | 0.0% |
| `/fr/pricing` | 43.0 KB | 0.0% | 0.0% |
| `/fr/products` | 43.0 KB | 0.0% | 0.0% |
| `/fr/settings` | 44.2 KB | 0.0% | 0.0% |
| `/fr/team` | 43.0 KB | 0.0% | 0.0% |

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
| `/en/` | 44.3 KB | 0.0% | 0.0% |
| `/en/about` | 43.5 KB | 0.0% | 0.0% |
| `/en/blog` | 43.1 KB | 0.0% | 0.0% |
| `/en/careers` | 43.6 KB | 0.0% | 0.0% |
| `/en/contact` | 42.8 KB | 0.0% | 0.0% |
| `/en/faq` | 43.3 KB | 0.0% | 0.0% |
| `/en/pricing` | 43.0 KB | 0.0% | 0.0% |
| `/en/products` | 43.0 KB | 0.0% | 0.0% |
| `/en/settings` | 44.2 KB | 0.0% | 0.0% |
| `/en/team` | 43.0 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 44.3 KB | 0.0% | 0.0% |
| `/fr/about` | 43.5 KB | 0.0% | 0.0% |
| `/fr/blog` | 43.1 KB | 0.0% | 0.0% |
| `/fr/careers` | 43.6 KB | 0.0% | 0.0% |
| `/fr/contact` | 42.8 KB | 0.0% | 0.0% |
| `/fr/faq` | 43.3 KB | 0.0% | 0.0% |
| `/fr/pricing` | 43.0 KB | 0.0% | 0.0% |
| `/fr/products` | 43.0 KB | 0.0% | 0.0% |
| `/fr/settings` | 44.2 KB | 0.0% | 0.0% |
| `/fr/team` | 43.0 KB | 0.0% | 0.0% |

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
| `/en/` | 44.3 KB | 0.0% | 0.0% |
| `/en/about` | 43.5 KB | 0.0% | 0.0% |
| `/en/blog` | 43.1 KB | 0.0% | 0.0% |
| `/en/careers` | 43.6 KB | 0.0% | 0.0% |
| `/en/contact` | 42.8 KB | 0.0% | 0.0% |
| `/en/faq` | 43.3 KB | 0.0% | 0.0% |
| `/en/pricing` | 43.0 KB | 0.0% | 0.0% |
| `/en/products` | 43.0 KB | 0.0% | 0.0% |
| `/en/settings` | 44.2 KB | 0.0% | 0.0% |
| `/en/team` | 43.0 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 44.3 KB | 0.0% | 0.0% |
| `/fr/about` | 43.5 KB | 0.0% | 0.0% |
| `/fr/blog` | 43.1 KB | 0.0% | 0.0% |
| `/fr/careers` | 43.6 KB | 0.0% | 0.0% |
| `/fr/contact` | 42.8 KB | 0.0% | 0.0% |
| `/fr/faq` | 43.3 KB | 0.0% | 0.0% |
| `/fr/pricing` | 43.0 KB | 0.0% | 0.0% |
| `/fr/products` | 43.0 KB | 0.0% | 0.0% |
| `/fr/settings` | 44.2 KB | 0.0% | 0.0% |
| `/fr/team` | 43.0 KB | 0.0% | 0.0% |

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
| 3.8.3 | 29.5 KB | 98.1 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 174.0 KB | 50.0% | 90.0% | 156.2 KB | 2.5 ms | — | 24.9 ms | 18.3 ms |
| Dynamic | ↳ Static | 174.0 KB | 50.0% | 90.0% | 156.2 KB | 2.5 ms | — | 24.9 ms | 18.3 ms |
| Scoped Static | 🔶 | 75.1 KB | 50.0% | 60.3% | 36.9 KB | — | — | — | — |
| Scoped Dynamic | 🔶 | 53.4 KB | 0.0% | 0.0% | 29.9 KB | — | — | — | — |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 174.2 KB | 53.8% | 81.8% |
| `/en/about` | 173.8 KB | 53.8% | 88.6% |
| `/en/blog` | 173.7 KB | 53.8% | 85.2% |
| `/en/careers` | 174.4 KB | 53.8% | 87.5% |
| `/en/contact` | 174.0 KB | 53.8% | 98.9% |
| `/en/faq` | 173.2 KB | 53.8% | 88.6% |
| `/en/pricing` | 173.9 KB | 53.8% | 95.5% |
| `/en/products` | 173.7 KB | 53.8% | 90.9% |
| `/en/settings` | 175.7 KB | 53.8% | 94.3% |
| `/en/team` | 173.3 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 174.2 KB | 46.2% | 83.5% |
| `/fr/about` | 173.8 KB | 46.2% | 86.4% |
| `/fr/blog` | 173.7 KB | 46.2% | 87.4% |
| `/fr/careers` | 174.4 KB | 46.2% | 87.4% |
| `/fr/contact` | 174.0 KB | 46.2% | 99.0% |
| `/fr/faq` | 173.2 KB | 46.2% | 90.3% |
| `/fr/pricing` | 173.9 KB | 46.2% | 91.3% |
| `/fr/products` | 173.7 KB | 46.2% | 90.3% |
| `/fr/settings` | 175.7 KB | 46.2% | 94.2% |
| `/fr/team` | 173.3 KB | 46.2% | 90.3% |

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
| `/en/` | 174.2 KB | 53.8% | 81.8% |
| `/en/about` | 173.8 KB | 53.8% | 88.6% |
| `/en/blog` | 173.7 KB | 53.8% | 85.2% |
| `/en/careers` | 174.4 KB | 53.8% | 87.5% |
| `/en/contact` | 174.0 KB | 53.8% | 98.9% |
| `/en/faq` | 173.2 KB | 53.8% | 88.6% |
| `/en/pricing` | 173.9 KB | 53.8% | 95.5% |
| `/en/products` | 173.7 KB | 53.8% | 90.9% |
| `/en/settings` | 175.7 KB | 53.8% | 94.3% |
| `/en/team` | 173.3 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 174.2 KB | 46.2% | 83.5% |
| `/fr/about` | 173.8 KB | 46.2% | 86.4% |
| `/fr/blog` | 173.7 KB | 46.2% | 87.4% |
| `/fr/careers` | 174.4 KB | 46.2% | 87.4% |
| `/fr/contact` | 174.0 KB | 46.2% | 99.0% |
| `/fr/faq` | 173.2 KB | 46.2% | 90.3% |
| `/fr/pricing` | 173.9 KB | 46.2% | 91.3% |
| `/fr/products` | 173.7 KB | 46.2% | 90.3% |
| `/fr/settings` | 175.7 KB | 46.2% | 94.2% |
| `/fr/team` | 173.3 KB | 46.2% | 90.3% |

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
| `/en/` | 70.4 KB | 51.3% | 0.0% |
| `/en/about` | 80.4 KB | 54.0% | 61.5% |
| `/en/blog` | 75.8 KB | 50.8% | 55.2% |
| `/en/careers` | 76.5 KB | 52.4% | 59.3% |
| `/en/contact` | 72.2 KB | 51.2% | 94.1% |
| `/en/faq` | 78.3 KB | 50.8% | 61.5% |
| `/en/pricing` | 73.6 KB | 55.8% | 80.0% |
| `/en/products` | 74.5 KB | 52.7% | 66.7% |
| `/en/settings` | 74.8 KB | 52.0% | 76.2% |
| `/en/team` | 74.3 KB | 50.8% | 61.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 70.4 KB | 48.7% | 0.0% |
| `/fr/about` | 80.4 KB | 46.0% | 54.8% |
| `/fr/blog` | 75.8 KB | 49.2% | 56.7% |
| `/fr/careers` | 76.5 KB | 47.6% | 56.7% |
| `/fr/contact` | 72.2 KB | 48.8% | 94.4% |
| `/fr/faq` | 78.3 KB | 49.2% | 63.0% |
| `/fr/pricing` | 73.6 KB | 44.2% | 65.4% |
| `/fr/products` | 74.5 KB | 47.3% | 63.0% |
| `/fr/settings` | 74.8 KB | 48.0% | 73.9% |
| `/fr/team` | 74.3 KB | 49.2% | 63.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-vue-fluent-vue-scoped-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 54.5 KB | 0.0% | 0.0% |
| `/en/about` | 53.5 KB | 0.0% | 0.0% |
| `/en/blog` | 53.0 KB | 0.0% | 0.0% |
| `/en/careers` | 53.6 KB | 0.0% | 0.0% |
| `/en/contact` | 52.9 KB | 0.0% | 0.0% |
| `/en/faq` | 52.9 KB | 0.0% | 0.0% |
| `/en/pricing` | 53.0 KB | 0.0% | 0.0% |
| `/en/products` | 52.9 KB | 0.0% | 0.0% |
| `/en/settings` | 54.4 KB | 0.0% | 0.0% |
| `/en/team` | 52.6 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 54.7 KB | 0.0% | 0.0% |
| `/fr/about` | 53.6 KB | 0.0% | 0.0% |
| `/fr/blog` | 53.1 KB | 0.0% | 0.0% |
| `/fr/careers` | 53.8 KB | 0.0% | 0.0% |
| `/fr/contact` | 53.0 KB | 0.0% | 0.0% |
| `/fr/faq` | 52.8 KB | 0.0% | 0.0% |
| `/fr/pricing` | 53.1 KB | 0.0% | 0.0% |
| `/fr/products` | 53.0 KB | 0.0% | 0.0% |
| `/fr/settings` | 54.6 KB | 0.0% | 0.0% |
| `/fr/team` | 52.7 KB | 0.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-vue-fluent-vue-scoped-dynamic/bundle/rollup-visualizer.html)

</details>

---

## intlayer

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 9.10.0 | 5.3 KB | 15.8 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 141.4 KB | 50.0% | 90.0% | 77.6 KB | 2.5 ms | — | 13.7 ms | 5.8 ms |
| Dynamic | ✅ | 141.4 KB | 50.0% | 90.0% | 77.6 KB | 2.5 ms | — | 15.4 ms | 6.6 ms |
| Scoped Static | ↳ Static | 141.4 KB | 50.0% | 90.0% | 77.6 KB | 2.5 ms | — | 13.7 ms | 5.8 ms |
| Scoped Dynamic | ↳ Dynamic | 141.4 KB | 50.0% | 90.0% | 77.6 KB | 2.5 ms | — | 15.4 ms | 6.6 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 141.6 KB | 53.7% | 82.6% |
| `/en/about` | 141.0 KB | 53.7% | 88.4% |
| `/en/blog` | 141.0 KB | 53.7% | 84.9% |
| `/en/careers` | 141.6 KB | 53.7% | 87.2% |
| `/en/contact` | 141.3 KB | 53.7% | 98.8% |
| `/en/faq` | 140.9 KB | 53.7% | 88.4% |
| `/en/pricing` | 141.3 KB | 53.7% | 95.3% |
| `/en/products` | 141.0 KB | 53.7% | 90.7% |
| `/en/settings` | 142.9 KB | 53.7% | 95.3% |
| `/en/team` | 141.0 KB | 53.7% | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 141.6 KB | 46.3% | 84.0% |
| `/fr/about` | 141.0 KB | 46.3% | 86.0% |
| `/fr/blog` | 141.0 KB | 46.3% | 87.0% |
| `/fr/careers` | 141.6 KB | 46.3% | 88.0% |
| `/fr/contact` | 141.3 KB | 46.3% | 99.0% |
| `/fr/faq` | 140.9 KB | 46.3% | 90.0% |
| `/fr/pricing` | 141.3 KB | 46.3% | 91.0% |
| `/fr/products` | 141.0 KB | 46.3% | 90.0% |
| `/fr/settings` | 142.9 KB | 46.3% | 95.0% |
| `/fr/team` | 141.0 KB | 46.3% | 90.0% |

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
| `/en/` | 141.6 KB | 53.7% | 82.6% |
| `/en/about` | 141.0 KB | 53.7% | 88.4% |
| `/en/blog` | 141.0 KB | 53.7% | 84.9% |
| `/en/careers` | 141.6 KB | 53.7% | 87.2% |
| `/en/contact` | 141.3 KB | 53.7% | 98.8% |
| `/en/faq` | 140.9 KB | 53.7% | 88.4% |
| `/en/pricing` | 141.3 KB | 53.7% | 95.3% |
| `/en/products` | 141.0 KB | 53.7% | 90.7% |
| `/en/settings` | 142.9 KB | 53.7% | 95.3% |
| `/en/team` | 141.0 KB | 53.7% | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 141.6 KB | 46.3% | 84.0% |
| `/fr/about` | 141.0 KB | 46.3% | 86.0% |
| `/fr/blog` | 141.0 KB | 46.3% | 87.0% |
| `/fr/careers` | 141.6 KB | 46.3% | 88.0% |
| `/fr/contact` | 141.3 KB | 46.3% | 99.0% |
| `/fr/faq` | 140.9 KB | 46.3% | 90.0% |
| `/fr/pricing` | 141.3 KB | 46.3% | 91.0% |
| `/fr/products` | 141.0 KB | 46.3% | 90.0% |
| `/fr/settings` | 142.9 KB | 46.3% | 95.0% |
| `/fr/team` | 141.0 KB | 46.3% | 90.0% |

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
| `/en/` | 141.6 KB | 53.7% | 82.6% |
| `/en/about` | 141.0 KB | 53.7% | 88.4% |
| `/en/blog` | 141.0 KB | 53.7% | 84.9% |
| `/en/careers` | 141.6 KB | 53.7% | 87.2% |
| `/en/contact` | 141.3 KB | 53.7% | 98.8% |
| `/en/faq` | 140.9 KB | 53.7% | 88.4% |
| `/en/pricing` | 141.3 KB | 53.7% | 95.3% |
| `/en/products` | 141.0 KB | 53.7% | 90.7% |
| `/en/settings` | 142.9 KB | 53.7% | 95.3% |
| `/en/team` | 141.0 KB | 53.7% | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 141.6 KB | 46.3% | 84.0% |
| `/fr/about` | 141.0 KB | 46.3% | 86.0% |
| `/fr/blog` | 141.0 KB | 46.3% | 87.0% |
| `/fr/careers` | 141.6 KB | 46.3% | 88.0% |
| `/fr/contact` | 141.3 KB | 46.3% | 99.0% |
| `/fr/faq` | 140.9 KB | 46.3% | 90.0% |
| `/fr/pricing` | 141.3 KB | 46.3% | 91.0% |
| `/fr/products` | 141.0 KB | 46.3% | 90.0% |
| `/fr/settings` | 142.9 KB | 46.3% | 95.0% |
| `/fr/team` | 141.0 KB | 46.3% | 90.0% |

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
| `/en/` | 141.6 KB | 53.7% | 82.6% |
| `/en/about` | 141.0 KB | 53.7% | 88.4% |
| `/en/blog` | 141.0 KB | 53.7% | 84.9% |
| `/en/careers` | 141.6 KB | 53.7% | 87.2% |
| `/en/contact` | 141.3 KB | 53.7% | 98.8% |
| `/en/faq` | 140.9 KB | 53.7% | 88.4% |
| `/en/pricing` | 141.3 KB | 53.7% | 95.3% |
| `/en/products` | 141.0 KB | 53.7% | 90.7% |
| `/en/settings` | 142.9 KB | 53.7% | 95.3% |
| `/en/team` | 141.0 KB | 53.7% | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 141.6 KB | 46.3% | 84.0% |
| `/fr/about` | 141.0 KB | 46.3% | 86.0% |
| `/fr/blog` | 141.0 KB | 46.3% | 87.0% |
| `/fr/careers` | 141.6 KB | 46.3% | 88.0% |
| `/fr/contact` | 141.3 KB | 46.3% | 99.0% |
| `/fr/faq` | 140.9 KB | 46.3% | 90.0% |
| `/fr/pricing` | 141.3 KB | 46.3% | 91.0% |
| `/fr/products` | 141.0 KB | 46.3% | 90.0% |
| `/fr/settings` | 142.9 KB | 46.3% | 95.0% |
| `/fr/team` | 141.0 KB | 46.3% | 90.0% |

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
| 3.5.0 | 59.2 KB | 201.7 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | 🔶 | 108.5 KB | 50.0% | 90.0% | 59.6 KB | — | — | — | — |
| Dynamic | ↳ Static | 108.5 KB | 50.0% | 90.0% | 59.6 KB | — | — | — | — |
| Scoped Static | ↳ Static | 108.5 KB | 50.0% | 90.0% | 59.6 KB | — | — | — | — |
| Scoped Dynamic | ↳ Static | 108.5 KB | 50.0% | 90.0% | 59.6 KB | — | — | — | — |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 108.6 KB | 53.8% | 81.8% |
| `/en/about` | 108.1 KB | 53.8% | 88.6% |
| `/en/blog` | 108.2 KB | 53.8% | 85.2% |
| `/en/careers` | 108.7 KB | 53.8% | 87.5% |
| `/en/contact` | 108.4 KB | 53.8% | 98.9% |
| `/en/faq` | 108.0 KB | 53.8% | 88.6% |
| `/en/pricing` | 108.4 KB | 53.8% | 95.5% |
| `/en/products` | 108.2 KB | 53.8% | 90.9% |
| `/en/settings` | 109.8 KB | 53.8% | 94.3% |
| `/en/team` | 108.1 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 108.6 KB | 46.2% | 83.5% |
| `/fr/about` | 108.1 KB | 46.2% | 86.4% |
| `/fr/blog` | 108.2 KB | 46.2% | 87.4% |
| `/fr/careers` | 108.7 KB | 46.2% | 87.4% |
| `/fr/contact` | 108.4 KB | 46.2% | 99.0% |
| `/fr/faq` | 108.0 KB | 46.2% | 90.3% |
| `/fr/pricing` | 108.4 KB | 46.2% | 91.3% |
| `/fr/products` | 108.2 KB | 46.2% | 90.3% |
| `/fr/settings` | 109.8 KB | 46.2% | 94.2% |
| `/fr/team` | 108.1 KB | 46.2% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-vue-paraglide-js-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 108.6 KB | 53.8% | 81.8% |
| `/en/about` | 108.1 KB | 53.8% | 88.6% |
| `/en/blog` | 108.2 KB | 53.8% | 85.2% |
| `/en/careers` | 108.7 KB | 53.8% | 87.5% |
| `/en/contact` | 108.4 KB | 53.8% | 98.9% |
| `/en/faq` | 108.0 KB | 53.8% | 88.6% |
| `/en/pricing` | 108.4 KB | 53.8% | 95.5% |
| `/en/products` | 108.2 KB | 53.8% | 90.9% |
| `/en/settings` | 109.8 KB | 53.8% | 94.3% |
| `/en/team` | 108.1 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 108.6 KB | 46.2% | 83.5% |
| `/fr/about` | 108.1 KB | 46.2% | 86.4% |
| `/fr/blog` | 108.2 KB | 46.2% | 87.4% |
| `/fr/careers` | 108.7 KB | 46.2% | 87.4% |
| `/fr/contact` | 108.4 KB | 46.2% | 99.0% |
| `/fr/faq` | 108.0 KB | 46.2% | 90.3% |
| `/fr/pricing` | 108.4 KB | 46.2% | 91.3% |
| `/fr/products` | 108.2 KB | 46.2% | 90.3% |
| `/fr/settings` | 109.8 KB | 46.2% | 94.2% |
| `/fr/team` | 108.1 KB | 46.2% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-vue-paraglide-js-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 108.6 KB | 53.8% | 81.8% |
| `/en/about` | 108.1 KB | 53.8% | 88.6% |
| `/en/blog` | 108.2 KB | 53.8% | 85.2% |
| `/en/careers` | 108.7 KB | 53.8% | 87.5% |
| `/en/contact` | 108.4 KB | 53.8% | 98.9% |
| `/en/faq` | 108.0 KB | 53.8% | 88.6% |
| `/en/pricing` | 108.4 KB | 53.8% | 95.5% |
| `/en/products` | 108.2 KB | 53.8% | 90.9% |
| `/en/settings` | 109.8 KB | 53.8% | 94.3% |
| `/en/team` | 108.1 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 108.6 KB | 46.2% | 83.5% |
| `/fr/about` | 108.1 KB | 46.2% | 86.4% |
| `/fr/blog` | 108.2 KB | 46.2% | 87.4% |
| `/fr/careers` | 108.7 KB | 46.2% | 87.4% |
| `/fr/contact` | 108.4 KB | 46.2% | 99.0% |
| `/fr/faq` | 108.0 KB | 46.2% | 90.3% |
| `/fr/pricing` | 108.4 KB | 46.2% | 91.3% |
| `/fr/products` | 108.2 KB | 46.2% | 90.3% |
| `/fr/settings` | 109.8 KB | 46.2% | 94.2% |
| `/fr/team` | 108.1 KB | 46.2% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-vue-paraglide-js-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 108.6 KB | 53.8% | 81.8% |
| `/en/about` | 108.1 KB | 53.8% | 88.6% |
| `/en/blog` | 108.2 KB | 53.8% | 85.2% |
| `/en/careers` | 108.7 KB | 53.8% | 87.5% |
| `/en/contact` | 108.4 KB | 53.8% | 98.9% |
| `/en/faq` | 108.0 KB | 53.8% | 88.6% |
| `/en/pricing` | 108.4 KB | 53.8% | 95.5% |
| `/en/products` | 108.2 KB | 53.8% | 90.9% |
| `/en/settings` | 109.8 KB | 53.8% | 94.3% |
| `/en/team` | 108.1 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 108.6 KB | 46.2% | 83.5% |
| `/fr/about` | 108.1 KB | 46.2% | 86.4% |
| `/fr/blog` | 108.2 KB | 46.2% | 87.4% |
| `/fr/careers` | 108.7 KB | 46.2% | 87.4% |
| `/fr/contact` | 108.4 KB | 46.2% | 99.0% |
| `/fr/faq` | 108.0 KB | 46.2% | 90.3% |
| `/fr/pricing` | 108.4 KB | 46.2% | 91.3% |
| `/fr/products` | 108.2 KB | 46.2% | 90.3% |
| `/fr/settings` | 109.8 KB | 46.2% | 94.2% |
| `/fr/team` | 108.1 KB | 46.2% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-vue-paraglide-js-static/bundle/rollup-visualizer.html)

</details>

---

## tolgee

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 7.4.0 | 13.7 KB | 43.7 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 115.1 KB | 50.0% | 90.0% | 76.0 KB | 1.6 ms | — | 18.7 ms | 9.2 ms |
| Dynamic | ✅ | 60.8 KB | 0.0% | 90.0% | 21.1 KB | 1.7 ms | — | 11.3 ms | 10.8 ms |
| Scoped Static | ↳ Static | 115.1 KB | 50.0% | 90.0% | 76.0 KB | 1.6 ms | — | 18.7 ms | 9.2 ms |
| Scoped Dynamic | ↳ Dynamic | 60.8 KB | 0.0% | 90.0% | 21.1 KB | 1.7 ms | — | 11.3 ms | 10.8 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 115.3 KB | 53.8% | 81.8% |
| `/en/about` | 114.9 KB | 53.8% | 88.6% |
| `/en/blog` | 114.8 KB | 53.8% | 85.2% |
| `/en/careers` | 115.4 KB | 53.8% | 87.5% |
| `/en/contact` | 115.1 KB | 53.8% | 98.9% |
| `/en/faq` | 114.7 KB | 53.8% | 88.6% |
| `/en/pricing` | 115.1 KB | 53.8% | 95.5% |
| `/en/products` | 114.8 KB | 53.8% | 90.9% |
| `/en/settings` | 116.5 KB | 53.8% | 94.3% |
| `/en/team` | 114.7 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 115.3 KB | 46.2% | 83.5% |
| `/fr/about` | 114.9 KB | 46.2% | 86.4% |
| `/fr/blog` | 114.8 KB | 46.2% | 87.4% |
| `/fr/careers` | 115.4 KB | 46.2% | 87.4% |
| `/fr/contact` | 115.1 KB | 46.2% | 99.0% |
| `/fr/faq` | 114.7 KB | 46.2% | 90.3% |
| `/fr/pricing` | 115.1 KB | 46.2% | 91.3% |
| `/fr/products` | 114.8 KB | 46.2% | 90.3% |
| `/fr/settings` | 116.5 KB | 46.2% | 94.2% |
| `/fr/team` | 114.7 KB | 46.2% | 90.3% |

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
| `/en/` | 61.1 KB | 0.0% | 81.8% |
| `/en/about` | 60.6 KB | 0.0% | 88.6% |
| `/en/blog` | 60.5 KB | 0.0% | 85.2% |
| `/en/careers` | 61.1 KB | 0.0% | 87.5% |
| `/en/contact` | 60.8 KB | 0.0% | 98.9% |
| `/en/faq` | 60.4 KB | 0.0% | 88.6% |
| `/en/pricing` | 60.8 KB | 0.0% | 95.5% |
| `/en/products` | 60.5 KB | 0.0% | 90.9% |
| `/en/settings` | 62.2 KB | 0.0% | 94.3% |
| `/en/team` | 60.5 KB | 0.0% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 61.0 KB | 0.0% | 83.5% |
| `/fr/about` | 60.6 KB | 0.0% | 86.4% |
| `/fr/blog` | 60.5 KB | 0.0% | 87.4% |
| `/fr/careers` | 61.1 KB | 0.0% | 87.4% |
| `/fr/contact` | 60.8 KB | 0.0% | 99.0% |
| `/fr/faq` | 60.3 KB | 0.0% | 90.3% |
| `/fr/pricing` | 60.7 KB | 0.0% | 91.3% |
| `/fr/products` | 60.5 KB | 0.0% | 90.3% |
| `/fr/settings` | 62.2 KB | 0.0% | 94.2% |
| `/fr/team` | 60.4 KB | 0.0% | 90.3% |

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
| `/en/` | 115.3 KB | 53.8% | 81.8% |
| `/en/about` | 114.9 KB | 53.8% | 88.6% |
| `/en/blog` | 114.8 KB | 53.8% | 85.2% |
| `/en/careers` | 115.4 KB | 53.8% | 87.5% |
| `/en/contact` | 115.1 KB | 53.8% | 98.9% |
| `/en/faq` | 114.7 KB | 53.8% | 88.6% |
| `/en/pricing` | 115.1 KB | 53.8% | 95.5% |
| `/en/products` | 114.8 KB | 53.8% | 90.9% |
| `/en/settings` | 116.5 KB | 53.8% | 94.3% |
| `/en/team` | 114.7 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 115.3 KB | 46.2% | 83.5% |
| `/fr/about` | 114.9 KB | 46.2% | 86.4% |
| `/fr/blog` | 114.8 KB | 46.2% | 87.4% |
| `/fr/careers` | 115.4 KB | 46.2% | 87.4% |
| `/fr/contact` | 115.1 KB | 46.2% | 99.0% |
| `/fr/faq` | 114.7 KB | 46.2% | 90.3% |
| `/fr/pricing` | 115.1 KB | 46.2% | 91.3% |
| `/fr/products` | 114.8 KB | 46.2% | 90.3% |
| `/fr/settings` | 116.5 KB | 46.2% | 94.2% |
| `/fr/team` | 114.7 KB | 46.2% | 90.3% |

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
| `/en/` | 61.1 KB | 0.0% | 81.8% |
| `/en/about` | 60.6 KB | 0.0% | 88.6% |
| `/en/blog` | 60.5 KB | 0.0% | 85.2% |
| `/en/careers` | 61.1 KB | 0.0% | 87.5% |
| `/en/contact` | 60.8 KB | 0.0% | 98.9% |
| `/en/faq` | 60.4 KB | 0.0% | 88.6% |
| `/en/pricing` | 60.8 KB | 0.0% | 95.5% |
| `/en/products` | 60.5 KB | 0.0% | 90.9% |
| `/en/settings` | 62.2 KB | 0.0% | 94.3% |
| `/en/team` | 60.5 KB | 0.0% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 61.0 KB | 0.0% | 83.5% |
| `/fr/about` | 60.6 KB | 0.0% | 86.4% |
| `/fr/blog` | 60.5 KB | 0.0% | 87.4% |
| `/fr/careers` | 61.1 KB | 0.0% | 87.4% |
| `/fr/contact` | 60.8 KB | 0.0% | 99.0% |
| `/fr/faq` | 60.3 KB | 0.0% | 90.3% |
| `/fr/pricing` | 60.7 KB | 0.0% | 91.3% |
| `/fr/products` | 60.5 KB | 0.0% | 90.3% |
| `/fr/settings` | 62.2 KB | 0.0% | 94.2% |
| `/fr/team` | 60.4 KB | 0.0% | 90.3% |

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
| 11.4.25 | 27.3 KB | 90.8 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 123.8 KB | 50.0% | 90.0% | 107.8 KB | 2.5 ms | — | 12.1 ms | 5.3 ms |
| Dynamic | 🔶 | 67.9 KB | 0.0% | 90.0% | 27.9 KB | — | — | — | — |
| Scoped Static | 🔶 | 88.9 KB | 50.0% | 60.3% | 33.7 KB | — | — | — | — |
| Scoped Dynamic | 🔶 | 65.3 KB | 0.0% | 0.0% | 27.9 KB | — | — | — | — |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 124.0 KB | 53.8% | 81.8% |
| `/en/about` | 123.6 KB | 53.8% | 88.6% |
| `/en/blog` | 123.5 KB | 53.8% | 85.2% |
| `/en/careers` | 124.1 KB | 53.8% | 87.5% |
| `/en/contact` | 123.8 KB | 53.8% | 98.9% |
| `/en/faq` | 123.4 KB | 53.8% | 88.6% |
| `/en/pricing` | 123.8 KB | 53.8% | 95.5% |
| `/en/products` | 123.5 KB | 53.8% | 90.9% |
| `/en/settings` | 125.2 KB | 53.8% | 94.3% |
| `/en/team` | 123.4 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 124.0 KB | 46.2% | 83.5% |
| `/fr/about` | 123.6 KB | 46.2% | 86.4% |
| `/fr/blog` | 123.5 KB | 46.2% | 87.4% |
| `/fr/careers` | 124.1 KB | 46.2% | 87.4% |
| `/fr/contact` | 123.8 KB | 46.2% | 99.0% |
| `/fr/faq` | 123.4 KB | 46.2% | 90.3% |
| `/fr/pricing` | 123.8 KB | 46.2% | 91.3% |
| `/fr/products` | 123.5 KB | 46.2% | 90.3% |
| `/fr/settings` | 125.2 KB | 46.2% | 94.2% |
| `/fr/team` | 123.4 KB | 46.2% | 90.3% |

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
| `/en/` | 68.2 KB | 0.0% | 81.8% |
| `/en/about` | 67.7 KB | 0.0% | 88.6% |
| `/en/blog` | 67.7 KB | 0.0% | 85.2% |
| `/en/careers` | 68.2 KB | 0.0% | 87.5% |
| `/en/contact` | 68.0 KB | 0.0% | 98.9% |
| `/en/faq` | 67.5 KB | 0.0% | 88.6% |
| `/en/pricing` | 67.9 KB | 0.0% | 95.5% |
| `/en/products` | 67.6 KB | 0.0% | 90.9% |
| `/en/settings` | 69.3 KB | 0.0% | 94.3% |
| `/en/team` | 67.6 KB | 0.0% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 68.1 KB | 0.0% | 83.5% |
| `/fr/about` | 67.7 KB | 0.0% | 86.4% |
| `/fr/blog` | 67.6 KB | 0.0% | 87.4% |
| `/fr/careers` | 68.2 KB | 0.0% | 87.4% |
| `/fr/contact` | 67.9 KB | 0.0% | 99.0% |
| `/fr/faq` | 67.5 KB | 0.0% | 90.3% |
| `/fr/pricing` | 67.9 KB | 0.0% | 91.3% |
| `/fr/products` | 67.6 KB | 0.0% | 90.3% |
| `/fr/settings` | 69.3 KB | 0.0% | 94.2% |
| `/fr/team` | 67.5 KB | 0.0% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-vue-i18n-dynamic/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 83.4 KB | 51.3% | 0.0% |
| `/en/about` | 94.8 KB | 54.0% | 61.5% |
| `/en/blog` | 89.7 KB | 50.8% | 55.2% |
| `/en/careers` | 90.4 KB | 52.4% | 59.3% |
| `/en/contact` | 85.6 KB | 51.2% | 94.1% |
| `/en/faq` | 92.9 KB | 50.8% | 61.5% |
| `/en/pricing` | 87.1 KB | 55.8% | 80.0% |
| `/en/products` | 88.1 KB | 52.6% | 66.7% |
| `/en/settings` | 88.3 KB | 52.0% | 76.2% |
| `/en/team` | 88.2 KB | 50.8% | 61.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 83.4 KB | 48.7% | 0.0% |
| `/fr/about` | 94.8 KB | 46.0% | 54.8% |
| `/fr/blog` | 89.7 KB | 49.2% | 56.7% |
| `/fr/careers` | 90.4 KB | 47.6% | 56.7% |
| `/fr/contact` | 85.6 KB | 48.8% | 94.4% |
| `/fr/faq` | 92.9 KB | 49.2% | 63.0% |
| `/fr/pricing` | 87.1 KB | 44.2% | 65.4% |
| `/fr/products` | 88.1 KB | 47.4% | 63.0% |
| `/fr/settings` | 88.3 KB | 48.0% | 73.9% |
| `/fr/team` | 88.2 KB | 49.2% | 63.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-vue-i18n-scoped-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 66.3 KB | 0.0% | 0.0% |
| `/en/about` | 65.3 KB | 0.0% | 0.0% |
| `/en/blog` | 64.9 KB | 0.0% | 0.0% |
| `/en/careers` | 65.4 KB | 0.0% | 0.0% |
| `/en/contact` | 64.7 KB | 0.0% | 0.0% |
| `/en/faq` | 65.0 KB | 0.0% | 0.0% |
| `/en/pricing` | 64.8 KB | 0.0% | 0.0% |
| `/en/products` | 64.7 KB | 0.0% | 0.0% |
| `/en/settings` | 66.2 KB | 0.0% | 0.0% |
| `/en/team` | 64.7 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 66.6 KB | 0.0% | 0.0% |
| `/fr/about` | 65.5 KB | 0.0% | 0.0% |
| `/fr/blog` | 65.0 KB | 0.0% | 0.0% |
| `/fr/careers` | 65.6 KB | 0.0% | 0.0% |
| `/fr/contact` | 64.9 KB | 0.0% | 0.0% |
| `/fr/faq` | 64.9 KB | 0.0% | 0.0% |
| `/fr/pricing` | 65.0 KB | 0.0% | 0.0% |
| `/fr/products` | 64.8 KB | 0.0% | 0.0% |
| `/fr/settings` | 66.5 KB | 0.0% | 0.0% |
| `/fr/team` | 64.8 KB | 0.0% | 0.0% |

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
