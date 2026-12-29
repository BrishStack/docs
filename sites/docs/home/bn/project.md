---
title: Status, roadmap, versions
---

# Project status

Project এখন কোথায় আছে, roadmap, versioning, browser support, benchmark, আর security issue পেলে কোথায় জানাবেন।

## Status

> [!NOTE]
> `@brishstack/tsconfig` ছাড়া আর কিছুই এখনো npm-এ নেই। প্রথম release `0.1.0` আসার আগ পর্যন্ত নাম আর খুঁটিনাটি বদলাতে পারে।

আটটা package-ই বানানো আর test করা শেষ, সবগুলোর guide-ও আছে। তবে প্রথম release-এর আগে এই কাজগুলো বাকি:

- আসল iPhone-এ, screen reader দিয়ে, আর Linux ও Windows-এ চালিয়ে দেখা;
- এগুলো দিয়ে বড় কয়েকটা app বানানো;
- js-কে একটার বেশি framework-এর সঙ্গে তুলনা করা।

BrishStack একজনের বানানো, [Amin Babu](https://github.com/aminbabu)। এর ওপর ভরসা করলে এটাকেও একটা ঝুঁকি হিসেবে ধরুন। তবে সবকিছুর license MIT, তাই যা-ই হোক, নিজের copy নিয়ে আপনি সব সময় এগোতে পারবেন। সিদ্ধান্তগুলো কীভাবে নেওয়া হয়, সেটা লেখা আছে [js-এর governance-এ](https://github.com/BrishStack/js/blob/main/GOVERNANCE.md)।

## Roadmap

এটা শুধু plan, কথা দিচ্ছি না। Date-ও নেই, কারণ ছোট project-এ date মানেই আন্দাজ।

| কখন | কী |
| --- | --- |
| `0.1.0`-এর আগে | ওপরের কাজগুলো শেষ করা, তারপর সব package npm-এ |
| `1.0.0` পর্যন্ত | সত্যিকারের কাজে লাগানো। তাতে কিছু নাম বদলাবে বলেই ধরে রেখেছি। এই package-এ বানানো একটা product অন্তত এক মাস চলতে হবে |
| তারপর | একটা block editor |

কিছু জিনিস আমরা করব না, তাই ওগুলোর জন্য বসে থাকবেন না:

- React compatibility layer;
- [শেষ দুই version-এর](#browsers) চেয়ে পুরোনো browser, আর CommonJS;
- css-এ `tailwind.config.js` আর `@apply`। Config সব CSS-এই লেখা হয়;
- PHP দিয়ে page render করা। এর জন্য Node, Bun বা Deno লাগবে।

কোনো কিছু আগে চান? [ভেঙে যাওয়া একটা page বা নিজের মাপা একটা সংখ্যা](https://github.com/BrishStack/js/blob/main/ROADMAP.md#how-to-influence-it) দেখান, সেটা list-এ ওপরে উঠবে। পুরো list আছে [js](https://github.com/BrishStack/js/blob/main/ROADMAP.md) আর [css](https://github.com/BrishStack/css/blob/main/ROADMAP.md)-এর roadmap-এ।

## Versions

Version-এর নম্বর চলে [Semantic Versioning](https://semver.org) মেনে।

| 1.0-এর আগে | আপনার code ভাঙতে পারে? |
| --- | --- |
| `0.1.0` থেকে `0.1.1` | না, এতে শুধু bug fix থাকে |
| `0.1.0` থেকে `0.2.0` | পারে। কোন বদলে ভাঙতে পারে, changelog-এ লেখা থাকবে |

1.0 আসা পর্যন্ত version-এর আগে `~` দিন, যেমন `~0.1.0`। js-এর পাঁচটা package-এর (`signals`, `js`, `store`, `web`, `compiler`) নম্বর সব সময় এক থাকে, তাই update করলে একসঙ্গেই করুন।

একটা package `1.0.0` হবে তখনই, যখন তার type check করা, তিন browser engine-এ সব test পাস, guide পুরো লেখা, আর আসল একটা product-এ অন্তত এক মাস রোজ চলেছে। এরপর code ভাঙতে পারে শুধু প্রথম নম্বরটা বদলালে। কিছু বাদ দেওয়ার থাকলে অন্তত এক release আগে জানানো হবে।

[পুরো versioning policy](https://github.com/BrishStack/js/blob/main/VERSIONING.md)

## Browsers

| | যেখানে চলে |
| --- | --- |
| Chrome, Edge, Firefox, Safari | শেষ দুই version |
| iPhone আর iPad-এর Safari | iOS 16 থেকে। css-এর style-এর জন্য 16.4 লাগে |
| Node.js | 22 থেকে। Test করি 22, 24 আর 26-এ |
| Bun আর Deno | Bun 1 আর Deno 2, server থেকে page render করতে |
| TypeScript | 5 আর 7 |

Test-গুলো চলে Chromium, Firefox আর Safari-র engine WebKit-এ। কিন্তু সেটা আর হাতের আসল iPhone এক জিনিস না। শুধু iPhone-এ যেটা ভাঙে, test-এ সেটা ধরা পড়ে না। সব code ES module-এ লেখা, CommonJS build নেই।

Package ধরে ধরে বাড়তি কথা: [js](https://github.com/BrishStack/js/blob/main/COMPATIBILITY.md) আর [css](https://github.com/BrishStack/css/blob/main/COMPATIBILITY.md)।

## Benchmarks

আমরা নিজেরাই মেপেছি, একটা Apple M1-এ, নিজেদের বাছা test case দিয়ে। তাই এগুলোকে শুধু একটা ধারণা হিসেবে নিন, আর নিজের machine-এ চালিয়ে দেখুন।

| কী মাপা হলো | আমাদের | অন্যটা | |
| --- | ---: | ---: | --- |
| js: একটা signal, subscribe করা ১,০০০টা effect | 22.3 µs | 145 µs | SolidJS 2.0.5 |
| js: table-এর ১,০০০ row render করা | 16.9 ms | 16.6 ms | SolidJS 2.0.5 |
| js: ১,০০০ row-এর মধ্যে দুটো swap করা | 1.38 ms | 1.37 ms | SolidJS 2.0.5 |
| css: ২,৭৬৭টা class-এর build | 13.1 ms | 20.2 ms | Tailwind CSS 4.3.5, এর JavaScript package |
| css: বেশির ভাগ class-ই unknown, এমন build | 226 ms | 133 ms | Tailwind CSS 4.3.5, এর JavaScript package |

js-এর signal engine fast ঠিকই, কিন্তু আসল page-এ বেশির ভাগ সময় যায় rendering-এ, আর সেখানে দুটোর performance প্রায় সমান। কোথায় আমরা পিছিয়ে, সেটাও নিচের link-এ লেখা আছে। React, Vue বা Svelte-এর সঙ্গে এখনো তুলনা করিনি।

প্রতিটা সংখ্যা কীভাবে এল, আর আপনি নিজে কীভাবে মাপবেন: [js](https://github.com/BrishStack/js/blob/main/BENCHMARKS.md) আর [css](https://github.com/BrishStack/css/blob/main/BENCHMARKS.md)।

## Security

কোনো package-এ security vulnerability পেয়েছেন? Public issue না খুলে আমাদের privately জানান। Email করুন [security@brishstack.com](mailto:security@brishstack.com)-এ, নয়তো repo-র "Security" tab-এ গিয়ে "Report a vulnerability" চাপুন।

কোন package, কোন version, এর impact কী আর কীভাবে reproduce করা যায়, লিখে দিন।

- ৩ working day-র মধ্যে জানাব যে আপনার report পেয়েছি।
- ১০ working day-র মধ্যে জানাব এটা আসলেই vulnerability কি না, আর disclosure-এর তারিখ আপনার সঙ্গে কথা বলে ঠিক করব।
- Fix-এর সঙ্গে public advisory যাবে, সেখানে আপনাকে credit দেওয়া হবে। না চাইলে দেব না।

1.0-এর আগে শুধু সবচেয়ে নতুন `0.x` release-এই এসব fix আসবে। [পুরো policy](https://github.com/BrishStack/.github/blob/main/SECURITY.md)
