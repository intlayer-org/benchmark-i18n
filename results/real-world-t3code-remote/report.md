# T3 Code web — General Translation vs Intlayer (English and French)

## Runtime

Medians of 5 cold loads per route and locale, alternating builds, CPU throttle ×1, network 50/20000/5000 (RTT ms / down kbps / up kbps), Apple M1 Pro, Chromium 153.0.8010.12. Servers on 127.0.0.1 (no network latency): byte counts matter more than load times for remote users.

### EN: geometric mean over 6 routes

|  | GT | Intlayer | Δ |
| --- | ---: | ---: | ---: |
| Heading visible | 4109 ms | 4557 ms | +10.9% |
| FCP | 141 ms | 307 ms | +118.5% |
| LCP | 1463 ms | 1927 ms | +31.7% |
| Total blocking time | 190 ms | 231 ms | +21.5% |
| Script time | 398 ms | 452 ms | +13.3% |
| JS downloaded before heading | 3331.5 kB | 3451.4 kB | +3.6% |
| Catalog bytes before heading | 0.0 kB | 92.8 kB | +9279827897.4% |
| JS transferred (heading + 500 ms) | 3362.9 kB | 3483.1 kB | +3.6% |
| Catalog bytes transferred | 0.0 kB | 93.1 kB | +9314584931.2% |
| Catalog requests | 0 | 66 | +6633122466.9% |
| JS requests | 330 | 391 | +18.6% |
| JS heap | 37.2 MB | 40.2 MB | +8.1% |

### EN: per route

| Route | Heading GT | Heading Intlayer | Δ | JS before heading GT | Intlayer | Δ | Catalog GT | Catalog Intlayer |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` | 4046 ms | 4632 ms | +14.5% | 3292.3 kB | 3412.3 kB | +3.6% | 0.0 kB | 88.8 kB |
| `/settings/general` | 4155 ms | 4527 ms | +9.0% | 3323.6 kB | 3443.1 kB | +3.6% | 0.0 kB | 94.6 kB |
| `/settings/appearance` | 4209 ms | 4626 ms | +9.9% | 3399.9 kB | 3520.1 kB | +3.5% | 0.0 kB | 97.1 kB |
| `/settings/providers` | 4156 ms | 4621 ms | +11.2% | 3417.1 kB | 3548.8 kB | +3.9% | 0.0 kB | 102.7 kB |
| `/settings/keybindings` | 4147 ms | 4565 ms | +10.1% | 3339.1 kB | 3458.8 kB | +3.6% | 0.0 kB | 95.8 kB |
| `/usage` | 3949 ms | 4374 ms | +10.8% | 3220.7 kB | 3330.1 kB | +3.4% | 0.0 kB | 81.4 kB |

### FR: geometric mean over 6 routes

|  | GT | Intlayer | Δ |
| --- | ---: | ---: | ---: |
| Heading visible | 4192 ms | 4566 ms | +8.9% |
| FCP | 141 ms | 310 ms | +120.4% |
| LCP | 2541 ms | 3004 ms | +18.2% |
| Total blocking time | 197 ms | 228 ms | +15.7% |
| Script time | 416 ms | 465 ms | +11.6% |
| JS downloaded before heading | 3628.8 kB | 3461.2 kB | -4.6% |
| Catalog bytes before heading | 297.3 kB | 102.5 kB | -65.5% |
| JS transferred (heading + 500 ms) | 3660.3 kB | 3492.8 kB | -4.6% |
| Catalog bytes transferred | 297.3 kB | 102.9 kB | -65.4% |
| Catalog requests | 1 | 66 | +6533.1% |
| JS requests | 331 | 391 | +18.2% |
| JS heap | 39.1 MB | 40.2 MB | +2.8% |

### FR: per route

| Route | Heading GT | Heading Intlayer | Δ | JS before heading GT | Intlayer | Δ | Catalog GT | Catalog Intlayer |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` | 4132 ms | 4666 ms | +12.9% | 3589.6 kB | 3421.4 kB | -4.7% | 297.3 kB | 97.9 kB |
| `/settings/general` | 4206 ms | 4540 ms | +7.9% | 3620.9 kB | 3453.0 kB | -4.6% | 297.3 kB | 104.6 kB |
| `/settings/appearance` | 4266 ms | 4702 ms | +10.2% | 3697.2 kB | 3530.3 kB | -4.5% | 297.3 kB | 107.4 kB |
| `/settings/providers` | 4225 ms | 4655 ms | +10.2% | 3714.4 kB | 3559.7 kB | -4.2% | 297.3 kB | 113.6 kB |
| `/settings/keybindings` | 4270 ms | 4555 ms | +6.7% | 3636.3 kB | 3468.9 kB | -4.6% | 297.3 kB | 105.9 kB |
| `/usage` | 4058 ms | 4288 ms | +5.7% | 3518.0 kB | 3338.4 kB | -5.1% | 297.3 kB | 89.7 kB |

### Broken routes

- **intlayer** en `/settings/appearance` cold load rendered the error boundary in 1/5 runs

- **intlayer** fr `/settings/appearance` cold load rendered the error boundary in 1/5 runs
