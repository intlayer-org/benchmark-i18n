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
| 9.8.3 | 7.1 KB | 21.0 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | 🔶 | 96.2 KB | 50.0% | 90.0% | 69.8 KB | — | — | — | — |
| Dynamic | ↳ Static | 96.2 KB | 50.0% | 90.0% | 69.8 KB | — | — | — | — |
| Scoped Static | ↳ Static | 96.2 KB | 50.0% | 90.0% | 69.8 KB | — | — | — | — |
| Scoped Dynamic | ↳ Static | 96.2 KB | 50.0% | 90.0% | 69.8 KB | — | — | — | — |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 95.0 KB | 53.8% | 81.8% |
| `/en/about` | 96.0 KB | 53.8% | 88.6% |
| `/en/blog` | 96.1 KB | 53.8% | 85.2% |
| `/en/careers` | 96.5 KB | 53.8% | 87.5% |
| `/en/contact` | 96.6 KB | 53.8% | 98.9% |
| `/en/faq` | 96.0 KB | 53.8% | 88.6% |
| `/en/pricing` | 96.5 KB | 53.8% | 95.5% |
| `/en/products` | 96.2 KB | 53.8% | 90.9% |
| `/en/settings` | 97.2 KB | 53.8% | 94.3% |
| `/en/team` | 96.1 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 95.0 KB | 46.2% | 83.5% |
| `/fr/about` | 96.0 KB | 46.2% | 86.4% |
| `/fr/blog` | 96.1 KB | 46.2% | 87.4% |
| `/fr/careers` | 96.5 KB | 46.2% | 87.4% |
| `/fr/contact` | 96.6 KB | 46.2% | 99.0% |
| `/fr/faq` | 96.0 KB | 46.2% | 90.3% |
| `/fr/pricing` | 96.5 KB | 46.2% | 91.3% |
| `/fr/products` | 96.2 KB | 46.2% | 90.3% |
| `/fr/settings` | 97.2 KB | 46.2% | 94.2% |
| `/fr/team` | 96.1 KB | 46.2% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-svelte-intlayer-compat-svelte-i18n-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 95.0 KB | 53.8% | 81.8% |
| `/en/about` | 96.0 KB | 53.8% | 88.6% |
| `/en/blog` | 96.1 KB | 53.8% | 85.2% |
| `/en/careers` | 96.5 KB | 53.8% | 87.5% |
| `/en/contact` | 96.6 KB | 53.8% | 98.9% |
| `/en/faq` | 96.0 KB | 53.8% | 88.6% |
| `/en/pricing` | 96.5 KB | 53.8% | 95.5% |
| `/en/products` | 96.2 KB | 53.8% | 90.9% |
| `/en/settings` | 97.2 KB | 53.8% | 94.3% |
| `/en/team` | 96.1 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 95.0 KB | 46.2% | 83.5% |
| `/fr/about` | 96.0 KB | 46.2% | 86.4% |
| `/fr/blog` | 96.1 KB | 46.2% | 87.4% |
| `/fr/careers` | 96.5 KB | 46.2% | 87.4% |
| `/fr/contact` | 96.6 KB | 46.2% | 99.0% |
| `/fr/faq` | 96.0 KB | 46.2% | 90.3% |
| `/fr/pricing` | 96.5 KB | 46.2% | 91.3% |
| `/fr/products` | 96.2 KB | 46.2% | 90.3% |
| `/fr/settings` | 97.2 KB | 46.2% | 94.2% |
| `/fr/team` | 96.1 KB | 46.2% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-svelte-intlayer-compat-svelte-i18n-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 95.0 KB | 53.8% | 81.8% |
| `/en/about` | 96.0 KB | 53.8% | 88.6% |
| `/en/blog` | 96.1 KB | 53.8% | 85.2% |
| `/en/careers` | 96.5 KB | 53.8% | 87.5% |
| `/en/contact` | 96.6 KB | 53.8% | 98.9% |
| `/en/faq` | 96.0 KB | 53.8% | 88.6% |
| `/en/pricing` | 96.5 KB | 53.8% | 95.5% |
| `/en/products` | 96.2 KB | 53.8% | 90.9% |
| `/en/settings` | 97.2 KB | 53.8% | 94.3% |
| `/en/team` | 96.1 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 95.0 KB | 46.2% | 83.5% |
| `/fr/about` | 96.0 KB | 46.2% | 86.4% |
| `/fr/blog` | 96.1 KB | 46.2% | 87.4% |
| `/fr/careers` | 96.5 KB | 46.2% | 87.4% |
| `/fr/contact` | 96.6 KB | 46.2% | 99.0% |
| `/fr/faq` | 96.0 KB | 46.2% | 90.3% |
| `/fr/pricing` | 96.5 KB | 46.2% | 91.3% |
| `/fr/products` | 96.2 KB | 46.2% | 90.3% |
| `/fr/settings` | 97.2 KB | 46.2% | 94.2% |
| `/fr/team` | 96.1 KB | 46.2% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-svelte-intlayer-compat-svelte-i18n-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 95.0 KB | 53.8% | 81.8% |
| `/en/about` | 96.0 KB | 53.8% | 88.6% |
| `/en/blog` | 96.1 KB | 53.8% | 85.2% |
| `/en/careers` | 96.5 KB | 53.8% | 87.5% |
| `/en/contact` | 96.6 KB | 53.8% | 98.9% |
| `/en/faq` | 96.0 KB | 53.8% | 88.6% |
| `/en/pricing` | 96.5 KB | 53.8% | 95.5% |
| `/en/products` | 96.2 KB | 53.8% | 90.9% |
| `/en/settings` | 97.2 KB | 53.8% | 94.3% |
| `/en/team` | 96.1 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 95.0 KB | 46.2% | 83.5% |
| `/fr/about` | 96.0 KB | 46.2% | 86.4% |
| `/fr/blog` | 96.1 KB | 46.2% | 87.4% |
| `/fr/careers` | 96.5 KB | 46.2% | 87.4% |
| `/fr/contact` | 96.6 KB | 46.2% | 99.0% |
| `/fr/faq` | 96.0 KB | 46.2% | 90.3% |
| `/fr/pricing` | 96.5 KB | 46.2% | 91.3% |
| `/fr/products` | 96.2 KB | 46.2% | 90.3% |
| `/fr/settings` | 97.2 KB | 46.2% | 94.2% |
| `/fr/team` | 96.1 KB | 46.2% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-svelte-intlayer-compat-svelte-i18n-static/bundle/rollup-visualizer.html)

</details>

---

## base

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| — | 0.0 KB | 0.0 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 28.2 KB | 0.0% | 61.6% | 0.9 KB | 0.8 ms | — | 10.4 ms | 3.0 ms |
| Dynamic | ✅ | 28.2 KB | 0.0% | 61.6% | 0.9 KB | 0.8 ms | — | 10.4 ms | 3.0 ms |
| Scoped Static | ✅ | 28.2 KB | 0.0% | 61.6% | 0.9 KB | 0.8 ms | — | 10.4 ms | 3.0 ms |
| Scoped Dynamic | ✅ | 28.2 KB | 0.0% | 61.6% | 0.9 KB | 0.8 ms | — | 10.4 ms | 3.0 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 26.8 KB | 0.0% | 0.0% |
| `/en/about` | 28.5 KB | 0.0% | 61.5% |
| `/en/blog` | 28.3 KB | 0.0% | 55.2% |
| `/en/careers` | 28.5 KB | 0.0% | 59.3% |
| `/en/contact` | 28.0 KB | 0.0% | 94.1% |
| `/en/faq` | 28.5 KB | 0.0% | 61.5% |
| `/en/pricing` | 28.2 KB | 0.0% | 80.0% |
| `/en/products` | 28.2 KB | 0.0% | 66.7% |
| `/en/settings` | 28.3 KB | 0.0% | 76.2% |
| `/en/team` | 28.2 KB | 0.0% | 61.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 26.8 KB | 0.0% | 0.0% |
| `/fr/about` | 28.5 KB | 0.0% | 61.5% |
| `/fr/blog` | 28.3 KB | 0.0% | 55.2% |
| `/fr/careers` | 28.5 KB | 0.0% | 59.3% |
| `/fr/contact` | 28.0 KB | 0.0% | 94.1% |
| `/fr/faq` | 28.5 KB | 0.0% | 61.5% |
| `/fr/pricing` | 28.2 KB | 0.0% | 80.0% |
| `/fr/products` | 28.2 KB | 0.0% | 66.7% |
| `/fr/settings` | 28.3 KB | 0.0% | 76.2% |
| `/fr/team` | 28.2 KB | 0.0% | 61.5% |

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
| `/en/` | 26.8 KB | 0.0% | 0.0% |
| `/en/about` | 28.5 KB | 0.0% | 61.5% |
| `/en/blog` | 28.3 KB | 0.0% | 55.2% |
| `/en/careers` | 28.5 KB | 0.0% | 59.3% |
| `/en/contact` | 28.0 KB | 0.0% | 94.1% |
| `/en/faq` | 28.5 KB | 0.0% | 61.5% |
| `/en/pricing` | 28.2 KB | 0.0% | 80.0% |
| `/en/products` | 28.2 KB | 0.0% | 66.7% |
| `/en/settings` | 28.3 KB | 0.0% | 76.2% |
| `/en/team` | 28.2 KB | 0.0% | 61.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 26.8 KB | 0.0% | 0.0% |
| `/fr/about` | 28.5 KB | 0.0% | 61.5% |
| `/fr/blog` | 28.3 KB | 0.0% | 55.2% |
| `/fr/careers` | 28.5 KB | 0.0% | 59.3% |
| `/fr/contact` | 28.0 KB | 0.0% | 94.1% |
| `/fr/faq` | 28.5 KB | 0.0% | 61.5% |
| `/fr/pricing` | 28.2 KB | 0.0% | 80.0% |
| `/fr/products` | 28.2 KB | 0.0% | 66.7% |
| `/fr/settings` | 28.3 KB | 0.0% | 76.2% |
| `/fr/team` | 28.2 KB | 0.0% | 61.5% |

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
| `/en/` | 26.8 KB | 0.0% | 0.0% |
| `/en/about` | 28.5 KB | 0.0% | 61.5% |
| `/en/blog` | 28.3 KB | 0.0% | 55.2% |
| `/en/careers` | 28.5 KB | 0.0% | 59.3% |
| `/en/contact` | 28.0 KB | 0.0% | 94.1% |
| `/en/faq` | 28.5 KB | 0.0% | 61.5% |
| `/en/pricing` | 28.2 KB | 0.0% | 80.0% |
| `/en/products` | 28.2 KB | 0.0% | 66.7% |
| `/en/settings` | 28.3 KB | 0.0% | 76.2% |
| `/en/team` | 28.2 KB | 0.0% | 61.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 26.8 KB | 0.0% | 0.0% |
| `/fr/about` | 28.5 KB | 0.0% | 61.5% |
| `/fr/blog` | 28.3 KB | 0.0% | 55.2% |
| `/fr/careers` | 28.5 KB | 0.0% | 59.3% |
| `/fr/contact` | 28.0 KB | 0.0% | 94.1% |
| `/fr/faq` | 28.5 KB | 0.0% | 61.5% |
| `/fr/pricing` | 28.2 KB | 0.0% | 80.0% |
| `/fr/products` | 28.2 KB | 0.0% | 66.7% |
| `/fr/settings` | 28.3 KB | 0.0% | 76.2% |
| `/fr/team` | 28.2 KB | 0.0% | 61.5% |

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
| `/en/` | 26.8 KB | 0.0% | 0.0% |
| `/en/about` | 28.5 KB | 0.0% | 61.5% |
| `/en/blog` | 28.3 KB | 0.0% | 55.2% |
| `/en/careers` | 28.5 KB | 0.0% | 59.3% |
| `/en/contact` | 28.0 KB | 0.0% | 94.1% |
| `/en/faq` | 28.5 KB | 0.0% | 61.5% |
| `/en/pricing` | 28.2 KB | 0.0% | 80.0% |
| `/en/products` | 28.2 KB | 0.0% | 66.7% |
| `/en/settings` | 28.3 KB | 0.0% | 76.2% |
| `/en/team` | 28.2 KB | 0.0% | 61.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 26.8 KB | 0.0% | 0.0% |
| `/fr/about` | 28.5 KB | 0.0% | 61.5% |
| `/fr/blog` | 28.3 KB | 0.0% | 55.2% |
| `/fr/careers` | 28.5 KB | 0.0% | 59.3% |
| `/fr/contact` | 28.0 KB | 0.0% | 94.1% |
| `/fr/faq` | 28.5 KB | 0.0% | 61.5% |
| `/fr/pricing` | 28.2 KB | 0.0% | 80.0% |
| `/fr/products` | 28.2 KB | 0.0% | 66.7% |
| `/fr/settings` | 28.3 KB | 0.0% | 76.2% |
| `/fr/team` | 28.2 KB | 0.0% | 61.5% |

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
| 9.8.3 | 3.8 KB | 10.3 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 58.7 KB | 50.0% | 58.7% | 7.4 KB | 0.9 ms | — | 13.9 ms | 5.2 ms |
| Dynamic | ✅ | 37.5 KB | 19.3% | 58.7% | 5.8 KB | 1.2 ms | — | 11.8 ms | 4.4 ms |
| Scoped Static | ↳ Static | 58.7 KB | 50.0% | 58.7% | 7.4 KB | 0.9 ms | — | 13.9 ms | 5.2 ms |
| Scoped Dynamic | ↳ Dynamic | 37.5 KB | 19.3% | 58.7% | 5.8 KB | 1.2 ms | — | 11.8 ms | 4.4 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 50.9 KB | 51.4% | 0.0% |
| `/en/about` | 64.2 KB | 54.2% | 60.0% |
| `/en/blog` | 60.3 KB | 50.8% | 53.6% |
| `/en/careers` | 60.7 KB | 50.8% | 57.7% |
| `/en/contact` | 55.8 KB | 52.5% | 93.8% |
| `/en/faq` | 63.0 KB | 50.9% | 60.0% |
| `/en/pricing` | 56.8 KB | 56.0% | 78.9% |
| `/en/products` | 58.4 KB | 52.7% | 65.2% |
| `/en/settings` | 57.9 KB | 53.1% | 75.0% |
| `/en/team` | 59.2 KB | 52.5% | 60.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 50.9 KB | 48.6% | 0.0% |
| `/fr/about` | 64.2 KB | 45.8% | 53.3% |
| `/fr/blog` | 60.3 KB | 49.2% | 55.2% |
| `/fr/careers` | 60.7 KB | 49.2% | 59.3% |
| `/fr/contact` | 55.8 KB | 47.5% | 88.9% |
| `/fr/faq` | 63.0 KB | 49.1% | 61.5% |
| `/fr/pricing` | 56.8 KB | 44.0% | 64.0% |
| `/fr/products` | 58.4 KB | 47.3% | 61.5% |
| `/fr/settings` | 57.9 KB | 46.9% | 69.6% |
| `/fr/team` | 59.2 KB | 47.5% | 57.1% |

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
| `/en/` | 33.0 KB | 0.0% | 0.0% |
| `/en/about` | 35.8 KB | 0.0% | 60.0% |
| `/en/blog` | 36.6 KB | 0.0% | 53.6% |
| `/en/careers` | 37.0 KB | 0.0% | 57.7% |
| `/en/contact` | 36.3 KB | 0.0% | 93.8% |
| `/en/faq` | 36.3 KB | 0.0% | 60.0% |
| `/en/pricing` | 36.3 KB | 0.0% | 78.9% |
| `/en/products` | 36.3 KB | 0.0% | 65.2% |
| `/en/settings` | 37.4 KB | 0.0% | 75.0% |
| `/en/team` | 36.4 KB | 0.0% | 60.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 35.6 KB | 48.6% | 0.0% |
| `/fr/about` | 38.6 KB | 34.7% | 53.3% |
| `/fr/blog` | 39.4 KB | 34.7% | 55.2% |
| `/fr/careers` | 39.7 KB | 36.2% | 59.3% |
| `/fr/contact` | 38.9 KB | 44.7% | 88.9% |
| `/fr/faq` | 38.7 KB | 37.0% | 61.5% |
| `/fr/pricing` | 39.0 KB | 37.8% | 64.0% |
| `/fr/products` | 39.0 KB | 37.0% | 61.5% |
| `/fr/settings` | 40.1 KB | 39.5% | 69.6% |
| `/fr/team` | 39.2 KB | 35.4% | 57.1% |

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
| `/en/` | 50.9 KB | 51.4% | 0.0% |
| `/en/about` | 64.2 KB | 54.2% | 60.0% |
| `/en/blog` | 60.3 KB | 50.8% | 53.6% |
| `/en/careers` | 60.7 KB | 50.8% | 57.7% |
| `/en/contact` | 55.8 KB | 52.5% | 93.8% |
| `/en/faq` | 63.0 KB | 50.9% | 60.0% |
| `/en/pricing` | 56.8 KB | 56.0% | 78.9% |
| `/en/products` | 58.4 KB | 52.7% | 65.2% |
| `/en/settings` | 57.9 KB | 53.1% | 75.0% |
| `/en/team` | 59.2 KB | 52.5% | 60.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 50.9 KB | 48.6% | 0.0% |
| `/fr/about` | 64.2 KB | 45.8% | 53.3% |
| `/fr/blog` | 60.3 KB | 49.2% | 55.2% |
| `/fr/careers` | 60.7 KB | 49.2% | 59.3% |
| `/fr/contact` | 55.8 KB | 47.5% | 88.9% |
| `/fr/faq` | 63.0 KB | 49.1% | 61.5% |
| `/fr/pricing` | 56.8 KB | 44.0% | 64.0% |
| `/fr/products` | 58.4 KB | 47.3% | 61.5% |
| `/fr/settings` | 57.9 KB | 46.9% | 69.6% |
| `/fr/team` | 59.2 KB | 47.5% | 57.1% |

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
| `/en/` | 33.0 KB | 0.0% | 0.0% |
| `/en/about` | 35.8 KB | 0.0% | 60.0% |
| `/en/blog` | 36.6 KB | 0.0% | 53.6% |
| `/en/careers` | 37.0 KB | 0.0% | 57.7% |
| `/en/contact` | 36.3 KB | 0.0% | 93.8% |
| `/en/faq` | 36.3 KB | 0.0% | 60.0% |
| `/en/pricing` | 36.3 KB | 0.0% | 78.9% |
| `/en/products` | 36.3 KB | 0.0% | 65.2% |
| `/en/settings` | 37.4 KB | 0.0% | 75.0% |
| `/en/team` | 36.4 KB | 0.0% | 60.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 35.6 KB | 48.6% | 0.0% |
| `/fr/about` | 38.6 KB | 34.7% | 53.3% |
| `/fr/blog` | 39.4 KB | 34.7% | 55.2% |
| `/fr/careers` | 39.7 KB | 36.2% | 59.3% |
| `/fr/contact` | 38.9 KB | 44.7% | 88.9% |
| `/fr/faq` | 38.7 KB | 37.0% | 61.5% |
| `/fr/pricing` | 39.0 KB | 37.8% | 64.0% |
| `/fr/products` | 39.0 KB | 37.0% | 61.5% |
| `/fr/settings` | 40.1 KB | 39.5% | 69.6% |
| `/fr/team` | 39.2 KB | 35.4% | 57.1% |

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
| 2.25.1 | 1.7 KB | 3.9 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 63.0 KB | 50.0% | 63.1% | 7.6 KB | 1.1 ms | — | 12.0 ms | 4.1 ms |
| Dynamic | ↳ Static | 63.0 KB | 50.0% | 63.1% | 7.6 KB | 1.1 ms | — | 12.0 ms | 4.1 ms |
| Scoped Static | ↳ Static | 63.0 KB | 50.0% | 63.1% | 7.6 KB | 1.1 ms | — | 12.0 ms | 4.1 ms |
| Scoped Dynamic | ↳ Static | 63.0 KB | 50.0% | 63.1% | 7.6 KB | 1.1 ms | — | 12.0 ms | 4.1 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 49.5 KB | 51.4% | 0.0% |
| `/en/about` | 62.1 KB | 54.1% | 61.5% |
| `/en/blog` | 59.2 KB | 50.8% | 55.2% |
| `/en/careers` | 59.5 KB | 52.4% | 59.3% |
| `/en/contact` | 54.8 KB | 51.2% | 94.1% |
| `/en/faq` | 115.5 KB | 53.8% | 88.6% |
| `/en/pricing` | 56.8 KB | 55.8% | 80.0% |
| `/en/products` | 57.4 KB | 52.6% | 66.7% |
| `/en/settings` | 57.2 KB | 52.0% | 76.2% |
| `/en/team` | 57.6 KB | 50.8% | 61.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 49.5 KB | 48.6% | 0.0% |
| `/fr/about` | 62.1 KB | 45.9% | 54.8% |
| `/fr/blog` | 59.2 KB | 49.2% | 56.7% |
| `/fr/careers` | 59.5 KB | 47.6% | 56.7% |
| `/fr/contact` | 54.8 KB | 48.8% | 94.4% |
| `/fr/faq` | 115.5 KB | 46.2% | 90.3% |
| `/fr/pricing` | 56.8 KB | 44.2% | 65.4% |
| `/fr/products` | 57.4 KB | 47.4% | 63.0% |
| `/fr/settings` | 57.2 KB | 48.0% | 73.9% |
| `/fr/team` | 57.6 KB | 49.2% | 63.0% |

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
| `/en/` | 49.5 KB | 51.4% | 0.0% |
| `/en/about` | 62.1 KB | 54.1% | 61.5% |
| `/en/blog` | 59.2 KB | 50.8% | 55.2% |
| `/en/careers` | 59.5 KB | 52.4% | 59.3% |
| `/en/contact` | 54.8 KB | 51.2% | 94.1% |
| `/en/faq` | 115.5 KB | 53.8% | 88.6% |
| `/en/pricing` | 56.8 KB | 55.8% | 80.0% |
| `/en/products` | 57.4 KB | 52.6% | 66.7% |
| `/en/settings` | 57.2 KB | 52.0% | 76.2% |
| `/en/team` | 57.6 KB | 50.8% | 61.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 49.5 KB | 48.6% | 0.0% |
| `/fr/about` | 62.1 KB | 45.9% | 54.8% |
| `/fr/blog` | 59.2 KB | 49.2% | 56.7% |
| `/fr/careers` | 59.5 KB | 47.6% | 56.7% |
| `/fr/contact` | 54.8 KB | 48.8% | 94.4% |
| `/fr/faq` | 115.5 KB | 46.2% | 90.3% |
| `/fr/pricing` | 56.8 KB | 44.2% | 65.4% |
| `/fr/products` | 57.4 KB | 47.4% | 63.0% |
| `/fr/settings` | 57.2 KB | 48.0% | 73.9% |
| `/fr/team` | 57.6 KB | 49.2% | 63.0% |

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
| `/en/` | 49.5 KB | 51.4% | 0.0% |
| `/en/about` | 62.1 KB | 54.1% | 61.5% |
| `/en/blog` | 59.2 KB | 50.8% | 55.2% |
| `/en/careers` | 59.5 KB | 52.4% | 59.3% |
| `/en/contact` | 54.8 KB | 51.2% | 94.1% |
| `/en/faq` | 115.5 KB | 53.8% | 88.6% |
| `/en/pricing` | 56.8 KB | 55.8% | 80.0% |
| `/en/products` | 57.4 KB | 52.6% | 66.7% |
| `/en/settings` | 57.2 KB | 52.0% | 76.2% |
| `/en/team` | 57.6 KB | 50.8% | 61.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 49.5 KB | 48.6% | 0.0% |
| `/fr/about` | 62.1 KB | 45.9% | 54.8% |
| `/fr/blog` | 59.2 KB | 49.2% | 56.7% |
| `/fr/careers` | 59.5 KB | 47.6% | 56.7% |
| `/fr/contact` | 54.8 KB | 48.8% | 94.4% |
| `/fr/faq` | 115.5 KB | 46.2% | 90.3% |
| `/fr/pricing` | 56.8 KB | 44.2% | 65.4% |
| `/fr/products` | 57.4 KB | 47.4% | 63.0% |
| `/fr/settings` | 57.2 KB | 48.0% | 73.9% |
| `/fr/team` | 57.6 KB | 49.2% | 63.0% |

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
| `/en/` | 49.5 KB | 51.4% | 0.0% |
| `/en/about` | 62.1 KB | 54.1% | 61.5% |
| `/en/blog` | 59.2 KB | 50.8% | 55.2% |
| `/en/careers` | 59.5 KB | 52.4% | 59.3% |
| `/en/contact` | 54.8 KB | 51.2% | 94.1% |
| `/en/faq` | 115.5 KB | 53.8% | 88.6% |
| `/en/pricing` | 56.8 KB | 55.8% | 80.0% |
| `/en/products` | 57.4 KB | 52.6% | 66.7% |
| `/en/settings` | 57.2 KB | 52.0% | 76.2% |
| `/en/team` | 57.6 KB | 50.8% | 61.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 49.5 KB | 48.6% | 0.0% |
| `/fr/about` | 62.1 KB | 45.9% | 54.8% |
| `/fr/blog` | 59.2 KB | 49.2% | 56.7% |
| `/fr/careers` | 59.5 KB | 47.6% | 56.7% |
| `/fr/contact` | 54.8 KB | 48.8% | 94.4% |
| `/fr/faq` | 115.5 KB | 46.2% | 90.3% |
| `/fr/pricing` | 56.8 KB | 44.2% | 65.4% |
| `/fr/products` | 57.4 KB | 47.4% | 63.0% |
| `/fr/settings` | 57.2 KB | 48.0% | 73.9% |
| `/fr/team` | 57.6 KB | 49.2% | 63.0% |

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
| 4.0.1 | 16.6 KB | 64.3 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 103.2 KB | 50.0% | 90.0% | 16.1 KB | 0.8 ms | — | 13.9 ms | 5.6 ms |
| Dynamic | 🔶 | 52.7 KB | 23.1% | 90.0% | 16.1 KB | — | — | — | — |
| Scoped Static | ↳ Static | 103.2 KB | 50.0% | 90.0% | 16.1 KB | 0.8 ms | — | 13.9 ms | 5.6 ms |
| Scoped Dynamic | ↳ Dynamic | 52.7 KB | 23.1% | 90.0% | 16.1 KB | — | — | — | — |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 101.9 KB | 53.8% | 81.8% |
| `/en/about` | 103.0 KB | 53.8% | 88.6% |
| `/en/blog` | 103.1 KB | 53.8% | 85.2% |
| `/en/careers` | 103.5 KB | 53.8% | 87.5% |
| `/en/contact` | 103.5 KB | 53.8% | 98.9% |
| `/en/faq` | 102.9 KB | 53.8% | 88.6% |
| `/en/pricing` | 103.4 KB | 53.8% | 95.5% |
| `/en/products` | 103.2 KB | 53.8% | 90.9% |
| `/en/settings` | 104.1 KB | 53.8% | 94.3% |
| `/en/team` | 103.0 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 101.9 KB | 46.2% | 83.5% |
| `/fr/about` | 103.0 KB | 46.2% | 86.4% |
| `/fr/blog` | 103.1 KB | 46.2% | 87.4% |
| `/fr/careers` | 103.5 KB | 46.2% | 87.4% |
| `/fr/contact` | 103.5 KB | 46.2% | 99.0% |
| `/fr/faq` | 102.9 KB | 46.2% | 90.3% |
| `/fr/pricing` | 103.4 KB | 46.2% | 91.3% |
| `/fr/products` | 103.2 KB | 46.2% | 90.3% |
| `/fr/settings` | 104.1 KB | 46.2% | 94.2% |
| `/fr/team` | 103.0 KB | 46.2% | 90.3% |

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
| `/en/` | 48.2 KB | 0.0% | 81.8% |
| `/en/about` | 49.2 KB | 0.0% | 88.6% |
| `/en/blog` | 49.4 KB | 0.0% | 85.2% |
| `/en/careers` | 49.8 KB | 0.0% | 87.5% |
| `/en/contact` | 49.8 KB | 0.0% | 98.9% |
| `/en/faq` | 49.2 KB | 0.0% | 88.6% |
| `/en/pricing` | 49.7 KB | 0.0% | 95.5% |
| `/en/products` | 49.5 KB | 0.0% | 90.9% |
| `/en/settings` | 50.4 KB | 0.0% | 94.3% |
| `/en/team` | 49.3 KB | 0.0% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 54.8 KB | 46.2% | 83.5% |
| `/fr/about` | 55.8 KB | 46.2% | 86.4% |
| `/fr/blog` | 55.9 KB | 46.2% | 87.4% |
| `/fr/careers` | 56.4 KB | 46.2% | 87.4% |
| `/fr/contact` | 56.4 KB | 46.2% | 99.0% |
| `/fr/faq` | 55.8 KB | 46.2% | 90.3% |
| `/fr/pricing` | 56.3 KB | 46.2% | 91.3% |
| `/fr/products` | 56.0 KB | 46.2% | 90.3% |
| `/fr/settings` | 57.0 KB | 46.2% | 94.2% |
| `/fr/team` | 55.9 KB | 46.2% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-svelte-i18n-dynamic/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 101.9 KB | 53.8% | 81.8% |
| `/en/about` | 103.0 KB | 53.8% | 88.6% |
| `/en/blog` | 103.1 KB | 53.8% | 85.2% |
| `/en/careers` | 103.5 KB | 53.8% | 87.5% |
| `/en/contact` | 103.5 KB | 53.8% | 98.9% |
| `/en/faq` | 102.9 KB | 53.8% | 88.6% |
| `/en/pricing` | 103.4 KB | 53.8% | 95.5% |
| `/en/products` | 103.2 KB | 53.8% | 90.9% |
| `/en/settings` | 104.1 KB | 53.8% | 94.3% |
| `/en/team` | 103.0 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 101.9 KB | 46.2% | 83.5% |
| `/fr/about` | 103.0 KB | 46.2% | 86.4% |
| `/fr/blog` | 103.1 KB | 46.2% | 87.4% |
| `/fr/careers` | 103.5 KB | 46.2% | 87.4% |
| `/fr/contact` | 103.5 KB | 46.2% | 99.0% |
| `/fr/faq` | 102.9 KB | 46.2% | 90.3% |
| `/fr/pricing` | 103.4 KB | 46.2% | 91.3% |
| `/fr/products` | 103.2 KB | 46.2% | 90.3% |
| `/fr/settings` | 104.1 KB | 46.2% | 94.2% |
| `/fr/team` | 103.0 KB | 46.2% | 90.3% |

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
| `/en/` | 48.2 KB | 0.0% | 81.8% |
| `/en/about` | 49.2 KB | 0.0% | 88.6% |
| `/en/blog` | 49.4 KB | 0.0% | 85.2% |
| `/en/careers` | 49.8 KB | 0.0% | 87.5% |
| `/en/contact` | 49.8 KB | 0.0% | 98.9% |
| `/en/faq` | 49.2 KB | 0.0% | 88.6% |
| `/en/pricing` | 49.7 KB | 0.0% | 95.5% |
| `/en/products` | 49.5 KB | 0.0% | 90.9% |
| `/en/settings` | 50.4 KB | 0.0% | 94.3% |
| `/en/team` | 49.3 KB | 0.0% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 54.8 KB | 46.2% | 83.5% |
| `/fr/about` | 55.8 KB | 46.2% | 86.4% |
| `/fr/blog` | 55.9 KB | 46.2% | 87.4% |
| `/fr/careers` | 56.4 KB | 46.2% | 87.4% |
| `/fr/contact` | 56.4 KB | 46.2% | 99.0% |
| `/fr/faq` | 55.8 KB | 46.2% | 90.3% |
| `/fr/pricing` | 56.3 KB | 46.2% | 91.3% |
| `/fr/products` | 56.0 KB | 46.2% | 90.3% |
| `/fr/settings` | 57.0 KB | 46.2% | 94.2% |
| `/fr/team` | 55.9 KB | 46.2% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-svelte-i18n-dynamic/bundle/rollup-visualizer.html)

</details>

---

## tolgee

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 7.2.1 | 13.1 KB | 41.3 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 100.8 KB | 50.0% | 90.0% | 73.2 KB | 0.5 ms | — | 13.0 ms | 6.2 ms |
| Dynamic | 🔶 | 45.9 KB | 0.0% | 90.0% | 19.9 KB | — | — | — | — |
| Scoped Static | ↳ Static | 100.8 KB | 50.0% | 90.0% | 73.2 KB | 0.5 ms | — | 13.0 ms | 6.2 ms |
| Scoped Dynamic | ↳ Dynamic | 45.9 KB | 0.0% | 90.0% | 19.9 KB | — | — | — | — |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 99.5 KB | 53.8% | 81.8% |
| `/en/about` | 100.6 KB | 53.8% | 88.6% |
| `/en/blog` | 100.7 KB | 53.8% | 85.2% |
| `/en/careers` | 101.1 KB | 53.8% | 87.5% |
| `/en/contact` | 101.1 KB | 53.8% | 98.9% |
| `/en/faq` | 100.5 KB | 53.8% | 88.6% |
| `/en/pricing` | 101.0 KB | 53.8% | 95.5% |
| `/en/products` | 100.8 KB | 53.8% | 90.9% |
| `/en/settings` | 101.7 KB | 53.8% | 94.3% |
| `/en/team` | 100.6 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 99.5 KB | 46.2% | 83.5% |
| `/fr/about` | 100.6 KB | 46.2% | 86.4% |
| `/fr/blog` | 100.7 KB | 46.2% | 87.4% |
| `/fr/careers` | 101.1 KB | 46.2% | 87.4% |
| `/fr/contact` | 101.1 KB | 46.2% | 99.0% |
| `/fr/faq` | 100.5 KB | 46.2% | 90.3% |
| `/fr/pricing` | 101.0 KB | 46.2% | 91.3% |
| `/fr/products` | 100.8 KB | 46.2% | 90.3% |
| `/fr/settings` | 101.7 KB | 46.2% | 94.2% |
| `/fr/team` | 100.6 KB | 46.2% | 90.3% |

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
| `/en/` | 44.7 KB | 0.0% | 81.8% |
| `/en/about` | 45.7 KB | 0.0% | 88.6% |
| `/en/blog` | 45.8 KB | 0.0% | 85.2% |
| `/en/careers` | 46.3 KB | 0.0% | 87.5% |
| `/en/contact` | 46.3 KB | 0.0% | 98.9% |
| `/en/faq` | 45.7 KB | 0.0% | 88.6% |
| `/en/pricing` | 46.2 KB | 0.0% | 95.5% |
| `/en/products` | 45.9 KB | 0.0% | 90.9% |
| `/en/settings` | 46.9 KB | 0.0% | 94.3% |
| `/en/team` | 45.8 KB | 0.0% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 44.6 KB | 0.0% | 83.5% |
| `/fr/about` | 45.7 KB | 0.0% | 86.4% |
| `/fr/blog` | 45.8 KB | 0.0% | 87.4% |
| `/fr/careers` | 46.2 KB | 0.0% | 87.4% |
| `/fr/contact` | 46.2 KB | 0.0% | 99.0% |
| `/fr/faq` | 45.6 KB | 0.0% | 90.3% |
| `/fr/pricing` | 46.1 KB | 0.0% | 91.3% |
| `/fr/products` | 45.9 KB | 0.0% | 90.3% |
| `/fr/settings` | 46.8 KB | 0.0% | 94.2% |
| `/fr/team` | 45.7 KB | 0.0% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-svelte-tolgee-dynamic/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 99.5 KB | 53.8% | 81.8% |
| `/en/about` | 100.6 KB | 53.8% | 88.6% |
| `/en/blog` | 100.7 KB | 53.8% | 85.2% |
| `/en/careers` | 101.1 KB | 53.8% | 87.5% |
| `/en/contact` | 101.1 KB | 53.8% | 98.9% |
| `/en/faq` | 100.5 KB | 53.8% | 88.6% |
| `/en/pricing` | 101.0 KB | 53.8% | 95.5% |
| `/en/products` | 100.8 KB | 53.8% | 90.9% |
| `/en/settings` | 101.7 KB | 53.8% | 94.3% |
| `/en/team` | 100.6 KB | 53.8% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 99.5 KB | 46.2% | 83.5% |
| `/fr/about` | 100.6 KB | 46.2% | 86.4% |
| `/fr/blog` | 100.7 KB | 46.2% | 87.4% |
| `/fr/careers` | 101.1 KB | 46.2% | 87.4% |
| `/fr/contact` | 101.1 KB | 46.2% | 99.0% |
| `/fr/faq` | 100.5 KB | 46.2% | 90.3% |
| `/fr/pricing` | 101.0 KB | 46.2% | 91.3% |
| `/fr/products` | 100.8 KB | 46.2% | 90.3% |
| `/fr/settings` | 101.7 KB | 46.2% | 94.2% |
| `/fr/team` | 100.6 KB | 46.2% | 90.3% |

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
| `/en/` | 44.7 KB | 0.0% | 81.8% |
| `/en/about` | 45.7 KB | 0.0% | 88.6% |
| `/en/blog` | 45.8 KB | 0.0% | 85.2% |
| `/en/careers` | 46.3 KB | 0.0% | 87.5% |
| `/en/contact` | 46.3 KB | 0.0% | 98.9% |
| `/en/faq` | 45.7 KB | 0.0% | 88.6% |
| `/en/pricing` | 46.2 KB | 0.0% | 95.5% |
| `/en/products` | 45.9 KB | 0.0% | 90.9% |
| `/en/settings` | 46.9 KB | 0.0% | 94.3% |
| `/en/team` | 45.8 KB | 0.0% | 88.6% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 44.6 KB | 0.0% | 83.5% |
| `/fr/about` | 45.7 KB | 0.0% | 86.4% |
| `/fr/blog` | 45.8 KB | 0.0% | 87.4% |
| `/fr/careers` | 46.2 KB | 0.0% | 87.4% |
| `/fr/contact` | 46.2 KB | 0.0% | 99.0% |
| `/fr/faq` | 45.6 KB | 0.0% | 90.3% |
| `/fr/pricing` | 46.1 KB | 0.0% | 91.3% |
| `/fr/products` | 45.9 KB | 0.0% | 90.3% |
| `/fr/settings` | 46.8 KB | 0.0% | 94.2% |
| `/fr/team` | 45.7 KB | 0.0% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-svelte-tolgee-dynamic/bundle/rollup-visualizer.html)

</details>

---

## wuchale

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 0.26.7 | — | — |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | 🔶 | 75.4 KB | — | 89.8% | 48.6 KB | — | — | — | — |
| Dynamic | ↳ Static | 75.4 KB | — | 89.8% | 48.6 KB | — | — | — | — |
| Scoped Static | ↳ Static | 75.4 KB | — | 89.8% | 48.6 KB | — | — | — | — |
| Scoped Dynamic | ↳ Static | 75.4 KB | — | 89.8% | 48.6 KB | — | — | — | — |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 74.1 KB | — | 81.4% |
| `/en/about` | 75.1 KB | — | 88.4% |
| `/en/blog` | 75.4 KB | — | 84.9% |
| `/en/careers` | 75.7 KB | — | 87.4% |
| `/en/contact` | 75.9 KB | — | 98.8% |
| `/en/faq` | 75.4 KB | — | 88.4% |
| `/en/pricing` | 75.6 KB | — | 95.4% |
| `/en/products` | 75.4 KB | — | 90.7% |
| `/en/settings` | 76.3 KB | — | 94.2% |
| `/en/team` | 75.3 KB | — | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 74.1 KB | — | 84.5% |
| `/fr/about` | 75.1 KB | — | 86.4% |
| `/fr/blog` | 75.4 KB | — | 87.4% |
| `/fr/careers` | 75.7 KB | — | 86.5% |
| `/fr/contact` | 75.9 KB | — | 98.1% |
| `/fr/faq` | 75.4 KB | — | 91.3% |
| `/fr/pricing` | 75.6 KB | — | 91.3% |
| `/fr/products` | 75.4 KB | — | 90.3% |
| `/fr/settings` | 76.3 KB | — | 93.2% |
| `/fr/team` | 75.3 KB | — | 89.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-svelte-wuchale-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 74.1 KB | — | 81.4% |
| `/en/about` | 75.1 KB | — | 88.4% |
| `/en/blog` | 75.4 KB | — | 84.9% |
| `/en/careers` | 75.7 KB | — | 87.4% |
| `/en/contact` | 75.9 KB | — | 98.8% |
| `/en/faq` | 75.4 KB | — | 88.4% |
| `/en/pricing` | 75.6 KB | — | 95.4% |
| `/en/products` | 75.4 KB | — | 90.7% |
| `/en/settings` | 76.3 KB | — | 94.2% |
| `/en/team` | 75.3 KB | — | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 74.1 KB | — | 84.5% |
| `/fr/about` | 75.1 KB | — | 86.4% |
| `/fr/blog` | 75.4 KB | — | 87.4% |
| `/fr/careers` | 75.7 KB | — | 86.5% |
| `/fr/contact` | 75.9 KB | — | 98.1% |
| `/fr/faq` | 75.4 KB | — | 91.3% |
| `/fr/pricing` | 75.6 KB | — | 91.3% |
| `/fr/products` | 75.4 KB | — | 90.3% |
| `/fr/settings` | 76.3 KB | — | 93.2% |
| `/fr/team` | 75.3 KB | — | 89.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-svelte-wuchale-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 74.1 KB | — | 81.4% |
| `/en/about` | 75.1 KB | — | 88.4% |
| `/en/blog` | 75.4 KB | — | 84.9% |
| `/en/careers` | 75.7 KB | — | 87.4% |
| `/en/contact` | 75.9 KB | — | 98.8% |
| `/en/faq` | 75.4 KB | — | 88.4% |
| `/en/pricing` | 75.6 KB | — | 95.4% |
| `/en/products` | 75.4 KB | — | 90.7% |
| `/en/settings` | 76.3 KB | — | 94.2% |
| `/en/team` | 75.3 KB | — | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 74.1 KB | — | 84.5% |
| `/fr/about` | 75.1 KB | — | 86.4% |
| `/fr/blog` | 75.4 KB | — | 87.4% |
| `/fr/careers` | 75.7 KB | — | 86.5% |
| `/fr/contact` | 75.9 KB | — | 98.1% |
| `/fr/faq` | 75.4 KB | — | 91.3% |
| `/fr/pricing` | 75.6 KB | — | 91.3% |
| `/fr/products` | 75.4 KB | — | 90.3% |
| `/fr/settings` | 76.3 KB | — | 93.2% |
| `/fr/team` | 75.3 KB | — | 89.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-svelte-wuchale-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 74.1 KB | — | 81.4% |
| `/en/about` | 75.1 KB | — | 88.4% |
| `/en/blog` | 75.4 KB | — | 84.9% |
| `/en/careers` | 75.7 KB | — | 87.4% |
| `/en/contact` | 75.9 KB | — | 98.8% |
| `/en/faq` | 75.4 KB | — | 88.4% |
| `/en/pricing` | 75.6 KB | — | 95.4% |
| `/en/products` | 75.4 KB | — | 90.7% |
| `/en/settings` | 76.3 KB | — | 94.2% |
| `/en/team` | 75.3 KB | — | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 74.1 KB | — | 84.5% |
| `/fr/about` | 75.1 KB | — | 86.4% |
| `/fr/blog` | 75.4 KB | — | 87.4% |
| `/fr/careers` | 75.7 KB | — | 86.5% |
| `/fr/contact` | 75.9 KB | — | 98.1% |
| `/fr/faq` | 75.4 KB | — | 91.3% |
| `/fr/pricing` | 75.6 KB | — | 91.3% |
| `/fr/products` | 75.4 KB | — | 90.3% |
| `/fr/settings` | 76.3 KB | — | 93.2% |
| `/fr/team` | 75.3 KB | — | 89.3% |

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
