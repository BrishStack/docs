# এক CLI-তেই সব

`@brishstack/cli` ইনস্টল করলে একটা কমান্ড পাবেন: `brishstack`, ছোট করে `bstack`। প্রজেক্ট খোলা, dev server চালানো, প্যাকেজ বা component যোগ করা, আইকন খোঁজা, থিম বদলানো, কোথাও সমস্যা আছে কি না দেখা, সব প্যাকেজ একসঙ্গে আপডেট করা, সবই এটা দিয়ে হয়।

> [!NOTE]
> এটা এখনো npm-এ আসেনি। তাই প্রথম রিলিজের আগে এই পেজের কমান্ডগুলো চালালে কিছু পাবেন না। প্যাকেজগুলো নিজে build করতে চাইলে [শুরু](start.md) পেজটা দেখুন।

## নতুন প্রজেক্ট খুলুন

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

কমান্ডটা আপনাকে কয়েকটা প্রশ্ন করবে: কোন template (`app`, `minimal`, `docs`, `html` নাকি `library`), সঙ্গে কী কী লাগবে (`router`, `ui`, `primitives`, `icons`, `store`), থিমের রং আর কোনা কেমন হবে। বাকিটা সে নিজেই করে: কোন package manager চালান সেটা বুঝে নেয়, সব ইনস্টল করে, git-ও চালু করে দেয়।

CI বা script থেকে চালালে প্রশ্নের দরকার নেই, সরাসরি বলে দিন:

```sh
npx @brishstack/cli create my-app --template minimal --no-install --no-git --yes
```

## Dev server, হাতের কাছে সব টুল

BrishStack অ্যাপ, ডকস সাইট বা CSS প্রজেক্ট, যেটার ভেতরেই থাকুন, `brishstack dev` চালান। ভেতরে Vite, `bspress dev` নাকি `bscss --watch` লাগবে, সে নিজেই বোঝে। চলার সময় এক চাপেই এগুলো পাবেন:

| চাপুন | যা হবে |
| --- | --- |
| `o` | ব্রাউজারে খুলবে |
| `a` | `@brishstack/*` প্যাকেজ বা `ui` component যোগ হবে |
| `t` | থিমের কাজ, বা Theme Builder খুলবে |
| `i` | ৩০৪টা আইকন আর ৩২টা লোগোর মধ্যে খুঁজতে পারবেন |
| `d` | `doctor` চলবে, মানে প্রজেক্ট ঠিকঠাক আছে কি না দেখবে |
| `c` | কোন কোন CSS ক্লাস তৈরি হয়েছে দেখাবে |
| `r` | dev server আবার চালু হবে |
| `?` | সব শর্টকাট দেখাবে |
| `q` | বন্ধ হবে, টার্মিনাল আগের অবস্থায় ফিরবে |

CI-এর মতো জায়গায় এসব শর্টকাট কাজ করে না, সেখানে `dev` শুধু ভেতরের প্রোগ্রামের output দেখিয়ে যায়।

## সব কমান্ড এক নজরে

| কমান্ড | কাজ |
| --- | --- |
| `brishstack create [dir]` | প্রশ্ন করে নতুন প্রজেক্ট বানায় |
| `brishstack add [names...]` | `@brishstack/*` প্যাকেজ বা `ui` component যোগ করে, সঙ্গে `tsconfig.json`, `vite.config.*` আর CSS-ও ঠিক করে দেয় |
| `brishstack dev` | dev server চালায় |
| `brishstack doctor [--fix]` | প্যাকেজের ভার্সন মিলছে কি না, JSX, Vite plugin, CSS, আর Node ও Vite-এর ভার্সন ঠিক আছে কি না দেখে |
| `brishstack upgrade [--check]` | ইনস্টল করা সব `@brishstack/*` প্যাকেজ একসঙ্গে আপডেট করে, বা আগে দেখায় কী কী বদলাবে |
| `brishstack icons [query]` | ৩০৪টা আইকন আর ৩২টা লোগোর মধ্যে খোঁজে, SVG path দেখায়, import কপি করে দেয় |
| `brishstack theme [action]` | `init`, `apply`, `import` চালায়, বা Theme Builder খোলে |
| `brishstack info` | কোন প্যাকেজের কোন ভার্সন আছে, কোন package manager চলছে আর কোন কোন CLI পাওয়া যাচ্ছে, দেখায় |

সব কমান্ডেই `--json` দিলে output আসে JSON-এ, আর `--yes` দিলে কোনো প্রশ্ন করে না।

## প্যাকেজের নিজের CLI-ও আছে

প্রতিটা প্যাকেজের ছোট CLI আগের মতোই আলাদা চলে। `brishstack` নিজে নতুন করে কিছু করে না, শুধু ওদের `runCli()`-কে ডেকে দেয়:

| আলাদা কমান্ড | প্যাকেজ | `brishstack` দিয়ে |
| --- | --- | --- |
| `bsc` | `@brishstack/compiler` | `brishstack compile <src> --out-dir <dir>` |
| `bscss` | `@brishstack/css` | `brishstack css <build\|list>` |
| `bsui` | `@brishstack/ui` | `brishstack ui <init\|apply\|import\|add>` |
| `bspress` | `@brishstack/press` | `brishstack press <init\|dev\|build\|check\|preview>` |

শুধু একটা প্যাকেজ ব্যবহার করছেন, ধরুন পুরোনো প্রজেক্টে কেবল `@brishstack/css`? তাহলে `@brishstack/cli` ইনস্টল করার দরকারই নেই।
