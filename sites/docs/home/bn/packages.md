# কোন package-টা নেবেন

আটটা package, একেকটার কাজ একেকটা। যেটা লাগবে, শুধু সেটাই নিন।

## কী করতে চান?

| আপনার দরকার | নিন | চলে যার সঙ্গে |
| --- | --- | --- |
| Utility class দিয়ে styling | [css](https://css.brishstack.com) | HTML আছে এমন সবকিছু |
| Reactive UI, মানে data বদলালে UI-ও update হবে | [js](https://js.brishstack.com) | যেকোনো page, build থাকুক বা না থাকুক |
| Ready-made button, form, menu | [ui](https://ui.brishstack.com) | js |
| Design নিজের, শুধু accessible behaviour-টা ready-made | [primitives](https://primitives.brishstack.com) | js |
| Icon | [icons](https://icons.brishstack.com) | HTML আছে এমন সবকিছু |
| Client-side routing, reload ছাড়াই | [router](https://router.brishstack.com) | js, সাধারণ page, এমনকি অন্য framework |
| Markdown থেকে docs site | [press](https://press.brishstack.com) | App লাগেই না |
| Terminal থেকে project create করা, component add করা, health check | [cli](cli.md) | সবগুলো |

## কোনটার সঙ্গে কী আসে

যা যা লাগে, `npm`, `pnpm`, `yarn` বা `bun` নিজেই install করে নেয়। আর আপনার visitor-এর browser-এ যায় শুধু সেটুকুই, যেটুকু আপনি import করেছেন।

| Package | জিনিসটা কী | সঙ্গে লাগে |
| --- | --- | --- |
| cli | `brishstack` / `bstack` command আর project create করার `create-brishstack` | কিছু না। কাজগুলো ভাগ করে দেয় বাকি package-এর CLI-কে |
| css | Class, আর সেগুলোর compiler | কিছু না |
| js | Signal, component, store আর DOM | কিছু না। JSX লিখলে build-এর সময় compiler লাগে |
| icons | ৩০৪টা icon আর ৩২টা brand logo | কিছু না। JSX component চাইলে js |
| router | URL, page আর page-এর data | কিছু না। JSX component চাইলে js |
| primitives | Menu, dialog, calendar, সব মিলিয়ে ৪৫টা। Design ছাড়া | js |
| ui | Design করা ৮৪টা component | js, css, primitives, icons |
| press | এই site-এর মতো site বানানোর tool | বাকি সবগুলো (router শুধু `softNav` চাইলে), সঙ্গে Vite আর TypeScript |

## তিনটা প্রশ্ন সবাই করে

**primitives নেব, নাকি ui?** ui-তে সবকিছু বানানোই থাকে, আপনি শুধু [রং, corner আর font](https://ui.brishstack.com/docs/theming) নিজের মতো করে নেন। primitives-এ কোনো design-ই থাকে না, পুরোটা আপনার হাতে। দুটো একসঙ্গেও চলে, কারণ ui-এর ভেতরে primitives-ই আছে, নামগুলোও এক।

**React বা Vue project-এ চলবে?** css আর icons সবখানে চলে। router-এর [core-টাও framework ছাড়াই চলে](https://router.brishstack.com/docs/any-framework)। কিন্তু js, primitives আর ui মিলে নিজেরাই একটা framework, তাই React-এর component-এর ভেতরে এগুলো বসানো যায় না। [React বা Vue থেকে আসছেন?](from-react.md)

**Server থেকে page render করা যায়?** যায়, js, router, icons আর css দিয়ে। primitives আর ui-এর component browser-এর জন্য বানানো, ওগুলো browser-এই render হয়। [দুটো একসঙ্গে কীভাবে চালাবেন](guides/server.md)

## কখন অন্য কিছু নেওয়াই ভালো

- যদি এমন কিছু চান, যেটা বহু team বছরের পর বছর চালিয়ে দেখেছে। এখানে সবই নতুন, আর [এখনো release হয়নি](project.md#status)।
- যদি chart বা map-এর মতো অন্যদের বানানো জিনিস লাগে। js-এর জন্য এমন কিছু এখনো নেই।
- যদি [শেষ দুই version-এর](project.md#browsers) চেয়ে পুরোনো browser-এও চালাতে হয়।
