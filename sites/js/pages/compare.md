# Compared with others

React, Preact, Vue, Svelte, Solid and Angular are good, free, and used in real products. js is new. Here is when each fits, and what we measured with the same small app in all seven.

## Which one?

| Take | When |
| --- | --- |
| **React** | you want the most ready parts, answers and people who know it, or an app for phones with React Native |
| **Angular** | a large team wants one set way for forms, requests and tests |
| **Vue** or **Svelte** | you like to write templates, and want a grown framework around them |
| **Preact** | you know React, and the page has to stay small |
| **Solid** | you like how js works, and want it with years of use behind it |
| **js** | you want small pages where only the changed place is written again, and packages for styles, components and pages that fit together |

js is new: its first release was on 31 December 2026. If that matters to you, take one of the others: they have years of use, and an answer to most questions on the web.

## Size, start and memory

Two apps, written for each as its own guide does. The **counter** is one button. The **table** has rows that you add, change, choose, swap and remove. Lower is better everywhere.

|  | Counter, kB | Table, kB | Start, ms | Memory with 10,000 rows, MB | After clearing, MB |
| --- | ---: | ---: | ---: | ---: | ---: |
| BrishStack | 4.9 | 7.0 | 20.8 | 9.8 | 1.59 |
| Angular | 32.4 | 37.9 | 36.2 | 14.6 | 2.23 |
| Preact | 5.5 | 7.5 | 20.6 | 21.7 | 1.39 |
| React | 67.2 | 67.8 | 57.0 | 16.4 | 2.45 |
| Solid | 11.4 | 14.4 | 22.9 | 11.3 | 1.63 |
| Svelte | 11.0 | 15.3 | 23.3 | 14.6 | 1.70 |
| Vue | 24.1 | 25.0 | 27.5 | 16.8 | 1.67 |
| By hand | 0.1 | 0.8 | 17.4 | 2.3 | 1.25 |

- **Size** is the whole script of the app, compressed with gzip. This is where js stands out, and only Preact is as small. The larger your own code gets, the less this part counts.
- **Start** is the time from the script to a button on the page, on a processor as slow as in a cheap phone. The download is not in it. Preact starts as fast as js.
- **Memory** is what the script keeps. js needs the least for many rows. After clearing them, Preact gives back more.

## Updates

| ms | BrishStack | Angular | Preact | React | Solid | Svelte | Vue | By hand |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Create 1,000 rows | 15.8 | 17.1 | 19.8 | 18.4 | 15.8 | 16.8 | 16.9 | 15.7 |
| Create 10,000 rows | 171.0 | 180.8 | 208.5 | 301.2 | 167.0 | 178.3 | 180.5 | 179.2 |
| Replace all 1,000 | 17.8 | 20.3 | 23.5 | 22.2 | 17.9 | 18.8 | 18.8 | 17.3 |
| Add 1,000 to 1,000 | 19.0 | 19.7 | 22.4 | 20.0 | 17.5 | 18.9 | 18.8 | 17.4 |
| Change every 10th of 1,000 | 4.04 | 4.41 | 4.89 | 4.75 | 4.05 | 4.39 | 4.56 | 4.02 |
| Select one of 1,000 | 0.09 | 0.27 | 0.36 | 0.48 | 0.21 | 0.60 | 0.27 | 0.01 |
| Swap two of 1,000 | 2.04 | 1.95 | 2.32 | 17.0 | 1.87 | 2.29 | 2.26 | 1.56 |
| Remove one of 1,000 | 1.91 | 2.07 | 2.23 | 2.52 | 1.76 | 2.13 | 2.46 | 1.51 |
| Clear 1,000 | 2.50 | 2.93 | 2.41 | 3.25 | 2.26 | 2.53 | 2.62 | 1.86 |

- **Solid is faster than js in five of the nine lines,** by 2 to 10%, and in the same five in both of our runs. Three are level, and js is ahead in choosing a row, where both need less than a quarter of a millisecond.
- **Most are close.** Much of each time is the work of the browser itself, which nobody can save. The last column shows it: the same app without any library.
- **React needs long for a swap,** because it moves nearly all rows between the two. In a table of 20 rows nobody sees that.
- **A difference under 10% says little** when only one run shows it. Our two full runs differed by up to 11%, and half of the numbers by less than 2%.

A fast library does not make a fast app. Large pictures, slow requests and too much code of your own cost more than all of the above.

## How we measured

Each app is built with its library's own tool. Before the clock starts, all have to show the same table after each of 11 steps, clicks included. Then every app takes its turn, in another order each time, always in a new page, and the table has the middle of 50 runs. The counter's start is the middle of 15, and the memory that of 5.

We made the apps and chose the cases, on one Apple M1 with 8 GB. That is a hint and not a judgement. **Not measured:** drawing on a server, taking over its page, a real phone, and a large app.

[The apps](https://github.com/BrishStack/js/tree/main/bench/libraries/apps), [every single sample](https://github.com/BrishStack/js/tree/main/bench/libraries/results) and [how to run it yourself](https://github.com/BrishStack/js/blob/main/BENCHMARKS.md#how-to-reproduce) are open.

> [!NOTE]
> Measured on 30 December 2026 in Chromium 160, with React 19.3.1, Preact 11.3.0, Vue 3.5.48, Svelte 5.64.0, Solid 2.0.6, Angular 22.3.4 and js before its first release. Is one of the apps not as you would write it? [Tell us](https://github.com/BrishStack/js/issues).
