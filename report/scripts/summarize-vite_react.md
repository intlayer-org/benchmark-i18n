# Vite + React — i18n Benchmark Results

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
- [intlayer](#intlayer)
- [lingui](#lingui)
- [paraglide](#paraglide)
- [react-i18next](#react-i18next)
- [react-intl](#react-intl)
- [tolgee](#tolgee)
- [use-intl](#use-intl)

## base

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| — | 0.0 KB | 0.0 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | 🔶 | 91.8 KB | 0.0% | 0.0% | 0.6 KB | — | — | — | — |
| Dynamic | 🔶 | 91.8 KB | 0.0% | 0.0% | 0.6 KB | — | — | — | — |
| Scoped Static | 🔶 | 91.8 KB | 0.0% | 0.0% | 0.6 KB | — | — | — | — |
| Scoped Dynamic | 🔶 | 91.8 KB | 0.0% | 0.0% | 0.6 KB | — | — | — | — |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 92.7 KB | 0.0% | 0.0% |
| `/en/about` | 92.0 KB | 0.0% | 0.0% |
| `/en/blog` | 91.6 KB | 0.0% | 0.0% |
| `/en/careers` | 91.9 KB | 0.0% | 0.0% |
| `/en/contact` | 91.3 KB | 0.0% | 0.0% |
| `/en/faq` | 91.8 KB | 0.0% | 0.0% |
| `/en/pricing` | 91.4 KB | 0.0% | 0.0% |
| `/en/products` | 91.4 KB | 0.0% | 0.0% |
| `/en/settings` | 92.6 KB | 0.0% | 0.0% |
| `/en/team` | 91.5 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 92.7 KB | 0.0% | 0.0% |
| `/fr/about` | 92.0 KB | 0.0% | 0.0% |
| `/fr/blog` | 91.6 KB | 0.0% | 0.0% |
| `/fr/careers` | 91.9 KB | 0.0% | 0.0% |
| `/fr/contact` | 91.3 KB | 0.0% | 0.0% |
| `/fr/faq` | 91.8 KB | 0.0% | 0.0% |
| `/fr/pricing` | 91.4 KB | 0.0% | 0.0% |
| `/fr/products` | 91.4 KB | 0.0% | 0.0% |
| `/fr/settings` | 92.6 KB | 0.0% | 0.0% |
| `/fr/team` | 91.5 KB | 0.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-base-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 92.7 KB | 0.0% | 0.0% |
| `/en/about` | 92.0 KB | 0.0% | 0.0% |
| `/en/blog` | 91.6 KB | 0.0% | 0.0% |
| `/en/careers` | 91.9 KB | 0.0% | 0.0% |
| `/en/contact` | 91.3 KB | 0.0% | 0.0% |
| `/en/faq` | 91.8 KB | 0.0% | 0.0% |
| `/en/pricing` | 91.4 KB | 0.0% | 0.0% |
| `/en/products` | 91.4 KB | 0.0% | 0.0% |
| `/en/settings` | 92.6 KB | 0.0% | 0.0% |
| `/en/team` | 91.5 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 92.7 KB | 0.0% | 0.0% |
| `/fr/about` | 92.0 KB | 0.0% | 0.0% |
| `/fr/blog` | 91.6 KB | 0.0% | 0.0% |
| `/fr/careers` | 91.9 KB | 0.0% | 0.0% |
| `/fr/contact` | 91.3 KB | 0.0% | 0.0% |
| `/fr/faq` | 91.8 KB | 0.0% | 0.0% |
| `/fr/pricing` | 91.4 KB | 0.0% | 0.0% |
| `/fr/products` | 91.4 KB | 0.0% | 0.0% |
| `/fr/settings` | 92.6 KB | 0.0% | 0.0% |
| `/fr/team` | 91.5 KB | 0.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-base-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 92.7 KB | 0.0% | 0.0% |
| `/en/about` | 92.0 KB | 0.0% | 0.0% |
| `/en/blog` | 91.6 KB | 0.0% | 0.0% |
| `/en/careers` | 91.9 KB | 0.0% | 0.0% |
| `/en/contact` | 91.3 KB | 0.0% | 0.0% |
| `/en/faq` | 91.8 KB | 0.0% | 0.0% |
| `/en/pricing` | 91.4 KB | 0.0% | 0.0% |
| `/en/products` | 91.4 KB | 0.0% | 0.0% |
| `/en/settings` | 92.6 KB | 0.0% | 0.0% |
| `/en/team` | 91.5 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 92.7 KB | 0.0% | 0.0% |
| `/fr/about` | 92.0 KB | 0.0% | 0.0% |
| `/fr/blog` | 91.6 KB | 0.0% | 0.0% |
| `/fr/careers` | 91.9 KB | 0.0% | 0.0% |
| `/fr/contact` | 91.3 KB | 0.0% | 0.0% |
| `/fr/faq` | 91.8 KB | 0.0% | 0.0% |
| `/fr/pricing` | 91.4 KB | 0.0% | 0.0% |
| `/fr/products` | 91.4 KB | 0.0% | 0.0% |
| `/fr/settings` | 92.6 KB | 0.0% | 0.0% |
| `/fr/team` | 91.5 KB | 0.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-base-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 92.7 KB | 0.0% | 0.0% |
| `/en/about` | 92.0 KB | 0.0% | 0.0% |
| `/en/blog` | 91.6 KB | 0.0% | 0.0% |
| `/en/careers` | 91.9 KB | 0.0% | 0.0% |
| `/en/contact` | 91.3 KB | 0.0% | 0.0% |
| `/en/faq` | 91.8 KB | 0.0% | 0.0% |
| `/en/pricing` | 91.4 KB | 0.0% | 0.0% |
| `/en/products` | 91.4 KB | 0.0% | 0.0% |
| `/en/settings` | 92.6 KB | 0.0% | 0.0% |
| `/en/team` | 91.5 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 92.7 KB | 0.0% | 0.0% |
| `/fr/about` | 92.0 KB | 0.0% | 0.0% |
| `/fr/blog` | 91.6 KB | 0.0% | 0.0% |
| `/fr/careers` | 91.9 KB | 0.0% | 0.0% |
| `/fr/contact` | 91.3 KB | 0.0% | 0.0% |
| `/fr/faq` | 91.8 KB | 0.0% | 0.0% |
| `/fr/pricing` | 91.4 KB | 0.0% | 0.0% |
| `/fr/products` | 91.4 KB | 0.0% | 0.0% |
| `/fr/settings` | 92.6 KB | 0.0% | 0.0% |
| `/fr/team` | 91.5 KB | 0.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-base-app/bundle/rollup-visualizer.html)

</details>

---

## intlayer

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 9.10.0 | — | — |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | 🔶 | 107.5 KB | 50.0% | 0.0% | 8.7 KB | 3.7 ms | 1.0 ms | 6.6 ms | 4.0 ms |
| Dynamic | 🔶 | 99.8 KB | 0.0% | 0.0% | 6.5 KB | — | — | — | — |
| Scoped Static | ↳ Static | 107.5 KB | 50.0% | 0.0% | 8.7 KB | 3.7 ms | 1.0 ms | 6.6 ms | 4.0 ms |
| Scoped Dynamic | ↳ Dynamic | 99.8 KB | 0.0% | 0.0% | 6.5 KB | — | — | — | — |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 119.6 KB | 50.0% | 0.0% |
| `/en/about` | 112.7 KB | 56.7% | 0.0% |
| `/en/blog` | 106.0 KB | 50.0% | 0.0% |
| `/en/careers` | 106.9 KB | 53.3% | 0.0% |
| `/en/contact` | 101.7 KB | 55.6% | 0.0% |
| `/en/faq` | 109.7 KB | 48.0% | 0.0% |
| `/en/pricing` | 103.2 KB | 64.7% | 0.0% |
| `/en/products` | 104.8 KB | 54.2% | 0.0% |
| `/en/settings` | 104.7 KB | 55.6% | 0.0% |
| `/en/team` | 105.3 KB | 51.9% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 119.6 KB | 50.0% | 0.0% |
| `/fr/about` | 112.7 KB | 43.3% | 0.0% |
| `/fr/blog` | 106.0 KB | 50.0% | 0.0% |
| `/fr/careers` | 106.9 KB | 46.7% | 0.0% |
| `/fr/contact` | 101.7 KB | 44.4% | 0.0% |
| `/fr/faq` | 109.7 KB | 52.0% | 0.0% |
| `/fr/pricing` | 103.2 KB | 35.3% | 0.0% |
| `/fr/products` | 104.8 KB | 45.8% | 0.0% |
| `/fr/settings` | 104.7 KB | 44.4% | 0.0% |
| `/fr/team` | 105.3 KB | 48.1% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-intlayer-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 3.8 ms | 1.9 ms | 11.2 ms | 0.9 ms |
| `fr` | 3.5 ms | 2.2 ms | 4.8 ms | 1.1 ms |

</details>

<details>
<summary><strong>Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 6.8 ms | 3.8 ms | 1.2 ms |
| `fr` | 6.4 ms | 4.2 ms | 1.2 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 100.6 KB | 0.0% | 0.0% |
| `/en/about` | 100.0 KB | 0.0% | 0.0% |
| `/en/blog` | 99.1 KB | 0.0% | 0.0% |
| `/en/careers` | 100.0 KB | 0.0% | 0.0% |
| `/en/contact` | 98.8 KB | 0.0% | 0.0% |
| `/en/faq` | 99.3 KB | 0.0% | 0.0% |
| `/en/pricing` | 99.0 KB | 0.0% | 0.0% |
| `/en/products` | 99.0 KB | 0.0% | 0.0% |
| `/en/settings` | 101.6 KB | 0.0% | 0.0% |
| `/en/team` | 99.0 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 101.1 KB | 0.0% | 0.0% |
| `/fr/about` | 100.3 KB | 0.0% | 0.0% |
| `/fr/blog` | 99.3 KB | 0.0% | 0.0% |
| `/fr/careers` | 100.2 KB | 0.0% | 0.0% |
| `/fr/contact` | 98.9 KB | 0.0% | 0.0% |
| `/fr/faq` | 99.6 KB | 0.0% | 0.0% |
| `/fr/pricing` | 99.2 KB | 0.0% | 0.0% |
| `/fr/products` | 99.1 KB | 0.0% | 0.0% |
| `/fr/settings` | 101.8 KB | 0.0% | 0.0% |
| `/fr/team` | 99.2 KB | 0.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-intlayer-dynamic/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 119.6 KB | 50.0% | 0.0% |
| `/en/about` | 112.7 KB | 56.7% | 0.0% |
| `/en/blog` | 106.0 KB | 50.0% | 0.0% |
| `/en/careers` | 106.9 KB | 53.3% | 0.0% |
| `/en/contact` | 101.7 KB | 55.6% | 0.0% |
| `/en/faq` | 109.7 KB | 48.0% | 0.0% |
| `/en/pricing` | 103.2 KB | 64.7% | 0.0% |
| `/en/products` | 104.8 KB | 54.2% | 0.0% |
| `/en/settings` | 104.7 KB | 55.6% | 0.0% |
| `/en/team` | 105.3 KB | 51.9% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 119.6 KB | 50.0% | 0.0% |
| `/fr/about` | 112.7 KB | 43.3% | 0.0% |
| `/fr/blog` | 106.0 KB | 50.0% | 0.0% |
| `/fr/careers` | 106.9 KB | 46.7% | 0.0% |
| `/fr/contact` | 101.7 KB | 44.4% | 0.0% |
| `/fr/faq` | 109.7 KB | 52.0% | 0.0% |
| `/fr/pricing` | 103.2 KB | 35.3% | 0.0% |
| `/fr/products` | 104.8 KB | 45.8% | 0.0% |
| `/fr/settings` | 104.7 KB | 44.4% | 0.0% |
| `/fr/team` | 105.3 KB | 48.1% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-intlayer-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 3.8 ms | 1.9 ms | 11.2 ms | 0.9 ms |
| `fr` | 3.5 ms | 2.2 ms | 4.8 ms | 1.1 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 6.8 ms | 3.8 ms | 1.2 ms |
| `fr` | 6.4 ms | 4.2 ms | 1.2 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 100.6 KB | 0.0% | 0.0% |
| `/en/about` | 100.0 KB | 0.0% | 0.0% |
| `/en/blog` | 99.1 KB | 0.0% | 0.0% |
| `/en/careers` | 100.0 KB | 0.0% | 0.0% |
| `/en/contact` | 98.8 KB | 0.0% | 0.0% |
| `/en/faq` | 99.3 KB | 0.0% | 0.0% |
| `/en/pricing` | 99.0 KB | 0.0% | 0.0% |
| `/en/products` | 99.0 KB | 0.0% | 0.0% |
| `/en/settings` | 101.6 KB | 0.0% | 0.0% |
| `/en/team` | 99.0 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 101.1 KB | 0.0% | 0.0% |
| `/fr/about` | 100.3 KB | 0.0% | 0.0% |
| `/fr/blog` | 99.3 KB | 0.0% | 0.0% |
| `/fr/careers` | 100.2 KB | 0.0% | 0.0% |
| `/fr/contact` | 98.9 KB | 0.0% | 0.0% |
| `/fr/faq` | 99.6 KB | 0.0% | 0.0% |
| `/fr/pricing` | 99.2 KB | 0.0% | 0.0% |
| `/fr/products` | 99.1 KB | 0.0% | 0.0% |
| `/fr/settings` | 101.8 KB | 0.0% | 0.0% |
| `/fr/team` | 99.2 KB | 0.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-intlayer-dynamic/bundle/rollup-visualizer.html)

</details>

---

## lingui

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 6.12.0 | 11.8 KB | 37.8 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | 🔶 | 161.3 KB | 50.0% | 90.0% | 78.3 KB | — | — | — | — |
| Dynamic | 🔶 | 106.6 KB | 1.8% | 90.0% | 88.0 KB | — | — | — | — |
| Scoped Static | ↳ Static | 161.3 KB | 50.0% | 90.0% | 78.3 KB | — | — | — | — |
| Scoped Dynamic | ↳ Dynamic | 106.6 KB | 1.8% | 90.0% | 88.0 KB | — | — | — | — |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 162.5 KB | 53.9% | 81.6% |
| `/en/about` | 161.1 KB | 53.9% | 88.5% |
| `/en/blog` | 160.7 KB | 53.9% | 85.1% |
| `/en/careers` | 161.6 KB | 53.9% | 88.5% |
| `/en/contact` | 160.6 KB | 53.9% | 98.9% |
| `/en/faq` | 161.4 KB | 53.9% | 88.5% |
| `/en/pricing` | 161.0 KB | 53.9% | 95.4% |
| `/en/products` | 160.9 KB | 53.9% | 90.8% |
| `/en/settings` | 162.3 KB | 53.9% | 94.3% |
| `/en/team` | 161.0 KB | 53.9% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 162.5 KB | 46.1% | 84.3% |
| `/fr/about` | 161.1 KB | 46.1% | 86.3% |
| `/fr/blog` | 160.7 KB | 46.1% | 87.3% |
| `/fr/careers` | 161.6 KB | 46.1% | 89.2% |
| `/fr/contact` | 160.6 KB | 46.1% | 98.0% |
| `/fr/faq` | 161.4 KB | 46.1% | 91.2% |
| `/fr/pricing` | 161.0 KB | 46.1% | 91.2% |
| `/fr/products` | 160.9 KB | 46.1% | 90.2% |
| `/fr/settings` | 162.3 KB | 46.1% | 93.1% |
| `/fr/team` | 161.0 KB | 46.1% | 89.2% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-lingui-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 105.8 KB | 0.0% | 81.4% |
| `/en/about` | 105.2 KB | 0.0% | 88.4% |
| `/en/blog` | 105.3 KB | 0.0% | 84.9% |
| `/en/careers` | 106.1 KB | 0.0% | 88.4% |
| `/en/contact` | 105.3 KB | 0.0% | 98.8% |
| `/en/faq` | 106.0 KB | 0.0% | 88.4% |
| `/en/pricing` | 105.5 KB | 0.0% | 96.5% |
| `/en/products` | 105.5 KB | 0.0% | 90.7% |
| `/en/settings` | 106.9 KB | 0.0% | 94.2% |
| `/en/team` | 105.7 KB | 0.0% | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 107.6 KB | 0.0% | 84.6% |
| `/fr/about` | 106.9 KB | 0.0% | 86.5% |
| `/fr/blog` | 107.0 KB | 0.0% | 87.5% |
| `/fr/careers` | 107.8 KB | 7.8% | 88.5% |
| `/fr/contact` | 107.0 KB | 0.0% | 98.1% |
| `/fr/faq` | 107.8 KB | 8.6% | 91.3% |
| `/fr/pricing` | 107.3 KB | 0.9% | 90.4% |
| `/fr/products` | 107.2 KB | 6.2% | 90.4% |
| `/fr/settings` | 108.6 KB | 4.5% | 93.3% |
| `/fr/team` | 107.4 KB | 8.6% | 89.4% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-lingui-dynamic/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 162.5 KB | 53.9% | 81.6% |
| `/en/about` | 161.1 KB | 53.9% | 88.5% |
| `/en/blog` | 160.7 KB | 53.9% | 85.1% |
| `/en/careers` | 161.6 KB | 53.9% | 88.5% |
| `/en/contact` | 160.6 KB | 53.9% | 98.9% |
| `/en/faq` | 161.4 KB | 53.9% | 88.5% |
| `/en/pricing` | 161.0 KB | 53.9% | 95.4% |
| `/en/products` | 160.9 KB | 53.9% | 90.8% |
| `/en/settings` | 162.3 KB | 53.9% | 94.3% |
| `/en/team` | 161.0 KB | 53.9% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 162.5 KB | 46.1% | 84.3% |
| `/fr/about` | 161.1 KB | 46.1% | 86.3% |
| `/fr/blog` | 160.7 KB | 46.1% | 87.3% |
| `/fr/careers` | 161.6 KB | 46.1% | 89.2% |
| `/fr/contact` | 160.6 KB | 46.1% | 98.0% |
| `/fr/faq` | 161.4 KB | 46.1% | 91.2% |
| `/fr/pricing` | 161.0 KB | 46.1% | 91.2% |
| `/fr/products` | 160.9 KB | 46.1% | 90.2% |
| `/fr/settings` | 162.3 KB | 46.1% | 93.1% |
| `/fr/team` | 161.0 KB | 46.1% | 89.2% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-lingui-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 105.8 KB | 0.0% | 81.4% |
| `/en/about` | 105.2 KB | 0.0% | 88.4% |
| `/en/blog` | 105.3 KB | 0.0% | 84.9% |
| `/en/careers` | 106.1 KB | 0.0% | 88.4% |
| `/en/contact` | 105.3 KB | 0.0% | 98.8% |
| `/en/faq` | 106.0 KB | 0.0% | 88.4% |
| `/en/pricing` | 105.5 KB | 0.0% | 96.5% |
| `/en/products` | 105.5 KB | 0.0% | 90.7% |
| `/en/settings` | 106.9 KB | 0.0% | 94.2% |
| `/en/team` | 105.7 KB | 0.0% | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 107.6 KB | 0.0% | 84.6% |
| `/fr/about` | 106.9 KB | 0.0% | 86.5% |
| `/fr/blog` | 107.0 KB | 0.0% | 87.5% |
| `/fr/careers` | 107.8 KB | 7.8% | 88.5% |
| `/fr/contact` | 107.0 KB | 0.0% | 98.1% |
| `/fr/faq` | 107.8 KB | 8.6% | 91.3% |
| `/fr/pricing` | 107.3 KB | 0.9% | 90.4% |
| `/fr/products` | 107.2 KB | 6.2% | 90.4% |
| `/fr/settings` | 108.6 KB | 4.5% | 93.3% |
| `/fr/team` | 107.4 KB | 8.6% | 89.4% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-lingui-dynamic/bundle/rollup-visualizer.html)

</details>

---

## paraglide

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 3.5.0 | 1.7 KB | 4.0 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | 🔶 | 105.1 KB | 50.0% | 0.0% | 5.2 KB | — | — | — | — |
| Dynamic | ↳ Static | 105.1 KB | 50.0% | 0.0% | 5.2 KB | — | — | — | — |
| Scoped Static | ↳ Static | 105.1 KB | 50.0% | 0.0% | 5.2 KB | — | — | — | — |
| Scoped Dynamic | ↳ Static | 105.1 KB | 50.0% | 0.0% | 5.2 KB | — | — | — | — |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 115.1 KB | 50.0% | 0.0% |
| `/en/about` | 109.8 KB | 57.1% | 0.0% |
| `/en/blog` | 103.8 KB | 50.0% | 0.0% |
| `/en/careers` | 105.1 KB | 53.6% | 0.0% |
| `/en/contact` | 100.1 KB | 55.6% | 0.0% |
| `/en/faq` | 107.7 KB | 48.0% | 0.0% |
| `/en/pricing` | 101.3 KB | 66.7% | 0.0% |
| `/en/products` | 102.7 KB | 54.2% | 0.0% |
| `/en/settings` | 102.9 KB | 52.6% | 0.0% |
| `/en/team` | 103.0 KB | 51.9% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 115.1 KB | 50.0% | 0.0% |
| `/fr/about` | 109.8 KB | 42.9% | 0.0% |
| `/fr/blog` | 103.8 KB | 50.0% | 0.0% |
| `/fr/careers` | 105.1 KB | 46.4% | 0.0% |
| `/fr/contact` | 100.1 KB | 44.4% | 0.0% |
| `/fr/faq` | 107.7 KB | 52.0% | 0.0% |
| `/fr/pricing` | 101.3 KB | 33.3% | 0.0% |
| `/fr/products` | 102.7 KB | 45.8% | 0.0% |
| `/fr/settings` | 102.9 KB | 47.4% | 0.0% |
| `/fr/team` | 103.0 KB | 48.1% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-paraglide-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 115.1 KB | 50.0% | 0.0% |
| `/en/about` | 109.8 KB | 57.1% | 0.0% |
| `/en/blog` | 103.8 KB | 50.0% | 0.0% |
| `/en/careers` | 105.1 KB | 53.6% | 0.0% |
| `/en/contact` | 100.1 KB | 55.6% | 0.0% |
| `/en/faq` | 107.7 KB | 48.0% | 0.0% |
| `/en/pricing` | 101.3 KB | 66.7% | 0.0% |
| `/en/products` | 102.7 KB | 54.2% | 0.0% |
| `/en/settings` | 102.9 KB | 52.6% | 0.0% |
| `/en/team` | 103.0 KB | 51.9% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 115.1 KB | 50.0% | 0.0% |
| `/fr/about` | 109.8 KB | 42.9% | 0.0% |
| `/fr/blog` | 103.8 KB | 50.0% | 0.0% |
| `/fr/careers` | 105.1 KB | 46.4% | 0.0% |
| `/fr/contact` | 100.1 KB | 44.4% | 0.0% |
| `/fr/faq` | 107.7 KB | 52.0% | 0.0% |
| `/fr/pricing` | 101.3 KB | 33.3% | 0.0% |
| `/fr/products` | 102.7 KB | 45.8% | 0.0% |
| `/fr/settings` | 102.9 KB | 47.4% | 0.0% |
| `/fr/team` | 103.0 KB | 48.1% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-paraglide-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 115.1 KB | 50.0% | 0.0% |
| `/en/about` | 109.8 KB | 57.1% | 0.0% |
| `/en/blog` | 103.8 KB | 50.0% | 0.0% |
| `/en/careers` | 105.1 KB | 53.6% | 0.0% |
| `/en/contact` | 100.1 KB | 55.6% | 0.0% |
| `/en/faq` | 107.7 KB | 48.0% | 0.0% |
| `/en/pricing` | 101.3 KB | 66.7% | 0.0% |
| `/en/products` | 102.7 KB | 54.2% | 0.0% |
| `/en/settings` | 102.9 KB | 52.6% | 0.0% |
| `/en/team` | 103.0 KB | 51.9% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 115.1 KB | 50.0% | 0.0% |
| `/fr/about` | 109.8 KB | 42.9% | 0.0% |
| `/fr/blog` | 103.8 KB | 50.0% | 0.0% |
| `/fr/careers` | 105.1 KB | 46.4% | 0.0% |
| `/fr/contact` | 100.1 KB | 44.4% | 0.0% |
| `/fr/faq` | 107.7 KB | 52.0% | 0.0% |
| `/fr/pricing` | 101.3 KB | 33.3% | 0.0% |
| `/fr/products` | 102.7 KB | 45.8% | 0.0% |
| `/fr/settings` | 102.9 KB | 47.4% | 0.0% |
| `/fr/team` | 103.0 KB | 48.1% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-paraglide-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 115.1 KB | 50.0% | 0.0% |
| `/en/about` | 109.8 KB | 57.1% | 0.0% |
| `/en/blog` | 103.8 KB | 50.0% | 0.0% |
| `/en/careers` | 105.1 KB | 53.6% | 0.0% |
| `/en/contact` | 100.1 KB | 55.6% | 0.0% |
| `/en/faq` | 107.7 KB | 48.0% | 0.0% |
| `/en/pricing` | 101.3 KB | 66.7% | 0.0% |
| `/en/products` | 102.7 KB | 54.2% | 0.0% |
| `/en/settings` | 102.9 KB | 52.6% | 0.0% |
| `/en/team` | 103.0 KB | 51.9% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 115.1 KB | 50.0% | 0.0% |
| `/fr/about` | 109.8 KB | 42.9% | 0.0% |
| `/fr/blog` | 103.8 KB | 50.0% | 0.0% |
| `/fr/careers` | 105.1 KB | 46.4% | 0.0% |
| `/fr/contact` | 100.1 KB | 44.4% | 0.0% |
| `/fr/faq` | 107.7 KB | 52.0% | 0.0% |
| `/fr/pricing` | 101.3 KB | 33.3% | 0.0% |
| `/fr/products` | 102.7 KB | 45.8% | 0.0% |
| `/fr/settings` | 102.9 KB | 47.4% | 0.0% |
| `/fr/team` | 103.0 KB | 48.1% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-paraglide-static/bundle/rollup-visualizer.html)

</details>

---

## react-i18next

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 18.0.3 | 20.1 KB | 68.3 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | 🔶 | 169.3 KB | 50.0% | 89.8% | 80.2 KB | — | — | — | — |
| Dynamic | 🔶 | 120.7 KB | 23.1% | 89.8% | 28.2 KB | — | — | — | — |
| Scoped Static | ↳ Static | 169.3 KB | 50.0% | 89.8% | 80.2 KB | — | — | — | — |
| Scoped Dynamic | ↳ Dynamic | 120.7 KB | 23.1% | 89.8% | 28.2 KB | — | — | — | — |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 169.6 KB | 53.9% | 81.4% |
| `/en/about` | 169.0 KB | 53.9% | 88.4% |
| `/en/blog` | 169.1 KB | 53.9% | 84.9% |
| `/en/careers` | 169.6 KB | 53.9% | 87.2% |
| `/en/contact` | 169.1 KB | 53.9% | 97.7% |
| `/en/faq` | 169.0 KB | 53.9% | 88.4% |
| `/en/pricing` | 169.2 KB | 53.9% | 96.5% |
| `/en/products` | 169.0 KB | 53.9% | 90.7% |
| `/en/settings` | 170.5 KB | 53.9% | 94.3% |
| `/en/team` | 169.1 KB | 53.9% | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 169.6 KB | 46.1% | 84.2% |
| `/fr/about` | 169.0 KB | 46.1% | 86.1% |
| `/fr/blog` | 169.1 KB | 46.1% | 87.1% |
| `/fr/careers` | 169.6 KB | 46.1% | 87.1% |
| `/fr/contact` | 169.1 KB | 46.1% | 98.0% |
| `/fr/faq` | 169.0 KB | 46.1% | 91.1% |
| `/fr/pricing` | 169.2 KB | 46.1% | 92.1% |
| `/fr/products` | 169.0 KB | 46.1% | 90.1% |
| `/fr/settings` | 170.5 KB | 46.1% | 93.1% |
| `/fr/team` | 169.1 KB | 46.1% | 89.1% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-react-i18next-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 116.9 KB | 0.0% | 81.4% |
| `/en/about` | 116.3 KB | 0.0% | 88.4% |
| `/en/blog` | 116.3 KB | 0.0% | 84.9% |
| `/en/careers` | 116.8 KB | 0.0% | 87.2% |
| `/en/contact` | 116.3 KB | 0.0% | 97.7% |
| `/en/faq` | 116.2 KB | 0.0% | 88.4% |
| `/en/pricing` | 116.5 KB | 0.0% | 96.5% |
| `/en/products` | 116.3 KB | 0.0% | 90.7% |
| `/en/settings` | 117.7 KB | 0.0% | 94.3% |
| `/en/team` | 116.3 KB | 0.0% | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 125.2 KB | 46.1% | 84.2% |
| `/fr/about` | 124.6 KB | 46.1% | 86.1% |
| `/fr/blog` | 124.7 KB | 46.1% | 87.1% |
| `/fr/careers` | 125.1 KB | 46.1% | 87.1% |
| `/fr/contact` | 124.7 KB | 46.1% | 98.0% |
| `/fr/faq` | 124.6 KB | 46.1% | 91.1% |
| `/fr/pricing` | 124.8 KB | 46.1% | 92.1% |
| `/fr/products` | 124.6 KB | 46.1% | 90.1% |
| `/fr/settings` | 126.0 KB | 46.1% | 93.1% |
| `/fr/team` | 124.6 KB | 46.1% | 89.1% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-react-i18next-dynamic/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 169.6 KB | 53.9% | 81.4% |
| `/en/about` | 169.0 KB | 53.9% | 88.4% |
| `/en/blog` | 169.1 KB | 53.9% | 84.9% |
| `/en/careers` | 169.6 KB | 53.9% | 87.2% |
| `/en/contact` | 169.1 KB | 53.9% | 97.7% |
| `/en/faq` | 169.0 KB | 53.9% | 88.4% |
| `/en/pricing` | 169.2 KB | 53.9% | 96.5% |
| `/en/products` | 169.0 KB | 53.9% | 90.7% |
| `/en/settings` | 170.5 KB | 53.9% | 94.3% |
| `/en/team` | 169.1 KB | 53.9% | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 169.6 KB | 46.1% | 84.2% |
| `/fr/about` | 169.0 KB | 46.1% | 86.1% |
| `/fr/blog` | 169.1 KB | 46.1% | 87.1% |
| `/fr/careers` | 169.6 KB | 46.1% | 87.1% |
| `/fr/contact` | 169.1 KB | 46.1% | 98.0% |
| `/fr/faq` | 169.0 KB | 46.1% | 91.1% |
| `/fr/pricing` | 169.2 KB | 46.1% | 92.1% |
| `/fr/products` | 169.0 KB | 46.1% | 90.1% |
| `/fr/settings` | 170.5 KB | 46.1% | 93.1% |
| `/fr/team` | 169.1 KB | 46.1% | 89.1% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-react-i18next-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 116.9 KB | 0.0% | 81.4% |
| `/en/about` | 116.3 KB | 0.0% | 88.4% |
| `/en/blog` | 116.3 KB | 0.0% | 84.9% |
| `/en/careers` | 116.8 KB | 0.0% | 87.2% |
| `/en/contact` | 116.3 KB | 0.0% | 97.7% |
| `/en/faq` | 116.2 KB | 0.0% | 88.4% |
| `/en/pricing` | 116.5 KB | 0.0% | 96.5% |
| `/en/products` | 116.3 KB | 0.0% | 90.7% |
| `/en/settings` | 117.7 KB | 0.0% | 94.3% |
| `/en/team` | 116.3 KB | 0.0% | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 125.2 KB | 46.1% | 84.2% |
| `/fr/about` | 124.6 KB | 46.1% | 86.1% |
| `/fr/blog` | 124.7 KB | 46.1% | 87.1% |
| `/fr/careers` | 125.1 KB | 46.1% | 87.1% |
| `/fr/contact` | 124.7 KB | 46.1% | 98.0% |
| `/fr/faq` | 124.6 KB | 46.1% | 91.1% |
| `/fr/pricing` | 124.8 KB | 46.1% | 92.1% |
| `/fr/products` | 124.6 KB | 46.1% | 90.1% |
| `/fr/settings` | 126.0 KB | 46.1% | 93.1% |
| `/fr/team` | 124.6 KB | 46.1% | 89.1% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-react-i18next-dynamic/bundle/rollup-visualizer.html)

</details>

---

## react-intl

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 12.2.3 | 15.8 KB | 63.2 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | 🔶 | 170.9 KB | 50.0% | 89.8% | 81.9 KB | — | — | — | — |
| Dynamic | 🔶 | 113.6 KB | 0.0% | 89.8% | 23.9 KB | — | — | — | — |
| Scoped Static | ↳ Static | 170.9 KB | 50.0% | 89.8% | 81.9 KB | — | — | — | — |
| Scoped Dynamic | ↳ Dynamic | 113.6 KB | 0.0% | 89.8% | 23.9 KB | — | — | — | — |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 171.0 KB | 54.1% | 81.4% |
| `/en/about` | 170.6 KB | 54.1% | 88.4% |
| `/en/blog` | 170.7 KB | 54.1% | 84.9% |
| `/en/careers` | 171.1 KB | 54.1% | 86.4% |
| `/en/contact` | 170.6 KB | 54.1% | 98.8% |
| `/en/faq` | 170.5 KB | 54.1% | 88.4% |
| `/en/pricing` | 170.8 KB | 54.1% | 96.5% |
| `/en/products` | 170.6 KB | 54.1% | 90.7% |
| `/en/settings` | 172.0 KB | 54.1% | 94.2% |
| `/en/team` | 170.6 KB | 54.1% | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 171.0 KB | 45.9% | 84.3% |
| `/fr/about` | 170.6 KB | 45.9% | 86.3% |
| `/fr/blog` | 170.7 KB | 45.9% | 87.3% |
| `/fr/careers` | 171.1 KB | 45.9% | 86.5% |
| `/fr/contact` | 170.6 KB | 45.9% | 98.0% |
| `/fr/faq` | 170.5 KB | 45.9% | 91.2% |
| `/fr/pricing` | 170.8 KB | 45.9% | 92.2% |
| `/fr/products` | 170.6 KB | 45.9% | 90.2% |
| `/fr/settings` | 172.0 KB | 45.9% | 93.1% |
| `/fr/team` | 170.6 KB | 45.9% | 89.2% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-react-intl-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 113.2 KB | 0.0% | 81.4% |
| `/en/about` | 112.8 KB | 0.0% | 88.4% |
| `/en/blog` | 112.9 KB | 0.0% | 84.9% |
| `/en/careers` | 113.3 KB | 0.0% | 86.4% |
| `/en/contact` | 112.8 KB | 0.0% | 98.8% |
| `/en/faq` | 112.7 KB | 0.0% | 88.4% |
| `/en/pricing` | 113.0 KB | 0.0% | 96.5% |
| `/en/products` | 112.8 KB | 0.0% | 90.7% |
| `/en/settings` | 114.2 KB | 0.0% | 94.2% |
| `/en/team` | 112.8 KB | 0.0% | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 114.3 KB | 0.0% | 84.3% |
| `/fr/about` | 113.9 KB | 0.0% | 86.3% |
| `/fr/blog` | 114.0 KB | 0.0% | 87.3% |
| `/fr/careers` | 114.4 KB | 0.0% | 86.5% |
| `/fr/contact` | 113.9 KB | 0.0% | 98.0% |
| `/fr/faq` | 113.8 KB | 0.0% | 91.2% |
| `/fr/pricing` | 114.1 KB | 0.0% | 92.2% |
| `/fr/products` | 113.9 KB | 0.0% | 90.2% |
| `/fr/settings` | 115.3 KB | 0.0% | 93.1% |
| `/fr/team` | 113.9 KB | 0.0% | 89.2% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-react-intl-dynamic/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 171.0 KB | 54.1% | 81.4% |
| `/en/about` | 170.6 KB | 54.1% | 88.4% |
| `/en/blog` | 170.7 KB | 54.1% | 84.9% |
| `/en/careers` | 171.1 KB | 54.1% | 86.4% |
| `/en/contact` | 170.6 KB | 54.1% | 98.8% |
| `/en/faq` | 170.5 KB | 54.1% | 88.4% |
| `/en/pricing` | 170.8 KB | 54.1% | 96.5% |
| `/en/products` | 170.6 KB | 54.1% | 90.7% |
| `/en/settings` | 172.0 KB | 54.1% | 94.2% |
| `/en/team` | 170.6 KB | 54.1% | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 171.0 KB | 45.9% | 84.3% |
| `/fr/about` | 170.6 KB | 45.9% | 86.3% |
| `/fr/blog` | 170.7 KB | 45.9% | 87.3% |
| `/fr/careers` | 171.1 KB | 45.9% | 86.5% |
| `/fr/contact` | 170.6 KB | 45.9% | 98.0% |
| `/fr/faq` | 170.5 KB | 45.9% | 91.2% |
| `/fr/pricing` | 170.8 KB | 45.9% | 92.2% |
| `/fr/products` | 170.6 KB | 45.9% | 90.2% |
| `/fr/settings` | 172.0 KB | 45.9% | 93.1% |
| `/fr/team` | 170.6 KB | 45.9% | 89.2% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-react-intl-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 113.2 KB | 0.0% | 81.4% |
| `/en/about` | 112.8 KB | 0.0% | 88.4% |
| `/en/blog` | 112.9 KB | 0.0% | 84.9% |
| `/en/careers` | 113.3 KB | 0.0% | 86.4% |
| `/en/contact` | 112.8 KB | 0.0% | 98.8% |
| `/en/faq` | 112.7 KB | 0.0% | 88.4% |
| `/en/pricing` | 113.0 KB | 0.0% | 96.5% |
| `/en/products` | 112.8 KB | 0.0% | 90.7% |
| `/en/settings` | 114.2 KB | 0.0% | 94.2% |
| `/en/team` | 112.8 KB | 0.0% | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 114.3 KB | 0.0% | 84.3% |
| `/fr/about` | 113.9 KB | 0.0% | 86.3% |
| `/fr/blog` | 114.0 KB | 0.0% | 87.3% |
| `/fr/careers` | 114.4 KB | 0.0% | 86.5% |
| `/fr/contact` | 113.9 KB | 0.0% | 98.0% |
| `/fr/faq` | 113.8 KB | 0.0% | 91.2% |
| `/fr/pricing` | 114.1 KB | 0.0% | 92.2% |
| `/fr/products` | 113.9 KB | 0.0% | 90.2% |
| `/fr/settings` | 115.3 KB | 0.0% | 93.1% |
| `/fr/team` | 113.9 KB | 0.0% | 89.2% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-react-intl-dynamic/bundle/rollup-visualizer.html)

</details>

---

## tolgee

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 7.4.0 | 13.8 KB | 43.8 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | 🔶 | 167.1 KB | 50.0% | 90.0% | 78.5 KB | — | — | — | — |
| Dynamic | 🔶 | 111.4 KB | 0.0% | 90.0% | 21.8 KB | — | — | — | — |
| Scoped Static | ↳ Static | 167.1 KB | 50.0% | 90.0% | 78.5 KB | — | — | — | — |
| Scoped Dynamic | ↳ Dynamic | 111.4 KB | 0.0% | 90.0% | 21.8 KB | — | — | — | — |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 167.4 KB | 54.1% | 81.6% |
| `/en/about` | 166.8 KB | 54.1% | 88.5% |
| `/en/blog` | 166.8 KB | 54.1% | 85.1% |
| `/en/careers` | 167.3 KB | 54.1% | 87.4% |
| `/en/contact` | 166.8 KB | 54.1% | 98.9% |
| `/en/faq` | 166.7 KB | 54.1% | 88.5% |
| `/en/pricing` | 167.0 KB | 54.1% | 96.6% |
| `/en/products` | 166.8 KB | 54.1% | 90.8% |
| `/en/settings` | 168.2 KB | 54.1% | 94.3% |
| `/en/team` | 166.8 KB | 54.1% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 167.4 KB | 45.9% | 84.5% |
| `/fr/about` | 166.8 KB | 45.9% | 86.4% |
| `/fr/blog` | 166.8 KB | 45.9% | 87.4% |
| `/fr/careers` | 167.3 KB | 45.9% | 87.4% |
| `/fr/contact` | 166.8 KB | 45.9% | 98.1% |
| `/fr/faq` | 166.7 KB | 45.9% | 91.3% |
| `/fr/pricing` | 167.0 KB | 45.9% | 92.2% |
| `/fr/products` | 166.8 KB | 45.9% | 90.3% |
| `/fr/settings` | 168.2 KB | 45.9% | 93.2% |
| `/fr/team` | 166.8 KB | 45.9% | 89.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-tolgee-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 111.2 KB | 0.0% | 81.6% |
| `/en/about` | 110.6 KB | 0.0% | 88.5% |
| `/en/blog` | 110.6 KB | 0.0% | 85.1% |
| `/en/careers` | 111.1 KB | 0.0% | 87.4% |
| `/en/contact` | 110.6 KB | 0.0% | 98.9% |
| `/en/faq` | 110.5 KB | 0.0% | 88.5% |
| `/en/pricing` | 110.8 KB | 0.0% | 96.6% |
| `/en/products` | 110.6 KB | 0.0% | 90.8% |
| `/en/settings` | 112.0 KB | 0.0% | 94.3% |
| `/en/team` | 110.6 KB | 0.0% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 112.3 KB | 0.0% | 84.5% |
| `/fr/about` | 111.7 KB | 0.0% | 86.4% |
| `/fr/blog` | 111.7 KB | 0.0% | 87.4% |
| `/fr/careers` | 112.2 KB | 0.0% | 87.4% |
| `/fr/contact` | 111.7 KB | 0.0% | 98.1% |
| `/fr/faq` | 111.6 KB | 0.0% | 91.3% |
| `/fr/pricing` | 111.9 KB | 0.0% | 92.2% |
| `/fr/products` | 111.7 KB | 0.0% | 90.3% |
| `/fr/settings` | 113.1 KB | 0.0% | 93.2% |
| `/fr/team` | 111.7 KB | 0.0% | 89.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-tolgee-dynamic/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 167.4 KB | 54.1% | 81.6% |
| `/en/about` | 166.8 KB | 54.1% | 88.5% |
| `/en/blog` | 166.8 KB | 54.1% | 85.1% |
| `/en/careers` | 167.3 KB | 54.1% | 87.4% |
| `/en/contact` | 166.8 KB | 54.1% | 98.9% |
| `/en/faq` | 166.7 KB | 54.1% | 88.5% |
| `/en/pricing` | 167.0 KB | 54.1% | 96.6% |
| `/en/products` | 166.8 KB | 54.1% | 90.8% |
| `/en/settings` | 168.2 KB | 54.1% | 94.3% |
| `/en/team` | 166.8 KB | 54.1% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 167.4 KB | 45.9% | 84.5% |
| `/fr/about` | 166.8 KB | 45.9% | 86.4% |
| `/fr/blog` | 166.8 KB | 45.9% | 87.4% |
| `/fr/careers` | 167.3 KB | 45.9% | 87.4% |
| `/fr/contact` | 166.8 KB | 45.9% | 98.1% |
| `/fr/faq` | 166.7 KB | 45.9% | 91.3% |
| `/fr/pricing` | 167.0 KB | 45.9% | 92.2% |
| `/fr/products` | 166.8 KB | 45.9% | 90.3% |
| `/fr/settings` | 168.2 KB | 45.9% | 93.2% |
| `/fr/team` | 166.8 KB | 45.9% | 89.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-tolgee-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 111.2 KB | 0.0% | 81.6% |
| `/en/about` | 110.6 KB | 0.0% | 88.5% |
| `/en/blog` | 110.6 KB | 0.0% | 85.1% |
| `/en/careers` | 111.1 KB | 0.0% | 87.4% |
| `/en/contact` | 110.6 KB | 0.0% | 98.9% |
| `/en/faq` | 110.5 KB | 0.0% | 88.5% |
| `/en/pricing` | 110.8 KB | 0.0% | 96.6% |
| `/en/products` | 110.6 KB | 0.0% | 90.8% |
| `/en/settings` | 112.0 KB | 0.0% | 94.3% |
| `/en/team` | 110.6 KB | 0.0% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 112.3 KB | 0.0% | 84.5% |
| `/fr/about` | 111.7 KB | 0.0% | 86.4% |
| `/fr/blog` | 111.7 KB | 0.0% | 87.4% |
| `/fr/careers` | 112.2 KB | 0.0% | 87.4% |
| `/fr/contact` | 111.7 KB | 0.0% | 98.1% |
| `/fr/faq` | 111.6 KB | 0.0% | 91.3% |
| `/fr/pricing` | 111.9 KB | 0.0% | 92.2% |
| `/fr/products` | 111.7 KB | 0.0% | 90.3% |
| `/fr/settings` | 113.1 KB | 0.0% | 93.2% |
| `/fr/team` | 111.7 KB | 0.0% | 89.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-tolgee-dynamic/bundle/rollup-visualizer.html)

</details>

---

## use-intl

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 4.15.1 | 13.0 KB | 50.6 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | 🔶 | 163.6 KB | 50.0% | 89.9% | 75.0 KB | — | — | — | — |
| Dynamic | 🔶 | 110.3 KB | 0.0% | 89.9% | 75.1 KB | — | — | — | — |
| Scoped Static | ↳ Static | 163.6 KB | 50.0% | 89.9% | 75.0 KB | — | — | — | — |
| Scoped Dynamic | ↳ Dynamic | 110.3 KB | 0.0% | 89.9% | 75.1 KB | — | — | — | — |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 163.9 KB | 54.4% | 81.4% |
| `/en/about` | 163.3 KB | 54.4% | 88.4% |
| `/en/blog` | 163.4 KB | 54.4% | 84.9% |
| `/en/careers` | 163.8 KB | 54.4% | 87.4% |
| `/en/contact` | 163.4 KB | 54.4% | 98.8% |
| `/en/faq` | 163.2 KB | 54.4% | 88.4% |
| `/en/pricing` | 163.5 KB | 54.4% | 96.5% |
| `/en/products` | 163.3 KB | 54.4% | 90.7% |
| `/en/settings` | 164.7 KB | 54.4% | 94.2% |
| `/en/team` | 163.3 KB | 54.4% | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 163.9 KB | 45.6% | 84.5% |
| `/fr/about` | 163.3 KB | 45.6% | 86.4% |
| `/fr/blog` | 163.4 KB | 45.6% | 87.4% |
| `/fr/careers` | 163.8 KB | 45.6% | 87.5% |
| `/fr/contact` | 163.4 KB | 45.6% | 98.1% |
| `/fr/faq` | 163.2 KB | 45.6% | 91.3% |
| `/fr/pricing` | 163.5 KB | 45.6% | 91.3% |
| `/fr/products` | 163.3 KB | 45.6% | 90.3% |
| `/fr/settings` | 164.7 KB | 45.6% | 93.2% |
| `/fr/team` | 163.3 KB | 45.6% | 89.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-use-intl-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 110.1 KB | 0.0% | 81.4% |
| `/en/about` | 109.5 KB | 0.0% | 88.4% |
| `/en/blog` | 109.6 KB | 0.0% | 84.9% |
| `/en/careers` | 110.0 KB | 0.0% | 87.4% |
| `/en/contact` | 109.6 KB | 0.0% | 98.8% |
| `/en/faq` | 109.5 KB | 0.0% | 88.4% |
| `/en/pricing` | 109.7 KB | 0.0% | 96.5% |
| `/en/products` | 109.5 KB | 0.0% | 90.7% |
| `/en/settings` | 110.9 KB | 0.0% | 94.2% |
| `/en/team` | 109.5 KB | 0.0% | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 111.2 KB | 0.0% | 84.5% |
| `/fr/about` | 110.6 KB | 0.0% | 86.4% |
| `/fr/blog` | 110.7 KB | 0.0% | 87.4% |
| `/fr/careers` | 111.2 KB | 0.0% | 87.5% |
| `/fr/contact` | 110.7 KB | 0.0% | 98.1% |
| `/fr/faq` | 110.6 KB | 0.0% | 91.3% |
| `/fr/pricing` | 110.8 KB | 0.0% | 91.3% |
| `/fr/products` | 110.6 KB | 0.0% | 90.3% |
| `/fr/settings` | 112.0 KB | 0.0% | 93.2% |
| `/fr/team` | 110.6 KB | 0.0% | 89.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-use-intl-dynamic/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 163.9 KB | 54.4% | 81.4% |
| `/en/about` | 163.3 KB | 54.4% | 88.4% |
| `/en/blog` | 163.4 KB | 54.4% | 84.9% |
| `/en/careers` | 163.8 KB | 54.4% | 87.4% |
| `/en/contact` | 163.4 KB | 54.4% | 98.8% |
| `/en/faq` | 163.2 KB | 54.4% | 88.4% |
| `/en/pricing` | 163.5 KB | 54.4% | 96.5% |
| `/en/products` | 163.3 KB | 54.4% | 90.7% |
| `/en/settings` | 164.7 KB | 54.4% | 94.2% |
| `/en/team` | 163.3 KB | 54.4% | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 163.9 KB | 45.6% | 84.5% |
| `/fr/about` | 163.3 KB | 45.6% | 86.4% |
| `/fr/blog` | 163.4 KB | 45.6% | 87.4% |
| `/fr/careers` | 163.8 KB | 45.6% | 87.5% |
| `/fr/contact` | 163.4 KB | 45.6% | 98.1% |
| `/fr/faq` | 163.2 KB | 45.6% | 91.3% |
| `/fr/pricing` | 163.5 KB | 45.6% | 91.3% |
| `/fr/products` | 163.3 KB | 45.6% | 90.3% |
| `/fr/settings` | 164.7 KB | 45.6% | 93.2% |
| `/fr/team` | 163.3 KB | 45.6% | 89.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-use-intl-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 110.1 KB | 0.0% | 81.4% |
| `/en/about` | 109.5 KB | 0.0% | 88.4% |
| `/en/blog` | 109.6 KB | 0.0% | 84.9% |
| `/en/careers` | 110.0 KB | 0.0% | 87.4% |
| `/en/contact` | 109.6 KB | 0.0% | 98.8% |
| `/en/faq` | 109.5 KB | 0.0% | 88.4% |
| `/en/pricing` | 109.7 KB | 0.0% | 96.5% |
| `/en/products` | 109.5 KB | 0.0% | 90.7% |
| `/en/settings` | 110.9 KB | 0.0% | 94.2% |
| `/en/team` | 109.5 KB | 0.0% | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 111.2 KB | 0.0% | 84.5% |
| `/fr/about` | 110.6 KB | 0.0% | 86.4% |
| `/fr/blog` | 110.7 KB | 0.0% | 87.4% |
| `/fr/careers` | 111.2 KB | 0.0% | 87.5% |
| `/fr/contact` | 110.7 KB | 0.0% | 98.1% |
| `/fr/faq` | 110.6 KB | 0.0% | 91.3% |
| `/fr/pricing` | 110.8 KB | 0.0% | 91.3% |
| `/fr/products` | 110.6 KB | 0.0% | 90.3% |
| `/fr/settings` | 112.0 KB | 0.0% | 93.2% |
| `/fr/team` | 110.6 KB | 0.0% | 89.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-use-intl-dynamic/bundle/rollup-visualizer.html)

</details>

---

## Coverage

| Metric | Count |
| :--- | :--- |
| Total libraries | 8 |
| Total app entries | 14 |
| With lib size data | 7 |
| With page bundle data | 32 |
| With component data | 32 |
| With reactivity data | 2 |
| With rendering data | 2 |
