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
| Static | 🔶 | 90.9 KB | 0.0% | 0.0% | 0.6 KB | — | — | — | — |
| Dynamic | 🔶 | 90.9 KB | 0.0% | 0.0% | 0.6 KB | — | — | — | — |
| Scoped Static | 🔶 | 90.9 KB | 0.0% | 0.0% | 0.6 KB | — | — | — | — |
| Scoped Dynamic | 🔶 | 90.9 KB | 0.0% | 0.0% | 0.6 KB | — | — | — | — |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 91.8 KB | 0.0% | 0.0% |
| `/en/about` | 91.0 KB | 0.0% | 0.0% |
| `/en/blog` | 90.6 KB | 0.0% | 0.0% |
| `/en/careers` | 91.0 KB | 0.0% | 0.0% |
| `/en/contact` | 90.4 KB | 0.0% | 0.0% |
| `/en/faq` | 90.9 KB | 0.0% | 0.0% |
| `/en/pricing` | 90.5 KB | 0.0% | 0.0% |
| `/en/products` | 90.5 KB | 0.0% | 0.0% |
| `/en/settings` | 91.7 KB | 0.0% | 0.0% |
| `/en/team` | 90.5 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 91.8 KB | 0.0% | 0.0% |
| `/fr/about` | 91.0 KB | 0.0% | 0.0% |
| `/fr/blog` | 90.6 KB | 0.0% | 0.0% |
| `/fr/careers` | 91.0 KB | 0.0% | 0.0% |
| `/fr/contact` | 90.4 KB | 0.0% | 0.0% |
| `/fr/faq` | 90.9 KB | 0.0% | 0.0% |
| `/fr/pricing` | 90.5 KB | 0.0% | 0.0% |
| `/fr/products` | 90.5 KB | 0.0% | 0.0% |
| `/fr/settings` | 91.7 KB | 0.0% | 0.0% |
| `/fr/team` | 90.5 KB | 0.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-base-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 91.8 KB | 0.0% | 0.0% |
| `/en/about` | 91.0 KB | 0.0% | 0.0% |
| `/en/blog` | 90.6 KB | 0.0% | 0.0% |
| `/en/careers` | 91.0 KB | 0.0% | 0.0% |
| `/en/contact` | 90.4 KB | 0.0% | 0.0% |
| `/en/faq` | 90.9 KB | 0.0% | 0.0% |
| `/en/pricing` | 90.5 KB | 0.0% | 0.0% |
| `/en/products` | 90.5 KB | 0.0% | 0.0% |
| `/en/settings` | 91.7 KB | 0.0% | 0.0% |
| `/en/team` | 90.5 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 91.8 KB | 0.0% | 0.0% |
| `/fr/about` | 91.0 KB | 0.0% | 0.0% |
| `/fr/blog` | 90.6 KB | 0.0% | 0.0% |
| `/fr/careers` | 91.0 KB | 0.0% | 0.0% |
| `/fr/contact` | 90.4 KB | 0.0% | 0.0% |
| `/fr/faq` | 90.9 KB | 0.0% | 0.0% |
| `/fr/pricing` | 90.5 KB | 0.0% | 0.0% |
| `/fr/products` | 90.5 KB | 0.0% | 0.0% |
| `/fr/settings` | 91.7 KB | 0.0% | 0.0% |
| `/fr/team` | 90.5 KB | 0.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-base-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 91.8 KB | 0.0% | 0.0% |
| `/en/about` | 91.0 KB | 0.0% | 0.0% |
| `/en/blog` | 90.6 KB | 0.0% | 0.0% |
| `/en/careers` | 91.0 KB | 0.0% | 0.0% |
| `/en/contact` | 90.4 KB | 0.0% | 0.0% |
| `/en/faq` | 90.9 KB | 0.0% | 0.0% |
| `/en/pricing` | 90.5 KB | 0.0% | 0.0% |
| `/en/products` | 90.5 KB | 0.0% | 0.0% |
| `/en/settings` | 91.7 KB | 0.0% | 0.0% |
| `/en/team` | 90.5 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 91.8 KB | 0.0% | 0.0% |
| `/fr/about` | 91.0 KB | 0.0% | 0.0% |
| `/fr/blog` | 90.6 KB | 0.0% | 0.0% |
| `/fr/careers` | 91.0 KB | 0.0% | 0.0% |
| `/fr/contact` | 90.4 KB | 0.0% | 0.0% |
| `/fr/faq` | 90.9 KB | 0.0% | 0.0% |
| `/fr/pricing` | 90.5 KB | 0.0% | 0.0% |
| `/fr/products` | 90.5 KB | 0.0% | 0.0% |
| `/fr/settings` | 91.7 KB | 0.0% | 0.0% |
| `/fr/team` | 90.5 KB | 0.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-base-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 91.8 KB | 0.0% | 0.0% |
| `/en/about` | 91.0 KB | 0.0% | 0.0% |
| `/en/blog` | 90.6 KB | 0.0% | 0.0% |
| `/en/careers` | 91.0 KB | 0.0% | 0.0% |
| `/en/contact` | 90.4 KB | 0.0% | 0.0% |
| `/en/faq` | 90.9 KB | 0.0% | 0.0% |
| `/en/pricing` | 90.5 KB | 0.0% | 0.0% |
| `/en/products` | 90.5 KB | 0.0% | 0.0% |
| `/en/settings` | 91.7 KB | 0.0% | 0.0% |
| `/en/team` | 90.5 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 91.8 KB | 0.0% | 0.0% |
| `/fr/about` | 91.0 KB | 0.0% | 0.0% |
| `/fr/blog` | 90.6 KB | 0.0% | 0.0% |
| `/fr/careers` | 91.0 KB | 0.0% | 0.0% |
| `/fr/contact` | 90.4 KB | 0.0% | 0.0% |
| `/fr/faq` | 90.9 KB | 0.0% | 0.0% |
| `/fr/pricing` | 90.5 KB | 0.0% | 0.0% |
| `/fr/products` | 90.5 KB | 0.0% | 0.0% |
| `/fr/settings` | 91.7 KB | 0.0% | 0.0% |
| `/fr/team` | 90.5 KB | 0.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-base-app/bundle/rollup-visualizer.html)

</details>

---

## intlayer

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 9.8.3 | — | — |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | 🔶 | 106.4 KB | 50.0% | 0.0% | 7.5 KB | 3.7 ms | 1.0 ms | 6.6 ms | 4.0 ms |
| Dynamic | 🔶 | 98.8 KB | 0.0% | 0.0% | 5.2 KB | — | — | — | — |
| Scoped Static | ↳ Static | 106.4 KB | 50.0% | 0.0% | 7.5 KB | 3.7 ms | 1.0 ms | 6.6 ms | 4.0 ms |
| Scoped Dynamic | ↳ Dynamic | 98.8 KB | 0.0% | 0.0% | 5.2 KB | — | — | — | — |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 118.6 KB | 50.0% | 0.0% |
| `/en/about` | 111.7 KB | 56.7% | 0.0% |
| `/en/blog` | 105.0 KB | 50.0% | 0.0% |
| `/en/careers` | 105.9 KB | 53.3% | 0.0% |
| `/en/contact` | 100.7 KB | 55.6% | 0.0% |
| `/en/faq` | 108.7 KB | 48.0% | 0.0% |
| `/en/pricing` | 102.1 KB | 64.7% | 0.0% |
| `/en/products` | 103.8 KB | 54.2% | 0.0% |
| `/en/settings` | 103.7 KB | 55.6% | 0.0% |
| `/en/team` | 104.2 KB | 51.9% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 118.6 KB | 50.0% | 0.0% |
| `/fr/about` | 111.7 KB | 43.3% | 0.0% |
| `/fr/blog` | 105.0 KB | 50.0% | 0.0% |
| `/fr/careers` | 105.9 KB | 46.7% | 0.0% |
| `/fr/contact` | 100.7 KB | 44.4% | 0.0% |
| `/fr/faq` | 108.7 KB | 52.0% | 0.0% |
| `/fr/pricing` | 102.1 KB | 35.3% | 0.0% |
| `/fr/products` | 103.8 KB | 45.8% | 0.0% |
| `/fr/settings` | 103.7 KB | 44.4% | 0.0% |
| `/fr/team` | 104.2 KB | 48.1% | 0.0% |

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
| `/en/` | 100.5 KB | 0.0% | 0.0% |
| `/en/about` | 99.0 KB | 0.0% | 0.0% |
| `/en/blog` | 98.0 KB | 0.0% | 0.0% |
| `/en/careers` | 99.0 KB | 0.0% | 0.0% |
| `/en/contact` | 97.7 KB | 0.0% | 0.0% |
| `/en/faq` | 98.2 KB | 0.0% | 0.0% |
| `/en/pricing` | 97.9 KB | 0.0% | 0.0% |
| `/en/products` | 97.9 KB | 0.0% | 0.0% |
| `/en/settings` | 100.9 KB | 0.0% | 0.0% |
| `/en/team` | 97.9 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 100.9 KB | 0.0% | 0.0% |
| `/fr/about` | 99.4 KB | 0.0% | 0.0% |
| `/fr/blog` | 98.2 KB | 0.0% | 0.0% |
| `/fr/careers` | 99.2 KB | 0.0% | 0.0% |
| `/fr/contact` | 97.8 KB | 0.0% | 0.0% |
| `/fr/faq` | 98.5 KB | 0.0% | 0.0% |
| `/fr/pricing` | 98.1 KB | 0.0% | 0.0% |
| `/fr/products` | 98.0 KB | 0.0% | 0.0% |
| `/fr/settings` | 101.1 KB | 0.0% | 0.0% |
| `/fr/team` | 98.1 KB | 0.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-intlayer-dynamic/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 118.6 KB | 50.0% | 0.0% |
| `/en/about` | 111.7 KB | 56.7% | 0.0% |
| `/en/blog` | 105.0 KB | 50.0% | 0.0% |
| `/en/careers` | 105.9 KB | 53.3% | 0.0% |
| `/en/contact` | 100.7 KB | 55.6% | 0.0% |
| `/en/faq` | 108.7 KB | 48.0% | 0.0% |
| `/en/pricing` | 102.1 KB | 64.7% | 0.0% |
| `/en/products` | 103.8 KB | 54.2% | 0.0% |
| `/en/settings` | 103.7 KB | 55.6% | 0.0% |
| `/en/team` | 104.2 KB | 51.9% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 118.6 KB | 50.0% | 0.0% |
| `/fr/about` | 111.7 KB | 43.3% | 0.0% |
| `/fr/blog` | 105.0 KB | 50.0% | 0.0% |
| `/fr/careers` | 105.9 KB | 46.7% | 0.0% |
| `/fr/contact` | 100.7 KB | 44.4% | 0.0% |
| `/fr/faq` | 108.7 KB | 52.0% | 0.0% |
| `/fr/pricing` | 102.1 KB | 35.3% | 0.0% |
| `/fr/products` | 103.8 KB | 45.8% | 0.0% |
| `/fr/settings` | 103.7 KB | 44.4% | 0.0% |
| `/fr/team` | 104.2 KB | 48.1% | 0.0% |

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
| `/en/` | 100.5 KB | 0.0% | 0.0% |
| `/en/about` | 99.0 KB | 0.0% | 0.0% |
| `/en/blog` | 98.0 KB | 0.0% | 0.0% |
| `/en/careers` | 99.0 KB | 0.0% | 0.0% |
| `/en/contact` | 97.7 KB | 0.0% | 0.0% |
| `/en/faq` | 98.2 KB | 0.0% | 0.0% |
| `/en/pricing` | 97.9 KB | 0.0% | 0.0% |
| `/en/products` | 97.9 KB | 0.0% | 0.0% |
| `/en/settings` | 100.9 KB | 0.0% | 0.0% |
| `/en/team` | 97.9 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 100.9 KB | 0.0% | 0.0% |
| `/fr/about` | 99.4 KB | 0.0% | 0.0% |
| `/fr/blog` | 98.2 KB | 0.0% | 0.0% |
| `/fr/careers` | 99.2 KB | 0.0% | 0.0% |
| `/fr/contact` | 97.8 KB | 0.0% | 0.0% |
| `/fr/faq` | 98.5 KB | 0.0% | 0.0% |
| `/fr/pricing` | 98.1 KB | 0.0% | 0.0% |
| `/fr/products` | 98.0 KB | 0.0% | 0.0% |
| `/fr/settings` | 101.1 KB | 0.0% | 0.0% |
| `/fr/team` | 98.1 KB | 0.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-intlayer-dynamic/bundle/rollup-visualizer.html)

</details>

---

## lingui

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 6.6.0 | 11.3 KB | 36.1 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | 🔶 | 159.7 KB | 50.0% | 90.0% | 68.4 KB | — | — | — | — |
| Dynamic | 🔶 | 105.3 KB | 1.8% | 90.0% | 85.8 KB | — | — | — | — |
| Scoped Static | ↳ Static | 159.7 KB | 50.0% | 90.0% | 68.4 KB | — | — | — | — |
| Scoped Dynamic | ↳ Dynamic | 105.3 KB | 1.8% | 90.0% | 85.8 KB | — | — | — | — |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 161.0 KB | 53.9% | 81.6% |
| `/en/about` | 159.6 KB | 53.9% | 88.5% |
| `/en/blog` | 159.1 KB | 53.9% | 85.1% |
| `/en/careers` | 160.0 KB | 53.9% | 88.5% |
| `/en/contact` | 159.1 KB | 53.9% | 98.9% |
| `/en/faq` | 159.8 KB | 53.9% | 88.5% |
| `/en/pricing` | 159.4 KB | 53.9% | 95.4% |
| `/en/products` | 159.3 KB | 53.9% | 90.8% |
| `/en/settings` | 160.7 KB | 53.9% | 94.3% |
| `/en/team` | 159.4 KB | 53.9% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 161.0 KB | 46.1% | 84.3% |
| `/fr/about` | 159.6 KB | 46.1% | 86.3% |
| `/fr/blog` | 159.1 KB | 46.1% | 87.3% |
| `/fr/careers` | 160.0 KB | 46.1% | 89.2% |
| `/fr/contact` | 159.1 KB | 46.1% | 98.0% |
| `/fr/faq` | 159.8 KB | 46.1% | 91.2% |
| `/fr/pricing` | 159.4 KB | 46.1% | 91.2% |
| `/fr/products` | 159.3 KB | 46.1% | 90.2% |
| `/fr/settings` | 160.7 KB | 46.1% | 93.1% |
| `/fr/team` | 159.4 KB | 46.1% | 89.2% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-lingui-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 104.5 KB | 0.0% | 81.4% |
| `/en/about` | 103.9 KB | 0.0% | 88.4% |
| `/en/blog` | 104.0 KB | 0.0% | 84.9% |
| `/en/careers` | 104.8 KB | 0.0% | 88.4% |
| `/en/contact` | 104.0 KB | 0.0% | 98.8% |
| `/en/faq` | 104.7 KB | 0.0% | 88.4% |
| `/en/pricing` | 104.3 KB | 0.0% | 96.5% |
| `/en/products` | 104.2 KB | 0.0% | 90.7% |
| `/en/settings` | 105.6 KB | 0.0% | 94.2% |
| `/en/team` | 104.4 KB | 0.0% | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 106.3 KB | 0.0% | 84.6% |
| `/fr/about` | 105.7 KB | 0.0% | 86.5% |
| `/fr/blog` | 105.7 KB | 0.0% | 87.5% |
| `/fr/careers` | 106.5 KB | 7.8% | 88.5% |
| `/fr/contact` | 105.7 KB | 0.0% | 98.1% |
| `/fr/faq` | 106.5 KB | 8.6% | 91.3% |
| `/fr/pricing` | 106.0 KB | 0.9% | 90.4% |
| `/fr/products` | 106.0 KB | 6.2% | 90.4% |
| `/fr/settings` | 107.3 KB | 4.5% | 93.3% |
| `/fr/team` | 106.1 KB | 8.6% | 89.4% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-lingui-dynamic/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 161.0 KB | 53.9% | 81.6% |
| `/en/about` | 159.6 KB | 53.9% | 88.5% |
| `/en/blog` | 159.1 KB | 53.9% | 85.1% |
| `/en/careers` | 160.0 KB | 53.9% | 88.5% |
| `/en/contact` | 159.1 KB | 53.9% | 98.9% |
| `/en/faq` | 159.8 KB | 53.9% | 88.5% |
| `/en/pricing` | 159.4 KB | 53.9% | 95.4% |
| `/en/products` | 159.3 KB | 53.9% | 90.8% |
| `/en/settings` | 160.7 KB | 53.9% | 94.3% |
| `/en/team` | 159.4 KB | 53.9% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 161.0 KB | 46.1% | 84.3% |
| `/fr/about` | 159.6 KB | 46.1% | 86.3% |
| `/fr/blog` | 159.1 KB | 46.1% | 87.3% |
| `/fr/careers` | 160.0 KB | 46.1% | 89.2% |
| `/fr/contact` | 159.1 KB | 46.1% | 98.0% |
| `/fr/faq` | 159.8 KB | 46.1% | 91.2% |
| `/fr/pricing` | 159.4 KB | 46.1% | 91.2% |
| `/fr/products` | 159.3 KB | 46.1% | 90.2% |
| `/fr/settings` | 160.7 KB | 46.1% | 93.1% |
| `/fr/team` | 159.4 KB | 46.1% | 89.2% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-lingui-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 104.5 KB | 0.0% | 81.4% |
| `/en/about` | 103.9 KB | 0.0% | 88.4% |
| `/en/blog` | 104.0 KB | 0.0% | 84.9% |
| `/en/careers` | 104.8 KB | 0.0% | 88.4% |
| `/en/contact` | 104.0 KB | 0.0% | 98.8% |
| `/en/faq` | 104.7 KB | 0.0% | 88.4% |
| `/en/pricing` | 104.3 KB | 0.0% | 96.5% |
| `/en/products` | 104.2 KB | 0.0% | 90.7% |
| `/en/settings` | 105.6 KB | 0.0% | 94.2% |
| `/en/team` | 104.4 KB | 0.0% | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 106.3 KB | 0.0% | 84.6% |
| `/fr/about` | 105.7 KB | 0.0% | 86.5% |
| `/fr/blog` | 105.7 KB | 0.0% | 87.5% |
| `/fr/careers` | 106.5 KB | 7.8% | 88.5% |
| `/fr/contact` | 105.7 KB | 0.0% | 98.1% |
| `/fr/faq` | 106.5 KB | 8.6% | 91.3% |
| `/fr/pricing` | 106.0 KB | 0.9% | 90.4% |
| `/fr/products` | 106.0 KB | 6.2% | 90.4% |
| `/fr/settings` | 107.3 KB | 4.5% | 93.3% |
| `/fr/team` | 106.1 KB | 8.6% | 89.4% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-lingui-dynamic/bundle/rollup-visualizer.html)

</details>

---

## paraglide

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 2.15.1 | 1.6 KB | 3.8 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | 🔶 | 106.4 KB | 50.0% | 0.0% | 4.9 KB | — | — | — | — |
| Dynamic | ↳ Static | 106.4 KB | 50.0% | 0.0% | 4.9 KB | — | — | — | — |
| Scoped Static | ↳ Static | 106.4 KB | 50.0% | 0.0% | 4.9 KB | — | — | — | — |
| Scoped Dynamic | ↳ Static | 106.4 KB | 50.0% | 0.0% | 4.9 KB | — | — | — | — |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 116.7 KB | 50.0% | 0.0% |
| `/en/about` | 110.9 KB | 57.1% | 0.0% |
| `/en/blog` | 105.0 KB | 50.0% | 0.0% |
| `/en/careers` | 106.6 KB | 53.6% | 0.0% |
| `/en/contact` | 101.0 KB | 55.6% | 0.0% |
| `/en/faq` | 109.0 KB | 48.0% | 0.0% |
| `/en/pricing` | 102.8 KB | 66.7% | 0.0% |
| `/en/products` | 103.6 KB | 54.2% | 0.0% |
| `/en/settings` | 104.3 KB | 52.6% | 0.0% |
| `/en/team` | 104.3 KB | 51.9% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 116.7 KB | 50.0% | 0.0% |
| `/fr/about` | 110.9 KB | 42.9% | 0.0% |
| `/fr/blog` | 105.0 KB | 50.0% | 0.0% |
| `/fr/careers` | 106.6 KB | 46.4% | 0.0% |
| `/fr/contact` | 101.0 KB | 44.4% | 0.0% |
| `/fr/faq` | 109.0 KB | 52.0% | 0.0% |
| `/fr/pricing` | 102.8 KB | 33.3% | 0.0% |
| `/fr/products` | 103.6 KB | 45.8% | 0.0% |
| `/fr/settings` | 104.3 KB | 47.4% | 0.0% |
| `/fr/team` | 104.3 KB | 48.1% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-paraglide-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 116.7 KB | 50.0% | 0.0% |
| `/en/about` | 110.9 KB | 57.1% | 0.0% |
| `/en/blog` | 105.0 KB | 50.0% | 0.0% |
| `/en/careers` | 106.6 KB | 53.6% | 0.0% |
| `/en/contact` | 101.0 KB | 55.6% | 0.0% |
| `/en/faq` | 109.0 KB | 48.0% | 0.0% |
| `/en/pricing` | 102.8 KB | 66.7% | 0.0% |
| `/en/products` | 103.6 KB | 54.2% | 0.0% |
| `/en/settings` | 104.3 KB | 52.6% | 0.0% |
| `/en/team` | 104.3 KB | 51.9% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 116.7 KB | 50.0% | 0.0% |
| `/fr/about` | 110.9 KB | 42.9% | 0.0% |
| `/fr/blog` | 105.0 KB | 50.0% | 0.0% |
| `/fr/careers` | 106.6 KB | 46.4% | 0.0% |
| `/fr/contact` | 101.0 KB | 44.4% | 0.0% |
| `/fr/faq` | 109.0 KB | 52.0% | 0.0% |
| `/fr/pricing` | 102.8 KB | 33.3% | 0.0% |
| `/fr/products` | 103.6 KB | 45.8% | 0.0% |
| `/fr/settings` | 104.3 KB | 47.4% | 0.0% |
| `/fr/team` | 104.3 KB | 48.1% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-paraglide-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 116.7 KB | 50.0% | 0.0% |
| `/en/about` | 110.9 KB | 57.1% | 0.0% |
| `/en/blog` | 105.0 KB | 50.0% | 0.0% |
| `/en/careers` | 106.6 KB | 53.6% | 0.0% |
| `/en/contact` | 101.0 KB | 55.6% | 0.0% |
| `/en/faq` | 109.0 KB | 48.0% | 0.0% |
| `/en/pricing` | 102.8 KB | 66.7% | 0.0% |
| `/en/products` | 103.6 KB | 54.2% | 0.0% |
| `/en/settings` | 104.3 KB | 52.6% | 0.0% |
| `/en/team` | 104.3 KB | 51.9% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 116.7 KB | 50.0% | 0.0% |
| `/fr/about` | 110.9 KB | 42.9% | 0.0% |
| `/fr/blog` | 105.0 KB | 50.0% | 0.0% |
| `/fr/careers` | 106.6 KB | 46.4% | 0.0% |
| `/fr/contact` | 101.0 KB | 44.4% | 0.0% |
| `/fr/faq` | 109.0 KB | 52.0% | 0.0% |
| `/fr/pricing` | 102.8 KB | 33.3% | 0.0% |
| `/fr/products` | 103.6 KB | 45.8% | 0.0% |
| `/fr/settings` | 104.3 KB | 47.4% | 0.0% |
| `/fr/team` | 104.3 KB | 48.1% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-paraglide-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 116.7 KB | 50.0% | 0.0% |
| `/en/about` | 110.9 KB | 57.1% | 0.0% |
| `/en/blog` | 105.0 KB | 50.0% | 0.0% |
| `/en/careers` | 106.6 KB | 53.6% | 0.0% |
| `/en/contact` | 101.0 KB | 55.6% | 0.0% |
| `/en/faq` | 109.0 KB | 48.0% | 0.0% |
| `/en/pricing` | 102.8 KB | 66.7% | 0.0% |
| `/en/products` | 103.6 KB | 54.2% | 0.0% |
| `/en/settings` | 104.3 KB | 52.6% | 0.0% |
| `/en/team` | 104.3 KB | 51.9% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 116.7 KB | 50.0% | 0.0% |
| `/fr/about` | 110.9 KB | 42.9% | 0.0% |
| `/fr/blog` | 105.0 KB | 50.0% | 0.0% |
| `/fr/careers` | 106.6 KB | 46.4% | 0.0% |
| `/fr/contact` | 101.0 KB | 44.4% | 0.0% |
| `/fr/faq` | 109.0 KB | 52.0% | 0.0% |
| `/fr/pricing` | 102.8 KB | 33.3% | 0.0% |
| `/fr/products` | 103.6 KB | 45.8% | 0.0% |
| `/fr/settings` | 104.3 KB | 47.4% | 0.0% |
| `/fr/team` | 104.3 KB | 48.1% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-paraglide-static/bundle/rollup-visualizer.html)

</details>

---

## react-i18next

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 17.0.13 | 18.4 KB | 62.7 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | 🔶 | 166.0 KB | 50.0% | 89.8% | 68.9 KB | — | — | — | — |
| Dynamic | 🔶 | 117.6 KB | 23.1% | 89.8% | 24.2 KB | — | — | — | — |
| Scoped Static | ↳ Static | 166.0 KB | 50.0% | 89.8% | 68.9 KB | — | — | — | — |
| Scoped Dynamic | ↳ Dynamic | 117.6 KB | 23.1% | 89.8% | 24.2 KB | — | — | — | — |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 166.3 KB | 53.9% | 81.4% |
| `/en/about` | 165.7 KB | 53.9% | 88.4% |
| `/en/blog` | 165.8 KB | 53.9% | 84.9% |
| `/en/careers` | 166.2 KB | 53.9% | 87.2% |
| `/en/contact` | 165.8 KB | 53.9% | 97.7% |
| `/en/faq` | 165.7 KB | 53.9% | 88.4% |
| `/en/pricing` | 165.9 KB | 53.9% | 96.5% |
| `/en/products` | 165.7 KB | 53.9% | 90.7% |
| `/en/settings` | 167.2 KB | 53.9% | 94.3% |
| `/en/team` | 165.7 KB | 53.9% | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 166.3 KB | 46.1% | 84.2% |
| `/fr/about` | 165.7 KB | 46.1% | 86.1% |
| `/fr/blog` | 165.8 KB | 46.1% | 87.1% |
| `/fr/careers` | 166.2 KB | 46.1% | 87.1% |
| `/fr/contact` | 165.8 KB | 46.1% | 98.0% |
| `/fr/faq` | 165.7 KB | 46.1% | 91.1% |
| `/fr/pricing` | 165.9 KB | 46.1% | 92.1% |
| `/fr/products` | 165.7 KB | 46.1% | 90.1% |
| `/fr/settings` | 167.2 KB | 46.1% | 93.1% |
| `/fr/team` | 165.7 KB | 46.1% | 89.1% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-react-i18next-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 113.8 KB | 0.0% | 81.4% |
| `/en/about` | 113.2 KB | 0.0% | 88.4% |
| `/en/blog` | 113.3 KB | 0.0% | 84.9% |
| `/en/careers` | 113.7 KB | 0.0% | 87.2% |
| `/en/contact` | 113.3 KB | 0.0% | 97.7% |
| `/en/faq` | 113.2 KB | 0.0% | 88.4% |
| `/en/pricing` | 113.4 KB | 0.0% | 96.5% |
| `/en/products` | 113.2 KB | 0.0% | 90.7% |
| `/en/settings` | 114.6 KB | 0.0% | 94.3% |
| `/en/team` | 113.2 KB | 0.0% | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 122.1 KB | 46.1% | 84.2% |
| `/fr/about` | 121.5 KB | 46.1% | 86.1% |
| `/fr/blog` | 121.6 KB | 46.1% | 87.1% |
| `/fr/careers` | 122.1 KB | 46.1% | 87.1% |
| `/fr/contact` | 121.6 KB | 46.1% | 98.0% |
| `/fr/faq` | 121.5 KB | 46.1% | 91.1% |
| `/fr/pricing` | 121.7 KB | 46.1% | 92.1% |
| `/fr/products` | 121.5 KB | 46.1% | 90.1% |
| `/fr/settings` | 123.0 KB | 46.1% | 93.1% |
| `/fr/team` | 121.6 KB | 46.1% | 89.1% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-react-i18next-dynamic/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 166.3 KB | 53.9% | 81.4% |
| `/en/about` | 165.7 KB | 53.9% | 88.4% |
| `/en/blog` | 165.8 KB | 53.9% | 84.9% |
| `/en/careers` | 166.2 KB | 53.9% | 87.2% |
| `/en/contact` | 165.8 KB | 53.9% | 97.7% |
| `/en/faq` | 165.7 KB | 53.9% | 88.4% |
| `/en/pricing` | 165.9 KB | 53.9% | 96.5% |
| `/en/products` | 165.7 KB | 53.9% | 90.7% |
| `/en/settings` | 167.2 KB | 53.9% | 94.3% |
| `/en/team` | 165.7 KB | 53.9% | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 166.3 KB | 46.1% | 84.2% |
| `/fr/about` | 165.7 KB | 46.1% | 86.1% |
| `/fr/blog` | 165.8 KB | 46.1% | 87.1% |
| `/fr/careers` | 166.2 KB | 46.1% | 87.1% |
| `/fr/contact` | 165.8 KB | 46.1% | 98.0% |
| `/fr/faq` | 165.7 KB | 46.1% | 91.1% |
| `/fr/pricing` | 165.9 KB | 46.1% | 92.1% |
| `/fr/products` | 165.7 KB | 46.1% | 90.1% |
| `/fr/settings` | 167.2 KB | 46.1% | 93.1% |
| `/fr/team` | 165.7 KB | 46.1% | 89.1% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-react-i18next-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 113.8 KB | 0.0% | 81.4% |
| `/en/about` | 113.2 KB | 0.0% | 88.4% |
| `/en/blog` | 113.3 KB | 0.0% | 84.9% |
| `/en/careers` | 113.7 KB | 0.0% | 87.2% |
| `/en/contact` | 113.3 KB | 0.0% | 97.7% |
| `/en/faq` | 113.2 KB | 0.0% | 88.4% |
| `/en/pricing` | 113.4 KB | 0.0% | 96.5% |
| `/en/products` | 113.2 KB | 0.0% | 90.7% |
| `/en/settings` | 114.6 KB | 0.0% | 94.3% |
| `/en/team` | 113.2 KB | 0.0% | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 122.1 KB | 46.1% | 84.2% |
| `/fr/about` | 121.5 KB | 46.1% | 86.1% |
| `/fr/blog` | 121.6 KB | 46.1% | 87.1% |
| `/fr/careers` | 122.1 KB | 46.1% | 87.1% |
| `/fr/contact` | 121.6 KB | 46.1% | 98.0% |
| `/fr/faq` | 121.5 KB | 46.1% | 91.1% |
| `/fr/pricing` | 121.7 KB | 46.1% | 92.1% |
| `/fr/products` | 121.5 KB | 46.1% | 90.1% |
| `/fr/settings` | 123.0 KB | 46.1% | 93.1% |
| `/fr/team` | 121.6 KB | 46.1% | 89.1% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-react-i18next-dynamic/bundle/rollup-visualizer.html)

</details>

---

## react-intl

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 10.1.26 | 15.2 KB | 61.0 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | 🔶 | 169.0 KB | 50.0% | 89.8% | 71.4 KB | — | — | — | — |
| Dynamic | 🔶 | 112.0 KB | 0.0% | 89.8% | 21.4 KB | — | — | — | — |
| Scoped Static | ↳ Static | 169.0 KB | 50.0% | 89.8% | 71.4 KB | — | — | — | — |
| Scoped Dynamic | ↳ Dynamic | 112.0 KB | 0.0% | 89.8% | 21.4 KB | — | — | — | — |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 169.2 KB | 54.1% | 81.4% |
| `/en/about` | 168.8 KB | 54.1% | 88.4% |
| `/en/blog` | 168.8 KB | 54.1% | 84.9% |
| `/en/careers` | 169.3 KB | 54.1% | 86.4% |
| `/en/contact` | 168.8 KB | 54.1% | 98.8% |
| `/en/faq` | 168.7 KB | 54.1% | 88.4% |
| `/en/pricing` | 169.0 KB | 54.1% | 96.5% |
| `/en/products` | 168.8 KB | 54.1% | 90.7% |
| `/en/settings` | 170.2 KB | 54.1% | 94.2% |
| `/en/team` | 168.8 KB | 54.1% | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 169.2 KB | 45.9% | 84.3% |
| `/fr/about` | 168.8 KB | 45.9% | 86.3% |
| `/fr/blog` | 168.8 KB | 45.9% | 87.3% |
| `/fr/careers` | 169.3 KB | 45.9% | 86.5% |
| `/fr/contact` | 168.8 KB | 45.9% | 98.0% |
| `/fr/faq` | 168.7 KB | 45.9% | 91.2% |
| `/fr/pricing` | 169.0 KB | 45.9% | 92.2% |
| `/fr/products` | 168.8 KB | 45.9% | 90.2% |
| `/fr/settings` | 170.2 KB | 45.9% | 93.1% |
| `/fr/team` | 168.8 KB | 45.9% | 89.2% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-react-intl-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 111.6 KB | 0.0% | 81.4% |
| `/en/about` | 111.2 KB | 0.0% | 88.4% |
| `/en/blog` | 111.3 KB | 0.0% | 84.9% |
| `/en/careers` | 111.7 KB | 0.0% | 86.4% |
| `/en/contact` | 111.2 KB | 0.0% | 98.8% |
| `/en/faq` | 111.1 KB | 0.0% | 88.4% |
| `/en/pricing` | 111.4 KB | 0.0% | 96.5% |
| `/en/products` | 111.2 KB | 0.0% | 90.7% |
| `/en/settings` | 112.6 KB | 0.0% | 94.2% |
| `/en/team` | 111.2 KB | 0.0% | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 112.7 KB | 0.0% | 84.3% |
| `/fr/about` | 112.3 KB | 0.0% | 86.3% |
| `/fr/blog` | 112.4 KB | 0.0% | 87.3% |
| `/fr/careers` | 112.8 KB | 0.0% | 86.5% |
| `/fr/contact` | 112.3 KB | 0.0% | 98.0% |
| `/fr/faq` | 112.2 KB | 0.0% | 91.2% |
| `/fr/pricing` | 112.5 KB | 0.0% | 92.2% |
| `/fr/products` | 112.3 KB | 0.0% | 90.2% |
| `/fr/settings` | 113.7 KB | 0.0% | 93.1% |
| `/fr/team` | 112.3 KB | 0.0% | 89.2% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-react-intl-dynamic/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 169.2 KB | 54.1% | 81.4% |
| `/en/about` | 168.8 KB | 54.1% | 88.4% |
| `/en/blog` | 168.8 KB | 54.1% | 84.9% |
| `/en/careers` | 169.3 KB | 54.1% | 86.4% |
| `/en/contact` | 168.8 KB | 54.1% | 98.8% |
| `/en/faq` | 168.7 KB | 54.1% | 88.4% |
| `/en/pricing` | 169.0 KB | 54.1% | 96.5% |
| `/en/products` | 168.8 KB | 54.1% | 90.7% |
| `/en/settings` | 170.2 KB | 54.1% | 94.2% |
| `/en/team` | 168.8 KB | 54.1% | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 169.2 KB | 45.9% | 84.3% |
| `/fr/about` | 168.8 KB | 45.9% | 86.3% |
| `/fr/blog` | 168.8 KB | 45.9% | 87.3% |
| `/fr/careers` | 169.3 KB | 45.9% | 86.5% |
| `/fr/contact` | 168.8 KB | 45.9% | 98.0% |
| `/fr/faq` | 168.7 KB | 45.9% | 91.2% |
| `/fr/pricing` | 169.0 KB | 45.9% | 92.2% |
| `/fr/products` | 168.8 KB | 45.9% | 90.2% |
| `/fr/settings` | 170.2 KB | 45.9% | 93.1% |
| `/fr/team` | 168.8 KB | 45.9% | 89.2% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-react-intl-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 111.6 KB | 0.0% | 81.4% |
| `/en/about` | 111.2 KB | 0.0% | 88.4% |
| `/en/blog` | 111.3 KB | 0.0% | 84.9% |
| `/en/careers` | 111.7 KB | 0.0% | 86.4% |
| `/en/contact` | 111.2 KB | 0.0% | 98.8% |
| `/en/faq` | 111.1 KB | 0.0% | 88.4% |
| `/en/pricing` | 111.4 KB | 0.0% | 96.5% |
| `/en/products` | 111.2 KB | 0.0% | 90.7% |
| `/en/settings` | 112.6 KB | 0.0% | 94.2% |
| `/en/team` | 111.2 KB | 0.0% | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 112.7 KB | 0.0% | 84.3% |
| `/fr/about` | 112.3 KB | 0.0% | 86.3% |
| `/fr/blog` | 112.4 KB | 0.0% | 87.3% |
| `/fr/careers` | 112.8 KB | 0.0% | 86.5% |
| `/fr/contact` | 112.3 KB | 0.0% | 98.0% |
| `/fr/faq` | 112.2 KB | 0.0% | 91.2% |
| `/fr/pricing` | 112.5 KB | 0.0% | 92.2% |
| `/fr/products` | 112.3 KB | 0.0% | 90.2% |
| `/fr/settings` | 113.7 KB | 0.0% | 93.1% |
| `/fr/team` | 112.3 KB | 0.0% | 89.2% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-react-intl-dynamic/bundle/rollup-visualizer.html)

</details>

---

## tolgee

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 7.2.0 | 15.4 KB | 49.3 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | 🔶 | 166.2 KB | 50.0% | 90.0% | 70.5 KB | — | — | — | — |
| Dynamic | 🔶 | 110.7 KB | 0.0% | 90.0% | 19.6 KB | — | — | — | — |
| Scoped Static | ↳ Static | 166.2 KB | 50.0% | 90.0% | 70.5 KB | — | — | — | — |
| Scoped Dynamic | ↳ Dynamic | 110.7 KB | 0.0% | 90.0% | 19.6 KB | — | — | — | — |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 166.5 KB | 54.1% | 81.6% |
| `/en/about` | 165.9 KB | 54.1% | 88.5% |
| `/en/blog` | 166.0 KB | 54.1% | 85.1% |
| `/en/careers` | 166.4 KB | 54.1% | 87.4% |
| `/en/contact` | 166.0 KB | 54.1% | 98.9% |
| `/en/faq` | 165.9 KB | 54.1% | 88.5% |
| `/en/pricing` | 166.1 KB | 54.1% | 96.6% |
| `/en/products` | 165.9 KB | 54.1% | 90.8% |
| `/en/settings` | 167.3 KB | 54.1% | 94.3% |
| `/en/team` | 165.9 KB | 54.1% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 166.5 KB | 45.9% | 84.5% |
| `/fr/about` | 165.9 KB | 45.9% | 86.4% |
| `/fr/blog` | 166.0 KB | 45.9% | 87.4% |
| `/fr/careers` | 166.4 KB | 45.9% | 87.4% |
| `/fr/contact` | 166.0 KB | 45.9% | 98.1% |
| `/fr/faq` | 165.9 KB | 45.9% | 91.3% |
| `/fr/pricing` | 166.1 KB | 45.9% | 92.2% |
| `/fr/products` | 165.9 KB | 45.9% | 90.3% |
| `/fr/settings` | 167.3 KB | 45.9% | 93.2% |
| `/fr/team` | 165.9 KB | 45.9% | 89.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-tolgee-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 110.5 KB | 0.0% | 81.6% |
| `/en/about` | 109.9 KB | 0.0% | 88.5% |
| `/en/blog` | 110.0 KB | 0.0% | 85.1% |
| `/en/careers` | 110.4 KB | 0.0% | 87.4% |
| `/en/contact` | 110.0 KB | 0.0% | 98.9% |
| `/en/faq` | 109.9 KB | 0.0% | 88.5% |
| `/en/pricing` | 110.1 KB | 0.0% | 96.6% |
| `/en/products` | 109.9 KB | 0.0% | 90.8% |
| `/en/settings` | 111.3 KB | 0.0% | 94.3% |
| `/en/team` | 109.9 KB | 0.0% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 111.6 KB | 0.0% | 84.5% |
| `/fr/about` | 111.0 KB | 0.0% | 86.4% |
| `/fr/blog` | 111.1 KB | 0.0% | 87.4% |
| `/fr/careers` | 111.5 KB | 0.0% | 87.4% |
| `/fr/contact` | 111.1 KB | 0.0% | 98.1% |
| `/fr/faq` | 111.0 KB | 0.0% | 91.3% |
| `/fr/pricing` | 111.2 KB | 0.0% | 92.2% |
| `/fr/products` | 111.0 KB | 0.0% | 90.3% |
| `/fr/settings` | 112.4 KB | 0.0% | 93.2% |
| `/fr/team` | 111.0 KB | 0.0% | 89.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-tolgee-dynamic/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 166.5 KB | 54.1% | 81.6% |
| `/en/about` | 165.9 KB | 54.1% | 88.5% |
| `/en/blog` | 166.0 KB | 54.1% | 85.1% |
| `/en/careers` | 166.4 KB | 54.1% | 87.4% |
| `/en/contact` | 166.0 KB | 54.1% | 98.9% |
| `/en/faq` | 165.9 KB | 54.1% | 88.5% |
| `/en/pricing` | 166.1 KB | 54.1% | 96.6% |
| `/en/products` | 165.9 KB | 54.1% | 90.8% |
| `/en/settings` | 167.3 KB | 54.1% | 94.3% |
| `/en/team` | 165.9 KB | 54.1% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 166.5 KB | 45.9% | 84.5% |
| `/fr/about` | 165.9 KB | 45.9% | 86.4% |
| `/fr/blog` | 166.0 KB | 45.9% | 87.4% |
| `/fr/careers` | 166.4 KB | 45.9% | 87.4% |
| `/fr/contact` | 166.0 KB | 45.9% | 98.1% |
| `/fr/faq` | 165.9 KB | 45.9% | 91.3% |
| `/fr/pricing` | 166.1 KB | 45.9% | 92.2% |
| `/fr/products` | 165.9 KB | 45.9% | 90.3% |
| `/fr/settings` | 167.3 KB | 45.9% | 93.2% |
| `/fr/team` | 165.9 KB | 45.9% | 89.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-tolgee-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 110.5 KB | 0.0% | 81.6% |
| `/en/about` | 109.9 KB | 0.0% | 88.5% |
| `/en/blog` | 110.0 KB | 0.0% | 85.1% |
| `/en/careers` | 110.4 KB | 0.0% | 87.4% |
| `/en/contact` | 110.0 KB | 0.0% | 98.9% |
| `/en/faq` | 109.9 KB | 0.0% | 88.5% |
| `/en/pricing` | 110.1 KB | 0.0% | 96.6% |
| `/en/products` | 109.9 KB | 0.0% | 90.8% |
| `/en/settings` | 111.3 KB | 0.0% | 94.3% |
| `/en/team` | 109.9 KB | 0.0% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 111.6 KB | 0.0% | 84.5% |
| `/fr/about` | 111.0 KB | 0.0% | 86.4% |
| `/fr/blog` | 111.1 KB | 0.0% | 87.4% |
| `/fr/careers` | 111.5 KB | 0.0% | 87.4% |
| `/fr/contact` | 111.1 KB | 0.0% | 98.1% |
| `/fr/faq` | 111.0 KB | 0.0% | 91.3% |
| `/fr/pricing` | 111.2 KB | 0.0% | 92.2% |
| `/fr/products` | 111.0 KB | 0.0% | 90.3% |
| `/fr/settings` | 112.4 KB | 0.0% | 93.2% |
| `/fr/team` | 111.0 KB | 0.0% | 89.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-tolgee-dynamic/bundle/rollup-visualizer.html)

</details>

---

## use-intl

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 4.14.2 | 13.0 KB | 51.6 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | 🔶 | 162.6 KB | 50.0% | 89.9% | 65.9 KB | — | — | — | — |
| Dynamic | 🔶 | 109.5 KB | 0.0% | 89.9% | 73.4 KB | — | — | — | — |
| Scoped Static | ↳ Static | 162.6 KB | 50.0% | 89.9% | 65.9 KB | — | — | — | — |
| Scoped Dynamic | ↳ Dynamic | 109.5 KB | 0.0% | 89.9% | 73.4 KB | — | — | — | — |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 162.9 KB | 54.4% | 81.4% |
| `/en/about` | 162.3 KB | 54.4% | 88.4% |
| `/en/blog` | 162.3 KB | 54.4% | 84.9% |
| `/en/careers` | 162.8 KB | 54.4% | 87.4% |
| `/en/contact` | 162.3 KB | 54.4% | 98.8% |
| `/en/faq` | 162.2 KB | 54.4% | 88.4% |
| `/en/pricing` | 162.5 KB | 54.4% | 96.5% |
| `/en/products` | 162.3 KB | 54.4% | 90.7% |
| `/en/settings` | 163.7 KB | 54.4% | 94.2% |
| `/en/team` | 162.3 KB | 54.4% | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 162.9 KB | 45.6% | 84.5% |
| `/fr/about` | 162.3 KB | 45.6% | 86.4% |
| `/fr/blog` | 162.3 KB | 45.6% | 87.4% |
| `/fr/careers` | 162.8 KB | 45.6% | 87.5% |
| `/fr/contact` | 162.3 KB | 45.6% | 98.1% |
| `/fr/faq` | 162.2 KB | 45.6% | 91.3% |
| `/fr/pricing` | 162.5 KB | 45.6% | 91.3% |
| `/fr/products` | 162.3 KB | 45.6% | 90.3% |
| `/fr/settings` | 163.7 KB | 45.6% | 93.2% |
| `/fr/team` | 162.3 KB | 45.6% | 89.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-use-intl-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 109.2 KB | 0.0% | 81.4% |
| `/en/about` | 108.6 KB | 0.0% | 88.4% |
| `/en/blog` | 108.7 KB | 0.0% | 84.9% |
| `/en/careers` | 109.2 KB | 0.0% | 87.4% |
| `/en/contact` | 108.7 KB | 0.0% | 98.8% |
| `/en/faq` | 108.6 KB | 0.0% | 88.4% |
| `/en/pricing` | 108.8 KB | 0.0% | 96.5% |
| `/en/products` | 108.6 KB | 0.0% | 90.7% |
| `/en/settings` | 110.1 KB | 0.0% | 94.2% |
| `/en/team` | 108.6 KB | 0.0% | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 110.3 KB | 0.0% | 84.5% |
| `/fr/about` | 109.7 KB | 0.0% | 86.4% |
| `/fr/blog` | 109.8 KB | 0.0% | 87.4% |
| `/fr/careers` | 110.3 KB | 0.0% | 87.5% |
| `/fr/contact` | 109.8 KB | 0.0% | 98.1% |
| `/fr/faq` | 109.7 KB | 0.0% | 91.3% |
| `/fr/pricing` | 109.9 KB | 0.0% | 91.3% |
| `/fr/products` | 109.8 KB | 0.0% | 90.3% |
| `/fr/settings` | 111.2 KB | 0.0% | 93.2% |
| `/fr/team` | 109.8 KB | 0.0% | 89.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-use-intl-dynamic/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 162.9 KB | 54.4% | 81.4% |
| `/en/about` | 162.3 KB | 54.4% | 88.4% |
| `/en/blog` | 162.3 KB | 54.4% | 84.9% |
| `/en/careers` | 162.8 KB | 54.4% | 87.4% |
| `/en/contact` | 162.3 KB | 54.4% | 98.8% |
| `/en/faq` | 162.2 KB | 54.4% | 88.4% |
| `/en/pricing` | 162.5 KB | 54.4% | 96.5% |
| `/en/products` | 162.3 KB | 54.4% | 90.7% |
| `/en/settings` | 163.7 KB | 54.4% | 94.2% |
| `/en/team` | 162.3 KB | 54.4% | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 162.9 KB | 45.6% | 84.5% |
| `/fr/about` | 162.3 KB | 45.6% | 86.4% |
| `/fr/blog` | 162.3 KB | 45.6% | 87.4% |
| `/fr/careers` | 162.8 KB | 45.6% | 87.5% |
| `/fr/contact` | 162.3 KB | 45.6% | 98.1% |
| `/fr/faq` | 162.2 KB | 45.6% | 91.3% |
| `/fr/pricing` | 162.5 KB | 45.6% | 91.3% |
| `/fr/products` | 162.3 KB | 45.6% | 90.3% |
| `/fr/settings` | 163.7 KB | 45.6% | 93.2% |
| `/fr/team` | 162.3 KB | 45.6% | 89.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/vite-react-use-intl-static/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 109.2 KB | 0.0% | 81.4% |
| `/en/about` | 108.6 KB | 0.0% | 88.4% |
| `/en/blog` | 108.7 KB | 0.0% | 84.9% |
| `/en/careers` | 109.2 KB | 0.0% | 87.4% |
| `/en/contact` | 108.7 KB | 0.0% | 98.8% |
| `/en/faq` | 108.6 KB | 0.0% | 88.4% |
| `/en/pricing` | 108.8 KB | 0.0% | 96.5% |
| `/en/products` | 108.6 KB | 0.0% | 90.7% |
| `/en/settings` | 110.1 KB | 0.0% | 94.2% |
| `/en/team` | 108.6 KB | 0.0% | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 110.3 KB | 0.0% | 84.5% |
| `/fr/about` | 109.7 KB | 0.0% | 86.4% |
| `/fr/blog` | 109.8 KB | 0.0% | 87.4% |
| `/fr/careers` | 110.3 KB | 0.0% | 87.5% |
| `/fr/contact` | 109.8 KB | 0.0% | 98.1% |
| `/fr/faq` | 109.7 KB | 0.0% | 91.3% |
| `/fr/pricing` | 109.9 KB | 0.0% | 91.3% |
| `/fr/products` | 109.8 KB | 0.0% | 90.3% |
| `/fr/settings` | 111.2 KB | 0.0% | 93.2% |
| `/fr/team` | 109.8 KB | 0.0% | 89.3% |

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
