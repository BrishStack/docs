# Glossary

বারবার আসে এমন term-গুলো, প্রতিটার জন্য এক line। সাজানো হয়েছে মোটামুটি সেই ক্রমে, যে ক্রমে আপনার সামনে পড়বে।

## Data

| Term | মানে | |
| --- | --- | --- |
| Signal | এমন একটা value, যেটা বদলালে UI নিজে থেকেই update হয় | [শিখুন](learn/signals.md) |
| Memo | অন্য value থেকে হিসাব করা (computed) value। Dependency বদলালে তবেই আবার হিসাব হয় | [শিখুন](learn/signals.md) |
| Effect | এমন function, যার ভেতরের কোনো signal বদলালে আবার run করে | [js](https://js.brishstack.com/docs) |
| Store | পুরো app-এর data এক object-এ, nested value-ও সরাসরি update করা যায় | [js](https://js.brishstack.com/docs/store) |
| Resource | Server থেকে আনা data। Loading আর error state সঙ্গেই থাকে | [Guide](guides/data.md) |

## Page আর component

| Term | মানে | |
| --- | --- | --- |
| Component | একটা function, যেটা UI-এর একটা অংশ return করে | [শিখুন](learn/components.md) |
| Props | Component-কে যেসব value pass করেন | [js](https://js.brishstack.com/docs) |
| JSX | JavaScript-এর ভেতরে লেখা HTML। Compiler সেটাকে JavaScript বানিয়ে দেয় | [js](https://js.brishstack.com/docs/compiler) |
| Primitive | Headless (unstyled) component। Keyboard, focus আর screen reader support আগে থেকেই থাকে | [primitives](https://primitives.brishstack.com/docs) |
| Part | বড় component-এর একটা টুকরো, যেমন `Dialog.Title` | [ui](https://ui.brishstack.com/docs) |
| Suspense | Data load না হওয়া পর্যন্ত fallback দেখায় | [Guide](guides/data.md) |

## Design

| Term | মানে | |
| --- | --- | --- |
| Class | ছোট একটা নাম, যেটা একটাই কাজ করে। যেমন `p-4` মানে চারপাশে padding | [css](https://css.brishstack.com/docs) |
| Variant (class) | Class-টা কখন কাজ করবে সেটা বলে: `hover:`, `dark:`, `md:` | [css](https://css.brishstack.com/docs/variants) |
| Variant (component) | একই component-এর আলাদা look, যেমন `primary` বা `outline` | [ui](https://ui.brishstack.com/docs/button) |
| Theme | Color, radius আর font-এর set, সব component যেটা follow করে | [Guide](guides/theme.md) |
| Token | Theme-এর একটা value, যেমন `--color-primary` | [css](https://css.brishstack.com/docs/themes) |
| Stroke আর fill | প্রতিটা icon-এর দুই রূপ: outline, নয়তো filled | [icons](https://icons.brishstack.com/docs/look) |

## Routing আর server

| Term | মানে | |
| --- | --- | --- |
| Route | কোন URL-এ কী দেখাবে, সেটা ঠিক করে | [router](https://router.brishstack.com/docs) |
| Param | URL-এর যে অংশটা বদলায়। `/orders/42`-এ যেমন `42` | [router](https://router.brishstack.com/docs/routes) |
| Server rendering | HTML server-এই তৈরি হয়, তাই JavaScript load হওয়ার আগেই page দেখা যায় | [Guide](guides/server.md) |
| Hydrate | Server-এর সেই HTML-কে browser-এ interactive করে তোলা | [Guide](guides/server.md#browser-এ-hydrate-করা) |

## Tool

| Term | মানে | |
| --- | --- | --- |
| Build | আপনার লেখা code থেকে production-এর file বানানো | [শিখুন](learn/online.md) |
| Compiler | Build-এর সময় code-কে বদলে দেয় যে tool। একটা JSX-এর জন্য, একটা class-এর জন্য | [js](https://js.brishstack.com/docs/compiler) |
| Live example | Guide-এর ভেতরের code, যেটা page-এই চলে। প্রতিবার site বানানোর সময় check-ও হয় | [press](https://press.brishstack.com/docs/writing) |
