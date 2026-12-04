# T3 Code web — General Translation vs Intlayer (English and French)

## Runtime

Medians of 3 cold loads per route and locale, alternating builds, CPU throttle ×4, network 100/5000/2000 (RTT ms / down kbps / up kbps), Apple M1 Pro, Chromium 153.0.8010.12. Servers on 127.0.0.1 (no network latency): byte counts matter more than load times for remote users.

### EN: geometric mean over 3 routes

|  | GT | Intlayer | Δ |
| --- | ---: | ---: | ---: |
| Heading visible | 10620 ms | 11482 ms | +8.1% |
| FCP | 256 ms | 580 ms | +126.5% |
| LCP | 10648 ms | 11322 ms | +6.3% |
| Total blocking time | 1290 ms | 1398 ms | +8.4% |
| Script time | 1611 ms | 1855 ms | +15.1% |
| JS downloaded before heading | 3344.5 kB | 3468.5 kB | +3.7% |
| Catalog bytes before heading | 0.0 kB | 95.0 kB | +9502959777.1% |
| JS transferred (heading + 500 ms) | 3345.1 kB | 3468.6 kB | +3.7% |
| Catalog bytes transferred | 0.0 kB | 95.2 kB | +9521271854.0% |
| Catalog requests | 0 | 68 | +6756586064.2% |
| JS requests | 331 | 394 | +18.9% |
| JS heap | 35.7 MB | 38.7 MB | +8.4% |

### EN: per route

| Route | Heading GT | Heading Intlayer | Δ | JS before heading GT | Intlayer | Δ | Catalog GT | Catalog Intlayer |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` | 10424 ms | 11415 ms | +9.5% | 3292.3 kB | 3412.3 kB | +3.6% | 0.0 kB | 88.8 kB |
| `/settings/general` | 10701 ms | 11328 ms | +5.9% | 3325.4 kB | 3445.2 kB | +3.6% | 0.0 kB | 94.6 kB |
| `/settings/providers` | 10737 ms | 11707 ms | +9.0% | 3417.1 kB | 3549.3 kB | +3.9% | 0.0 kB | 102.7 kB |

### FR: geometric mean over 3 routes

|  | GT | Intlayer | Δ |
| --- | ---: | ---: | ---: |
| Heading visible | 10936 ms | 11448 ms | +4.7% |
| FCP | 251 ms | 584 ms | +133.1% |
| LCP | 11078 ms | 11291 ms | +1.9% |
| Total blocking time | 1243 ms | 1372 ms | +10.3% |
| Script time | 1577 ms | 1826 ms | +15.8% |
| JS downloaded before heading | 3641.8 kB | 3478.4 kB | -4.5% |
| Catalog bytes before heading | 297.3 kB | 105.0 kB | -64.7% |
| JS transferred (heading + 500 ms) | 3642.4 kB | 3478.6 kB | -4.5% |
| Catalog bytes transferred | 297.3 kB | 105.2 kB | -64.6% |
| Catalog requests | 1 | 68 | +6656.6% |
| JS requests | 332 | 394 | +18.6% |
| JS heap | 37.3 MB | 38.9 MB | +4.3% |

### FR: per route

| Route | Heading GT | Heading Intlayer | Δ | JS before heading GT | Intlayer | Δ | Catalog GT | Catalog Intlayer |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` | 10805 ms | 11285 ms | +4.4% | 3589.6 kB | 3421.4 kB | -4.7% | 297.3 kB | 97.9 kB |
| `/settings/general` | 11009 ms | 11217 ms | +1.9% | 3622.7 kB | 3455.1 kB | -4.6% | 297.3 kB | 104.6 kB |
| `/settings/providers` | 10994 ms | 11855 ms | +7.8% | 3714.4 kB | 3560.3 kB | -4.1% | 297.3 kB | 113.6 kB |
