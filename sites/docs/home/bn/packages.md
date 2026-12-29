# কোন প্যাকেজটা নেবেন

আটটা প্যাকেজ, একেকটার কাজ একেকটা। যেটা লাগবে, শুধু সেটাই নিন।

## কী করতে চান?

| আপনার দরকার | নিন | চলে যার সঙ্গে |
| --- | --- | --- |
| ক্লাস লিখে পেজ সাজানো | [css](https://css.brishstack.com) | HTML আছে এমন সবকিছু |
| ডেটা বদলালে পেজও বদলানো | [js](https://js.brishstack.com) | যেকোনো পেজ, build থাকুক বা না থাকুক |
| রেডিমেড বাটন, ফর্ম, মেনু | [ui](https://ui.brishstack.com) | js |
| ডিজাইন নিজের, শুধু behaviour-টা রেডিমেড | [primitives](https://primitives.brishstack.com) | js |
| আইকন | [icons](https://icons.brishstack.com) | HTML আছে এমন সবকিছু |
| রিলোড ছাড়া এক পেজ থেকে আরেক পেজ | [router](https://router.brishstack.com) | js, সাধারণ পেজ, এমনকি অন্য framework |
| Markdown থেকে সাইট | [press](https://press.brishstack.com) | অ্যাপ লাগেই না |
| টার্মিনাল থেকে প্রজেক্ট খোলা, জিনিস যোগ করা, সব ঠিক আছে কি না দেখা | [cli](cli.md) | সবগুলো |

## কোনটার সঙ্গে কী আসে

যা যা লাগে, `npm`, `pnpm`, `yarn` বা `bun` নিজেই ইনস্টল করে নেয়। আর আপনার ভিজিটরের ব্রাউজারে যায় শুধু সেটুকুই, যেটুকু আপনি import করেছেন।

| প্যাকেজ | জিনিসটা কী | সঙ্গে লাগে |
| --- | --- | --- |
| cli | `brishstack` / `bstack` কমান্ড আর প্রজেক্ট খোলার `create-brishstack` | কিছু না। কাজগুলো ভাগ করে দেয় বাকি প্যাকেজের CLI-কে |
| css | ক্লাস, আর সেগুলোর compiler | কিছু না |
| js | signal, component, store আর DOM | কিছু না। JSX লিখলে build-এর সময় compiler লাগে |
| icons | ৩০৪টা আইকন আর ৩২টা ব্র্যান্ড লোগো | কিছু না। JSX component চাইলে js |
| router | ঠিকানা, পেজ আর পেজের ডেটা | কিছু না। JSX component চাইলে js |
| primitives | মেনু, ডায়ালগ, ক্যালেন্ডার, সব মিলিয়ে ৪৫টা। ডিজাইন ছাড়া | js |
| ui | ডিজাইন করা ৮৪টা component | js, css, primitives, icons |
| press | এই সাইটের মতো সাইট বানানোর টুল | বাকি সবগুলো (router শুধু `softNav` চাইলে), সঙ্গে Vite আর TypeScript |

## তিনটা প্রশ্ন সবাই করে

**primitives নেব, নাকি ui?** ui-তে সবকিছু বানানোই থাকে, আপনি শুধু [রং, কোনা আর ফন্ট](https://ui.brishstack.com/docs/theming) নিজের মতো করে নেন। primitives-এ কোনো ডিজাইনই থাকে না, পুরোটা আপনার হাতে। দুটো একসঙ্গেও চলে, কারণ ui-এর ভেতরে primitives-ই আছে, নামগুলোও এক।

**React বা Vue প্রজেক্টে চলবে?** css আর icons সবখানে চলে। router-এর [core-টাও framework ছাড়াই চলে](https://router.brishstack.com/docs/any-framework)। কিন্তু js, primitives আর ui মিলে নিজেরাই একটা framework, তাই React-এর component-এর ভেতরে এগুলো বসানো যায় না। [React বা Vue থেকে আসছেন?](from-react.md)

**সার্ভার থেকে পেজ render করা যায়?** যায়, js, router, icons আর css দিয়ে। primitives আর ui-এর component ব্রাউজারের জন্য বানানো, ওগুলো ব্রাউজারেই render হয়। [দুটো একসঙ্গে কীভাবে চালাবেন](guides/server.md)

## কখন অন্য কিছু নেওয়াই ভালো

- যদি এমন কিছু চান, যেটা বহু টিম বছরের পর বছর চালিয়ে দেখেছে। এখানে সবই নতুন, আর [এখনো রিলিজ হয়নি](project.md#এখন-কী-অবস্থা)।
- যদি চার্ট বা ম্যাপের মতো অন্যদের বানানো জিনিস লাগে। js-এর জন্য এমন কিছু এখনো নেই।
- যদি [শেষ দুই ভার্সনের](project.md#ব্রাউজার) চেয়ে পুরোনো ব্রাউজারেও চালাতে হয়।
