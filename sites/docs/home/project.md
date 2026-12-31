---
title: Status, roadmap, versions
---

# The project

Where it stands, what comes next, what a version promises, where it runs, how fast it is, and how to tell us something.

## Status

> [!NOTE]
> All packages are on npm since 31 December 2026, as `0.1`. Names and details can still change until `1.0.0`.

All eight packages are built and tested, and each has its guides. Every check passes on GitHub, from clean copies. Still to do:

- try them by hand on an iPhone, on more of Android than three components, with screen readers, and on Windows.

They have been tried in [three larger apps](/examples), and js was [compared with six other libraries](https://js.brishstack.com/docs/compare).

BrishStack is made by one person, [Amin Babu](https://github.com/aminbabu). If you depend on it, count that as a risk. Everything is under the MIT licence, so you can always go on with your own copy. How decisions are made is written down in [the governance](https://github.com/BrishStack/.github/blob/main/GOVERNANCE.md).

## What comes next

A plan, and no promise. It has no dates, because dates for a small project are guesses.

| When | What |
| --- | --- |
| Next | the checks above |
| Until `1.0.0` | real use, which is expected to change some names. A product made with these packages has to run on them for at least a month |
| After it | an editor for text made of blocks |

Some things we do not plan, so that you need not wait for them:

- a layer that runs React components;
- browsers older than [the last two versions](#browsers), and CommonJS;
- `tailwind.config.js` and `@apply` in css. Settings are written in CSS;
- pages drawn by PHP. That needs Node, Bun or Deno.

You can move something up: [tell us](#feedback) about a page that broke or a number you measured. The long lists are in the roadmaps of [all packages](https://github.com/BrishStack/.github/blob/main/ROADMAP.md), [js](https://github.com/BrishStack/js/blob/main/ROADMAP.md) and [css](https://github.com/BrishStack/css/blob/main/ROADMAP.md).

## Versions

The version numbers follow [Semantic Versioning](https://semver.org).

| Before 1.0 | Can it break your code? |
| --- | --- |
| `0.1.0` to `0.1.1` | no, only fixes |
| `0.1.0` to `0.2.0` | yes. Each change that can is in the list of changes |

Use a range with `~` until 1.0, such as `~0.1.0`. The five packages of js (`signals`, `js`, `store`, `web` and `compiler`) always have the same number: update them together.

A package becomes `1.0.0` when its types are checked and its tests pass in three browser engines, its guides are complete, and it has been in daily use in a real product for at least a month. After that, only a new first number can break your code, and what goes away is marked at least one release earlier.

[All the rules](https://github.com/BrishStack/.github/blob/main/VERSIONING.md)

## Browsers

| | Supported |
| --- | --- |
| Chrome, Edge, Firefox, Safari | the last two versions |
| Safari on iPhone and iPad | iOS 16 and later. The styles of css need 16.4 |
| Node.js | 22 and later. We test 22, 24 and 26 |
| Bun and Deno | Bun 1 and Deno 2, for drawing pages on a server |
| TypeScript | 5 and 7 |

The tests run in Chromium, Firefox and WebKit, the engine of Safari. That is not the same as a real iPhone: what goes wrong only there, the tests do not find. Everything is written as ES modules. There is no CommonJS build.

What each package adds to this: [all packages](https://github.com/BrishStack/.github/blob/main/COMPATIBILITY.md), [js](https://github.com/BrishStack/js/blob/main/COMPATIBILITY.md) and [css](https://github.com/BrishStack/css/blob/main/COMPATIBILITY.md).

## Benchmarks

Measured on one Apple M1, by us, with cases we chose. Take them as a hint, and run them on your own machine.

| What | Ours | The other | |
| --- | ---: | ---: | --- |
| js: one signal that a thousand effects read | 22.3 µs | 145 µs | SolidJS 2.0.5 |
| js: the script of a small app | 7.0 kB | 67.8 kB | React 19.3.1 |
| | | 7.5 kB | Preact 11.3.0 |
| js: draw 1,000 rows of a table | 15.8 ms | 18.4 ms | React 19.3.1 |
| | | 15.8 ms | Solid 2.0.6 |
| js: remove one of 1,000 rows | 1.91 ms | 1.76 ms | Solid 2.0.6 |
| css: a build with 2,767 classes | 13.1 ms | 20.2 ms | Tailwind CSS 4.3.5, its JavaScript package |
| css: a build with mostly unknown classes | 226 ms | 133 ms | Tailwind CSS 4.3.5, its JavaScript package |

The engine of js is fast, but drawing is most of the work in a real page, and there most libraries are close: Solid is a little ahead of us, and our apps are the smallest. [All seven beside each other](https://js.brishstack.com/docs/compare), with Vue, Svelte and Angular too.

How each number was made, and how to repeat it: [js](https://github.com/BrishStack/js/blob/main/BENCHMARKS.md) and [css](https://github.com/BrishStack/css/blob/main/BENCHMARKS.md).

## Feedback

Tried something? Tell us how it went, also when nothing broke. A guide that was hard to follow is worth a message. While a package is on `0.x`, what you say can still change its names and its design.

[Open an issue](https://github.com/BrishStack/.github/issues/new/choose) and choose what fits:

| Choose | When |
| --- | --- |
| Feedback | you tried a package, and want to say how it went |
| Bug report | something does not do what its guide says |
| Feature request | something is missing |

For a question the guides do not answer, use [Q&A](https://github.com/BrishStack/docs/discussions/categories/q-a). To show what you made, use [Show and tell](https://github.com/BrishStack/docs/discussions/categories/show-and-tell).

Both need a GitHub account, and everyone can read them. A maintainer reads everything, but there is only one, so an answer can take a while. [What happens with it](https://github.com/BrishStack/.github/blob/main/SUPPORT.md)

## Security

Found a way to do harm with one of the packages? Please tell us in private, not in an issue. Write to [security@brishstack.com](mailto:security@brishstack.com), or use "Report a vulnerability" under "Security" in the repository.

Say which package and version it is, what someone could do with it, and how to see it happen.

- Within 3 working days you hear that we have your report.
- Within 10 working days we say whether it is a problem, and agree with you on a day to make it public.
- The fix comes with a public notice that names you, unless you do not want that.

Before 1.0, only the newest `0.x` release gets these fixes. [The whole policy](https://github.com/BrishStack/.github/blob/main/SECURITY.md)
