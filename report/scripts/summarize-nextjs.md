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
| 9.10.0 | 11.7 KB | 37.6 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 226.1 KB | 50.0% | 90.0% | 88.0 KB | 14.0 ms | 3.7 ms | 15.9 ms | 11.1 ms |
| Dynamic | ✅ | 226.1 KB | 50.0% | 90.0% | 12.5 KB | 15.5 ms | 4.0 ms | 16.9 ms | 11.8 ms |
| Scoped Static | ↳ Static | 226.1 KB | 50.0% | 90.0% | 88.0 KB | 14.0 ms | 3.7 ms | 15.9 ms | 11.1 ms |
| Scoped Dynamic | ↳ Dynamic | 226.1 KB | 50.0% | 90.0% | 12.5 KB | 15.5 ms | 4.0 ms | 16.9 ms | 11.8 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 227.5 KB | 54.4% | 80.0% |
| `/en/about` | 226.1 KB | 54.4% | 87.5% |
| `/en/blog` | 225.7 KB | 54.4% | 83.8% |
| `/en/careers` | 225.9 KB | 54.4% | 95.0% |
| `/en/contact` | 225.6 KB | 54.4% | 98.8% |
| `/en/faq` | 226.4 KB | 54.4% | 87.5% |
| `/en/pricing` | 226.0 KB | 54.4% | 95.0% |
| `/en/products` | 225.9 KB | 54.4% | 90.0% |
| `/en/settings` | 226.1 KB | 54.4% | 95.0% |
| `/en/team` | 226.0 KB | 54.4% | 87.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 227.5 KB | 45.6% | 83.3% |
| `/fr/about` | 226.1 KB | 45.6% | 85.4% |
| `/fr/blog` | 225.7 KB | 45.6% | 86.5% |
| `/fr/careers` | 225.9 KB | 45.6% | 93.8% |
| `/fr/contact` | 225.6 KB | 45.6% | 97.9% |
| `/fr/faq` | 226.4 KB | 45.6% | 90.6% |
| `/fr/pricing` | 226.0 KB | 45.6% | 90.6% |
| `/fr/products` | 225.9 KB | 45.6% | 89.6% |
| `/fr/settings` | 226.1 KB | 45.6% | 93.8% |
| `/fr/team` | 226.0 KB | 45.6% | 88.5% |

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
| `/en/` | 227.4 KB | 54.4% | 80.0% |
| `/en/about` | 226.1 KB | 54.4% | 87.5% |
| `/en/blog` | 225.7 KB | 54.4% | 83.8% |
| `/en/careers` | 225.9 KB | 54.4% | 95.0% |
| `/en/contact` | 225.6 KB | 54.4% | 98.8% |
| `/en/faq` | 226.4 KB | 54.4% | 87.5% |
| `/en/pricing` | 226.0 KB | 54.4% | 95.0% |
| `/en/products` | 225.9 KB | 54.4% | 90.0% |
| `/en/settings` | 226.1 KB | 54.4% | 95.0% |
| `/en/team` | 226.0 KB | 54.4% | 87.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 227.4 KB | 45.6% | 83.3% |
| `/fr/about` | 226.1 KB | 45.6% | 85.4% |
| `/fr/blog` | 225.7 KB | 45.6% | 86.5% |
| `/fr/careers` | 225.9 KB | 45.6% | 93.8% |
| `/fr/contact` | 225.6 KB | 45.6% | 97.9% |
| `/fr/faq` | 226.4 KB | 45.6% | 90.6% |
| `/fr/pricing` | 226.0 KB | 45.6% | 90.6% |
| `/fr/products` | 225.9 KB | 45.6% | 89.6% |
| `/fr/settings` | 226.1 KB | 45.6% | 93.8% |
| `/fr/team` | 226.0 KB | 45.6% | 88.5% |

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
| `/en/` | 227.5 KB | 54.4% | 80.0% |
| `/en/about` | 226.1 KB | 54.4% | 87.5% |
| `/en/blog` | 225.7 KB | 54.4% | 83.8% |
| `/en/careers` | 225.9 KB | 54.4% | 95.0% |
| `/en/contact` | 225.6 KB | 54.4% | 98.8% |
| `/en/faq` | 226.4 KB | 54.4% | 87.5% |
| `/en/pricing` | 226.0 KB | 54.4% | 95.0% |
| `/en/products` | 225.9 KB | 54.4% | 90.0% |
| `/en/settings` | 226.1 KB | 54.4% | 95.0% |
| `/en/team` | 226.0 KB | 54.4% | 87.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 227.5 KB | 45.6% | 83.3% |
| `/fr/about` | 226.1 KB | 45.6% | 85.4% |
| `/fr/blog` | 225.7 KB | 45.6% | 86.5% |
| `/fr/careers` | 225.9 KB | 45.6% | 93.8% |
| `/fr/contact` | 225.6 KB | 45.6% | 97.9% |
| `/fr/faq` | 226.4 KB | 45.6% | 90.6% |
| `/fr/pricing` | 226.0 KB | 45.6% | 90.6% |
| `/fr/products` | 225.9 KB | 45.6% | 89.6% |
| `/fr/settings` | 226.1 KB | 45.6% | 93.8% |
| `/fr/team` | 226.0 KB | 45.6% | 88.5% |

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
| `/en/` | 227.4 KB | 54.4% | 80.0% |
| `/en/about` | 226.1 KB | 54.4% | 87.5% |
| `/en/blog` | 225.7 KB | 54.4% | 83.8% |
| `/en/careers` | 225.9 KB | 54.4% | 95.0% |
| `/en/contact` | 225.6 KB | 54.4% | 98.8% |
| `/en/faq` | 226.4 KB | 54.4% | 87.5% |
| `/en/pricing` | 226.0 KB | 54.4% | 95.0% |
| `/en/products` | 225.9 KB | 54.4% | 90.0% |
| `/en/settings` | 226.1 KB | 54.4% | 95.0% |
| `/en/team` | 226.0 KB | 54.4% | 87.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 227.4 KB | 45.6% | 83.3% |
| `/fr/about` | 226.1 KB | 45.6% | 85.4% |
| `/fr/blog` | 225.7 KB | 45.6% | 86.5% |
| `/fr/careers` | 225.9 KB | 45.6% | 93.8% |
| `/fr/contact` | 225.6 KB | 45.6% | 97.9% |
| `/fr/faq` | 226.4 KB | 45.6% | 90.6% |
| `/fr/pricing` | 226.0 KB | 45.6% | 90.6% |
| `/fr/products` | 225.9 KB | 45.6% | 89.6% |
| `/fr/settings` | 226.1 KB | 45.6% | 93.8% |
| `/fr/team` | 226.0 KB | 45.6% | 88.5% |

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
| 9.10.0 | 10.9 KB | 32.2 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 219.7 KB | 50.0% | 89.8% | 77.6 KB | 17.1 ms | 3.8 ms | 15.1 ms | 22.8 ms |
| Dynamic | ✅ | 219.7 KB | 50.0% | 89.8% | 11.3 KB | 16.8 ms | 4.0 ms | 15.6 ms | 21.3 ms |
| Scoped Static | ↳ Static | 219.7 KB | 50.0% | 89.8% | 77.6 KB | 17.1 ms | 3.8 ms | 15.1 ms | 22.8 ms |
| Scoped Dynamic | ↳ Dynamic | 219.7 KB | 50.0% | 89.8% | 11.3 KB | 16.8 ms | 4.0 ms | 15.6 ms | 21.3 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 220.2 KB | 53.8% | 81.6% |
| `/en/about` | 219.5 KB | 53.8% | 88.5% |
| `/en/blog` | 219.6 KB | 53.8% | 85.1% |
| `/en/careers` | 219.8 KB | 53.8% | 87.4% |
| `/en/contact` | 219.6 KB | 53.8% | 97.7% |
| `/en/faq` | 219.5 KB | 53.8% | 88.5% |
| `/en/pricing` | 219.7 KB | 53.8% | 95.4% |
| `/en/products` | 219.5 KB | 53.8% | 90.8% |
| `/en/settings` | 219.9 KB | 53.8% | 94.3% |
| `/en/team` | 219.6 KB | 53.8% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 220.2 KB | 46.2% | 84.3% |
| `/fr/about` | 219.5 KB | 46.2% | 86.3% |
| `/fr/blog` | 219.6 KB | 46.2% | 87.3% |
| `/fr/careers` | 219.8 KB | 46.2% | 87.3% |
| `/fr/contact` | 219.6 KB | 46.2% | 98.1% |
| `/fr/faq` | 219.5 KB | 46.2% | 91.2% |
| `/fr/pricing` | 219.7 KB | 46.2% | 91.2% |
| `/fr/products` | 219.5 KB | 46.2% | 90.2% |
| `/fr/settings` | 219.9 KB | 46.2% | 93.2% |
| `/fr/team` | 219.6 KB | 46.2% | 89.2% |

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
| `/en/` | 220.2 KB | 53.8% | 81.6% |
| `/en/about` | 219.5 KB | 53.8% | 88.5% |
| `/en/blog` | 219.6 KB | 53.8% | 85.1% |
| `/en/careers` | 219.8 KB | 53.8% | 87.4% |
| `/en/contact` | 219.6 KB | 53.8% | 97.7% |
| `/en/faq` | 219.5 KB | 53.8% | 88.5% |
| `/en/pricing` | 219.7 KB | 53.8% | 95.4% |
| `/en/products` | 219.5 KB | 53.8% | 90.8% |
| `/en/settings` | 219.9 KB | 53.8% | 94.3% |
| `/en/team` | 219.6 KB | 53.8% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 220.2 KB | 46.2% | 84.3% |
| `/fr/about` | 219.5 KB | 46.2% | 86.3% |
| `/fr/blog` | 219.6 KB | 46.2% | 87.3% |
| `/fr/careers` | 219.8 KB | 46.2% | 87.3% |
| `/fr/contact` | 219.6 KB | 46.2% | 98.1% |
| `/fr/faq` | 219.5 KB | 46.2% | 91.2% |
| `/fr/pricing` | 219.7 KB | 46.2% | 91.2% |
| `/fr/products` | 219.5 KB | 46.2% | 90.2% |
| `/fr/settings` | 219.9 KB | 46.2% | 93.2% |
| `/fr/team` | 219.6 KB | 46.2% | 89.2% |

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
| `/en/` | 220.2 KB | 53.8% | 81.6% |
| `/en/about` | 219.5 KB | 53.8% | 88.5% |
| `/en/blog` | 219.6 KB | 53.8% | 85.1% |
| `/en/careers` | 219.8 KB | 53.8% | 87.4% |
| `/en/contact` | 219.6 KB | 53.8% | 97.7% |
| `/en/faq` | 219.5 KB | 53.8% | 88.5% |
| `/en/pricing` | 219.7 KB | 53.8% | 95.4% |
| `/en/products` | 219.5 KB | 53.8% | 90.8% |
| `/en/settings` | 219.9 KB | 53.8% | 94.3% |
| `/en/team` | 219.6 KB | 53.8% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 220.2 KB | 46.2% | 84.3% |
| `/fr/about` | 219.5 KB | 46.2% | 86.3% |
| `/fr/blog` | 219.6 KB | 46.2% | 87.3% |
| `/fr/careers` | 219.8 KB | 46.2% | 87.3% |
| `/fr/contact` | 219.6 KB | 46.2% | 98.1% |
| `/fr/faq` | 219.5 KB | 46.2% | 91.2% |
| `/fr/pricing` | 219.7 KB | 46.2% | 91.2% |
| `/fr/products` | 219.5 KB | 46.2% | 90.2% |
| `/fr/settings` | 219.9 KB | 46.2% | 93.2% |
| `/fr/team` | 219.6 KB | 46.2% | 89.2% |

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
| `/en/` | 220.2 KB | 53.8% | 81.6% |
| `/en/about` | 219.5 KB | 53.8% | 88.5% |
| `/en/blog` | 219.6 KB | 53.8% | 85.1% |
| `/en/careers` | 219.8 KB | 53.8% | 87.4% |
| `/en/contact` | 219.6 KB | 53.8% | 97.7% |
| `/en/faq` | 219.5 KB | 53.8% | 88.5% |
| `/en/pricing` | 219.7 KB | 53.8% | 95.4% |
| `/en/products` | 219.5 KB | 53.8% | 90.8% |
| `/en/settings` | 219.9 KB | 53.8% | 94.3% |
| `/en/team` | 219.6 KB | 53.8% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 220.2 KB | 46.2% | 84.3% |
| `/fr/about` | 219.5 KB | 46.2% | 86.3% |
| `/fr/blog` | 219.6 KB | 46.2% | 87.3% |
| `/fr/careers` | 219.8 KB | 46.2% | 87.3% |
| `/fr/contact` | 219.6 KB | 46.2% | 98.1% |
| `/fr/faq` | 219.5 KB | 46.2% | 91.2% |
| `/fr/pricing` | 219.7 KB | 46.2% | 91.2% |
| `/fr/products` | 219.5 KB | 46.2% | 90.2% |
| `/fr/settings` | 219.9 KB | 46.2% | 93.2% |
| `/fr/team` | 219.6 KB | 46.2% | 89.2% |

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
| 9.10.0 | 8.7 KB | 25.9 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 225.0 KB | 50.0% | 89.9% | 82.0 KB | 15.1 ms | 3.8 ms | 15.0 ms | 11.8 ms |
| Dynamic | ✅ | 233.7 KB | 50.0% | 89.9% | 8.6 KB | 13.2 ms | 3.7 ms | 14.3 ms | 11.4 ms |
| Scoped Static | ↳ Static | 225.0 KB | 50.0% | 89.9% | 82.0 KB | 15.1 ms | 3.8 ms | 15.0 ms | 11.8 ms |
| Scoped Dynamic | ↳ Dynamic | 233.7 KB | 50.0% | 89.9% | 8.6 KB | 13.2 ms | 3.7 ms | 14.3 ms | 11.4 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 225.3 KB | 54.3% | 81.6% |
| `/en/about` | 224.8 KB | 54.3% | 88.5% |
| `/en/blog` | 225.2 KB | 54.3% | 85.1% |
| `/en/careers` | 225.5 KB | 54.3% | 87.4% |
| `/en/contact` | 225.1 KB | 54.3% | 98.9% |
| `/en/faq` | 224.6 KB | 54.3% | 88.5% |
| `/en/pricing` | 224.6 KB | 54.0% | 95.5% |
| `/en/products` | 224.6 KB | 54.3% | 90.8% |
| `/en/settings` | 225.4 KB | 54.3% | 94.3% |
| `/en/team` | 224.6 KB | 54.3% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 225.3 KB | 45.7% | 84.6% |
| `/fr/about` | 224.8 KB | 45.7% | 86.5% |
| `/fr/blog` | 225.2 KB | 45.7% | 87.5% |
| `/fr/careers` | 225.5 KB | 45.7% | 87.5% |
| `/fr/contact` | 225.1 KB | 45.7% | 98.1% |
| `/fr/faq` | 224.6 KB | 45.7% | 91.3% |
| `/fr/pricing` | 224.6 KB | 45.5% | 90.5% |
| `/fr/products` | 224.6 KB | 45.7% | 90.4% |
| `/fr/settings` | 225.4 KB | 45.7% | 93.3% |
| `/fr/team` | 224.6 KB | 45.7% | 89.4% |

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
| `/en/` | 234.2 KB | 54.3% | 81.6% |
| `/en/about` | 233.5 KB | 54.3% | 88.5% |
| `/en/blog` | 233.6 KB | 54.3% | 85.1% |
| `/en/careers` | 233.8 KB | 54.3% | 87.4% |
| `/en/contact` | 233.6 KB | 54.3% | 98.9% |
| `/en/faq` | 233.5 KB | 54.3% | 88.5% |
| `/en/pricing` | 233.7 KB | 54.0% | 95.5% |
| `/en/products` | 233.6 KB | 54.3% | 90.8% |
| `/en/settings` | 233.9 KB | 54.3% | 94.3% |
| `/en/team` | 233.6 KB | 54.3% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 234.2 KB | 45.7% | 84.6% |
| `/fr/about` | 233.5 KB | 45.7% | 86.5% |
| `/fr/blog` | 233.6 KB | 45.7% | 87.5% |
| `/fr/careers` | 233.8 KB | 45.7% | 87.5% |
| `/fr/contact` | 233.6 KB | 45.7% | 98.1% |
| `/fr/faq` | 233.5 KB | 45.7% | 91.3% |
| `/fr/pricing` | 233.7 KB | 45.5% | 90.5% |
| `/fr/products` | 233.6 KB | 45.7% | 90.4% |
| `/fr/settings` | 233.9 KB | 45.7% | 93.3% |
| `/fr/team` | 233.6 KB | 45.7% | 89.4% |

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
| `/en/` | 225.3 KB | 54.3% | 81.6% |
| `/en/about` | 224.8 KB | 54.3% | 88.5% |
| `/en/blog` | 225.2 KB | 54.3% | 85.1% |
| `/en/careers` | 225.5 KB | 54.3% | 87.4% |
| `/en/contact` | 225.1 KB | 54.3% | 98.9% |
| `/en/faq` | 224.6 KB | 54.3% | 88.5% |
| `/en/pricing` | 224.6 KB | 54.0% | 95.5% |
| `/en/products` | 224.6 KB | 54.3% | 90.8% |
| `/en/settings` | 225.4 KB | 54.3% | 94.3% |
| `/en/team` | 224.6 KB | 54.3% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 225.3 KB | 45.7% | 84.6% |
| `/fr/about` | 224.8 KB | 45.7% | 86.5% |
| `/fr/blog` | 225.2 KB | 45.7% | 87.5% |
| `/fr/careers` | 225.5 KB | 45.7% | 87.5% |
| `/fr/contact` | 225.1 KB | 45.7% | 98.1% |
| `/fr/faq` | 224.6 KB | 45.7% | 91.3% |
| `/fr/pricing` | 224.6 KB | 45.5% | 90.5% |
| `/fr/products` | 224.6 KB | 45.7% | 90.4% |
| `/fr/settings` | 225.4 KB | 45.7% | 93.3% |
| `/fr/team` | 224.6 KB | 45.7% | 89.4% |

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
| `/en/` | 234.2 KB | 54.3% | 81.6% |
| `/en/about` | 233.5 KB | 54.3% | 88.5% |
| `/en/blog` | 233.6 KB | 54.3% | 85.1% |
| `/en/careers` | 233.8 KB | 54.3% | 87.4% |
| `/en/contact` | 233.6 KB | 54.3% | 98.9% |
| `/en/faq` | 233.5 KB | 54.3% | 88.5% |
| `/en/pricing` | 233.7 KB | 54.0% | 95.5% |
| `/en/products` | 233.6 KB | 54.3% | 90.8% |
| `/en/settings` | 233.9 KB | 54.3% | 94.3% |
| `/en/team` | 233.6 KB | 54.3% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 234.2 KB | 45.7% | 84.6% |
| `/fr/about` | 233.5 KB | 45.7% | 86.5% |
| `/fr/blog` | 233.6 KB | 45.7% | 87.5% |
| `/fr/careers` | 233.8 KB | 45.7% | 87.5% |
| `/fr/contact` | 233.6 KB | 45.7% | 98.1% |
| `/fr/faq` | 233.5 KB | 45.7% | 91.3% |
| `/fr/pricing` | 233.7 KB | 45.5% | 90.5% |
| `/fr/products` | 233.6 KB | 45.7% | 90.4% |
| `/fr/settings` | 233.9 KB | 45.7% | 93.3% |
| `/fr/team` | 233.6 KB | 45.7% | 89.4% |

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
| Static | ✅ | 144.3 KB | 0.0% | 0.0% | 0.7 KB | 10.8 ms | 3.3 ms | 11.6 ms (×0.77) | 5.8 ms |
| Dynamic | ✅ | 144.3 KB | 0.0% | 0.0% | 0.7 KB | 10.8 ms | 3.3 ms | 11.6 ms (×0.77) | 5.8 ms |
| Scoped Static | ✅ | 144.3 KB | 0.0% | 0.0% | 0.7 KB | 10.8 ms | 3.3 ms | 11.6 ms (×0.77) | 5.8 ms |
| Scoped Dynamic | ✅ | 144.3 KB | 0.0% | 0.0% | 0.7 KB | 10.8 ms | 3.3 ms | 11.6 ms (×0.77) | 5.8 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 144.0 KB | 0.0% | 0.0% |
| `/en/about` | 145.5 KB | 0.0% | 0.0% |
| `/en/blog` | 144.0 KB | 0.0% | 0.0% |
| `/en/careers` | 144.0 KB | 0.0% | 0.0% |
| `/en/contact` | 145.7 KB | 0.0% | 0.0% |
| `/en/faq` | 144.0 KB | 0.0% | 0.0% |
| `/en/pricing` | 144.0 KB | 0.0% | 0.0% |
| `/en/products` | 144.0 KB | 0.0% | 0.0% |
| `/en/settings` | 144.0 KB | 0.0% | 0.0% |
| `/en/team` | 144.0 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 144.0 KB | 0.0% | 0.0% |
| `/fr/about` | 145.5 KB | 0.0% | 0.0% |
| `/fr/blog` | 144.0 KB | 0.0% | 0.0% |
| `/fr/careers` | 144.0 KB | 0.0% | 0.0% |
| `/fr/contact` | 145.7 KB | 0.0% | 0.0% |
| `/fr/faq` | 144.0 KB | 0.0% | 0.0% |
| `/fr/pricing` | 144.0 KB | 0.0% | 0.0% |
| `/fr/products` | 144.0 KB | 0.0% | 0.0% |
| `/fr/settings` | 144.0 KB | 0.0% | 0.0% |
| `/fr/team` | 144.0 KB | 0.0% | 0.0% |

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
| `/en/` | 144.0 KB | 0.0% | 0.0% |
| `/en/about` | 145.5 KB | 0.0% | 0.0% |
| `/en/blog` | 144.0 KB | 0.0% | 0.0% |
| `/en/careers` | 144.0 KB | 0.0% | 0.0% |
| `/en/contact` | 145.7 KB | 0.0% | 0.0% |
| `/en/faq` | 144.0 KB | 0.0% | 0.0% |
| `/en/pricing` | 144.0 KB | 0.0% | 0.0% |
| `/en/products` | 144.0 KB | 0.0% | 0.0% |
| `/en/settings` | 144.0 KB | 0.0% | 0.0% |
| `/en/team` | 144.0 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 144.0 KB | 0.0% | 0.0% |
| `/fr/about` | 145.5 KB | 0.0% | 0.0% |
| `/fr/blog` | 144.0 KB | 0.0% | 0.0% |
| `/fr/careers` | 144.0 KB | 0.0% | 0.0% |
| `/fr/contact` | 145.7 KB | 0.0% | 0.0% |
| `/fr/faq` | 144.0 KB | 0.0% | 0.0% |
| `/fr/pricing` | 144.0 KB | 0.0% | 0.0% |
| `/fr/products` | 144.0 KB | 0.0% | 0.0% |
| `/fr/settings` | 144.0 KB | 0.0% | 0.0% |
| `/fr/team` | 144.0 KB | 0.0% | 0.0% |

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
| `/en/` | 144.0 KB | 0.0% | 0.0% |
| `/en/about` | 145.5 KB | 0.0% | 0.0% |
| `/en/blog` | 144.0 KB | 0.0% | 0.0% |
| `/en/careers` | 144.0 KB | 0.0% | 0.0% |
| `/en/contact` | 145.7 KB | 0.0% | 0.0% |
| `/en/faq` | 144.0 KB | 0.0% | 0.0% |
| `/en/pricing` | 144.0 KB | 0.0% | 0.0% |
| `/en/products` | 144.0 KB | 0.0% | 0.0% |
| `/en/settings` | 144.0 KB | 0.0% | 0.0% |
| `/en/team` | 144.0 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 144.0 KB | 0.0% | 0.0% |
| `/fr/about` | 145.5 KB | 0.0% | 0.0% |
| `/fr/blog` | 144.0 KB | 0.0% | 0.0% |
| `/fr/careers` | 144.0 KB | 0.0% | 0.0% |
| `/fr/contact` | 145.7 KB | 0.0% | 0.0% |
| `/fr/faq` | 144.0 KB | 0.0% | 0.0% |
| `/fr/pricing` | 144.0 KB | 0.0% | 0.0% |
| `/fr/products` | 144.0 KB | 0.0% | 0.0% |
| `/fr/settings` | 144.0 KB | 0.0% | 0.0% |
| `/fr/team` | 144.0 KB | 0.0% | 0.0% |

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
| `/en/` | 144.0 KB | 0.0% | 0.0% |
| `/en/about` | 145.5 KB | 0.0% | 0.0% |
| `/en/blog` | 144.0 KB | 0.0% | 0.0% |
| `/en/careers` | 144.0 KB | 0.0% | 0.0% |
| `/en/contact` | 145.7 KB | 0.0% | 0.0% |
| `/en/faq` | 144.0 KB | 0.0% | 0.0% |
| `/en/pricing` | 144.0 KB | 0.0% | 0.0% |
| `/en/products` | 144.0 KB | 0.0% | 0.0% |
| `/en/settings` | 144.0 KB | 0.0% | 0.0% |
| `/en/team` | 144.0 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 144.0 KB | 0.0% | 0.0% |
| `/fr/about` | 145.5 KB | 0.0% | 0.0% |
| `/fr/blog` | 144.0 KB | 0.0% | 0.0% |
| `/fr/careers` | 144.0 KB | 0.0% | 0.0% |
| `/fr/contact` | 145.7 KB | 0.0% | 0.0% |
| `/fr/faq` | 144.0 KB | 0.0% | 0.0% |
| `/fr/pricing` | 144.0 KB | 0.0% | 0.0% |
| `/fr/products` | 144.0 KB | 0.0% | 0.0% |
| `/fr/settings` | 144.0 KB | 0.0% | 0.0% |
| `/fr/team` | 144.0 KB | 0.0% | 0.0% |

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
| 11.4.26 | 37.5 KB | 131.2 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 199.6 KB | — | 45.0% | — | 22.8 ms | 6.8 ms | 22.1 ms | 26.8 ms |
| Dynamic | 🔶 | 199.6 KB | — | 45.0% | — | — | — | — | — |
| Scoped Static | ✅ | 199.6 KB | — | 45.0% | — | 26.9 ms | 7.0 ms | 20.5 ms | 24.1 ms |
| Scoped Dynamic | ✅ | 199.6 KB | — | 45.0% | — | 26.0 ms | 6.6 ms | 21.0 ms | 26.0 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 200.0 KB | — | 0.0% |
| `/en/about` | 199.8 KB | — | 0.0% |
| `/en/blog` | 199.5 KB | — | 0.0% |
| `/en/careers` | 199.5 KB | — | 0.0% |
| `/en/contact` | 199.5 KB | — | 0.0% |
| `/en/faq` | 199.5 KB | — | 0.0% |
| `/en/pricing` | 199.5 KB | — | 0.0% |
| `/en/products` | 199.5 KB | — | 0.0% |
| `/en/settings` | 199.5 KB | — | 0.0% |
| `/en/team` | 199.5 KB | — | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 200.0 KB | — | 84.5% |
| `/fr/about` | 199.8 KB | — | 86.4% |
| `/fr/blog` | 199.5 KB | — | 87.4% |
| `/fr/careers` | 199.5 KB | — | 87.4% |
| `/fr/contact` | 199.5 KB | — | 98.1% |
| `/fr/faq` | 199.5 KB | — | 91.3% |
| `/fr/pricing` | 199.5 KB | — | 91.3% |
| `/fr/products` | 199.5 KB | — | 90.3% |
| `/fr/settings` | 199.5 KB | — | 93.2% |
| `/fr/team` | 199.5 KB | — | 90.3% |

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
| `/en/` | 200.0 KB | — | 0.0% |
| `/en/about` | 199.9 KB | — | 0.0% |
| `/en/blog` | 199.5 KB | — | 0.0% |
| `/en/careers` | 199.5 KB | — | 0.0% |
| `/en/contact` | 199.5 KB | — | 0.0% |
| `/en/faq` | 199.5 KB | — | 0.0% |
| `/en/pricing` | 199.5 KB | — | 0.0% |
| `/en/products` | 199.5 KB | — | 0.0% |
| `/en/settings` | 199.5 KB | — | 0.0% |
| `/en/team` | 199.5 KB | — | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 200.0 KB | — | 84.3% |
| `/fr/about` | 199.9 KB | — | 86.3% |
| `/fr/blog` | 199.5 KB | — | 87.3% |
| `/fr/careers` | 199.5 KB | — | 88.2% |
| `/fr/contact` | 199.5 KB | — | 98.0% |
| `/fr/faq` | 199.5 KB | — | 91.2% |
| `/fr/pricing` | 199.5 KB | — | 91.2% |
| `/fr/products` | 199.5 KB | — | 90.2% |
| `/fr/settings` | 199.5 KB | — | 93.1% |
| `/fr/team` | 199.5 KB | — | 90.2% |

**Bundle link:** [View bundle visualizer](https://htmlpreview.github.io/?https://github.com/intlayer-org/benchmark-i18n/blob/main/results/nextjs-dynamic-gt-next-app/bundle/rollup-visualizer.html)

</details>

<details>
<summary><strong>Scoped Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 200.0 KB | — | 0.0% |
| `/en/about` | 199.9 KB | — | 0.0% |
| `/en/blog` | 199.5 KB | — | 0.0% |
| `/en/careers` | 199.5 KB | — | 0.0% |
| `/en/contact` | 199.5 KB | — | 0.0% |
| `/en/faq` | 199.5 KB | — | 0.0% |
| `/en/pricing` | 199.5 KB | — | 0.0% |
| `/en/products` | 199.5 KB | — | 0.0% |
| `/en/settings` | 199.5 KB | — | 0.0% |
| `/en/team` | 199.5 KB | — | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 200.0 KB | — | 84.3% |
| `/fr/about` | 199.9 KB | — | 86.3% |
| `/fr/blog` | 199.5 KB | — | 87.3% |
| `/fr/careers` | 199.5 KB | — | 88.2% |
| `/fr/contact` | 199.5 KB | — | 98.0% |
| `/fr/faq` | 199.5 KB | — | 91.2% |
| `/fr/pricing` | 199.5 KB | — | 91.2% |
| `/fr/products` | 199.5 KB | — | 90.2% |
| `/fr/settings` | 199.5 KB | — | 93.1% |
| `/fr/team` | 199.5 KB | — | 90.2% |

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
| `/en/` | 200.0 KB | — | 0.0% |
| `/en/about` | 199.9 KB | — | 0.0% |
| `/en/blog` | 199.5 KB | — | 0.0% |
| `/en/careers` | 199.5 KB | — | 0.0% |
| `/en/contact` | 199.5 KB | — | 0.0% |
| `/en/faq` | 199.5 KB | — | 0.0% |
| `/en/pricing` | 199.5 KB | — | 0.0% |
| `/en/products` | 199.5 KB | — | 0.0% |
| `/en/settings` | 199.5 KB | — | 0.0% |
| `/en/team` | 199.5 KB | — | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 200.0 KB | — | 84.3% |
| `/fr/about` | 199.9 KB | — | 86.3% |
| `/fr/blog` | 199.5 KB | — | 87.3% |
| `/fr/careers` | 199.5 KB | — | 88.2% |
| `/fr/contact` | 199.5 KB | — | 98.0% |
| `/fr/faq` | 199.5 KB | — | 91.2% |
| `/fr/pricing` | 199.5 KB | — | 91.2% |
| `/fr/products` | 199.5 KB | — | 90.2% |
| `/fr/settings` | 199.5 KB | — | 93.1% |
| `/fr/team` | 199.5 KB | — | 90.2% |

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
| 0.4.16 | 7.8 KB | 20.5 KB |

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
| 6.12.0 | 12.2 KB | 39.0 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 211.0 KB | 50.0% | 90.0% | 73.4 KB | 15.3 ms | 4.2 ms | 16.5 ms | 15.2 ms |
| Dynamic | ✅ | 149.3 KB | 2.8% | 89.9% | 20.1 KB | 15.7 ms | 4.1 ms | 15.8 ms | 12.7 ms |
| Scoped Static | ✅ | 151.8 KB | 2.7% | 89.1% | 20.5 KB | 15.1 ms | 4.2 ms | 16.3 ms | 13.1 ms |
| Scoped Dynamic | ✅ | 151.4 KB | 14.8% | 0.0% | 152.7 KB | 16.1 ms | 4.3 ms | 16.6 ms | 14.8 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 212.3 KB | 54.4% | 80.0% |
| `/en/about` | 210.9 KB | 54.4% | 87.5% |
| `/en/blog` | 210.6 KB | 54.4% | 83.8% |
| `/en/careers` | 210.7 KB | 54.4% | 95.0% |
| `/en/contact` | 210.5 KB | 54.4% | 98.8% |
| `/en/faq` | 211.3 KB | 54.4% | 87.5% |
| `/en/pricing` | 210.9 KB | 54.4% | 95.0% |
| `/en/products` | 210.8 KB | 54.4% | 90.0% |
| `/en/settings` | 211.0 KB | 54.4% | 95.0% |
| `/en/team` | 210.8 KB | 54.4% | 87.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 212.3 KB | 45.6% | 83.3% |
| `/fr/about` | 210.9 KB | 45.6% | 85.4% |
| `/fr/blog` | 210.6 KB | 45.6% | 86.5% |
| `/fr/careers` | 210.7 KB | 45.6% | 93.8% |
| `/fr/contact` | 210.5 KB | 45.6% | 97.9% |
| `/fr/faq` | 211.3 KB | 45.6% | 90.6% |
| `/fr/pricing` | 210.9 KB | 45.6% | 90.6% |
| `/fr/products` | 210.8 KB | 45.6% | 89.6% |
| `/fr/settings` | 211.0 KB | 45.6% | 93.8% |
| `/fr/team` | 210.8 KB | 45.6% | 88.5% |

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
| `/en/` | 150.7 KB | 0.0% | 79.7% |
| `/en/about` | 149.3 KB | 0.0% | 87.2% |
| `/en/blog` | 148.9 KB | 0.0% | 83.3% |
| `/en/careers` | 149.1 KB | 0.0% | 94.9% |
| `/en/contact` | 148.8 KB | 0.0% | 98.7% |
| `/en/faq` | 149.6 KB | 0.0% | 87.2% |
| `/en/pricing` | 149.2 KB | 0.0% | 94.9% |
| `/en/products` | 149.1 KB | 0.0% | 89.7% |
| `/en/settings` | 149.3 KB | 0.0% | 94.9% |
| `/en/team` | 149.2 KB | 0.0% | 87.3% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 150.7 KB | 14.3% | 83.2% |
| `/fr/about` | 149.3 KB | 4.0% | 85.3% |
| `/fr/blog` | 148.9 KB | 1.0% | 86.3% |
| `/fr/careers` | 149.1 KB | 4.0% | 93.7% |
| `/fr/contact` | 148.8 KB | 0.0% | 97.9% |
| `/fr/faq` | 149.6 KB | 9.4% | 90.5% |
| `/fr/pricing` | 149.2 KB | 4.0% | 90.5% |
| `/fr/products` | 149.1 KB | 6.8% | 89.5% |
| `/fr/settings` | 149.3 KB | 4.0% | 93.7% |
| `/fr/team` | 149.2 KB | 9.4% | 89.5% |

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
| `/en/` | 153.1 KB | 0.0% | 79.7% |
| `/en/about` | 151.7 KB | 0.0% | 87.2% |
| `/en/blog` | 151.4 KB | 0.0% | 83.3% |
| `/en/careers` | 151.5 KB | 0.0% | 94.9% |
| `/en/contact` | 151.3 KB | 0.0% | 96.3% |
| `/en/faq` | 152.1 KB | 0.0% | 87.2% |
| `/en/pricing` | 151.7 KB | 0.0% | 94.9% |
| `/en/products` | 151.6 KB | 0.0% | 89.7% |
| `/en/settings` | 151.9 KB | 0.0% | 93.6% |
| `/en/team` | 151.7 KB | 0.0% | 87.3% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 153.1 KB | 15.5% | 81.4% |
| `/fr/about` | 151.7 KB | 4.4% | 83.7% |
| `/fr/blog` | 151.4 KB | 1.1% | 84.9% |
| `/fr/careers` | 151.5 KB | 4.4% | 93.0% |
| `/fr/contact` | 151.3 KB | 0.0% | 95.5% |
| `/fr/faq` | 152.1 KB | 8.4% | 88.6% |
| `/fr/pricing` | 151.7 KB | 4.3% | 88.5% |
| `/fr/products` | 151.6 KB | 0.0% | 91.4% |
| `/fr/settings` | 151.9 KB | 5.4% | 91.9% |
| `/fr/team` | 151.7 KB | 9.4% | 88.4% |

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
| `/en/` | 152.7 KB | 0.0% | 0.0% |
| `/en/about` | 151.3 KB | 0.0% | 0.0% |
| `/en/blog` | 151.0 KB | 0.0% | 0.0% |
| `/en/careers` | 151.1 KB | 0.0% | 0.0% |
| `/en/contact` | 150.9 KB | 0.0% | 0.0% |
| `/en/faq` | 151.7 KB | 0.0% | 0.0% |
| `/en/pricing` | 151.3 KB | 0.0% | 0.0% |
| `/en/products` | 151.2 KB | 0.0% | 0.0% |
| `/en/settings` | 151.5 KB | 0.0% | 0.0% |
| `/en/team` | 151.3 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 152.7 KB | 47.1% | 0.0% |
| `/fr/about` | 151.3 KB | 20.0% | 0.0% |
| `/fr/blog` | 151.0 KB | 6.3% | 0.0% |
| `/fr/careers` | 151.1 KB | 30.8% | 0.0% |
| `/fr/contact` | 150.9 KB | 0.0% | 0.0% |
| `/fr/faq` | 151.7 KB | 47.6% | 0.0% |
| `/fr/pricing` | 151.3 KB | 25.0% | 0.0% |
| `/fr/products` | 151.2 KB | 38.9% | 0.0% |
| `/fr/settings` | 151.5 KB | 35.7% | 0.0% |
| `/fr/team` | 151.3 KB | 45.5% | 0.0% |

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
| 16.5.2 | 21.3 KB | 72.0 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 230.4 KB | 50.0% | 89.8% | 88.1 KB | 16.4 ms | 4.3 ms | 15.3 ms | 15.6 ms |
| Dynamic | ✅ | 175.1 KB | 23.1% | 89.8% | 28.3 KB | 15.4 ms | 4.1 ms | 16.2 ms | 27.7 ms |
| Scoped Static | ✅ | 231.8 KB | 50.0% | 89.8% | 87.9 KB | 16.4 ms | 4.4 ms | 15.6 ms | 14.7 ms |
| Scoped Dynamic | ✅ | 167.4 KB | 0.0% | 0.0% | 29.4 KB | 15.9 ms | 6.5 ms | 16.6 ms | 15.1 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 230.9 KB | 53.8% | 81.6% |
| `/en/about` | 230.2 KB | 53.8% | 88.5% |
| `/en/blog` | 230.3 KB | 53.8% | 85.1% |
| `/en/careers` | 230.5 KB | 53.8% | 87.4% |
| `/en/contact` | 230.3 KB | 53.8% | 97.7% |
| `/en/faq` | 230.2 KB | 53.8% | 88.5% |
| `/en/pricing` | 230.4 KB | 53.8% | 95.4% |
| `/en/products` | 230.3 KB | 53.8% | 90.8% |
| `/en/settings` | 230.6 KB | 53.8% | 94.3% |
| `/en/team` | 230.3 KB | 53.8% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 230.9 KB | 46.2% | 84.3% |
| `/fr/about` | 230.2 KB | 46.2% | 86.3% |
| `/fr/blog` | 230.3 KB | 46.2% | 87.3% |
| `/fr/careers` | 230.5 KB | 46.2% | 87.3% |
| `/fr/contact` | 230.3 KB | 46.2% | 98.1% |
| `/fr/faq` | 230.2 KB | 46.2% | 91.2% |
| `/fr/pricing` | 230.4 KB | 46.2% | 91.2% |
| `/fr/products` | 230.3 KB | 46.2% | 90.2% |
| `/fr/settings` | 230.6 KB | 46.2% | 93.2% |
| `/fr/team` | 230.3 KB | 46.2% | 89.2% |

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
| `/en/` | 171.4 KB | 0.0% | 81.6% |
| `/en/about` | 170.7 KB | 0.0% | 88.5% |
| `/en/blog` | 170.8 KB | 0.0% | 85.1% |
| `/en/careers` | 171.0 KB | 0.0% | 87.4% |
| `/en/contact` | 170.8 KB | 0.0% | 97.7% |
| `/en/faq` | 170.7 KB | 0.0% | 88.5% |
| `/en/pricing` | 170.9 KB | 0.0% | 95.4% |
| `/en/products` | 170.7 KB | 0.0% | 90.8% |
| `/en/settings` | 171.1 KB | 0.0% | 94.3% |
| `/en/team` | 170.8 KB | 0.0% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 179.9 KB | 46.2% | 84.3% |
| `/fr/about` | 179.1 KB | 46.2% | 86.3% |
| `/fr/blog` | 179.3 KB | 46.2% | 87.3% |
| `/fr/careers` | 179.4 KB | 46.2% | 87.3% |
| `/fr/contact` | 179.2 KB | 46.2% | 98.1% |
| `/fr/faq` | 179.2 KB | 46.2% | 91.2% |
| `/fr/pricing` | 179.4 KB | 46.2% | 91.2% |
| `/fr/products` | 179.2 KB | 46.2% | 90.2% |
| `/fr/settings` | 179.6 KB | 46.2% | 93.2% |
| `/fr/team` | 179.2 KB | 46.2% | 89.2% |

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
| `/en/` | 232.3 KB | 53.8% | 81.6% |
| `/en/about` | 231.5 KB | 53.8% | 88.5% |
| `/en/blog` | 231.7 KB | 53.8% | 85.1% |
| `/en/careers` | 231.9 KB | 53.8% | 87.4% |
| `/en/contact` | 231.7 KB | 53.8% | 97.7% |
| `/en/faq` | 231.6 KB | 53.8% | 88.5% |
| `/en/pricing` | 231.8 KB | 53.8% | 95.4% |
| `/en/products` | 231.6 KB | 53.8% | 90.8% |
| `/en/settings` | 232.0 KB | 53.8% | 94.3% |
| `/en/team` | 231.6 KB | 53.8% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 232.3 KB | 46.2% | 84.3% |
| `/fr/about` | 231.5 KB | 46.2% | 86.3% |
| `/fr/blog` | 231.7 KB | 46.2% | 87.3% |
| `/fr/careers` | 231.9 KB | 46.2% | 87.3% |
| `/fr/contact` | 231.7 KB | 46.2% | 98.1% |
| `/fr/faq` | 231.6 KB | 46.2% | 91.2% |
| `/fr/pricing` | 231.8 KB | 46.2% | 91.2% |
| `/fr/products` | 231.6 KB | 46.2% | 90.2% |
| `/fr/settings` | 232.0 KB | 46.2% | 93.2% |
| `/fr/team` | 231.6 KB | 46.2% | 89.2% |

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
| `/en/` | 167.9 KB | 0.0% | 0.0% |
| `/en/about` | 167.1 KB | 0.0% | 0.0% |
| `/en/blog` | 167.3 KB | 0.0% | 0.0% |
| `/en/careers` | 167.4 KB | 0.0% | 0.0% |
| `/en/contact` | 167.2 KB | 0.0% | 0.0% |
| `/en/faq` | 167.2 KB | 0.0% | 0.0% |
| `/en/pricing` | 167.4 KB | 0.0% | 0.0% |
| `/en/products` | 167.2 KB | 0.0% | 0.0% |
| `/en/settings` | 167.6 KB | 0.0% | 0.0% |
| `/en/team` | 167.2 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 167.9 KB | 0.0% | 0.0% |
| `/fr/about` | 167.1 KB | 0.0% | 0.0% |
| `/fr/blog` | 167.3 KB | 0.0% | 0.0% |
| `/fr/careers` | 167.4 KB | 0.0% | 0.0% |
| `/fr/contact` | 167.2 KB | 0.0% | 0.0% |
| `/fr/faq` | 167.2 KB | 0.0% | 0.0% |
| `/fr/pricing` | 167.4 KB | 0.0% | 0.0% |
| `/fr/products` | 167.2 KB | 0.0% | 0.0% |
| `/fr/settings` | 167.6 KB | 0.0% | 0.0% |
| `/fr/team` | 167.2 KB | 0.0% | 0.0% |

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
| Static | ✅ | 240.4 KB | 50.0% | 89.9% | 106.6 KB | 25.8 ms | 13.3 ms | 17.7 ms | 10.3 ms |
| Dynamic | ✅ | 155.7 KB | 0.0% | 89.9% | 11.8 KB | 22.8 ms | 11.5 ms | 17.1 ms | 7.6 ms |
| Scoped Static | ✅ | 215.9 KB | 50.0% | 89.9% | 70.3 KB | 17.8 ms | 5.6 ms | 18.4 ms | 11.6 ms |
| Scoped Dynamic | ✅ | 155.9 KB | 0.0% | 89.9% | 12.0 KB | 15.9 ms | 5.0 ms | 19.1 ms | 8.4 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 240.8 KB | 54.3% | 81.6% |
| `/en/about` | 240.2 KB | 54.3% | 88.5% |
| `/en/blog` | 240.4 KB | 54.3% | 85.1% |
| `/en/careers` | 240.5 KB | 54.3% | 87.4% |
| `/en/contact` | 240.3 KB | 54.3% | 98.9% |
| `/en/faq` | 240.3 KB | 54.3% | 88.5% |
| `/en/pricing` | 240.5 KB | 54.0% | 95.5% |
| `/en/products` | 240.3 KB | 54.3% | 90.8% |
| `/en/settings` | 240.7 KB | 54.3% | 94.3% |
| `/en/team` | 240.3 KB | 54.3% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 240.8 KB | 45.7% | 84.6% |
| `/fr/about` | 240.2 KB | 45.7% | 86.5% |
| `/fr/blog` | 240.4 KB | 45.7% | 87.5% |
| `/fr/careers` | 240.5 KB | 45.7% | 87.5% |
| `/fr/contact` | 240.3 KB | 45.7% | 98.1% |
| `/fr/faq` | 240.3 KB | 45.7% | 91.3% |
| `/fr/pricing` | 240.5 KB | 45.5% | 90.5% |
| `/fr/products` | 240.3 KB | 45.7% | 90.4% |
| `/fr/settings` | 240.7 KB | 45.7% | 93.3% |
| `/fr/team` | 240.3 KB | 45.7% | 89.4% |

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
| `/en/` | 155.5 KB | 0.0% | 81.6% |
| `/en/about` | 154.9 KB | 0.0% | 88.5% |
| `/en/blog` | 155.1 KB | 0.0% | 85.1% |
| `/en/careers` | 155.2 KB | 0.0% | 87.4% |
| `/en/contact` | 155.0 KB | 0.0% | 98.9% |
| `/en/faq` | 155.0 KB | 0.0% | 88.5% |
| `/en/pricing` | 155.2 KB | 0.0% | 95.5% |
| `/en/products` | 155.0 KB | 0.0% | 90.8% |
| `/en/settings` | 155.4 KB | 0.0% | 94.3% |
| `/en/team` | 155.0 KB | 0.0% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 156.7 KB | 0.0% | 84.6% |
| `/fr/about` | 156.1 KB | 0.0% | 86.5% |
| `/fr/blog` | 156.3 KB | 0.0% | 87.5% |
| `/fr/careers` | 156.4 KB | 0.0% | 87.5% |
| `/fr/contact` | 156.2 KB | 0.0% | 98.1% |
| `/fr/faq` | 156.2 KB | 0.0% | 91.3% |
| `/fr/pricing` | 156.4 KB | 0.0% | 90.5% |
| `/fr/products` | 156.2 KB | 0.0% | 90.4% |
| `/fr/settings` | 156.6 KB | 0.0% | 93.3% |
| `/fr/team` | 156.2 KB | 0.0% | 89.4% |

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
| `/en/` | 216.3 KB | 54.4% | 81.4% |
| `/en/about` | 215.7 KB | 54.4% | 88.4% |
| `/en/blog` | 215.8 KB | 54.4% | 84.9% |
| `/en/careers` | 216.0 KB | 54.4% | 88.4% |
| `/en/contact` | 215.8 KB | 54.4% | 98.8% |
| `/en/faq` | 215.7 KB | 54.4% | 88.4% |
| `/en/pricing` | 215.9 KB | 54.1% | 95.4% |
| `/en/products` | 215.8 KB | 54.4% | 90.7% |
| `/en/settings` | 216.1 KB | 54.4% | 94.2% |
| `/en/team` | 215.7 KB | 54.4% | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 216.3 KB | 45.6% | 84.5% |
| `/fr/about` | 215.7 KB | 45.6% | 86.4% |
| `/fr/blog` | 215.8 KB | 45.6% | 87.4% |
| `/fr/careers` | 216.0 KB | 45.6% | 87.4% |
| `/fr/contact` | 215.8 KB | 45.6% | 98.1% |
| `/fr/faq` | 215.7 KB | 45.6% | 91.3% |
| `/fr/pricing` | 215.9 KB | 45.4% | 91.3% |
| `/fr/products` | 215.8 KB | 45.6% | 90.3% |
| `/fr/settings` | 216.1 KB | 45.6% | 93.2% |
| `/fr/team` | 215.7 KB | 45.6% | 89.3% |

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
| `/en/` | 155.7 KB | 0.0% | 81.4% |
| `/en/about` | 155.1 KB | 0.0% | 88.4% |
| `/en/blog` | 155.2 KB | 0.0% | 84.9% |
| `/en/careers` | 155.4 KB | 0.0% | 88.4% |
| `/en/contact` | 155.2 KB | 0.0% | 98.8% |
| `/en/faq` | 155.1 KB | 0.0% | 88.4% |
| `/en/pricing` | 155.3 KB | 0.0% | 95.4% |
| `/en/products` | 155.2 KB | 0.0% | 90.7% |
| `/en/settings` | 155.5 KB | 0.0% | 94.2% |
| `/en/team` | 155.1 KB | 0.0% | 88.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 157.0 KB | 0.0% | 84.5% |
| `/fr/about` | 156.4 KB | 0.0% | 86.4% |
| `/fr/blog` | 156.5 KB | 0.0% | 87.4% |
| `/fr/careers` | 156.6 KB | 0.0% | 87.4% |
| `/fr/contact` | 156.4 KB | 0.0% | 98.1% |
| `/fr/faq` | 156.4 KB | 0.0% | 91.3% |
| `/fr/pricing` | 156.6 KB | 0.0% | 91.3% |
| `/fr/products` | 156.4 KB | 0.0% | 90.3% |
| `/fr/settings` | 156.8 KB | 0.0% | 93.2% |
| `/fr/team` | 156.4 KB | 0.0% | 89.3% |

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
| 4.16.3 | 13.2 KB | 51.5 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 156.7 KB | 0.0% | 89.9% | 20.5 KB | 16.0 ms | 4.0 ms | 16.5 ms | 14.7 ms |
| Dynamic | ✅ | 156.7 KB | 0.0% | 89.9% | 20.5 KB | 15.6 ms | 4.0 ms | 16.5 ms | 14.8 ms |
| Scoped Static | ✅ | 156.7 KB | 0.0% | 0.0% | 79.5 KB | 17.9 ms | 4.1 ms | 17.5 ms | 17.4 ms |
| Scoped Dynamic | ✅ | 156.7 KB | 0.0% | 0.0% | 21.6 KB | 17.8 ms | 4.1 ms | 17.1 ms | 16.8 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 157.2 KB | 0.0% | 82.4% |
| `/en/about` | 156.5 KB | 0.0% | 88.2% |
| `/en/blog` | 156.6 KB | 0.0% | 84.7% |
| `/en/careers` | 156.8 KB | 0.0% | 87.1% |
| `/en/contact` | 156.6 KB | 0.0% | 98.8% |
| `/en/faq` | 156.5 KB | 0.0% | 88.2% |
| `/en/pricing` | 156.7 KB | 0.0% | 95.3% |
| `/en/products` | 156.6 KB | 0.0% | 90.6% |
| `/en/settings` | 156.9 KB | 0.0% | 94.1% |
| `/en/team` | 156.6 KB | 0.0% | 89.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 157.2 KB | 0.0% | 84.5% |
| `/fr/about` | 156.5 KB | 0.0% | 86.4% |
| `/fr/blog` | 156.6 KB | 0.0% | 87.4% |
| `/fr/careers` | 156.8 KB | 0.0% | 87.4% |
| `/fr/contact` | 156.6 KB | 0.0% | 98.1% |
| `/fr/faq` | 156.5 KB | 0.0% | 91.3% |
| `/fr/pricing` | 156.7 KB | 0.0% | 90.4% |
| `/fr/products` | 156.6 KB | 0.0% | 90.3% |
| `/fr/settings` | 156.9 KB | 0.0% | 93.2% |
| `/fr/team` | 156.6 KB | 0.0% | 90.3% |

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
| `/en/` | 157.2 KB | 0.0% | 82.4% |
| `/en/about` | 156.5 KB | 0.0% | 88.2% |
| `/en/blog` | 156.6 KB | 0.0% | 84.7% |
| `/en/careers` | 156.8 KB | 0.0% | 87.1% |
| `/en/contact` | 156.6 KB | 0.0% | 98.8% |
| `/en/faq` | 156.5 KB | 0.0% | 88.2% |
| `/en/pricing` | 156.7 KB | 0.0% | 95.3% |
| `/en/products` | 156.5 KB | 0.0% | 90.6% |
| `/en/settings` | 156.9 KB | 0.0% | 94.1% |
| `/en/team` | 156.6 KB | 0.0% | 89.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 157.2 KB | 0.0% | 84.5% |
| `/fr/about` | 156.5 KB | 0.0% | 86.4% |
| `/fr/blog` | 156.6 KB | 0.0% | 87.4% |
| `/fr/careers` | 156.8 KB | 0.0% | 87.4% |
| `/fr/contact` | 156.6 KB | 0.0% | 98.1% |
| `/fr/faq` | 156.5 KB | 0.0% | 91.3% |
| `/fr/pricing` | 156.7 KB | 0.0% | 90.4% |
| `/fr/products` | 156.5 KB | 0.0% | 90.3% |
| `/fr/settings` | 156.9 KB | 0.0% | 93.2% |
| `/fr/team` | 156.6 KB | 0.0% | 90.3% |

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
| `/en/` | 157.2 KB | 0.0% | 0.0% |
| `/en/about` | 156.5 KB | 0.0% | 0.0% |
| `/en/blog` | 156.6 KB | 0.0% | 0.0% |
| `/en/careers` | 156.8 KB | 0.0% | 0.0% |
| `/en/contact` | 156.6 KB | 0.0% | 0.0% |
| `/en/faq` | 156.5 KB | 0.0% | 0.0% |
| `/en/pricing` | 156.7 KB | 0.0% | 0.0% |
| `/en/products` | 156.5 KB | 0.0% | 0.0% |
| `/en/settings` | 156.9 KB | 0.0% | 0.0% |
| `/en/team` | 156.6 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 157.2 KB | 0.0% | 0.0% |
| `/fr/about` | 156.5 KB | 0.0% | 0.0% |
| `/fr/blog` | 156.6 KB | 0.0% | 0.0% |
| `/fr/careers` | 156.8 KB | 0.0% | 0.0% |
| `/fr/contact` | 156.6 KB | 0.0% | 0.0% |
| `/fr/faq` | 156.5 KB | 0.0% | 0.0% |
| `/fr/pricing` | 156.7 KB | 0.0% | 0.0% |
| `/fr/products` | 156.5 KB | 0.0% | 0.0% |
| `/fr/settings` | 156.9 KB | 0.0% | 0.0% |
| `/fr/team` | 156.6 KB | 0.0% | 0.0% |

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
| `/en/` | 157.2 KB | 0.0% | 0.0% |
| `/en/about` | 156.5 KB | 0.0% | 0.0% |
| `/en/blog` | 156.6 KB | 0.0% | 0.0% |
| `/en/careers` | 156.8 KB | 0.0% | 0.0% |
| `/en/contact` | 156.6 KB | 0.0% | 0.0% |
| `/en/faq` | 156.5 KB | 0.0% | 0.0% |
| `/en/pricing` | 156.7 KB | 0.0% | 0.0% |
| `/en/products` | 156.5 KB | 0.0% | 0.0% |
| `/en/settings` | 156.9 KB | 0.0% | 0.0% |
| `/en/team` | 156.6 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 157.2 KB | 0.0% | 0.0% |
| `/fr/about` | 156.5 KB | 0.0% | 0.0% |
| `/fr/blog` | 156.6 KB | 0.0% | 0.0% |
| `/fr/careers` | 156.8 KB | 0.0% | 0.0% |
| `/fr/contact` | 156.6 KB | 0.0% | 0.0% |
| `/fr/faq` | 156.5 KB | 0.0% | 0.0% |
| `/fr/pricing` | 156.7 KB | 0.0% | 0.0% |
| `/fr/products` | 156.5 KB | 0.0% | 0.0% |
| `/fr/settings` | 156.9 KB | 0.0% | 0.0% |
| `/fr/team` | 156.6 KB | 0.0% | 0.0% |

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
| 9.10.0 | 5.2 KB | 15.2 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 145.2 KB | 0.0% | 0.0% | 7.4 KB | 11.1 ms | 4.2 ms | 12.7 ms (×1.09) | 6.1 ms |
| Dynamic | ✅ | 145.2 KB | 0.0% | 0.0% | 6.4 KB | 13.9 ms | 4.6 ms | 13.1 ms (×1.13) | 6.4 ms |
| Scoped Static | ↳ Static | 145.2 KB | 0.0% | 0.0% | 7.4 KB | 11.1 ms | 4.2 ms | 12.7 ms (×1.09) | 6.1 ms |
| Scoped Dynamic | ↳ Dynamic | 145.2 KB | 0.0% | 0.0% | 6.4 KB | 13.9 ms | 4.6 ms | 13.1 ms (×1.13) | 6.4 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 145.2 KB | 0.0% | 0.0% |
| `/en/about` | 145.2 KB | 0.0% | 0.0% |
| `/en/blog` | 145.2 KB | 0.0% | 0.0% |
| `/en/careers` | 145.2 KB | 0.0% | 0.0% |
| `/en/contact` | 145.2 KB | 0.0% | 0.0% |
| `/en/faq` | 145.2 KB | 0.0% | 0.0% |
| `/en/pricing` | 145.2 KB | 0.0% | 0.0% |
| `/en/products` | 145.2 KB | 0.0% | 0.0% |
| `/en/settings` | 145.2 KB | 0.0% | 0.0% |
| `/en/team` | 145.2 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 145.2 KB | 0.0% | 0.0% |
| `/fr/about` | 145.2 KB | 0.0% | 0.0% |
| `/fr/blog` | 145.2 KB | 0.0% | 0.0% |
| `/fr/careers` | 145.2 KB | 0.0% | 0.0% |
| `/fr/contact` | 145.2 KB | 0.0% | 0.0% |
| `/fr/faq` | 145.2 KB | 0.0% | 0.0% |
| `/fr/pricing` | 145.2 KB | 0.0% | 0.0% |
| `/fr/products` | 145.2 KB | 0.0% | 0.0% |
| `/fr/settings` | 145.2 KB | 0.0% | 0.0% |
| `/fr/team` | 145.2 KB | 0.0% | 0.0% |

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
| `/en/` | 145.2 KB | 0.0% | 0.0% |
| `/en/about` | 145.2 KB | 0.0% | 0.0% |
| `/en/blog` | 145.2 KB | 0.0% | 0.0% |
| `/en/careers` | 145.2 KB | 0.0% | 0.0% |
| `/en/contact` | 145.2 KB | 0.0% | 0.0% |
| `/en/faq` | 145.2 KB | 0.0% | 0.0% |
| `/en/pricing` | 145.2 KB | 0.0% | 0.0% |
| `/en/products` | 145.2 KB | 0.0% | 0.0% |
| `/en/settings` | 145.2 KB | 0.0% | 0.0% |
| `/en/team` | 145.2 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 145.2 KB | 0.0% | 0.0% |
| `/fr/about` | 145.2 KB | 0.0% | 0.0% |
| `/fr/blog` | 145.2 KB | 0.0% | 0.0% |
| `/fr/careers` | 145.2 KB | 0.0% | 0.0% |
| `/fr/contact` | 145.2 KB | 0.0% | 0.0% |
| `/fr/faq` | 145.2 KB | 0.0% | 0.0% |
| `/fr/pricing` | 145.2 KB | 0.0% | 0.0% |
| `/fr/products` | 145.2 KB | 0.0% | 0.0% |
| `/fr/settings` | 145.2 KB | 0.0% | 0.0% |
| `/fr/team` | 145.2 KB | 0.0% | 0.0% |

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
| `/en/` | 145.2 KB | 0.0% | 0.0% |
| `/en/about` | 145.2 KB | 0.0% | 0.0% |
| `/en/blog` | 145.2 KB | 0.0% | 0.0% |
| `/en/careers` | 145.2 KB | 0.0% | 0.0% |
| `/en/contact` | 145.2 KB | 0.0% | 0.0% |
| `/en/faq` | 145.2 KB | 0.0% | 0.0% |
| `/en/pricing` | 145.2 KB | 0.0% | 0.0% |
| `/en/products` | 145.2 KB | 0.0% | 0.0% |
| `/en/settings` | 145.2 KB | 0.0% | 0.0% |
| `/en/team` | 145.2 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 145.2 KB | 0.0% | 0.0% |
| `/fr/about` | 145.2 KB | 0.0% | 0.0% |
| `/fr/blog` | 145.2 KB | 0.0% | 0.0% |
| `/fr/careers` | 145.2 KB | 0.0% | 0.0% |
| `/fr/contact` | 145.2 KB | 0.0% | 0.0% |
| `/fr/faq` | 145.2 KB | 0.0% | 0.0% |
| `/fr/pricing` | 145.2 KB | 0.0% | 0.0% |
| `/fr/products` | 145.2 KB | 0.0% | 0.0% |
| `/fr/settings` | 145.2 KB | 0.0% | 0.0% |
| `/fr/team` | 145.2 KB | 0.0% | 0.0% |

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
| `/en/` | 145.2 KB | 0.0% | 0.0% |
| `/en/about` | 145.2 KB | 0.0% | 0.0% |
| `/en/blog` | 145.2 KB | 0.0% | 0.0% |
| `/en/careers` | 145.2 KB | 0.0% | 0.0% |
| `/en/contact` | 145.2 KB | 0.0% | 0.0% |
| `/en/faq` | 145.2 KB | 0.0% | 0.0% |
| `/en/pricing` | 145.2 KB | 0.0% | 0.0% |
| `/en/products` | 145.2 KB | 0.0% | 0.0% |
| `/en/settings` | 145.2 KB | 0.0% | 0.0% |
| `/en/team` | 145.2 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 145.2 KB | 0.0% | 0.0% |
| `/fr/about` | 145.2 KB | 0.0% | 0.0% |
| `/fr/blog` | 145.2 KB | 0.0% | 0.0% |
| `/fr/careers` | 145.2 KB | 0.0% | 0.0% |
| `/fr/contact` | 145.2 KB | 0.0% | 0.0% |
| `/fr/faq` | 145.2 KB | 0.0% | 0.0% |
| `/fr/pricing` | 145.2 KB | 0.0% | 0.0% |
| `/fr/products` | 145.2 KB | 0.0% | 0.0% |
| `/fr/settings` | 145.2 KB | 0.0% | 0.0% |
| `/fr/team` | 145.2 KB | 0.0% | 0.0% |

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
| 3.2.0 | 3.2 KB | 9.1 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 146.4 KB | 0.0% | 89.8% | 69.1 KB | 17.4 ms | 4.4 ms | 17.8 ms | 15.5 ms |
| Dynamic | ✅ | 146.4 KB | 0.0% | 89.8% | 11.2 KB | 16.2 ms | 4.2 ms | 19.0 ms | 15.5 ms |
| Scoped Static | ✅ | 146.4 KB | 0.0% | 89.8% | 68.7 KB | 18.4 ms | 4.5 ms | 17.6 ms | 15.2 ms |
| Scoped Dynamic | ✅ | 146.4 KB | 0.0% | 58.7% | 12.3 KB | 18.1 ms | 4.5 ms | 18.9 ms | 17.1 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 146.9 KB | 0.0% | 82.4% |
| `/en/about` | 146.2 KB | 0.0% | 88.2% |
| `/en/blog` | 146.3 KB | 0.0% | 84.7% |
| `/en/careers` | 146.5 KB | 0.0% | 87.1% |
| `/en/contact` | 146.3 KB | 0.0% | 97.7% |
| `/en/faq` | 146.2 KB | 0.0% | 88.2% |
| `/en/pricing` | 146.4 KB | 0.0% | 95.3% |
| `/en/products` | 146.2 KB | 0.0% | 90.6% |
| `/en/settings` | 146.6 KB | 0.0% | 94.2% |
| `/en/team` | 146.3 KB | 0.0% | 89.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 146.9 KB | 0.0% | 84.2% |
| `/fr/about` | 146.2 KB | 0.0% | 86.1% |
| `/fr/blog` | 146.3 KB | 0.0% | 87.1% |
| `/fr/careers` | 146.5 KB | 0.0% | 87.1% |
| `/fr/contact` | 146.3 KB | 0.0% | 98.0% |
| `/fr/faq` | 146.2 KB | 0.0% | 91.1% |
| `/fr/pricing` | 146.4 KB | 0.0% | 91.1% |
| `/fr/products` | 146.2 KB | 0.0% | 90.1% |
| `/fr/settings` | 146.6 KB | 0.0% | 93.1% |
| `/fr/team` | 146.3 KB | 0.0% | 90.1% |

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
| `/en/` | 146.9 KB | 0.0% | 82.4% |
| `/en/about` | 146.2 KB | 0.0% | 88.2% |
| `/en/blog` | 146.3 KB | 0.0% | 84.7% |
| `/en/careers` | 146.5 KB | 0.0% | 87.1% |
| `/en/contact` | 146.3 KB | 0.0% | 97.7% |
| `/en/faq` | 146.2 KB | 0.0% | 88.2% |
| `/en/pricing` | 146.4 KB | 0.0% | 95.3% |
| `/en/products` | 146.2 KB | 0.0% | 90.6% |
| `/en/settings` | 146.6 KB | 0.0% | 94.2% |
| `/en/team` | 146.3 KB | 0.0% | 89.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 146.9 KB | 0.0% | 84.2% |
| `/fr/about` | 146.2 KB | 0.0% | 86.1% |
| `/fr/blog` | 146.3 KB | 0.0% | 87.1% |
| `/fr/careers` | 146.5 KB | 0.0% | 87.1% |
| `/fr/contact` | 146.3 KB | 0.0% | 98.0% |
| `/fr/faq` | 146.2 KB | 0.0% | 91.1% |
| `/fr/pricing` | 146.4 KB | 0.0% | 91.1% |
| `/fr/products` | 146.2 KB | 0.0% | 90.1% |
| `/fr/settings` | 146.6 KB | 0.0% | 93.1% |
| `/fr/team` | 146.3 KB | 0.0% | 90.1% |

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
| `/en/` | 146.9 KB | 0.0% | 82.4% |
| `/en/about` | 146.2 KB | 0.0% | 88.2% |
| `/en/blog` | 146.3 KB | 0.0% | 84.7% |
| `/en/careers` | 146.5 KB | 0.0% | 87.1% |
| `/en/contact` | 146.3 KB | 0.0% | 97.7% |
| `/en/faq` | 146.2 KB | 0.0% | 88.2% |
| `/en/pricing` | 146.4 KB | 0.0% | 95.3% |
| `/en/products` | 146.2 KB | 0.0% | 90.6% |
| `/en/settings` | 146.6 KB | 0.0% | 94.2% |
| `/en/team` | 146.3 KB | 0.0% | 89.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 146.9 KB | 0.0% | 84.2% |
| `/fr/about` | 146.2 KB | 0.0% | 86.1% |
| `/fr/blog` | 146.3 KB | 0.0% | 87.1% |
| `/fr/careers` | 146.5 KB | 0.0% | 87.1% |
| `/fr/contact` | 146.3 KB | 0.0% | 98.0% |
| `/fr/faq` | 146.2 KB | 0.0% | 91.1% |
| `/fr/pricing` | 146.4 KB | 0.0% | 91.1% |
| `/fr/products` | 146.2 KB | 0.0% | 90.1% |
| `/fr/settings` | 146.6 KB | 0.0% | 93.1% |
| `/fr/team` | 146.3 KB | 0.0% | 90.1% |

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
| `/en/` | 146.9 KB | 0.0% | 0.0% |
| `/en/about` | 146.1 KB | 0.0% | 60.0% |
| `/en/blog` | 146.3 KB | 0.0% | 53.6% |
| `/en/careers` | 146.5 KB | 0.0% | 57.7% |
| `/en/contact` | 146.3 KB | 0.0% | 88.2% |
| `/en/faq` | 146.2 KB | 0.0% | 60.0% |
| `/en/pricing` | 146.4 KB | 0.0% | 78.9% |
| `/en/products` | 146.2 KB | 0.0% | 65.2% |
| `/en/settings` | 146.6 KB | 0.0% | 75.0% |
| `/en/team` | 146.2 KB | 0.0% | 62.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 146.9 KB | 0.0% | 0.0% |
| `/fr/about` | 146.1 KB | 0.0% | 53.3% |
| `/fr/blog` | 146.3 KB | 0.0% | 55.2% |
| `/fr/careers` | 146.5 KB | 0.0% | 55.2% |
| `/fr/contact` | 146.3 KB | 0.0% | 88.9% |
| `/fr/faq` | 146.2 KB | 0.0% | 64.0% |
| `/fr/pricing` | 146.4 KB | 0.0% | 64.0% |
| `/fr/products` | 146.2 KB | 0.0% | 61.5% |
| `/fr/settings` | 146.6 KB | 0.0% | 69.6% |
| `/fr/team` | 146.2 KB | 0.0% | 61.5% |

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
| 3.5.0 | 2.4 KB | 6.0 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 158.2 KB | 50.0% | 0.0% | 5.6 KB | 13.7 ms | 4.8 ms | 18.0 ms | 21.6 ms |
| Dynamic | ↳ Static | 158.2 KB | 50.0% | 0.0% | 5.6 KB | 13.7 ms | 4.8 ms | 18.0 ms | 21.6 ms |
| Scoped Static | ↳ Static | 158.2 KB | 50.0% | 0.0% | 5.6 KB | 13.7 ms | 4.8 ms | 18.0 ms | 21.6 ms |
| Scoped Dynamic | ↳ Static | 158.2 KB | 50.0% | 0.0% | 5.6 KB | 13.7 ms | 4.8 ms | 18.0 ms | 21.6 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 166.3 KB | 50.0% | 0.0% |
| `/en/about` | 162.3 KB | 57.1% | 0.0% |
| `/en/blog` | 157.5 KB | 50.0% | 0.0% |
| `/en/careers` | 158.0 KB | 53.6% | 0.0% |
| `/en/contact` | 153.7 KB | 55.6% | 0.0% |
| `/en/faq` | 161.9 KB | 48.0% | 0.0% |
| `/en/pricing` | 155.1 KB | 63.2% | 0.0% |
| `/en/products` | 156.1 KB | 54.2% | 0.0% |
| `/en/settings` | 155.0 KB | 52.6% | 0.0% |
| `/en/team` | 156.6 KB | 51.9% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 166.3 KB | 50.0% | 0.0% |
| `/fr/about` | 162.3 KB | 42.9% | 0.0% |
| `/fr/blog` | 157.5 KB | 50.0% | 0.0% |
| `/fr/careers` | 158.0 KB | 46.4% | 0.0% |
| `/fr/contact` | 153.7 KB | 44.4% | 0.0% |
| `/fr/faq` | 161.9 KB | 52.0% | 0.0% |
| `/fr/pricing` | 155.1 KB | 36.8% | 0.0% |
| `/fr/products` | 156.1 KB | 45.8% | 0.0% |
| `/fr/settings` | 155.0 KB | 47.4% | 0.0% |
| `/fr/team` | 156.6 KB | 48.1% | 0.0% |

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
| `/en/` | 166.3 KB | 50.0% | 0.0% |
| `/en/about` | 162.3 KB | 57.1% | 0.0% |
| `/en/blog` | 157.5 KB | 50.0% | 0.0% |
| `/en/careers` | 158.0 KB | 53.6% | 0.0% |
| `/en/contact` | 153.7 KB | 55.6% | 0.0% |
| `/en/faq` | 161.9 KB | 48.0% | 0.0% |
| `/en/pricing` | 155.1 KB | 63.2% | 0.0% |
| `/en/products` | 156.1 KB | 54.2% | 0.0% |
| `/en/settings` | 155.0 KB | 52.6% | 0.0% |
| `/en/team` | 156.6 KB | 51.9% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 166.3 KB | 50.0% | 0.0% |
| `/fr/about` | 162.3 KB | 42.9% | 0.0% |
| `/fr/blog` | 157.5 KB | 50.0% | 0.0% |
| `/fr/careers` | 158.0 KB | 46.4% | 0.0% |
| `/fr/contact` | 153.7 KB | 44.4% | 0.0% |
| `/fr/faq` | 161.9 KB | 52.0% | 0.0% |
| `/fr/pricing` | 155.1 KB | 36.8% | 0.0% |
| `/fr/products` | 156.1 KB | 45.8% | 0.0% |
| `/fr/settings` | 155.0 KB | 47.4% | 0.0% |
| `/fr/team` | 156.6 KB | 48.1% | 0.0% |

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
| `/en/` | 166.3 KB | 50.0% | 0.0% |
| `/en/about` | 162.3 KB | 57.1% | 0.0% |
| `/en/blog` | 157.5 KB | 50.0% | 0.0% |
| `/en/careers` | 158.0 KB | 53.6% | 0.0% |
| `/en/contact` | 153.7 KB | 55.6% | 0.0% |
| `/en/faq` | 161.9 KB | 48.0% | 0.0% |
| `/en/pricing` | 155.1 KB | 63.2% | 0.0% |
| `/en/products` | 156.1 KB | 54.2% | 0.0% |
| `/en/settings` | 155.0 KB | 52.6% | 0.0% |
| `/en/team` | 156.6 KB | 51.9% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 166.3 KB | 50.0% | 0.0% |
| `/fr/about` | 162.3 KB | 42.9% | 0.0% |
| `/fr/blog` | 157.5 KB | 50.0% | 0.0% |
| `/fr/careers` | 158.0 KB | 46.4% | 0.0% |
| `/fr/contact` | 153.7 KB | 44.4% | 0.0% |
| `/fr/faq` | 161.9 KB | 52.0% | 0.0% |
| `/fr/pricing` | 155.1 KB | 36.8% | 0.0% |
| `/fr/products` | 156.1 KB | 45.8% | 0.0% |
| `/fr/settings` | 155.0 KB | 47.4% | 0.0% |
| `/fr/team` | 156.6 KB | 48.1% | 0.0% |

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
| `/en/` | 166.3 KB | 50.0% | 0.0% |
| `/en/about` | 162.3 KB | 57.1% | 0.0% |
| `/en/blog` | 157.5 KB | 50.0% | 0.0% |
| `/en/careers` | 158.0 KB | 53.6% | 0.0% |
| `/en/contact` | 153.7 KB | 55.6% | 0.0% |
| `/en/faq` | 161.9 KB | 48.0% | 0.0% |
| `/en/pricing` | 155.1 KB | 63.2% | 0.0% |
| `/en/products` | 156.1 KB | 54.2% | 0.0% |
| `/en/settings` | 155.0 KB | 52.6% | 0.0% |
| `/en/team` | 156.6 KB | 51.9% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 166.3 KB | 50.0% | 0.0% |
| `/fr/about` | 162.3 KB | 42.9% | 0.0% |
| `/fr/blog` | 157.5 KB | 50.0% | 0.0% |
| `/fr/careers` | 158.0 KB | 46.4% | 0.0% |
| `/fr/contact` | 153.7 KB | 44.4% | 0.0% |
| `/fr/faq` | 161.9 KB | 52.0% | 0.0% |
| `/fr/pricing` | 155.1 KB | 36.8% | 0.0% |
| `/fr/products` | 156.1 KB | 45.8% | 0.0% |
| `/fr/settings` | 155.0 KB | 47.4% | 0.0% |
| `/fr/team` | 156.6 KB | 48.1% | 0.0% |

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
| 7.4.0 | 14.3 KB | 45.3 KB |

| Category | Status | Page JS avg (gz) | Locale leak % | Other page content leak % | Comp avg (gz) | E2E reactivity | React Profiler | Page load | Hydration |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Static | ✅ | 281.4 KB | 50.0% | 90.0% | 141.1 KB | 15.8 ms | 3.9 ms | 16.7 ms | 23.1 ms |
| Dynamic | ✅ | 164.4 KB | 0.0% | 90.0% | 26.0 KB | 17.1 ms | 4.3 ms | 14.2 ms | 15.6 ms |
| Scoped Static | ✅ | 273.6 KB | 34.7% | 90.0% | 132.9 KB | 13.7 ms | 4.8 ms | 19.1 ms | 18.5 ms |
| Scoped Dynamic | ✅ | 162.5 KB | 0.0% | 7.1% | 32.0 KB | 13.2 ms | 3.5 ms | 16.1 ms | 15.2 ms |

<details>
<summary><strong>Static</strong> — per-locale page bundle</summary>

**Locale: `en`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/en/` | 281.9 KB | 54.1% | 81.6% |
| `/en/about` | 281.2 KB | 54.1% | 88.5% |
| `/en/blog` | 281.3 KB | 54.1% | 85.1% |
| `/en/careers` | 281.5 KB | 54.1% | 87.4% |
| `/en/contact` | 281.2 KB | 54.1% | 98.9% |
| `/en/faq` | 281.2 KB | 54.1% | 88.5% |
| `/en/pricing` | 281.4 KB | 54.1% | 96.6% |
| `/en/products` | 281.2 KB | 54.1% | 90.8% |
| `/en/settings` | 281.6 KB | 54.1% | 94.3% |
| `/en/team` | 281.3 KB | 54.1% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 281.9 KB | 45.9% | 84.5% |
| `/fr/about` | 281.2 KB | 45.9% | 86.4% |
| `/fr/blog` | 281.3 KB | 45.9% | 87.4% |
| `/fr/careers` | 281.5 KB | 45.9% | 87.4% |
| `/fr/contact` | 281.2 KB | 45.9% | 98.1% |
| `/fr/faq` | 281.2 KB | 45.9% | 91.3% |
| `/fr/pricing` | 281.4 KB | 45.9% | 92.2% |
| `/fr/products` | 281.2 KB | 45.9% | 90.3% |
| `/fr/settings` | 281.6 KB | 45.9% | 93.2% |
| `/fr/team` | 281.3 KB | 45.9% | 89.3% |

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
| `/en/` | 164.9 KB | 0.0% | 82.4% |
| `/en/about` | 164.1 KB | 0.0% | 88.2% |
| `/en/blog` | 164.3 KB | 0.0% | 84.7% |
| `/en/careers` | 164.4 KB | 0.0% | 87.1% |
| `/en/contact` | 164.2 KB | 0.0% | 98.8% |
| `/en/faq` | 164.2 KB | 0.0% | 88.2% |
| `/en/pricing` | 164.4 KB | 0.0% | 96.5% |
| `/en/products` | 164.2 KB | 0.0% | 90.6% |
| `/en/settings` | 164.6 KB | 0.0% | 94.1% |
| `/en/team` | 164.2 KB | 0.0% | 89.4% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 164.9 KB | 0.0% | 84.3% |
| `/fr/about` | 164.1 KB | 0.0% | 86.3% |
| `/fr/blog` | 164.3 KB | 0.0% | 87.3% |
| `/fr/careers` | 164.4 KB | 0.0% | 87.3% |
| `/fr/contact` | 164.2 KB | 0.0% | 98.0% |
| `/fr/faq` | 164.2 KB | 0.0% | 91.2% |
| `/fr/pricing` | 164.4 KB | 0.0% | 92.2% |
| `/fr/products` | 164.2 KB | 0.0% | 90.2% |
| `/fr/settings` | 164.6 KB | 0.0% | 93.1% |
| `/fr/team` | 164.2 KB | 0.0% | 90.2% |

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
| `/en/` | 274.2 KB | 23.3% | 81.6% |
| `/en/about` | 273.5 KB | 23.3% | 88.5% |
| `/en/blog` | 273.5 KB | 23.3% | 85.1% |
| `/en/careers` | 273.6 KB | 23.3% | 87.4% |
| `/en/contact` | 273.4 KB | 23.3% | 98.9% |
| `/en/faq` | 273.4 KB | 23.3% | 88.5% |
| `/en/pricing` | 273.6 KB | 23.3% | 96.6% |
| `/en/products` | 273.4 KB | 23.3% | 90.8% |
| `/en/settings` | 273.8 KB | 23.3% | 94.3% |
| `/en/team` | 273.5 KB | 23.3% | 88.5% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 274.2 KB | 46.1% | 84.3% |
| `/fr/about` | 273.5 KB | 46.1% | 86.3% |
| `/fr/blog` | 273.5 KB | 46.1% | 87.3% |
| `/fr/careers` | 273.6 KB | 46.1% | 87.3% |
| `/fr/contact` | 273.4 KB | 46.1% | 98.0% |
| `/fr/faq` | 273.4 KB | 46.1% | 91.2% |
| `/fr/pricing` | 273.6 KB | 46.1% | 92.2% |
| `/fr/products` | 273.4 KB | 46.1% | 90.2% |
| `/fr/settings` | 273.8 KB | 46.1% | 93.1% |
| `/fr/team` | 273.5 KB | 46.1% | 90.2% |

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
| `/en/` | 163.1 KB | 0.0% | 0.0% |
| `/en/about` | 162.3 KB | 0.0% | 0.0% |
| `/en/blog` | 162.4 KB | 0.0% | 0.0% |
| `/en/careers` | 162.5 KB | 0.0% | 0.0% |
| `/en/contact` | 162.3 KB | 0.0% | 0.0% |
| `/en/faq` | 162.3 KB | 0.0% | 0.0% |
| `/en/pricing` | 162.5 KB | 0.0% | 0.0% |
| `/en/products` | 162.3 KB | 0.0% | 11.1% |
| `/en/settings` | 162.7 KB | 0.0% | 0.0% |
| `/en/team` | 162.3 KB | 0.0% | 0.0% |

**Locale: `fr`**

| Page | JS (gz) | Locale leak % | Page leak % |
| :--- | ---: | ---: | ---: |
| `/fr/` | 163.1 KB | 0.0% | 5.9% |
| `/fr/about` | 162.3 KB | 0.0% | 6.7% |
| `/fr/blog` | 162.4 KB | 0.0% | 7.1% |
| `/fr/careers` | 162.5 KB | 0.0% | 7.1% |
| `/fr/contact` | 162.3 KB | 0.0% | 33.3% |
| `/fr/faq` | 162.3 KB | 0.0% | 10.0% |
| `/fr/pricing` | 162.5 KB | 0.0% | 11.1% |
| `/fr/products` | 162.3 KB | 0.0% | 41.2% |
| `/fr/settings` | 162.7 KB | 0.0% | 0.0% |
| `/fr/team` | 162.3 KB | 0.0% | 9.1% |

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
