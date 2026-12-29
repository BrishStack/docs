# এক CLI-তেই সব

`@brishstack/cli` install করলে একটা command পাবেন: `brishstack`, ছোট করে `bstack`। Project create করা, dev server চালানো, package বা component add করা, icon search, theme customize, health check, সব package একসঙ্গে upgrade, সবই এটা দিয়ে হয়।

> [!NOTE]
> এটা এখনো npm-এ আসেনি। তাই প্রথম release-এর আগে এই page-এর command-গুলো চালালে কিছু পাবেন না। Package-গুলো নিজে build করতে চাইলে [Start guide](start.md)-টা দেখুন।

## নতুন project create করুন

```sh tab=npm
npm create brishstack
```

```sh tab=pnpm
pnpm create brishstack
```

```sh tab=yarn
yarn create brishstack
```

```sh tab=bun
bun create brishstack
```

Command-টা আপনাকে কয়েকটা প্রশ্ন করবে: কোন template (`app`, `minimal`, `docs`, `html` নাকি `library`), সঙ্গে কী কী লাগবে (`router`, `ui`, `primitives`, `icons`, `store`), theme-এর রং আর corner কেমন হবে। বাকিটা সে নিজেই করে: কোন package manager চালান সেটা বুঝে নেয়, সব install করে, git-ও চালু করে দেয়।

CI বা script থেকে চালালে প্রশ্নের দরকার নেই, সরাসরি বলে দিন:

```sh
npx @brishstack/cli create my-app --template minimal --no-install --no-git --yes
```

## Interactive dev server

BrishStack app, docs site বা CSS project, যেটার ভেতরেই থাকুন, `brishstack dev` চালান। ভেতরে Vite, `bspress dev` নাকি `bscss --watch` লাগবে, সে নিজেই বোঝে। চলার সময় এক key চাপলেই:

| চাপুন | যা হবে |
| --- | --- |
| `o` | Browser-এ খুলবে |
| `a` | `@brishstack/*` package বা `ui` component যোগ হবে |
| `t` | Theme action বা Theme Builder খুলবে |
| `i` | ৩০৪টা icon আর ৩২টা logo-র মধ্যে খুঁজতে পারবেন |
| `d` | `doctor` health check চলবে |
| `c` | কোন কোন CSS class তৈরি হয়েছে দেখাবে |
| `r` | Dev server restart হবে |
| `?` | সব shortcut দেখাবে |
| `q` | বন্ধ হবে, terminal আগের অবস্থায় ফিরবে |

CI-এর মতো non-interactive environment-এ shortcut কাজ করে না, `dev` শুধু ভেতরের process-এর output দেখায়।

## সব command এক নজরে

| Command | কাজ |
| --- | --- |
| `brishstack create [dir]` | প্রশ্ন করে নতুন project বানায় |
| `brishstack add [names...]` | `@brishstack/*` package বা `ui` component যোগ করে, সঙ্গে `tsconfig.json`, `vite.config.*` আর CSS-ও ঠিক করে দেয় |
| `brishstack dev` | dev server চালায় |
| `brishstack doctor [--fix]` | Package-এর version মিলছে কি না, JSX, Vite plugin, CSS, আর Node ও Vite-এর version ঠিক আছে কি না দেখে |
| `brishstack upgrade [--check]` | Install করা সব `@brishstack/*` package একসঙ্গে update করে, বা আগে দেখায় কী কী বদলাবে |
| `brishstack icons [query]` | ৩০৪টা icon আর ৩২টা logo-র মধ্যে খোঁজে, SVG path দেখায়, import copy করে দেয় |
| `brishstack theme [action]` | `init`, `apply`, `import` চালায়, বা Theme Builder খোলে |
| `brishstack info` | কোন package-এর কোন version আছে, কোন package manager চলছে আর কোন কোন CLI পাওয়া যাচ্ছে, দেখায় |

সব command-এই `--json` দিলে output আসে JSON-এ, আর `--yes` দিলে কোনো প্রশ্ন করে না।

## Package-এর নিজের CLI-ও আছে

প্রতিটা package-এর ছোট CLI আগের মতোই আলাদা চলে। `brishstack` নিজে নতুন করে কিছু করে না, শুধু ওদের `runCli()` call করে:

| আলাদা command | Package | `brishstack` দিয়ে |
| --- | --- | --- |
| `bsc` | `@brishstack/compiler` | `brishstack compile <src> --out-dir <dir>` |
| `bscss` | `@brishstack/css` | `brishstack css <build\|list>` |
| `bsui` | `@brishstack/ui` | `brishstack ui <init\|apply\|import\|add>` |
| `bspress` | `@brishstack/press` | `brishstack press <init\|dev\|build\|check\|preview>` |

শুধু একটা package ব্যবহার করছেন, ধরুন পুরোনো project-এ কেবল `@brishstack/css`? তাহলে `@brishstack/cli` install করার দরকারই নেই।
