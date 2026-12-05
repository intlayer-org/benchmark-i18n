# Next.js — i18n Benchmark Results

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

- [@intlayer/lingui](#intlayer-lingui)
- [@intlayer/next-i18next](#intlayer-next-i18next)
- [@intlayer/next-intl](#intlayer-next-intl)
- [base](#base)
- [gt-next](#gt-next)
- [lingo.dev](#lingo-dev)
- [lingui](#lingui)
- [next-i18next](#next-i18next)
- [next-international](#next-international)
- [next-intl](#next-intl)
- [next-intlayer](#next-intlayer)
- [next-translate](#next-translate)
- [paraglide-next](#paraglide-next)
- [tolgee](#tolgee)

## @intlayer/lingui

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 9.8.3 | 11.6 KB | 37.1 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 222.7 KB | 50.0% | 90.0% | 85.0 KB | 14.0 ms | 3.7 ms | 15.9 ms | 11.1 ms |
| Dynamic | ✅ | 222.7 KB | 50.0% | 90.0% | 12.3 KB | 15.5 ms | 4.0 ms | 16.9 ms | 11.8 ms |
| Scoped Static | ↳ Static | 222.7 KB | 50.0% | 90.0% | 85.0 KB | 14.0 ms | 3.7 ms | 15.9 ms | 11.1 ms |
| Scoped Dynamic | ↳ Dynamic | 222.7 KB | 50.0% | 90.0% | 12.3 KB | 15.5 ms | 4.0 ms | 16.9 ms | 11.8 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 224.0 KB | 54.4% | 80.0% |
| `/en/about` | 222.6 KB | 54.4% | 87.5% |
| `/en/blog` | 222.3 KB | 54.4% | 83.8% |
| `/en/careers` | 222.4 KB | 54.4% | 95.0% |
| `/en/contact` | 222.2 KB | 54.4% | 98.8% |
| `/en/faq` | 223.0 KB | 54.4% | 87.5% |
| `/en/pricing` | 222.6 KB | 54.4% | 95.0% |
| `/en/products` | 222.5 KB | 54.4% | 90.0% |
| `/en/settings` | 222.7 KB | 54.4% | 95.0% |
| `/en/team` | 222.5 KB | 54.4% | 87.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 224.0 KB | 45.6% | 83.3% |
| `/fr/about` | 222.6 KB | 45.6% | 85.4% |
| `/fr/blog` | 222.3 KB | 45.6% | 86.5% |
| `/fr/careers` | 222.4 KB | 45.6% | 93.8% |
| `/fr/contact` | 222.2 KB | 45.6% | 97.9% |
| `/fr/faq` | 223.0 KB | 45.6% | 90.6% |
| `/fr/pricing` | 222.6 KB | 45.6% | 90.6% |
| `/fr/products` | 222.5 KB | 45.6% | 89.6% |
| `/fr/settings` | 222.7 KB | 45.6% | 93.8% |
| `/fr/team` | 222.5 KB | 45.6% | 88.5% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-static-intlayer-compat-lingui-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 15.3 ms | 10.0 ms | 30.7 ms | 3.8 ms |
| `fr` | 12.8 ms | 11.0 ms | 16.7 ms | 3.6 ms |

</details>

<details>
<summary><strong>Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 18.2 ms | 11.3 ms | 5.3 ms |
| `fr` | 13.6 ms | 10.8 ms | 5.3 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 224.0 KB | 54.4% | 80.0% |
| `/en/about` | 222.6 KB | 54.4% | 87.5% |
| `/en/blog` | 222.3 KB | 54.4% | 83.8% |
| `/en/careers` | 222.4 KB | 54.4% | 95.0% |
| `/en/contact` | 222.1 KB | 54.4% | 98.8% |
| `/en/faq` | 222.9 KB | 54.4% | 87.5% |
| `/en/pricing` | 222.5 KB | 54.4% | 95.0% |
| `/en/products` | 222.4 KB | 54.4% | 90.0% |
| `/en/settings` | 222.7 KB | 54.4% | 95.0% |
| `/en/team` | 222.5 KB | 54.4% | 87.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 224.0 KB | 45.6% | 83.3% |
| `/fr/about` | 222.6 KB | 45.6% | 85.4% |
| `/fr/blog` | 222.3 KB | 45.6% | 86.5% |
| `/fr/careers` | 222.4 KB | 45.6% | 93.8% |
| `/fr/contact` | 222.1 KB | 45.6% | 97.9% |
| `/fr/faq` | 222.9 KB | 45.6% | 90.6% |
| `/fr/pricing` | 222.5 KB | 45.6% | 90.6% |
| `/fr/products` | 222.4 KB | 45.6% | 89.6% |
| `/fr/settings` | 222.7 KB | 45.6% | 93.8% |
| `/fr/team` | 222.5 KB | 45.6% | 88.5% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-dynamic-intlayer-compat-lingui-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 17.2 ms | 11.2 ms | 30.7 ms | 4.1 ms |
| `fr` | 13.9 ms | 11.8 ms | 17.4 ms | 3.9 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 16.9 ms | 12.3 ms | 5.7 ms |
| `fr` | 17.0 ms | 11.3 ms | 4.7 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 224.0 KB | 54.4% | 80.0% |
| `/en/about` | 222.6 KB | 54.4% | 87.5% |
| `/en/blog` | 222.3 KB | 54.4% | 83.8% |
| `/en/careers` | 222.4 KB | 54.4% | 95.0% |
| `/en/contact` | 222.2 KB | 54.4% | 98.8% |
| `/en/faq` | 223.0 KB | 54.4% | 87.5% |
| `/en/pricing` | 222.6 KB | 54.4% | 95.0% |
| `/en/products` | 222.5 KB | 54.4% | 90.0% |
| `/en/settings` | 222.7 KB | 54.4% | 95.0% |
| `/en/team` | 222.5 KB | 54.4% | 87.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 224.0 KB | 45.6% | 83.3% |
| `/fr/about` | 222.6 KB | 45.6% | 85.4% |
| `/fr/blog` | 222.3 KB | 45.6% | 86.5% |
| `/fr/careers` | 222.4 KB | 45.6% | 93.8% |
| `/fr/contact` | 222.2 KB | 45.6% | 97.9% |
| `/fr/faq` | 223.0 KB | 45.6% | 90.6% |
| `/fr/pricing` | 222.6 KB | 45.6% | 90.6% |
| `/fr/products` | 222.5 KB | 45.6% | 89.6% |
| `/fr/settings` | 222.7 KB | 45.6% | 93.8% |
| `/fr/team` | 222.5 KB | 45.6% | 88.5% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-static-intlayer-compat-lingui-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 15.3 ms | 10.0 ms | 30.7 ms | 3.8 ms |
| `fr` | 12.8 ms | 11.0 ms | 16.7 ms | 3.6 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 18.2 ms | 11.3 ms | 5.3 ms |
| `fr` | 13.6 ms | 10.8 ms | 5.3 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 224.0 KB | 54.4% | 80.0% |
| `/en/about` | 222.6 KB | 54.4% | 87.5% |
| `/en/blog` | 222.3 KB | 54.4% | 83.8% |
| `/en/careers` | 222.4 KB | 54.4% | 95.0% |
| `/en/contact` | 222.1 KB | 54.4% | 98.8% |
| `/en/faq` | 222.9 KB | 54.4% | 87.5% |
| `/en/pricing` | 222.5 KB | 54.4% | 95.0% |
| `/en/products` | 222.4 KB | 54.4% | 90.0% |
| `/en/settings` | 222.7 KB | 54.4% | 95.0% |
| `/en/team` | 222.5 KB | 54.4% | 87.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 224.0 KB | 45.6% | 83.3% |
| `/fr/about` | 222.6 KB | 45.6% | 85.4% |
| `/fr/blog` | 222.3 KB | 45.6% | 86.5% |
| `/fr/careers` | 222.4 KB | 45.6% | 93.8% |
| `/fr/contact` | 222.1 KB | 45.6% | 97.9% |
| `/fr/faq` | 222.9 KB | 45.6% | 90.6% |
| `/fr/pricing` | 222.5 KB | 45.6% | 90.6% |
| `/fr/products` | 222.4 KB | 45.6% | 89.6% |
| `/fr/settings` | 222.7 KB | 45.6% | 93.8% |
| `/fr/team` | 222.5 KB | 45.6% | 88.5% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-dynamic-intlayer-compat-lingui-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 17.2 ms | 11.2 ms | 30.7 ms | 4.1 ms |
| `fr` | 13.9 ms | 11.8 ms | 17.4 ms | 3.9 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 16.9 ms | 12.3 ms | 5.7 ms |
| `fr` | 17.0 ms | 11.3 ms | 4.7 ms |

</details>

---

## @intlayer/next-i18next

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 9.8.3 | 9.0 KB | 26.5 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 216.5 KB | 50.0% | 89.8% | 76.0 KB | 17.1 ms | 3.8 ms | 15.1 ms | 22.8 ms |
| Dynamic | ✅ | 216.5 KB | 50.0% | 89.8% | 9.4 KB | 16.8 ms | 4.0 ms | 15.6 ms | 21.3 ms |
| Scoped Static | ↳ Static | 216.5 KB | 50.0% | 89.8% | 76.0 KB | 17.1 ms | 3.8 ms | 15.1 ms | 22.8 ms |
| Scoped Dynamic | ↳ Dynamic | 216.5 KB | 50.0% | 89.8% | 9.4 KB | 16.8 ms | 4.0 ms | 15.6 ms | 21.3 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 217.0 KB | 53.8% | 81.6% |
| `/en/about` | 216.2 KB | 53.8% | 88.5% |
| `/en/blog` | 216.4 KB | 53.8% | 85.1% |
| `/en/careers` | 216.6 KB | 53.8% | 87.4% |
| `/en/contact` | 216.3 KB | 53.8% | 97.7% |
| `/en/faq` | 216.3 KB | 53.8% | 88.5% |
| `/en/pricing` | 216.5 KB | 53.8% | 95.4% |
| `/en/products` | 216.3 KB | 53.8% | 90.8% |
| `/en/settings` | 216.7 KB | 53.8% | 94.3% |
| `/en/team` | 216.3 KB | 53.8% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 217.0 KB | 46.2% | 84.3% |
| `/fr/about` | 216.2 KB | 46.2% | 86.3% |
| `/fr/blog` | 216.4 KB | 46.2% | 87.3% |
| `/fr/careers` | 216.6 KB | 46.2% | 87.3% |
| `/fr/contact` | 216.3 KB | 46.2% | 98.1% |
| `/fr/faq` | 216.3 KB | 46.2% | 91.2% |
| `/fr/pricing` | 216.5 KB | 46.2% | 91.2% |
| `/fr/products` | 216.3 KB | 46.2% | 90.2% |
| `/fr/settings` | 216.7 KB | 46.2% | 93.2% |
| `/fr/team` | 216.3 KB | 46.2% | 89.2% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-static-intlayer-compat-next-i18next-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 18.9 ms | 13.6 ms | 31.6 ms | 4.1 ms |
| `fr` | 15.3 ms | 12.8 ms | 20.3 ms | 3.5 ms |

</details>

<details>
<summary><strong>Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 15.7 ms | 26.6 ms | 9.7 ms |
| `fr` | 14.6 ms | 19.0 ms | 5.5 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 217.0 KB | 53.8% | 81.6% |
| `/en/about` | 216.2 KB | 53.8% | 88.5% |
| `/en/blog` | 216.4 KB | 53.8% | 85.1% |
| `/en/careers` | 216.5 KB | 53.8% | 87.4% |
| `/en/contact` | 216.3 KB | 53.8% | 97.7% |
| `/en/faq` | 216.3 KB | 53.8% | 88.5% |
| `/en/pricing` | 216.5 KB | 53.8% | 95.4% |
| `/en/products` | 216.3 KB | 53.8% | 90.8% |
| `/en/settings` | 216.7 KB | 53.8% | 94.3% |
| `/en/team` | 216.3 KB | 53.8% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 217.0 KB | 46.2% | 84.3% |
| `/fr/about` | 216.2 KB | 46.2% | 86.3% |
| `/fr/blog` | 216.4 KB | 46.2% | 87.3% |
| `/fr/careers` | 216.5 KB | 46.2% | 87.3% |
| `/fr/contact` | 216.3 KB | 46.2% | 98.1% |
| `/fr/faq` | 216.3 KB | 46.2% | 91.2% |
| `/fr/pricing` | 216.5 KB | 46.2% | 91.2% |
| `/fr/products` | 216.3 KB | 46.2% | 90.2% |
| `/fr/settings` | 216.7 KB | 46.2% | 93.2% |
| `/fr/team` | 216.3 KB | 46.2% | 89.2% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-dynamic-intlayer-compat-next-i18next-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 20.2 ms | 11.9 ms | 43.2 ms | 4.3 ms |
| `fr` | 13.3 ms | 11.8 ms | 16.5 ms | 3.7 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 16.0 ms | 22.4 ms | 6.1 ms |
| `fr` | 15.2 ms | 20.2 ms | 5.9 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 217.0 KB | 53.8% | 81.6% |
| `/en/about` | 216.2 KB | 53.8% | 88.5% |
| `/en/blog` | 216.4 KB | 53.8% | 85.1% |
| `/en/careers` | 216.6 KB | 53.8% | 87.4% |
| `/en/contact` | 216.3 KB | 53.8% | 97.7% |
| `/en/faq` | 216.3 KB | 53.8% | 88.5% |
| `/en/pricing` | 216.5 KB | 53.8% | 95.4% |
| `/en/products` | 216.3 KB | 53.8% | 90.8% |
| `/en/settings` | 216.7 KB | 53.8% | 94.3% |
| `/en/team` | 216.3 KB | 53.8% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 217.0 KB | 46.2% | 84.3% |
| `/fr/about` | 216.2 KB | 46.2% | 86.3% |
| `/fr/blog` | 216.4 KB | 46.2% | 87.3% |
| `/fr/careers` | 216.6 KB | 46.2% | 87.3% |
| `/fr/contact` | 216.3 KB | 46.2% | 98.1% |
| `/fr/faq` | 216.3 KB | 46.2% | 91.2% |
| `/fr/pricing` | 216.5 KB | 46.2% | 91.2% |
| `/fr/products` | 216.3 KB | 46.2% | 90.2% |
| `/fr/settings` | 216.7 KB | 46.2% | 93.2% |
| `/fr/team` | 216.3 KB | 46.2% | 89.2% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-static-intlayer-compat-next-i18next-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 18.9 ms | 13.6 ms | 31.6 ms | 4.1 ms |
| `fr` | 15.3 ms | 12.8 ms | 20.3 ms | 3.5 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 15.7 ms | 26.6 ms | 9.7 ms |
| `fr` | 14.6 ms | 19.0 ms | 5.5 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 217.0 KB | 53.8% | 81.6% |
| `/en/about` | 216.2 KB | 53.8% | 88.5% |
| `/en/blog` | 216.4 KB | 53.8% | 85.1% |
| `/en/careers` | 216.5 KB | 53.8% | 87.4% |
| `/en/contact` | 216.3 KB | 53.8% | 97.7% |
| `/en/faq` | 216.3 KB | 53.8% | 88.5% |
| `/en/pricing` | 216.5 KB | 53.8% | 95.4% |
| `/en/products` | 216.3 KB | 53.8% | 90.8% |
| `/en/settings` | 216.7 KB | 53.8% | 94.3% |
| `/en/team` | 216.3 KB | 53.8% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 217.0 KB | 46.2% | 84.3% |
| `/fr/about` | 216.2 KB | 46.2% | 86.3% |
| `/fr/blog` | 216.4 KB | 46.2% | 87.3% |
| `/fr/careers` | 216.5 KB | 46.2% | 87.3% |
| `/fr/contact` | 216.3 KB | 46.2% | 98.1% |
| `/fr/faq` | 216.3 KB | 46.2% | 91.2% |
| `/fr/pricing` | 216.5 KB | 46.2% | 91.2% |
| `/fr/products` | 216.3 KB | 46.2% | 90.2% |
| `/fr/settings` | 216.7 KB | 46.2% | 93.2% |
| `/fr/team` | 216.3 KB | 46.2% | 89.2% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-dynamic-intlayer-compat-next-i18next-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 20.2 ms | 11.9 ms | 43.2 ms | 4.3 ms |
| `fr` | 13.3 ms | 11.8 ms | 16.5 ms | 3.7 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 16.0 ms | 22.4 ms | 6.1 ms |
| `fr` | 15.2 ms | 20.2 ms | 5.9 ms |

</details>

---

## @intlayer/next-intl

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 9.8.3 | 8.3 KB | 24.7 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 223.1 KB | 50.0% | 89.9% | 81.7 KB | 15.1 ms | 3.8 ms | 15.0 ms | 11.8 ms |
| Dynamic | ✅ | 231.9 KB | 50.0% | 89.9% | 8.3 KB | 13.2 ms | 3.7 ms | 14.3 ms | 11.4 ms |
| Scoped Static | ↳ Static | 223.1 KB | 50.0% | 89.9% | 81.7 KB | 15.1 ms | 3.8 ms | 15.0 ms | 11.8 ms |
| Scoped Dynamic | ↳ Dynamic | 231.9 KB | 50.0% | 89.9% | 8.3 KB | 13.2 ms | 3.7 ms | 14.3 ms | 11.4 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 223.4 KB | 54.3% | 81.6% |
| `/en/about` | 222.9 KB | 54.3% | 88.5% |
| `/en/blog` | 223.3 KB | 54.3% | 85.1% |
| `/en/careers` | 223.6 KB | 54.3% | 87.4% |
| `/en/contact` | 223.3 KB | 54.3% | 98.9% |
| `/en/faq` | 222.7 KB | 54.3% | 88.5% |
| `/en/pricing` | 222.7 KB | 54.0% | 95.5% |
| `/en/products` | 222.7 KB | 54.3% | 90.8% |
| `/en/settings` | 223.6 KB | 54.3% | 94.3% |
| `/en/team` | 222.7 KB | 54.3% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 223.4 KB | 45.7% | 84.6% |
| `/fr/about` | 222.9 KB | 45.7% | 86.5% |
| `/fr/blog` | 223.3 KB | 45.7% | 87.5% |
| `/fr/careers` | 223.6 KB | 45.7% | 87.5% |
| `/fr/contact` | 223.3 KB | 45.7% | 98.1% |
| `/fr/faq` | 222.7 KB | 45.7% | 91.3% |
| `/fr/pricing` | 222.7 KB | 45.5% | 90.5% |
| `/fr/products` | 222.7 KB | 45.7% | 90.4% |
| `/fr/settings` | 223.6 KB | 45.7% | 93.3% |
| `/fr/team` | 222.7 KB | 45.7% | 89.4% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-static-intlayer-compat-next-intl-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 16.1 ms | 12.4 ms | 28.8 ms | 3.9 ms |
| `fr` | 14.2 ms | 12.3 ms | 17.9 ms | 3.7 ms |

</details>

<details>
<summary><strong>Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 15.4 ms | 11.9 ms | 6.2 ms |
| `fr` | 14.5 ms | 11.8 ms | 6.3 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 232.5 KB | 54.3% | 81.6% |
| `/en/about` | 231.7 KB | 54.3% | 88.5% |
| `/en/blog` | 231.8 KB | 54.3% | 85.1% |
| `/en/careers` | 232.0 KB | 54.3% | 87.4% |
| `/en/contact` | 231.8 KB | 54.3% | 98.9% |
| `/en/faq` | 231.7 KB | 54.3% | 88.5% |
| `/en/pricing` | 231.9 KB | 54.0% | 95.5% |
| `/en/products` | 231.8 KB | 54.3% | 90.8% |
| `/en/settings` | 232.1 KB | 54.3% | 94.3% |
| `/en/team` | 231.8 KB | 54.3% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 232.5 KB | 45.7% | 84.6% |
| `/fr/about` | 231.7 KB | 45.7% | 86.5% |
| `/fr/blog` | 231.8 KB | 45.7% | 87.5% |
| `/fr/careers` | 232.0 KB | 45.7% | 87.5% |
| `/fr/contact` | 231.8 KB | 45.7% | 98.1% |
| `/fr/faq` | 231.7 KB | 45.7% | 91.3% |
| `/fr/pricing` | 231.9 KB | 45.5% | 90.5% |
| `/fr/products` | 231.8 KB | 45.7% | 90.4% |
| `/fr/settings` | 232.1 KB | 45.7% | 93.3% |
| `/fr/team` | 231.8 KB | 45.7% | 89.4% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-dynamic-intlayer-compat-next-intl-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 15.2 ms | 10.4 ms | 26.7 ms | 3.8 ms |
| `fr` | 11.3 ms | 9.8 ms | 14.4 ms | 3.6 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 14.7 ms | 11.2 ms | 5.8 ms |
| `fr` | 13.8 ms | 11.6 ms | 6.2 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 223.4 KB | 54.3% | 81.6% |
| `/en/about` | 222.9 KB | 54.3% | 88.5% |
| `/en/blog` | 223.3 KB | 54.3% | 85.1% |
| `/en/careers` | 223.6 KB | 54.3% | 87.4% |
| `/en/contact` | 223.3 KB | 54.3% | 98.9% |
| `/en/faq` | 222.7 KB | 54.3% | 88.5% |
| `/en/pricing` | 222.7 KB | 54.0% | 95.5% |
| `/en/products` | 222.7 KB | 54.3% | 90.8% |
| `/en/settings` | 223.6 KB | 54.3% | 94.3% |
| `/en/team` | 222.7 KB | 54.3% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 223.4 KB | 45.7% | 84.6% |
| `/fr/about` | 222.9 KB | 45.7% | 86.5% |
| `/fr/blog` | 223.3 KB | 45.7% | 87.5% |
| `/fr/careers` | 223.6 KB | 45.7% | 87.5% |
| `/fr/contact` | 223.3 KB | 45.7% | 98.1% |
| `/fr/faq` | 222.7 KB | 45.7% | 91.3% |
| `/fr/pricing` | 222.7 KB | 45.5% | 90.5% |
| `/fr/products` | 222.7 KB | 45.7% | 90.4% |
| `/fr/settings` | 223.6 KB | 45.7% | 93.3% |
| `/fr/team` | 222.7 KB | 45.7% | 89.4% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-static-intlayer-compat-next-intl-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 16.1 ms | 12.4 ms | 28.8 ms | 3.9 ms |
| `fr` | 14.2 ms | 12.3 ms | 17.9 ms | 3.7 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 15.4 ms | 11.9 ms | 6.2 ms |
| `fr` | 14.5 ms | 11.8 ms | 6.3 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 232.5 KB | 54.3% | 81.6% |
| `/en/about` | 231.7 KB | 54.3% | 88.5% |
| `/en/blog` | 231.8 KB | 54.3% | 85.1% |
| `/en/careers` | 232.0 KB | 54.3% | 87.4% |
| `/en/contact` | 231.8 KB | 54.3% | 98.9% |
| `/en/faq` | 231.7 KB | 54.3% | 88.5% |
| `/en/pricing` | 231.9 KB | 54.0% | 95.5% |
| `/en/products` | 231.8 KB | 54.3% | 90.8% |
| `/en/settings` | 232.1 KB | 54.3% | 94.3% |
| `/en/team` | 231.8 KB | 54.3% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 232.5 KB | 45.7% | 84.6% |
| `/fr/about` | 231.7 KB | 45.7% | 86.5% |
| `/fr/blog` | 231.8 KB | 45.7% | 87.5% |
| `/fr/careers` | 232.0 KB | 45.7% | 87.5% |
| `/fr/contact` | 231.8 KB | 45.7% | 98.1% |
| `/fr/faq` | 231.7 KB | 45.7% | 91.3% |
| `/fr/pricing` | 231.9 KB | 45.5% | 90.5% |
| `/fr/products` | 231.8 KB | 45.7% | 90.4% |
| `/fr/settings` | 232.1 KB | 45.7% | 93.3% |
| `/fr/team` | 231.8 KB | 45.7% | 89.4% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-dynamic-intlayer-compat-next-intl-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 15.2 ms | 10.4 ms | 26.7 ms | 3.8 ms |
| `fr` | 11.3 ms | 9.8 ms | 14.4 ms | 3.6 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 14.7 ms | 11.2 ms | 5.8 ms |
| `fr` | 13.8 ms | 11.6 ms | 6.2 ms |

</details>

---

## base

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| — | 0.0 KB | 0.0 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 141.0 KB | 0.0% | 0.0% | 0.7 KB | 10.8 ms | 3.3 ms | 11.6 ms (×0.77) | 5.8 ms |
| Dynamic | ✅ | 141.0 KB | 0.0% | 0.0% | 0.7 KB | 10.8 ms | 3.3 ms | 11.6 ms (×0.77) | 5.8 ms |
| Scoped Static | ✅ | 141.0 KB | 0.0% | 0.0% | 0.7 KB | 10.8 ms | 3.3 ms | 11.6 ms (×0.77) | 5.8 ms |
| Scoped Dynamic | ✅ | 141.0 KB | 0.0% | 0.0% | 0.7 KB | 10.8 ms | 3.3 ms | 11.6 ms (×0.77) | 5.8 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 140.7 KB | 0.0% | 0.0% |
| `/en/about` | 142.1 KB | 0.0% | 0.0% |
| `/en/blog` | 140.7 KB | 0.0% | 0.0% |
| `/en/careers` | 140.7 KB | 0.0% | 0.0% |
| `/en/contact` | 142.3 KB | 0.0% | 0.0% |
| `/en/faq` | 140.7 KB | 0.0% | 0.0% |
| `/en/pricing` | 140.7 KB | 0.0% | 0.0% |
| `/en/products` | 140.7 KB | 0.0% | 0.0% |
| `/en/settings` | 140.7 KB | 0.0% | 0.0% |
| `/en/team` | 140.7 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 140.7 KB | 0.0% | 0.0% |
| `/fr/about` | 142.1 KB | 0.0% | 0.0% |
| `/fr/blog` | 140.7 KB | 0.0% | 0.0% |
| `/fr/careers` | 140.7 KB | 0.0% | 0.0% |
| `/fr/contact` | 142.3 KB | 0.0% | 0.0% |
| `/fr/faq` | 140.7 KB | 0.0% | 0.0% |
| `/fr/pricing` | 140.7 KB | 0.0% | 0.0% |
| `/fr/products` | 140.7 KB | 0.0% | 0.0% |
| `/fr/settings` | 140.7 KB | 0.0% | 0.0% |
| `/fr/team` | 140.7 KB | 0.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-base-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 11.2 ms | 9.3 ms | 15.3 ms | 3.3 ms |
| `fr` | 11.8 ms | 9.0 ms | 21.2 ms | 3.3 ms |

</details>

<details>
<summary><strong>Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 12.4 ms | 7.9 ms | 3.2 ms |
| `fr` | 11.9 ms | 7.0 ms | 2.4 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 140.7 KB | 0.0% | 0.0% |
| `/en/about` | 142.1 KB | 0.0% | 0.0% |
| `/en/blog` | 140.7 KB | 0.0% | 0.0% |
| `/en/careers` | 140.7 KB | 0.0% | 0.0% |
| `/en/contact` | 142.3 KB | 0.0% | 0.0% |
| `/en/faq` | 140.7 KB | 0.0% | 0.0% |
| `/en/pricing` | 140.7 KB | 0.0% | 0.0% |
| `/en/products` | 140.7 KB | 0.0% | 0.0% |
| `/en/settings` | 140.7 KB | 0.0% | 0.0% |
| `/en/team` | 140.7 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 140.7 KB | 0.0% | 0.0% |
| `/fr/about` | 142.1 KB | 0.0% | 0.0% |
| `/fr/blog` | 140.7 KB | 0.0% | 0.0% |
| `/fr/careers` | 140.7 KB | 0.0% | 0.0% |
| `/fr/contact` | 142.3 KB | 0.0% | 0.0% |
| `/fr/faq` | 140.7 KB | 0.0% | 0.0% |
| `/fr/pricing` | 140.7 KB | 0.0% | 0.0% |
| `/fr/products` | 140.7 KB | 0.0% | 0.0% |
| `/fr/settings` | 140.7 KB | 0.0% | 0.0% |
| `/fr/team` | 140.7 KB | 0.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-base-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 11.2 ms | 9.3 ms | 15.3 ms | 3.3 ms |
| `fr` | 11.8 ms | 9.0 ms | 21.2 ms | 3.3 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 12.4 ms | 7.9 ms | 3.2 ms |
| `fr` | 11.9 ms | 7.0 ms | 2.4 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 140.7 KB | 0.0% | 0.0% |
| `/en/about` | 142.1 KB | 0.0% | 0.0% |
| `/en/blog` | 140.7 KB | 0.0% | 0.0% |
| `/en/careers` | 140.7 KB | 0.0% | 0.0% |
| `/en/contact` | 142.3 KB | 0.0% | 0.0% |
| `/en/faq` | 140.7 KB | 0.0% | 0.0% |
| `/en/pricing` | 140.7 KB | 0.0% | 0.0% |
| `/en/products` | 140.7 KB | 0.0% | 0.0% |
| `/en/settings` | 140.7 KB | 0.0% | 0.0% |
| `/en/team` | 140.7 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 140.7 KB | 0.0% | 0.0% |
| `/fr/about` | 142.1 KB | 0.0% | 0.0% |
| `/fr/blog` | 140.7 KB | 0.0% | 0.0% |
| `/fr/careers` | 140.7 KB | 0.0% | 0.0% |
| `/fr/contact` | 142.3 KB | 0.0% | 0.0% |
| `/fr/faq` | 140.7 KB | 0.0% | 0.0% |
| `/fr/pricing` | 140.7 KB | 0.0% | 0.0% |
| `/fr/products` | 140.7 KB | 0.0% | 0.0% |
| `/fr/settings` | 140.7 KB | 0.0% | 0.0% |
| `/fr/team` | 140.7 KB | 0.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-base-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 11.2 ms | 9.3 ms | 15.3 ms | 3.3 ms |
| `fr` | 11.8 ms | 9.0 ms | 21.2 ms | 3.3 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 12.4 ms | 7.9 ms | 3.2 ms |
| `fr` | 11.9 ms | 7.0 ms | 2.4 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 140.7 KB | 0.0% | 0.0% |
| `/en/about` | 142.1 KB | 0.0% | 0.0% |
| `/en/blog` | 140.7 KB | 0.0% | 0.0% |
| `/en/careers` | 140.7 KB | 0.0% | 0.0% |
| `/en/contact` | 142.3 KB | 0.0% | 0.0% |
| `/en/faq` | 140.7 KB | 0.0% | 0.0% |
| `/en/pricing` | 140.7 KB | 0.0% | 0.0% |
| `/en/products` | 140.7 KB | 0.0% | 0.0% |
| `/en/settings` | 140.7 KB | 0.0% | 0.0% |
| `/en/team` | 140.7 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 140.7 KB | 0.0% | 0.0% |
| `/fr/about` | 142.1 KB | 0.0% | 0.0% |
| `/fr/blog` | 140.7 KB | 0.0% | 0.0% |
| `/fr/careers` | 140.7 KB | 0.0% | 0.0% |
| `/fr/contact` | 142.3 KB | 0.0% | 0.0% |
| `/fr/faq` | 140.7 KB | 0.0% | 0.0% |
| `/fr/pricing` | 140.7 KB | 0.0% | 0.0% |
| `/fr/products` | 140.7 KB | 0.0% | 0.0% |
| `/fr/settings` | 140.7 KB | 0.0% | 0.0% |
| `/fr/team` | 140.7 KB | 0.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-base-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 11.2 ms | 9.3 ms | 15.3 ms | 3.3 ms |
| `fr` | 11.8 ms | 9.0 ms | 21.2 ms | 3.3 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 12.4 ms | 7.9 ms | 3.2 ms |
| `fr` | 11.9 ms | 7.0 ms | 2.4 ms |

</details>

---

## gt-next

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 11.1.24 | 37.4 KB | 131.1 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 193.9 KB | — | 45.0% | — | 22.8 ms | 6.8 ms | 22.1 ms | 26.8 ms |
| Dynamic | 🔶 | 193.9 KB | — | 45.0% | — | — | — | — | — |
| Scoped Static | ✅ | 193.9 KB | — | 45.0% | — | 26.9 ms | 7.0 ms | 20.5 ms | 24.1 ms |
| Scoped Dynamic | ✅ | 193.9 KB | — | 45.0% | — | 26.0 ms | 6.6 ms | 21.0 ms | 26.0 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 194.2 KB | — | 0.0% |
| `/en/about` | 194.1 KB | — | 0.0% |
| `/en/blog` | 193.8 KB | — | 0.0% |
| `/en/careers` | 193.8 KB | — | 0.0% |
| `/en/contact` | 193.8 KB | — | 0.0% |
| `/en/faq` | 193.8 KB | — | 0.0% |
| `/en/pricing` | 193.8 KB | — | 0.0% |
| `/en/products` | 193.8 KB | — | 0.0% |
| `/en/settings` | 193.8 KB | — | 0.0% |
| `/en/team` | 193.8 KB | — | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 194.2 KB | — | 84.5% |
| `/fr/about` | 194.1 KB | — | 86.4% |
| `/fr/blog` | 193.8 KB | — | 87.4% |
| `/fr/careers` | 193.8 KB | — | 87.4% |
| `/fr/contact` | 193.8 KB | — | 98.1% |
| `/fr/faq` | 193.8 KB | — | 91.3% |
| `/fr/pricing` | 193.8 KB | — | 91.3% |
| `/fr/products` | 193.8 KB | — | 90.3% |
| `/fr/settings` | 193.8 KB | — | 93.2% |
| `/fr/team` | 193.8 KB | — | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-static-gt-next-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 24.7 ms | 20.4 ms | 36.1 ms | 6.5 ms |
| `fr` | 20.8 ms | 18.6 ms | 24.9 ms | 7.1 ms |

</details>

<details>
<summary><strong>Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 25.1 ms | 27.9 ms | 11.2 ms |
| `fr` | 19.2 ms | 25.6 ms | 10.5 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 194.3 KB | — | 0.0% |
| `/en/about` | 194.1 KB | — | 0.0% |
| `/en/blog` | 193.8 KB | — | 0.0% |
| `/en/careers` | 193.8 KB | — | 0.0% |
| `/en/contact` | 193.8 KB | — | 0.0% |
| `/en/faq` | 193.8 KB | — | 0.0% |
| `/en/pricing` | 193.8 KB | — | 0.0% |
| `/en/products` | 193.8 KB | — | 0.0% |
| `/en/settings` | 193.8 KB | — | 0.0% |
| `/en/team` | 193.8 KB | — | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 194.3 KB | — | 84.3% |
| `/fr/about` | 194.1 KB | — | 86.3% |
| `/fr/blog` | 193.8 KB | — | 87.3% |
| `/fr/careers` | 193.8 KB | — | 88.2% |
| `/fr/contact` | 193.8 KB | — | 98.0% |
| `/fr/faq` | 193.8 KB | — | 91.2% |
| `/fr/pricing` | 193.8 KB | — | 91.2% |
| `/fr/products` | 193.8 KB | — | 90.2% |
| `/fr/settings` | 193.8 KB | — | 93.1% |
| `/fr/team` | 193.8 KB | — | 90.2% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-dynamic-gt-next-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 194.3 KB | — | 0.0% |
| `/en/about` | 194.1 KB | — | 0.0% |
| `/en/blog` | 193.8 KB | — | 0.0% |
| `/en/careers` | 193.8 KB | — | 0.0% |
| `/en/contact` | 193.8 KB | — | 0.0% |
| `/en/faq` | 193.8 KB | — | 0.0% |
| `/en/pricing` | 193.8 KB | — | 0.0% |
| `/en/products` | 193.8 KB | — | 0.0% |
| `/en/settings` | 193.8 KB | — | 0.0% |
| `/en/team` | 193.8 KB | — | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 194.3 KB | — | 84.3% |
| `/fr/about` | 194.1 KB | — | 86.3% |
| `/fr/blog` | 193.8 KB | — | 87.3% |
| `/fr/careers` | 193.8 KB | — | 88.2% |
| `/fr/contact` | 193.8 KB | — | 98.0% |
| `/fr/faq` | 193.8 KB | — | 91.2% |
| `/fr/pricing` | 193.8 KB | — | 91.2% |
| `/fr/products` | 193.8 KB | — | 90.2% |
| `/fr/settings` | 193.8 KB | — | 93.1% |
| `/fr/team` | 193.8 KB | — | 90.2% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-scoped-static-gt-next-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 29.2 ms | 22.7 ms | 43.6 ms | 7.3 ms |
| `fr` | 24.6 ms | 21.3 ms | 32.6 ms | 6.7 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 21.0 ms | 25.7 ms | 10.3 ms |
| `fr` | 20.0 ms | 22.5 ms | 10.7 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 194.3 KB | — | 0.0% |
| `/en/about` | 194.1 KB | — | 0.0% |
| `/en/blog` | 193.8 KB | — | 0.0% |
| `/en/careers` | 193.8 KB | — | 0.0% |
| `/en/contact` | 193.8 KB | — | 0.0% |
| `/en/faq` | 193.8 KB | — | 0.0% |
| `/en/pricing` | 193.8 KB | — | 0.0% |
| `/en/products` | 193.8 KB | — | 0.0% |
| `/en/settings` | 193.8 KB | — | 0.0% |
| `/en/team` | 193.8 KB | — | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 194.3 KB | — | 84.3% |
| `/fr/about` | 194.1 KB | — | 86.3% |
| `/fr/blog` | 193.8 KB | — | 87.3% |
| `/fr/careers` | 193.8 KB | — | 88.2% |
| `/fr/contact` | 193.8 KB | — | 98.0% |
| `/fr/faq` | 193.8 KB | — | 91.2% |
| `/fr/pricing` | 193.8 KB | — | 91.2% |
| `/fr/products` | 193.8 KB | — | 90.2% |
| `/fr/settings` | 193.8 KB | — | 93.1% |
| `/fr/team` | 193.8 KB | — | 90.2% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-scoped-dynamic-gt-next-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 26.1 ms | 22.2 ms | 36.2 ms | 6.7 ms |
| `fr` | 25.9 ms | 21.9 ms | 40.2 ms | 6.5 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 22.6 ms | 26.1 ms | 10.7 ms |
| `fr` | 19.3 ms | 25.8 ms | 10.3 ms |

</details>

---

## lingo.dev

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 0.4.12 | 7.8 KB | 20.5 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 152.8 KB | — | 0.0% | — | 17.7 ms | 4.7 ms | 19.0 ms | 15.6 ms |
| Dynamic | ↳ Static | 152.8 KB | — | 0.0% | — | 17.7 ms | 4.7 ms | 19.0 ms | 15.6 ms |
| Scoped Static | ↳ Static | 152.8 KB | — | 0.0% | — | 17.7 ms | 4.7 ms | 19.0 ms | 15.6 ms |
| Scoped Dynamic | ↳ Static | 152.8 KB | — | 0.0% | — | 17.7 ms | 4.7 ms | 19.0 ms | 15.6 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 153.1 KB | — | 0.0% |
| `/en/about` | 153.0 KB | — | 0.0% |
| `/en/blog` | 152.6 KB | — | 0.0% |
| `/en/careers` | 152.6 KB | — | 0.0% |
| `/en/contact` | 153.3 KB | — | 0.0% |
| `/en/faq` | 152.6 KB | — | 0.0% |
| `/en/pricing` | 152.6 KB | — | 0.0% |
| `/en/products` | 152.6 KB | — | 0.0% |
| `/en/settings` | 152.6 KB | — | 0.0% |
| `/en/team` | 152.6 KB | — | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 153.1 KB | — | 0.0% |
| `/fr/about` | 153.0 KB | — | 0.0% |
| `/fr/blog` | 152.6 KB | — | 0.0% |
| `/fr/careers` | 152.6 KB | — | 0.0% |
| `/fr/contact` | 153.3 KB | — | 0.0% |
| `/fr/faq` | 152.6 KB | — | 0.0% |
| `/fr/pricing` | 152.6 KB | — | 0.0% |
| `/fr/products` | 152.6 KB | — | 0.0% |
| `/fr/settings` | 152.6 KB | — | 0.0% |
| `/fr/team` | 152.6 KB | — | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-static-lingo.dev-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 18.5 ms | 15.7 ms | 26.2 ms | 4.6 ms |
| `fr` | 17.0 ms | 15.5 ms | 20.9 ms | 4.8 ms |

</details>

<details>
<summary><strong>Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 21.3 ms | 15.8 ms | 6.0 ms |
| `fr` | 16.6 ms | 15.4 ms | 5.9 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 153.1 KB | — | 0.0% |
| `/en/about` | 153.0 KB | — | 0.0% |
| `/en/blog` | 152.6 KB | — | 0.0% |
| `/en/careers` | 152.6 KB | — | 0.0% |
| `/en/contact` | 153.3 KB | — | 0.0% |
| `/en/faq` | 152.6 KB | — | 0.0% |
| `/en/pricing` | 152.6 KB | — | 0.0% |
| `/en/products` | 152.6 KB | — | 0.0% |
| `/en/settings` | 152.6 KB | — | 0.0% |
| `/en/team` | 152.6 KB | — | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 153.1 KB | — | 0.0% |
| `/fr/about` | 153.0 KB | — | 0.0% |
| `/fr/blog` | 152.6 KB | — | 0.0% |
| `/fr/careers` | 152.6 KB | — | 0.0% |
| `/fr/contact` | 153.3 KB | — | 0.0% |
| `/fr/faq` | 152.6 KB | — | 0.0% |
| `/fr/pricing` | 152.6 KB | — | 0.0% |
| `/fr/products` | 152.6 KB | — | 0.0% |
| `/fr/settings` | 152.6 KB | — | 0.0% |
| `/fr/team` | 152.6 KB | — | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-static-lingo.dev-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 18.5 ms | 15.7 ms | 26.2 ms | 4.6 ms |
| `fr` | 17.0 ms | 15.5 ms | 20.9 ms | 4.8 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 21.3 ms | 15.8 ms | 6.0 ms |
| `fr` | 16.6 ms | 15.4 ms | 5.9 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 153.1 KB | — | 0.0% |
| `/en/about` | 153.0 KB | — | 0.0% |
| `/en/blog` | 152.6 KB | — | 0.0% |
| `/en/careers` | 152.6 KB | — | 0.0% |
| `/en/contact` | 153.3 KB | — | 0.0% |
| `/en/faq` | 152.6 KB | — | 0.0% |
| `/en/pricing` | 152.6 KB | — | 0.0% |
| `/en/products` | 152.6 KB | — | 0.0% |
| `/en/settings` | 152.6 KB | — | 0.0% |
| `/en/team` | 152.6 KB | — | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 153.1 KB | — | 0.0% |
| `/fr/about` | 153.0 KB | — | 0.0% |
| `/fr/blog` | 152.6 KB | — | 0.0% |
| `/fr/careers` | 152.6 KB | — | 0.0% |
| `/fr/contact` | 153.3 KB | — | 0.0% |
| `/fr/faq` | 152.6 KB | — | 0.0% |
| `/fr/pricing` | 152.6 KB | — | 0.0% |
| `/fr/products` | 152.6 KB | — | 0.0% |
| `/fr/settings` | 152.6 KB | — | 0.0% |
| `/fr/team` | 152.6 KB | — | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-static-lingo.dev-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 18.5 ms | 15.7 ms | 26.2 ms | 4.6 ms |
| `fr` | 17.0 ms | 15.5 ms | 20.9 ms | 4.8 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 21.3 ms | 15.8 ms | 6.0 ms |
| `fr` | 16.6 ms | 15.4 ms | 5.9 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 153.1 KB | — | 0.0% |
| `/en/about` | 153.0 KB | — | 0.0% |
| `/en/blog` | 152.6 KB | — | 0.0% |
| `/en/careers` | 152.6 KB | — | 0.0% |
| `/en/contact` | 153.3 KB | — | 0.0% |
| `/en/faq` | 152.6 KB | — | 0.0% |
| `/en/pricing` | 152.6 KB | — | 0.0% |
| `/en/products` | 152.6 KB | — | 0.0% |
| `/en/settings` | 152.6 KB | — | 0.0% |
| `/en/team` | 152.6 KB | — | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 153.1 KB | — | 0.0% |
| `/fr/about` | 153.0 KB | — | 0.0% |
| `/fr/blog` | 152.6 KB | — | 0.0% |
| `/fr/careers` | 152.6 KB | — | 0.0% |
| `/fr/contact` | 153.3 KB | — | 0.0% |
| `/fr/faq` | 152.6 KB | — | 0.0% |
| `/fr/pricing` | 152.6 KB | — | 0.0% |
| `/fr/products` | 152.6 KB | — | 0.0% |
| `/fr/settings` | 152.6 KB | — | 0.0% |
| `/fr/team` | 152.6 KB | — | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-static-lingo.dev-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 18.5 ms | 15.7 ms | 26.2 ms | 4.6 ms |
| `fr` | 17.0 ms | 15.5 ms | 20.9 ms | 4.8 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 21.3 ms | 15.8 ms | 6.0 ms |
| `fr` | 16.6 ms | 15.4 ms | 5.9 ms |

</details>

---

## lingui

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 6.6.0 | 11.7 KB | 37.3 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 207.4 KB | 50.0% | 90.0% | 72.9 KB | 15.3 ms | 4.2 ms | 16.5 ms | 15.2 ms |
| Dynamic | ✅ | 145.4 KB | 2.8% | 89.9% | 19.5 KB | 15.7 ms | 4.1 ms | 15.8 ms | 12.7 ms |
| Scoped Static | ✅ | 148.2 KB | 2.7% | 89.1% | 20.0 KB | 15.1 ms | 4.2 ms | 16.3 ms | 13.1 ms |
| Scoped Dynamic | ✅ | 148.6 KB | 14.8% | 0.0% | 152.2 KB | 16.1 ms | 4.3 ms | 16.6 ms | 14.8 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 208.7 KB | 54.4% | 80.0% |
| `/en/about` | 207.4 KB | 54.4% | 87.5% |
| `/en/blog` | 207.0 KB | 54.4% | 83.8% |
| `/en/careers` | 207.2 KB | 54.4% | 95.0% |
| `/en/contact` | 206.9 KB | 54.4% | 98.8% |
| `/en/faq` | 207.7 KB | 54.4% | 87.5% |
| `/en/pricing` | 207.3 KB | 54.4% | 95.0% |
| `/en/products` | 207.2 KB | 54.4% | 90.0% |
| `/en/settings` | 207.4 KB | 54.4% | 95.0% |
| `/en/team` | 207.3 KB | 54.4% | 87.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 208.7 KB | 45.6% | 83.3% |
| `/fr/about` | 207.4 KB | 45.6% | 85.4% |
| `/fr/blog` | 207.0 KB | 45.6% | 86.5% |
| `/fr/careers` | 207.2 KB | 45.6% | 93.8% |
| `/fr/contact` | 206.9 KB | 45.6% | 97.9% |
| `/fr/faq` | 207.7 KB | 45.6% | 90.6% |
| `/fr/pricing` | 207.3 KB | 45.6% | 90.6% |
| `/fr/products` | 207.2 KB | 45.6% | 89.6% |
| `/fr/settings` | 207.4 KB | 45.6% | 93.8% |
| `/fr/team` | 207.3 KB | 45.6% | 88.5% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-static-lingui-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 17.1 ms | 13.0 ms | 30.1 ms | 4.2 ms |
| `fr` | 13.6 ms | 11.3 ms | 17.9 ms | 4.1 ms |

</details>

<details>
<summary><strong>Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 17.4 ms | 17.0 ms | 8.5 ms |
| `fr` | 15.6 ms | 13.4 ms | 5.8 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 146.8 KB | 0.0% | 79.7% |
| `/en/about` | 145.4 KB | 0.0% | 87.2% |
| `/en/blog` | 145.0 KB | 0.0% | 83.3% |
| `/en/careers` | 145.2 KB | 0.0% | 94.9% |
| `/en/contact` | 144.9 KB | 0.0% | 98.7% |
| `/en/faq` | 145.7 KB | 0.0% | 87.2% |
| `/en/pricing` | 145.3 KB | 0.0% | 94.9% |
| `/en/products` | 145.2 KB | 0.0% | 89.7% |
| `/en/settings` | 145.4 KB | 0.0% | 94.9% |
| `/en/team` | 145.3 KB | 0.0% | 87.3% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 146.8 KB | 14.3% | 83.2% |
| `/fr/about` | 145.4 KB | 4.0% | 85.3% |
| `/fr/blog` | 145.0 KB | 1.0% | 86.3% |
| `/fr/careers` | 145.2 KB | 4.0% | 93.7% |
| `/fr/contact` | 144.9 KB | 0.0% | 97.9% |
| `/fr/faq` | 145.7 KB | 9.4% | 90.5% |
| `/fr/pricing` | 145.3 KB | 4.0% | 90.5% |
| `/fr/products` | 145.2 KB | 6.8% | 89.5% |
| `/fr/settings` | 145.4 KB | 4.0% | 93.7% |
| `/fr/team` | 145.3 KB | 9.4% | 89.5% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-dynamic-lingui-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 16.8 ms | 12.7 ms | 26.9 ms | 4.2 ms |
| `fr` | 14.6 ms | 13.0 ms | 18.6 ms | 3.9 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 16.3 ms | 12.9 ms | 6.1 ms |
| `fr` | 15.3 ms | 12.4 ms | 5.7 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 149.6 KB | 0.0% | 79.7% |
| `/en/about` | 148.2 KB | 0.0% | 87.2% |
| `/en/blog` | 147.8 KB | 0.0% | 83.3% |
| `/en/careers` | 148.0 KB | 0.0% | 94.9% |
| `/en/contact` | 147.7 KB | 0.0% | 96.3% |
| `/en/faq` | 148.5 KB | 0.0% | 87.2% |
| `/en/pricing` | 148.1 KB | 0.0% | 94.9% |
| `/en/products` | 148.0 KB | 0.0% | 89.7% |
| `/en/settings` | 148.3 KB | 0.0% | 93.6% |
| `/en/team` | 148.1 KB | 0.0% | 87.3% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 149.6 KB | 15.5% | 81.4% |
| `/fr/about` | 148.2 KB | 4.4% | 83.7% |
| `/fr/blog` | 147.8 KB | 1.1% | 84.9% |
| `/fr/careers` | 148.0 KB | 4.4% | 93.0% |
| `/fr/contact` | 147.7 KB | 0.0% | 95.5% |
| `/fr/faq` | 148.5 KB | 8.4% | 88.6% |
| `/fr/pricing` | 148.1 KB | 4.3% | 88.5% |
| `/fr/products` | 148.0 KB | 0.0% | 91.4% |
| `/fr/settings` | 148.3 KB | 5.4% | 91.9% |
| `/fr/team` | 148.1 KB | 9.4% | 88.4% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-scoped-static-lingui-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 15.6 ms | 13.5 ms | 21.7 ms | 4.1 ms |
| `fr` | 14.6 ms | 13.2 ms | 18.2 ms | 4.3 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 16.6 ms | 13.2 ms | 6.5 ms |
| `fr` | 15.9 ms | 12.9 ms | 6.4 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 149.9 KB | 0.0% | 0.0% |
| `/en/about` | 148.5 KB | 0.0% | 0.0% |
| `/en/blog` | 148.2 KB | 0.0% | 0.0% |
| `/en/careers` | 148.3 KB | 0.0% | 0.0% |
| `/en/contact` | 148.1 KB | 0.0% | 0.0% |
| `/en/faq` | 148.9 KB | 0.0% | 0.0% |
| `/en/pricing` | 148.5 KB | 0.0% | 0.0% |
| `/en/products` | 148.4 KB | 0.0% | 0.0% |
| `/en/settings` | 148.6 KB | 0.0% | 0.0% |
| `/en/team` | 148.5 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 149.9 KB | 47.1% | 0.0% |
| `/fr/about` | 148.5 KB | 20.0% | 0.0% |
| `/fr/blog` | 148.2 KB | 6.3% | 0.0% |
| `/fr/careers` | 148.3 KB | 30.8% | 0.0% |
| `/fr/contact` | 148.1 KB | 0.0% | 0.0% |
| `/fr/faq` | 148.9 KB | 47.6% | 0.0% |
| `/fr/pricing` | 148.5 KB | 25.0% | 0.0% |
| `/fr/products` | 148.4 KB | 38.9% | 0.0% |
| `/fr/settings` | 148.6 KB | 35.7% | 0.0% |
| `/fr/team` | 148.5 KB | 45.5% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-scoped-dynamic-lingui-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 17.4 ms | 13.7 ms | 29.3 ms | 4.5 ms |
| `fr` | 14.7 ms | 12.9 ms | 20.7 ms | 4.0 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 16.8 ms | 16.4 ms | 8.6 ms |
| `fr` | 16.4 ms | 13.2 ms | 6.2 ms |

</details>

---

## next-i18next

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 16.3.0 | 19.5 KB | 65.9 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 226.7 KB | 50.0% | 89.8% | 86.5 KB | 16.4 ms | 4.3 ms | 15.3 ms | 15.6 ms |
| Dynamic | ✅ | 170.9 KB | 23.1% | 89.8% | 26.6 KB | 15.4 ms | 4.1 ms | 16.2 ms | 27.7 ms |
| Scoped Static | ✅ | 227.9 KB | 50.0% | 89.8% | 86.4 KB | 16.4 ms | 4.4 ms | 15.6 ms | 14.7 ms |
| Scoped Dynamic | ✅ | 163.5 KB | 0.0% | 0.0% | 27.7 KB | 15.9 ms | 6.5 ms | 16.6 ms | 15.1 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 227.2 KB | 53.8% | 81.6% |
| `/en/about` | 226.5 KB | 53.8% | 88.5% |
| `/en/blog` | 226.6 KB | 53.8% | 85.1% |
| `/en/careers` | 226.8 KB | 53.8% | 87.4% |
| `/en/contact` | 226.6 KB | 53.8% | 97.7% |
| `/en/faq` | 226.5 KB | 53.8% | 88.5% |
| `/en/pricing` | 226.7 KB | 53.8% | 95.4% |
| `/en/products` | 226.5 KB | 53.8% | 90.8% |
| `/en/settings` | 226.9 KB | 53.8% | 94.3% |
| `/en/team` | 226.6 KB | 53.8% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 227.2 KB | 46.2% | 84.3% |
| `/fr/about` | 226.5 KB | 46.2% | 86.3% |
| `/fr/blog` | 226.6 KB | 46.2% | 87.3% |
| `/fr/careers` | 226.8 KB | 46.2% | 87.3% |
| `/fr/contact` | 226.6 KB | 46.2% | 98.1% |
| `/fr/faq` | 226.5 KB | 46.2% | 91.2% |
| `/fr/pricing` | 226.7 KB | 46.2% | 91.2% |
| `/fr/products` | 226.5 KB | 46.2% | 90.2% |
| `/fr/settings` | 226.9 KB | 46.2% | 93.2% |
| `/fr/team` | 226.6 KB | 46.2% | 89.2% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-static-next-i18next-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 17.7 ms | 12.9 ms | 31.0 ms | 4.4 ms |
| `fr` | 15.2 ms | 13.6 ms | 20.0 ms | 4.2 ms |

</details>

<details>
<summary><strong>Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 15.9 ms | 16.0 ms | 7.0 ms |
| `fr` | 14.7 ms | 15.3 ms | 6.6 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 167.2 KB | 0.0% | 81.6% |
| `/en/about` | 166.4 KB | 0.0% | 88.5% |
| `/en/blog` | 166.6 KB | 0.0% | 85.1% |
| `/en/careers` | 166.7 KB | 0.0% | 87.4% |
| `/en/contact` | 166.5 KB | 0.0% | 97.7% |
| `/en/faq` | 166.5 KB | 0.0% | 88.5% |
| `/en/pricing` | 166.7 KB | 0.0% | 95.4% |
| `/en/products` | 166.5 KB | 0.0% | 90.8% |
| `/en/settings` | 166.9 KB | 0.0% | 94.3% |
| `/en/team` | 166.5 KB | 0.0% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 175.7 KB | 46.2% | 84.3% |
| `/fr/about` | 174.9 KB | 46.2% | 86.3% |
| `/fr/blog` | 175.0 KB | 46.2% | 87.3% |
| `/fr/careers` | 175.2 KB | 46.2% | 87.3% |
| `/fr/contact` | 175.0 KB | 46.2% | 98.1% |
| `/fr/faq` | 174.9 KB | 46.2% | 91.2% |
| `/fr/pricing` | 175.1 KB | 46.2% | 91.2% |
| `/fr/products` | 174.9 KB | 46.2% | 90.2% |
| `/fr/settings` | 175.4 KB | 46.2% | 93.2% |
| `/fr/team` | 175.0 KB | 46.2% | 89.2% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-dynamic-next-i18next-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 16.8 ms | 12.5 ms | 26.4 ms | 4.1 ms |
| `fr` | 13.9 ms | 12.6 ms | 16.5 ms | 4.1 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 17.1 ms | 30.3 ms | 7.6 ms |
| `fr` | 15.4 ms | 25.1 ms | 5.1 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 228.5 KB | 53.8% | 81.6% |
| `/en/about` | 227.7 KB | 53.8% | 88.5% |
| `/en/blog` | 227.9 KB | 53.8% | 85.1% |
| `/en/careers` | 228.0 KB | 53.8% | 87.4% |
| `/en/contact` | 227.8 KB | 53.8% | 97.7% |
| `/en/faq` | 227.8 KB | 53.8% | 88.5% |
| `/en/pricing` | 228.0 KB | 53.8% | 95.4% |
| `/en/products` | 227.8 KB | 53.8% | 90.8% |
| `/en/settings` | 228.2 KB | 53.8% | 94.3% |
| `/en/team` | 227.8 KB | 53.8% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 228.5 KB | 46.2% | 84.3% |
| `/fr/about` | 227.7 KB | 46.2% | 86.3% |
| `/fr/blog` | 227.9 KB | 46.2% | 87.3% |
| `/fr/careers` | 228.0 KB | 46.2% | 87.3% |
| `/fr/contact` | 227.8 KB | 46.2% | 98.1% |
| `/fr/faq` | 227.8 KB | 46.2% | 91.2% |
| `/fr/pricing` | 228.0 KB | 46.2% | 91.2% |
| `/fr/products` | 227.8 KB | 46.2% | 90.2% |
| `/fr/settings` | 228.2 KB | 46.2% | 93.2% |
| `/fr/team` | 227.8 KB | 46.2% | 89.2% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-scoped-static-next-i18next-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 17.2 ms | 14.8 ms | 23.5 ms | 4.5 ms |
| `fr` | 15.6 ms | 14.0 ms | 20.7 ms | 4.3 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 15.8 ms | 14.8 ms | 7.2 ms |
| `fr` | 15.4 ms | 14.5 ms | 6.9 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 164.0 KB | 0.0% | 0.0% |
| `/en/about` | 163.3 KB | 0.0% | 0.0% |
| `/en/blog` | 163.4 KB | 0.0% | 0.0% |
| `/en/careers` | 163.6 KB | 0.0% | 0.0% |
| `/en/contact` | 163.4 KB | 0.0% | 0.0% |
| `/en/faq` | 163.3 KB | 0.0% | 0.0% |
| `/en/pricing` | 163.5 KB | 0.0% | 0.0% |
| `/en/products` | 163.3 KB | 0.0% | 0.0% |
| `/en/settings` | 163.7 KB | 0.0% | 0.0% |
| `/en/team` | 163.3 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 164.0 KB | 0.0% | 0.0% |
| `/fr/about` | 163.3 KB | 0.0% | 0.0% |
| `/fr/blog` | 163.4 KB | 0.0% | 0.0% |
| `/fr/careers` | 163.6 KB | 0.0% | 0.0% |
| `/fr/contact` | 163.4 KB | 0.0% | 0.0% |
| `/fr/faq` | 163.3 KB | 0.0% | 0.0% |
| `/fr/pricing` | 163.5 KB | 0.0% | 0.0% |
| `/fr/products` | 163.3 KB | 0.0% | 0.0% |
| `/fr/settings` | 163.7 KB | 0.0% | 0.0% |
| `/fr/team` | 163.3 KB | 0.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-scoped-dynamic-next-i18next-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 16.6 ms | 12.5 ms | 28.2 ms | 6.6 ms |
| `fr` | 15.3 ms | 13.3 ms | 22.0 ms | 6.4 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 16.8 ms | 15.1 ms | 1.9 ms |
| `fr` | 16.4 ms | 15.0 ms | 2.0 ms |

</details>

---

## next-international

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 1.3.1 | 3.0 KB | 8.0 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 237.2 KB | 50.0% | 89.9% | 106.7 KB | 25.8 ms | 13.3 ms | 17.7 ms | 10.3 ms |
| Dynamic | ✅ | 152.3 KB | 0.0% | 89.9% | 11.8 KB | 22.8 ms | 11.5 ms | 17.1 ms | 7.6 ms |
| Scoped Static | ✅ | 211.6 KB | 50.0% | 89.9% | 70.3 KB | 17.8 ms | 5.6 ms | 18.4 ms | 11.6 ms |
| Scoped Dynamic | ✅ | 152.5 KB | 0.0% | 89.9% | 12.0 KB | 15.9 ms | 5.0 ms | 19.1 ms | 8.4 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 237.6 KB | 54.3% | 81.6% |
| `/en/about` | 237.0 KB | 54.3% | 88.5% |
| `/en/blog` | 237.1 KB | 54.3% | 85.1% |
| `/en/careers` | 237.3 KB | 54.3% | 87.4% |
| `/en/contact` | 237.1 KB | 54.3% | 98.9% |
| `/en/faq` | 237.0 KB | 54.3% | 88.5% |
| `/en/pricing` | 237.2 KB | 54.0% | 95.5% |
| `/en/products` | 237.1 KB | 54.3% | 90.8% |
| `/en/settings` | 237.4 KB | 54.3% | 94.3% |
| `/en/team` | 237.1 KB | 54.3% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 237.6 KB | 45.7% | 84.6% |
| `/fr/about` | 237.0 KB | 45.7% | 86.5% |
| `/fr/blog` | 237.1 KB | 45.7% | 87.5% |
| `/fr/careers` | 237.3 KB | 45.7% | 87.5% |
| `/fr/contact` | 237.1 KB | 45.7% | 98.1% |
| `/fr/faq` | 237.0 KB | 45.7% | 91.3% |
| `/fr/pricing` | 237.2 KB | 45.5% | 90.5% |
| `/fr/products` | 237.1 KB | 45.7% | 90.4% |
| `/fr/settings` | 237.4 KB | 45.7% | 93.3% |
| `/fr/team` | 237.1 KB | 45.7% | 89.4% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-static-next-international-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 28.1 ms | 23.7 ms | 40.7 ms | 13.7 ms |
| `fr` | 23.5 ms | 21.8 ms | 27.8 ms | 13.0 ms |

</details>

<details>
<summary><strong>Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 18.8 ms | 11.9 ms | 0.8 ms |
| `fr` | 16.5 ms | 8.6 ms | 0.7 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 152.0 KB | 0.0% | 81.6% |
| `/en/about` | 151.5 KB | 0.0% | 88.5% |
| `/en/blog` | 151.6 KB | 0.0% | 85.1% |
| `/en/careers` | 151.8 KB | 0.0% | 87.4% |
| `/en/contact` | 151.5 KB | 0.0% | 98.9% |
| `/en/faq` | 151.5 KB | 0.0% | 88.5% |
| `/en/pricing` | 151.7 KB | 0.0% | 95.5% |
| `/en/products` | 151.5 KB | 0.0% | 90.8% |
| `/en/settings` | 151.9 KB | 0.0% | 94.3% |
| `/en/team` | 151.5 KB | 0.0% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 153.2 KB | 0.0% | 84.6% |
| `/fr/about` | 152.7 KB | 0.0% | 86.5% |
| `/fr/blog` | 152.8 KB | 0.0% | 87.5% |
| `/fr/careers` | 153.0 KB | 0.0% | 87.5% |
| `/fr/contact` | 152.7 KB | 0.0% | 98.1% |
| `/fr/faq` | 152.7 KB | 0.0% | 91.3% |
| `/fr/pricing` | 152.9 KB | 0.0% | 90.5% |
| `/fr/products` | 152.7 KB | 0.0% | 90.4% |
| `/fr/settings` | 153.1 KB | 0.0% | 93.3% |
| `/fr/team` | 152.7 KB | 0.0% | 89.4% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-dynamic-next-international-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 24.1 ms | 20.6 ms | 26.2 ms | 11.6 ms |
| `fr` | 21.4 ms | 11.3 ms | 24.6 ms | 11.4 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 17.7 ms | 7.7 ms | 1.0 ms |
| `fr` | 16.6 ms | 7.6 ms | 1.0 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 212.0 KB | 54.4% | 81.4% |
| `/en/about` | 211.4 KB | 54.4% | 88.4% |
| `/en/blog` | 211.5 KB | 54.4% | 84.9% |
| `/en/careers` | 211.7 KB | 54.4% | 88.4% |
| `/en/contact` | 211.5 KB | 54.4% | 98.8% |
| `/en/faq` | 211.4 KB | 54.4% | 88.4% |
| `/en/pricing` | 211.6 KB | 54.1% | 95.4% |
| `/en/products` | 211.4 KB | 54.4% | 90.7% |
| `/en/settings` | 211.8 KB | 54.4% | 94.2% |
| `/en/team` | 211.4 KB | 54.4% | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 212.0 KB | 45.6% | 84.5% |
| `/fr/about` | 211.4 KB | 45.6% | 86.4% |
| `/fr/blog` | 211.5 KB | 45.6% | 87.4% |
| `/fr/careers` | 211.7 KB | 45.6% | 87.4% |
| `/fr/contact` | 211.5 KB | 45.6% | 98.1% |
| `/fr/faq` | 211.4 KB | 45.6% | 91.3% |
| `/fr/pricing` | 211.6 KB | 45.4% | 91.3% |
| `/fr/products` | 211.4 KB | 45.6% | 90.3% |
| `/fr/settings` | 211.8 KB | 45.6% | 93.2% |
| `/fr/team` | 211.4 KB | 45.6% | 89.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-scoped-static-next-international-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 19.5 ms | 15.0 ms | 33.9 ms | 5.8 ms |
| `fr` | 16.2 ms | 14.7 ms | 20.6 ms | 5.3 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 19.0 ms | 11.5 ms | 0.8 ms |
| `fr` | 17.8 ms | 11.7 ms | 0.7 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 152.4 KB | 0.0% | 81.4% |
| `/en/about` | 151.8 KB | 0.0% | 88.4% |
| `/en/blog` | 151.9 KB | 0.0% | 84.9% |
| `/en/careers` | 152.0 KB | 0.0% | 88.4% |
| `/en/contact` | 151.8 KB | 0.0% | 98.8% |
| `/en/faq` | 151.8 KB | 0.0% | 88.4% |
| `/en/pricing` | 152.0 KB | 0.0% | 95.4% |
| `/en/products` | 151.8 KB | 0.0% | 90.7% |
| `/en/settings` | 152.2 KB | 0.0% | 94.2% |
| `/en/team` | 151.8 KB | 0.0% | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 153.5 KB | 0.0% | 84.5% |
| `/fr/about` | 152.9 KB | 0.0% | 86.4% |
| `/fr/blog` | 153.0 KB | 0.0% | 87.4% |
| `/fr/careers` | 153.2 KB | 0.0% | 87.4% |
| `/fr/contact` | 153.0 KB | 0.0% | 98.1% |
| `/fr/faq` | 152.9 KB | 0.0% | 91.3% |
| `/fr/pricing` | 153.1 KB | 0.0% | 91.3% |
| `/fr/products` | 153.0 KB | 0.0% | 90.3% |
| `/fr/settings` | 153.3 KB | 0.0% | 93.2% |
| `/fr/team` | 152.9 KB | 0.0% | 89.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-scoped-dynamic-next-international-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 16.5 ms | 14.6 ms | 17.8 ms | 5.0 ms |
| `fr` | 15.3 ms | 10.9 ms | 17.1 ms | 5.0 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 19.6 ms | 8.3 ms | 1.1 ms |
| `fr` | 18.6 ms | 8.5 ms | 1.2 ms |

</details>

---

## next-intl

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 4.14.2 | 13.3 KB | 52.4 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 153.6 KB | 0.0% | 89.9% | 20.5 KB | 16.0 ms | 4.0 ms | 16.5 ms | 14.7 ms |
| Dynamic | ✅ | 153.6 KB | 0.0% | 89.9% | 20.5 KB | 15.6 ms | 4.0 ms | 16.5 ms | 14.8 ms |
| Scoped Static | ✅ | 153.6 KB | 0.0% | 0.0% | 79.5 KB | 17.9 ms | 4.1 ms | 17.5 ms | 17.4 ms |
| Scoped Dynamic | ✅ | 153.6 KB | 0.0% | 0.0% | 21.6 KB | 17.8 ms | 4.1 ms | 17.1 ms | 16.8 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 154.1 KB | 0.0% | 82.4% |
| `/en/about` | 153.4 KB | 0.0% | 88.2% |
| `/en/blog` | 153.5 KB | 0.0% | 84.7% |
| `/en/careers` | 153.7 KB | 0.0% | 87.1% |
| `/en/contact` | 153.5 KB | 0.0% | 98.8% |
| `/en/faq` | 153.4 KB | 0.0% | 88.2% |
| `/en/pricing` | 153.6 KB | 0.0% | 95.3% |
| `/en/products` | 153.5 KB | 0.0% | 90.6% |
| `/en/settings` | 153.8 KB | 0.0% | 94.1% |
| `/en/team` | 153.5 KB | 0.0% | 89.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 154.1 KB | 0.0% | 84.5% |
| `/fr/about` | 153.4 KB | 0.0% | 86.4% |
| `/fr/blog` | 153.5 KB | 0.0% | 87.4% |
| `/fr/careers` | 153.7 KB | 0.0% | 87.4% |
| `/fr/contact` | 153.5 KB | 0.0% | 98.1% |
| `/fr/faq` | 153.4 KB | 0.0% | 91.3% |
| `/fr/pricing` | 153.6 KB | 0.0% | 90.4% |
| `/fr/products` | 153.5 KB | 0.0% | 90.3% |
| `/fr/settings` | 153.8 KB | 0.0% | 93.2% |
| `/fr/team` | 153.5 KB | 0.0% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-static-next-intl-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 17.5 ms | 13.5 ms | 28.0 ms | 4.1 ms |
| `fr` | 14.6 ms | 13.0 ms | 18.5 ms | 3.9 ms |

</details>

<details>
<summary><strong>Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 16.9 ms | 16.2 ms | 8.2 ms |
| `fr` | 16.2 ms | 13.3 ms | 5.9 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 154.1 KB | 0.0% | 82.4% |
| `/en/about` | 153.4 KB | 0.0% | 88.2% |
| `/en/blog` | 153.5 KB | 0.0% | 84.7% |
| `/en/careers` | 153.7 KB | 0.0% | 87.1% |
| `/en/contact` | 153.5 KB | 0.0% | 98.8% |
| `/en/faq` | 153.4 KB | 0.0% | 88.2% |
| `/en/pricing` | 153.6 KB | 0.0% | 95.3% |
| `/en/products` | 153.5 KB | 0.0% | 90.6% |
| `/en/settings` | 153.8 KB | 0.0% | 94.1% |
| `/en/team` | 153.5 KB | 0.0% | 89.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 154.1 KB | 0.0% | 84.5% |
| `/fr/about` | 153.4 KB | 0.0% | 86.4% |
| `/fr/blog` | 153.5 KB | 0.0% | 87.4% |
| `/fr/careers` | 153.7 KB | 0.0% | 87.4% |
| `/fr/contact` | 153.5 KB | 0.0% | 98.1% |
| `/fr/faq` | 153.4 KB | 0.0% | 91.3% |
| `/fr/pricing` | 153.6 KB | 0.0% | 90.4% |
| `/fr/products` | 153.5 KB | 0.0% | 90.3% |
| `/fr/settings` | 153.8 KB | 0.0% | 93.2% |
| `/fr/team` | 153.5 KB | 0.0% | 90.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-dynamic-next-intl-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 17.2 ms | 13.2 ms | 29.0 ms | 4.1 ms |
| `fr` | 14.0 ms | 12.4 ms | 17.4 ms | 3.9 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 17.0 ms | 16.5 ms | 8.4 ms |
| `fr` | 16.0 ms | 13.1 ms | 5.8 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 154.1 KB | 0.0% | 0.0% |
| `/en/about` | 153.4 KB | 0.0% | 0.0% |
| `/en/blog` | 153.5 KB | 0.0% | 0.0% |
| `/en/careers` | 153.7 KB | 0.0% | 0.0% |
| `/en/contact` | 153.5 KB | 0.0% | 0.0% |
| `/en/faq` | 153.4 KB | 0.0% | 0.0% |
| `/en/pricing` | 153.6 KB | 0.0% | 0.0% |
| `/en/products` | 153.5 KB | 0.0% | 0.0% |
| `/en/settings` | 153.8 KB | 0.0% | 0.0% |
| `/en/team` | 153.5 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 154.1 KB | 0.0% | 0.0% |
| `/fr/about` | 153.4 KB | 0.0% | 0.0% |
| `/fr/blog` | 153.5 KB | 0.0% | 0.0% |
| `/fr/careers` | 153.7 KB | 0.0% | 0.0% |
| `/fr/contact` | 153.5 KB | 0.0% | 0.0% |
| `/fr/faq` | 153.4 KB | 0.0% | 0.0% |
| `/fr/pricing` | 153.6 KB | 0.0% | 0.0% |
| `/fr/products` | 153.5 KB | 0.0% | 0.0% |
| `/fr/settings` | 153.8 KB | 0.0% | 0.0% |
| `/fr/team` | 153.5 KB | 0.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-scoped-static-next-intl-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 19.6 ms | 15.5 ms | 30.2 ms | 4.3 ms |
| `fr` | 16.3 ms | 14.6 ms | 20.7 ms | 3.9 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 18.2 ms | 17.0 ms | 6.1 ms |
| `fr` | 16.8 ms | 17.8 ms | 6.1 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 154.1 KB | 0.0% | 0.0% |
| `/en/about` | 153.4 KB | 0.0% | 0.0% |
| `/en/blog` | 153.5 KB | 0.0% | 0.0% |
| `/en/careers` | 153.7 KB | 0.0% | 0.0% |
| `/en/contact` | 153.5 KB | 0.0% | 0.0% |
| `/en/faq` | 153.4 KB | 0.0% | 0.0% |
| `/en/pricing` | 153.6 KB | 0.0% | 0.0% |
| `/en/products` | 153.5 KB | 0.0% | 0.0% |
| `/en/settings` | 153.8 KB | 0.0% | 0.0% |
| `/en/team` | 153.5 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 154.1 KB | 0.0% | 0.0% |
| `/fr/about` | 153.4 KB | 0.0% | 0.0% |
| `/fr/blog` | 153.5 KB | 0.0% | 0.0% |
| `/fr/careers` | 153.7 KB | 0.0% | 0.0% |
| `/fr/contact` | 153.5 KB | 0.0% | 0.0% |
| `/fr/faq` | 153.4 KB | 0.0% | 0.0% |
| `/fr/pricing` | 153.6 KB | 0.0% | 0.0% |
| `/fr/products` | 153.5 KB | 0.0% | 0.0% |
| `/fr/settings` | 153.8 KB | 0.0% | 0.0% |
| `/fr/team` | 153.5 KB | 0.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-scoped-dynamic-next-intl-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 19.8 ms | 15.4 ms | 30.5 ms | 4.2 ms |
| `fr` | 15.7 ms | 12.7 ms | 19.6 ms | 4.0 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 17.9 ms | 17.2 ms | 6.4 ms |
| `fr` | 16.3 ms | 16.4 ms | 5.9 ms |

</details>

---

## next-intlayer

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 9.8.3 | 5.1 KB | 15.0 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 141.4 KB | 0.0% | 0.0% | 7.3 KB | 11.1 ms | 4.2 ms | 12.7 ms (×1.09) | 6.1 ms |
| Dynamic | ✅ | 141.4 KB | 0.0% | 0.0% | 5.8 KB | 13.9 ms | 4.6 ms | 13.1 ms (×1.13) | 6.4 ms |
| Scoped Static | ↳ Static | 141.4 KB | 0.0% | 0.0% | 7.3 KB | 11.1 ms | 4.2 ms | 12.7 ms (×1.09) | 6.1 ms |
| Scoped Dynamic | ↳ Dynamic | 141.4 KB | 0.0% | 0.0% | 5.8 KB | 13.9 ms | 4.6 ms | 13.1 ms (×1.13) | 6.4 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 141.4 KB | 0.0% | 0.0% |
| `/en/about` | 141.4 KB | 0.0% | 0.0% |
| `/en/blog` | 141.4 KB | 0.0% | 0.0% |
| `/en/careers` | 141.4 KB | 0.0% | 0.0% |
| `/en/contact` | 141.4 KB | 0.0% | 0.0% |
| `/en/faq` | 141.4 KB | 0.0% | 0.0% |
| `/en/pricing` | 141.4 KB | 0.0% | 0.0% |
| `/en/products` | 141.4 KB | 0.0% | 0.0% |
| `/en/settings` | 141.4 KB | 0.0% | 0.0% |
| `/en/team` | 141.4 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 141.4 KB | 0.0% | 0.0% |
| `/fr/about` | 141.4 KB | 0.0% | 0.0% |
| `/fr/blog` | 141.4 KB | 0.0% | 0.0% |
| `/fr/careers` | 141.4 KB | 0.0% | 0.0% |
| `/fr/contact` | 141.4 KB | 0.0% | 0.0% |
| `/fr/faq` | 141.4 KB | 0.0% | 0.0% |
| `/fr/pricing` | 141.4 KB | 0.0% | 0.0% |
| `/fr/products` | 141.4 KB | 0.0% | 0.0% |
| `/fr/settings` | 141.4 KB | 0.0% | 0.0% |
| `/fr/team` | 141.4 KB | 0.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-static-next-intlayer-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 11.5 ms | 9.3 ms | 16.4 ms | 4.2 ms |
| `fr` | 10.7 ms | 8.6 ms | 17.4 ms | 4.2 ms |

</details>

<details>
<summary><strong>Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 13.6 ms | 7.4 ms | 2.7 ms |
| `fr` | 12.9 ms | 7.2 ms | 2.6 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 141.4 KB | 0.0% | 0.0% |
| `/en/about` | 141.4 KB | 0.0% | 0.0% |
| `/en/blog` | 141.4 KB | 0.0% | 0.0% |
| `/en/careers` | 141.4 KB | 0.0% | 0.0% |
| `/en/contact` | 141.4 KB | 0.0% | 0.0% |
| `/en/faq` | 141.4 KB | 0.0% | 0.0% |
| `/en/pricing` | 141.4 KB | 0.0% | 0.0% |
| `/en/products` | 141.4 KB | 0.0% | 0.0% |
| `/en/settings` | 141.4 KB | 0.0% | 0.0% |
| `/en/team` | 141.4 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 141.4 KB | 0.0% | 0.0% |
| `/fr/about` | 141.4 KB | 0.0% | 0.0% |
| `/fr/blog` | 141.4 KB | 0.0% | 0.0% |
| `/fr/careers` | 141.4 KB | 0.0% | 0.0% |
| `/fr/contact` | 141.4 KB | 0.0% | 0.0% |
| `/fr/faq` | 141.4 KB | 0.0% | 0.0% |
| `/fr/pricing` | 141.4 KB | 0.0% | 0.0% |
| `/fr/products` | 141.4 KB | 0.0% | 0.0% |
| `/fr/settings` | 141.4 KB | 0.0% | 0.0% |
| `/fr/team` | 141.4 KB | 0.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-dynamic-next-intlayer-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 15.9 ms | 9.8 ms | 27.0 ms | 4.7 ms |
| `fr` | 11.8 ms | 9.1 ms | 21.7 ms | 4.5 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 13.9 ms | 7.3 ms | 2.6 ms |
| `fr` | 16.1 ms | 8.0 ms | 2.9 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 141.4 KB | 0.0% | 0.0% |
| `/en/about` | 141.4 KB | 0.0% | 0.0% |
| `/en/blog` | 141.4 KB | 0.0% | 0.0% |
| `/en/careers` | 141.4 KB | 0.0% | 0.0% |
| `/en/contact` | 141.4 KB | 0.0% | 0.0% |
| `/en/faq` | 141.4 KB | 0.0% | 0.0% |
| `/en/pricing` | 141.4 KB | 0.0% | 0.0% |
| `/en/products` | 141.4 KB | 0.0% | 0.0% |
| `/en/settings` | 141.4 KB | 0.0% | 0.0% |
| `/en/team` | 141.4 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 141.4 KB | 0.0% | 0.0% |
| `/fr/about` | 141.4 KB | 0.0% | 0.0% |
| `/fr/blog` | 141.4 KB | 0.0% | 0.0% |
| `/fr/careers` | 141.4 KB | 0.0% | 0.0% |
| `/fr/contact` | 141.4 KB | 0.0% | 0.0% |
| `/fr/faq` | 141.4 KB | 0.0% | 0.0% |
| `/fr/pricing` | 141.4 KB | 0.0% | 0.0% |
| `/fr/products` | 141.4 KB | 0.0% | 0.0% |
| `/fr/settings` | 141.4 KB | 0.0% | 0.0% |
| `/fr/team` | 141.4 KB | 0.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-static-next-intlayer-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 11.5 ms | 9.3 ms | 16.4 ms | 4.2 ms |
| `fr` | 10.7 ms | 8.6 ms | 17.4 ms | 4.2 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 13.6 ms | 7.4 ms | 2.7 ms |
| `fr` | 12.9 ms | 7.2 ms | 2.6 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 141.4 KB | 0.0% | 0.0% |
| `/en/about` | 141.4 KB | 0.0% | 0.0% |
| `/en/blog` | 141.4 KB | 0.0% | 0.0% |
| `/en/careers` | 141.4 KB | 0.0% | 0.0% |
| `/en/contact` | 141.4 KB | 0.0% | 0.0% |
| `/en/faq` | 141.4 KB | 0.0% | 0.0% |
| `/en/pricing` | 141.4 KB | 0.0% | 0.0% |
| `/en/products` | 141.4 KB | 0.0% | 0.0% |
| `/en/settings` | 141.4 KB | 0.0% | 0.0% |
| `/en/team` | 141.4 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 141.4 KB | 0.0% | 0.0% |
| `/fr/about` | 141.4 KB | 0.0% | 0.0% |
| `/fr/blog` | 141.4 KB | 0.0% | 0.0% |
| `/fr/careers` | 141.4 KB | 0.0% | 0.0% |
| `/fr/contact` | 141.4 KB | 0.0% | 0.0% |
| `/fr/faq` | 141.4 KB | 0.0% | 0.0% |
| `/fr/pricing` | 141.4 KB | 0.0% | 0.0% |
| `/fr/products` | 141.4 KB | 0.0% | 0.0% |
| `/fr/settings` | 141.4 KB | 0.0% | 0.0% |
| `/fr/team` | 141.4 KB | 0.0% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-dynamic-next-intlayer-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 15.9 ms | 9.8 ms | 27.0 ms | 4.7 ms |
| `fr` | 11.8 ms | 9.1 ms | 21.7 ms | 4.5 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 13.9 ms | 7.3 ms | 2.6 ms |
| `fr` | 16.1 ms | 8.0 ms | 2.9 ms |

</details>

---

## next-translate

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 3.2.0 | 3.2 KB | 9.2 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 143.1 KB | 0.0% | 89.8% | 69.1 KB | 17.4 ms | 4.4 ms | 17.8 ms | 15.5 ms |
| Dynamic | ✅ | 143.2 KB | 0.0% | 89.8% | 11.2 KB | 16.2 ms | 4.2 ms | 19.0 ms | 15.5 ms |
| Scoped Static | ✅ | 143.1 KB | 0.0% | 89.8% | 68.7 KB | 18.4 ms | 4.5 ms | 17.6 ms | 15.2 ms |
| Scoped Dynamic | ✅ | 143.1 KB | 0.0% | 58.7% | 12.3 KB | 18.1 ms | 4.5 ms | 18.9 ms | 17.1 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 143.7 KB | 0.0% | 82.4% |
| `/en/about` | 142.9 KB | 0.0% | 88.2% |
| `/en/blog` | 143.1 KB | 0.0% | 84.7% |
| `/en/careers` | 143.2 KB | 0.0% | 87.1% |
| `/en/contact` | 143.0 KB | 0.0% | 97.7% |
| `/en/faq` | 143.0 KB | 0.0% | 88.2% |
| `/en/pricing` | 143.2 KB | 0.0% | 95.3% |
| `/en/products` | 143.0 KB | 0.0% | 90.6% |
| `/en/settings` | 143.4 KB | 0.0% | 94.2% |
| `/en/team` | 143.0 KB | 0.0% | 89.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 143.7 KB | 0.0% | 84.2% |
| `/fr/about` | 142.9 KB | 0.0% | 86.1% |
| `/fr/blog` | 143.1 KB | 0.0% | 87.1% |
| `/fr/careers` | 143.2 KB | 0.0% | 87.1% |
| `/fr/contact` | 143.0 KB | 0.0% | 98.0% |
| `/fr/faq` | 143.0 KB | 0.0% | 91.1% |
| `/fr/pricing` | 143.2 KB | 0.0% | 91.1% |
| `/fr/products` | 143.0 KB | 0.0% | 90.1% |
| `/fr/settings` | 143.4 KB | 0.0% | 93.1% |
| `/fr/team` | 143.0 KB | 0.0% | 90.1% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-static-next-translate-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 19.4 ms | 14.7 ms | 29.7 ms | 4.7 ms |
| `fr` | 15.4 ms | 13.8 ms | 19.8 ms | 4.2 ms |

</details>

<details>
<summary><strong>Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 19.2 ms | 15.3 ms | 6.1 ms |
| `fr` | 16.4 ms | 15.6 ms | 6.2 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 143.7 KB | 0.0% | 82.4% |
| `/en/about` | 142.9 KB | 0.0% | 88.2% |
| `/en/blog` | 143.1 KB | 0.0% | 84.7% |
| `/en/careers` | 143.2 KB | 0.0% | 87.1% |
| `/en/contact` | 143.0 KB | 0.0% | 97.7% |
| `/en/faq` | 143.0 KB | 0.0% | 88.2% |
| `/en/pricing` | 143.2 KB | 0.0% | 95.3% |
| `/en/products` | 143.0 KB | 0.0% | 90.6% |
| `/en/settings` | 143.4 KB | 0.0% | 94.2% |
| `/en/team` | 143.0 KB | 0.0% | 89.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 143.7 KB | 0.0% | 84.2% |
| `/fr/about` | 142.9 KB | 0.0% | 86.1% |
| `/fr/blog` | 143.1 KB | 0.0% | 87.1% |
| `/fr/careers` | 143.2 KB | 0.0% | 87.1% |
| `/fr/contact` | 143.0 KB | 0.0% | 98.0% |
| `/fr/faq` | 143.0 KB | 0.0% | 91.1% |
| `/fr/pricing` | 143.2 KB | 0.0% | 91.1% |
| `/fr/products` | 143.0 KB | 0.0% | 90.1% |
| `/fr/settings` | 143.4 KB | 0.0% | 93.1% |
| `/fr/team` | 143.0 KB | 0.0% | 90.1% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-dynamic-next-translate-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 18.0 ms | 14.2 ms | 24.4 ms | 4.2 ms |
| `fr` | 14.4 ms | 10.5 ms | 17.7 ms | 4.2 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 21.0 ms | 15.5 ms | 6.2 ms |
| `fr` | 17.0 ms | 15.6 ms | 6.3 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 143.7 KB | 0.0% | 82.4% |
| `/en/about` | 142.9 KB | 0.0% | 88.2% |
| `/en/blog` | 143.1 KB | 0.0% | 84.7% |
| `/en/careers` | 143.2 KB | 0.0% | 87.1% |
| `/en/contact` | 143.0 KB | 0.0% | 97.7% |
| `/en/faq` | 143.0 KB | 0.0% | 88.2% |
| `/en/pricing` | 143.2 KB | 0.0% | 95.3% |
| `/en/products` | 143.0 KB | 0.0% | 90.6% |
| `/en/settings` | 143.4 KB | 0.0% | 94.2% |
| `/en/team` | 143.0 KB | 0.0% | 89.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 143.7 KB | 0.0% | 84.2% |
| `/fr/about` | 142.9 KB | 0.0% | 86.1% |
| `/fr/blog` | 143.1 KB | 0.0% | 87.1% |
| `/fr/careers` | 143.2 KB | 0.0% | 87.1% |
| `/fr/contact` | 143.0 KB | 0.0% | 98.0% |
| `/fr/faq` | 143.0 KB | 0.0% | 91.1% |
| `/fr/pricing` | 143.2 KB | 0.0% | 91.1% |
| `/fr/products` | 143.0 KB | 0.0% | 90.1% |
| `/fr/settings` | 143.4 KB | 0.0% | 93.1% |
| `/fr/team` | 143.0 KB | 0.0% | 90.1% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-scoped-static-next-translate-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 21.4 ms | 16.7 ms | 33.6 ms | 4.8 ms |
| `fr` | 15.5 ms | 14.0 ms | 19.9 ms | 4.2 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 18.9 ms | 15.2 ms | 6.0 ms |
| `fr` | 16.3 ms | 15.3 ms | 5.9 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 143.7 KB | 0.0% | 0.0% |
| `/en/about` | 142.9 KB | 0.0% | 60.0% |
| `/en/blog` | 143.0 KB | 0.0% | 53.6% |
| `/en/careers` | 143.2 KB | 0.0% | 57.7% |
| `/en/contact` | 143.0 KB | 0.0% | 88.2% |
| `/en/faq` | 142.9 KB | 0.0% | 60.0% |
| `/en/pricing` | 143.1 KB | 0.0% | 78.9% |
| `/en/products` | 143.0 KB | 0.0% | 65.2% |
| `/en/settings` | 143.4 KB | 0.0% | 75.0% |
| `/en/team` | 143.0 KB | 0.0% | 62.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 143.7 KB | 0.0% | 0.0% |
| `/fr/about` | 142.9 KB | 0.0% | 53.3% |
| `/fr/blog` | 143.0 KB | 0.0% | 55.2% |
| `/fr/careers` | 143.2 KB | 0.0% | 55.2% |
| `/fr/contact` | 143.0 KB | 0.0% | 88.9% |
| `/fr/faq` | 142.9 KB | 0.0% | 64.0% |
| `/fr/pricing` | 143.1 KB | 0.0% | 64.0% |
| `/fr/products` | 143.0 KB | 0.0% | 61.5% |
| `/fr/settings` | 143.4 KB | 0.0% | 69.6% |
| `/fr/team` | 143.0 KB | 0.0% | 61.5% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-scoped-dynamic-next-translate-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 19.2 ms | 15.6 ms | 25.7 ms | 4.3 ms |
| `fr` | 17.0 ms | 15.4 ms | 20.6 ms | 4.6 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 20.5 ms | 16.3 ms | 6.5 ms |
| `fr` | 17.3 ms | 18.0 ms | 6.3 ms |

</details>

---

## paraglide-next

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 2.15.1 | 2.2 KB | 5.8 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 155.5 KB | 50.0% | 0.0% | 5.9 KB | 13.7 ms | 4.8 ms | 18.0 ms | 21.6 ms |
| Dynamic | ↳ Static | 155.5 KB | 50.0% | 0.0% | 5.9 KB | 13.7 ms | 4.8 ms | 18.0 ms | 21.6 ms |
| Scoped Static | ↳ Static | 155.5 KB | 50.0% | 0.0% | 5.9 KB | 13.7 ms | 4.8 ms | 18.0 ms | 21.6 ms |
| Scoped Dynamic | ↳ Static | 155.5 KB | 50.0% | 0.0% | 5.9 KB | 13.7 ms | 4.8 ms | 18.0 ms | 21.6 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 165.6 KB | 50.0% | 0.0% |
| `/en/about` | 159.2 KB | 57.1% | 0.0% |
| `/en/blog` | 154.9 KB | 50.0% | 0.0% |
| `/en/careers` | 154.8 KB | 53.6% | 0.0% |
| `/en/contact` | 150.5 KB | 55.6% | 0.0% |
| `/en/faq` | 158.8 KB | 48.0% | 0.0% |
| `/en/pricing` | 152.4 KB | 63.2% | 0.0% |
| `/en/products` | 153.5 KB | 54.2% | 0.0% |
| `/en/settings` | 151.9 KB | 52.6% | 0.0% |
| `/en/team` | 153.4 KB | 51.9% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 165.6 KB | 50.0% | 0.0% |
| `/fr/about` | 159.2 KB | 42.9% | 0.0% |
| `/fr/blog` | 154.9 KB | 50.0% | 0.0% |
| `/fr/careers` | 154.8 KB | 46.4% | 0.0% |
| `/fr/contact` | 150.5 KB | 44.4% | 0.0% |
| `/fr/faq` | 158.8 KB | 52.0% | 0.0% |
| `/fr/pricing` | 152.4 KB | 36.8% | 0.0% |
| `/fr/products` | 153.5 KB | 45.8% | 0.0% |
| `/fr/settings` | 151.9 KB | 47.4% | 0.0% |
| `/fr/team` | 153.4 KB | 48.1% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-static-paraglide-next-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 15.5 ms | 10.8 ms | 27.7 ms | 4.9 ms |
| `fr` | 11.8 ms | 9.9 ms | 15.0 ms | 4.7 ms |

</details>

<details>
<summary><strong>Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 18.2 ms | 21.9 ms | 6.5 ms |
| `fr` | 17.8 ms | 21.4 ms | 6.5 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 165.6 KB | 50.0% | 0.0% |
| `/en/about` | 159.2 KB | 57.1% | 0.0% |
| `/en/blog` | 154.9 KB | 50.0% | 0.0% |
| `/en/careers` | 154.8 KB | 53.6% | 0.0% |
| `/en/contact` | 150.5 KB | 55.6% | 0.0% |
| `/en/faq` | 158.8 KB | 48.0% | 0.0% |
| `/en/pricing` | 152.4 KB | 63.2% | 0.0% |
| `/en/products` | 153.5 KB | 54.2% | 0.0% |
| `/en/settings` | 151.9 KB | 52.6% | 0.0% |
| `/en/team` | 153.4 KB | 51.9% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 165.6 KB | 50.0% | 0.0% |
| `/fr/about` | 159.2 KB | 42.9% | 0.0% |
| `/fr/blog` | 154.9 KB | 50.0% | 0.0% |
| `/fr/careers` | 154.8 KB | 46.4% | 0.0% |
| `/fr/contact` | 150.5 KB | 44.4% | 0.0% |
| `/fr/faq` | 158.8 KB | 52.0% | 0.0% |
| `/fr/pricing` | 152.4 KB | 36.8% | 0.0% |
| `/fr/products` | 153.5 KB | 45.8% | 0.0% |
| `/fr/settings` | 151.9 KB | 47.4% | 0.0% |
| `/fr/team` | 153.4 KB | 48.1% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-static-paraglide-next-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 15.5 ms | 10.8 ms | 27.7 ms | 4.9 ms |
| `fr` | 11.8 ms | 9.9 ms | 15.0 ms | 4.7 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 18.2 ms | 21.9 ms | 6.5 ms |
| `fr` | 17.8 ms | 21.4 ms | 6.5 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 165.6 KB | 50.0% | 0.0% |
| `/en/about` | 159.2 KB | 57.1% | 0.0% |
| `/en/blog` | 154.9 KB | 50.0% | 0.0% |
| `/en/careers` | 154.8 KB | 53.6% | 0.0% |
| `/en/contact` | 150.5 KB | 55.6% | 0.0% |
| `/en/faq` | 158.8 KB | 48.0% | 0.0% |
| `/en/pricing` | 152.4 KB | 63.2% | 0.0% |
| `/en/products` | 153.5 KB | 54.2% | 0.0% |
| `/en/settings` | 151.9 KB | 52.6% | 0.0% |
| `/en/team` | 153.4 KB | 51.9% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 165.6 KB | 50.0% | 0.0% |
| `/fr/about` | 159.2 KB | 42.9% | 0.0% |
| `/fr/blog` | 154.9 KB | 50.0% | 0.0% |
| `/fr/careers` | 154.8 KB | 46.4% | 0.0% |
| `/fr/contact` | 150.5 KB | 44.4% | 0.0% |
| `/fr/faq` | 158.8 KB | 52.0% | 0.0% |
| `/fr/pricing` | 152.4 KB | 36.8% | 0.0% |
| `/fr/products` | 153.5 KB | 45.8% | 0.0% |
| `/fr/settings` | 151.9 KB | 47.4% | 0.0% |
| `/fr/team` | 153.4 KB | 48.1% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-static-paraglide-next-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 15.5 ms | 10.8 ms | 27.7 ms | 4.9 ms |
| `fr` | 11.8 ms | 9.9 ms | 15.0 ms | 4.7 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 18.2 ms | 21.9 ms | 6.5 ms |
| `fr` | 17.8 ms | 21.4 ms | 6.5 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 165.6 KB | 50.0% | 0.0% |
| `/en/about` | 159.2 KB | 57.1% | 0.0% |
| `/en/blog` | 154.9 KB | 50.0% | 0.0% |
| `/en/careers` | 154.8 KB | 53.6% | 0.0% |
| `/en/contact` | 150.5 KB | 55.6% | 0.0% |
| `/en/faq` | 158.8 KB | 48.0% | 0.0% |
| `/en/pricing` | 152.4 KB | 63.2% | 0.0% |
| `/en/products` | 153.5 KB | 54.2% | 0.0% |
| `/en/settings` | 151.9 KB | 52.6% | 0.0% |
| `/en/team` | 153.4 KB | 51.9% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 165.6 KB | 50.0% | 0.0% |
| `/fr/about` | 159.2 KB | 42.9% | 0.0% |
| `/fr/blog` | 154.9 KB | 50.0% | 0.0% |
| `/fr/careers` | 154.8 KB | 46.4% | 0.0% |
| `/fr/contact` | 150.5 KB | 44.4% | 0.0% |
| `/fr/faq` | 158.8 KB | 52.0% | 0.0% |
| `/fr/pricing` | 152.4 KB | 36.8% | 0.0% |
| `/fr/products` | 153.5 KB | 45.8% | 0.0% |
| `/fr/settings` | 151.9 KB | 47.4% | 0.0% |
| `/fr/team` | 153.4 KB | 48.1% | 0.0% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-static-paraglide-next-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 15.5 ms | 10.8 ms | 27.7 ms | 4.9 ms |
| `fr` | 11.8 ms | 9.9 ms | 15.0 ms | 4.7 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 18.2 ms | 21.9 ms | 6.5 ms |
| `fr` | 17.8 ms | 21.4 ms | 6.5 ms |

</details>

---

## tolgee

| Version | Lib size (gz) | Lib size (min) |
| :--- | ---: | ---: |
| 7.2.0 | 14.3 KB | 45.3 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 278.6 KB | 50.0% | 90.0% | 141.2 KB | 15.8 ms | 3.9 ms | 16.7 ms | 23.1 ms |
| Dynamic | ✅ | 161.1 KB | 0.0% | 90.0% | 26.1 KB | 17.1 ms | 4.3 ms | 14.2 ms | 15.6 ms |
| Scoped Static | ✅ | 270.2 KB | 34.7% | 90.0% | 133.0 KB | 13.7 ms | 4.8 ms | 19.1 ms | 18.5 ms |
| Scoped Dynamic | ✅ | 159.2 KB | 0.0% | 7.1% | 32.1 KB | 13.2 ms | 3.5 ms | 16.1 ms | 15.2 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 279.1 KB | 54.1% | 81.6% |
| `/en/about` | 278.4 KB | 54.1% | 88.5% |
| `/en/blog` | 278.5 KB | 54.1% | 85.1% |
| `/en/careers` | 278.7 KB | 54.1% | 87.4% |
| `/en/contact` | 278.5 KB | 54.1% | 98.9% |
| `/en/faq` | 278.4 KB | 54.1% | 88.5% |
| `/en/pricing` | 278.6 KB | 54.1% | 96.6% |
| `/en/products` | 278.5 KB | 54.1% | 90.8% |
| `/en/settings` | 278.8 KB | 54.1% | 94.3% |
| `/en/team` | 278.5 KB | 54.1% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 279.1 KB | 45.9% | 84.5% |
| `/fr/about` | 278.4 KB | 45.9% | 86.4% |
| `/fr/blog` | 278.5 KB | 45.9% | 87.4% |
| `/fr/careers` | 278.7 KB | 45.9% | 87.4% |
| `/fr/contact` | 278.5 KB | 45.9% | 98.1% |
| `/fr/faq` | 278.4 KB | 45.9% | 91.3% |
| `/fr/pricing` | 278.6 KB | 45.9% | 92.2% |
| `/fr/products` | 278.5 KB | 45.9% | 90.3% |
| `/fr/settings` | 278.8 KB | 45.9% | 93.2% |
| `/fr/team` | 278.5 KB | 45.9% | 89.3% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-static-tolgee-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 17.1 ms | 13.9 ms | 30.5 ms | 4.0 ms |
| `fr` | 16.8 ms | 13.7 ms | 28.2 ms | 3.9 ms |

</details>

<details>
<summary><strong>Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 17.4 ms | 23.6 ms | 8.9 ms |
| `fr` | 16.0 ms | 22.7 ms | 8.7 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 161.7 KB | 0.0% | 82.4% |
| `/en/about` | 160.9 KB | 0.0% | 88.2% |
| `/en/blog` | 161.1 KB | 0.0% | 84.7% |
| `/en/careers` | 161.2 KB | 0.0% | 87.1% |
| `/en/contact` | 161.0 KB | 0.0% | 98.8% |
| `/en/faq` | 161.0 KB | 0.0% | 88.2% |
| `/en/pricing` | 161.2 KB | 0.0% | 96.5% |
| `/en/products` | 161.0 KB | 0.0% | 90.6% |
| `/en/settings` | 161.4 KB | 0.0% | 94.1% |
| `/en/team` | 161.0 KB | 0.0% | 89.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 161.7 KB | 0.0% | 84.3% |
| `/fr/about` | 160.9 KB | 0.0% | 86.3% |
| `/fr/blog` | 161.1 KB | 0.0% | 87.3% |
| `/fr/careers` | 161.2 KB | 0.0% | 87.3% |
| `/fr/contact` | 161.0 KB | 0.0% | 98.0% |
| `/fr/faq` | 161.0 KB | 0.0% | 91.2% |
| `/fr/pricing` | 161.2 KB | 0.0% | 92.2% |
| `/fr/products` | 161.0 KB | 0.0% | 90.2% |
| `/fr/settings` | 161.4 KB | 0.0% | 93.1% |
| `/fr/team` | 161.0 KB | 0.0% | 90.2% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-dynamic-tolgee-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 19.0 ms | 13.5 ms | 32.6 ms | 4.2 ms |
| `fr` | 15.3 ms | 12.8 ms | 22.3 ms | 4.4 ms |

</details>

<details>
<summary><strong>Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 14.9 ms | 17.7 ms | 9.4 ms |
| `fr` | 13.5 ms | 13.5 ms | 6.6 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 270.8 KB | 23.3% | 81.6% |
| `/en/about` | 270.0 KB | 23.3% | 88.5% |
| `/en/blog` | 270.0 KB | 23.3% | 85.1% |
| `/en/careers` | 270.2 KB | 23.3% | 87.4% |
| `/en/contact` | 270.0 KB | 23.3% | 98.9% |
| `/en/faq` | 270.0 KB | 23.3% | 88.5% |
| `/en/pricing` | 270.2 KB | 23.3% | 96.6% |
| `/en/products` | 270.0 KB | 23.3% | 90.8% |
| `/en/settings` | 270.4 KB | 23.3% | 94.3% |
| `/en/team` | 270.0 KB | 23.3% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 270.8 KB | 46.1% | 84.3% |
| `/fr/about` | 270.0 KB | 46.1% | 86.3% |
| `/fr/blog` | 270.0 KB | 46.1% | 87.3% |
| `/fr/careers` | 270.2 KB | 46.1% | 87.3% |
| `/fr/contact` | 270.0 KB | 46.1% | 98.0% |
| `/fr/faq` | 270.0 KB | 46.1% | 91.2% |
| `/fr/pricing` | 270.2 KB | 46.1% | 92.2% |
| `/fr/products` | 270.0 KB | 46.1% | 90.2% |
| `/fr/settings` | 270.4 KB | 46.1% | 93.1% |
| `/fr/team` | 270.0 KB | 46.1% | 90.2% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-scoped-static-tolgee-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 15.4 ms | 10.7 ms | 27.9 ms | 5.0 ms |
| `fr` | 12.0 ms | 10.6 ms | 15.6 ms | 4.6 ms |

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 19.3 ms | 20.1 ms | 11.0 ms |
| `fr` | 18.9 ms | 17.0 ms | 8.3 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 159.9 KB | 0.0% | 0.0% |
| `/en/about` | 159.1 KB | 0.0% | 0.0% |
| `/en/blog` | 159.1 KB | 0.0% | 0.0% |
| `/en/careers` | 159.3 KB | 0.0% | 0.0% |
| `/en/contact` | 159.1 KB | 0.0% | 0.0% |
| `/en/faq` | 159.0 KB | 0.0% | 0.0% |
| `/en/pricing` | 159.2 KB | 0.0% | 0.0% |
| `/en/products` | 159.1 KB | 0.0% | 11.1% |
| `/en/settings` | 159.5 KB | 0.0% | 0.0% |
| `/en/team` | 159.1 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 159.9 KB | 0.0% | 5.9% |
| `/fr/about` | 159.1 KB | 0.0% | 6.7% |
| `/fr/blog` | 159.1 KB | 0.0% | 7.1% |
| `/fr/careers` | 159.3 KB | 0.0% | 7.1% |
| `/fr/contact` | 159.1 KB | 0.0% | 33.3% |
| `/fr/faq` | 159.0 KB | 0.0% | 10.0% |
| `/fr/pricing` | 159.2 KB | 0.0% | 11.1% |
| `/fr/products` | 159.1 KB | 0.0% | 41.2% |
| `/fr/settings` | 159.5 KB | 0.0% | 0.0% |
| `/fr/team` | 159.1 KB | 0.0% | 9.1% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-scoped-dynamic-tolgee-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale reactivity</summary>

| Locale | E2E avg | E2E min | E2E max | Profiler avg |
| :---: | ---: | ---: | ---: | ---: |
| `en` | 13.0 ms | 10.0 ms | 30.2 ms | 3.7 ms |
| `fr` | 19.3 ms | 11.6 ms | 58.5 ms | 3.9 ms |

</details>

<details>
<summary><strong>Scoped Dynamic</strong> — per-locale rendering</summary>

| Locale | Page load | Hydration | React mount |
| :---: | ---: | ---: | ---: |
| `en` | 16.3 ms | 16.8 ms | 9.4 ms |
| `fr` | 15.9 ms | 13.6 ms | 6.8 ms |

</details>

---

## Coverage

| Metric | Count |
| :--- | :--- |
| Total libraries | 14 |
| Total app entries | 39 |
| With lib size data | 14 |
| With page bundle data | 56 |
| With component data | 56 |
| With reactivity data | 55 |
| With rendering data | 55 |
