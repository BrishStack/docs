# যেসব শব্দ বারবার আসে

প্রতিটার জন্য এক লাইন। সাজানো হয়েছে মোটামুটি সেই ক্রমে, যে ক্রমে আপনার সামনে পড়বে।

## ডেটা

| শব্দ | মানে | |
| --- | --- | --- |
| signal | এমন একটা ভ্যালু, যেটা বদলালে পেজ নিজে থেকে জেনে যায় | [শিখুন](learn/signals.md) |
| memo | অন্য ভ্যালু থেকে হিসাব করে পাওয়া ভ্যালু। ওগুলোর কোনোটা বদলালে তবেই আবার হিসাব হয় | [শিখুন](learn/signals.md) |
| effect | এমন কোড, যেটা নিজের পড়া কোনো ভ্যালু বদলালেই আবার চলে | [js](https://js.brishstack.com/docs) |
| store | পুরো অ্যাপের ডেটা এক object-এ, যার ভেতরের যেকোনো জায়গা সরাসরি বদলানো যায় | [js](https://js.brishstack.com/docs/store) |
| resource | সার্ভার থেকে আনা ডেটা। এখনো আসছে, নাকি আনতে গিয়ে ঝামেলা হলো, সেটাও বলে দেয় | [গাইড](guides/data.md) |

## পেজ আর তার টুকরোগুলো

| শব্দ | মানে | |
| --- | --- | --- |
| component | একটা ফাংশন, যেটা পেজের একটা টুকরো বানিয়ে দেয় | [শিখুন](learn/components.md) |
| props | component-কে যা যা পাঠান | [js](https://js.brishstack.com/docs) |
| JSX | JavaScript-এর ভেতরে লেখা HTML। Compiler সেটাকে কোডে বদলে দেয় | [js](https://js.brishstack.com/docs/compiler) |
| primitive | ডিজাইন ছাড়া component। কিবোর্ড, focus আর screen reader-এর দিকটা সামলানোই থাকে | [primitives](https://primitives.brishstack.com/docs) |
| part | বড় component-এর একটা টুকরো, যেমন `Dialog.Title` | [ui](https://ui.brishstack.com/docs) |
| Suspense | ভেতরের ডেটা না আসা পর্যন্ত অন্য কিছু দেখিয়ে রাখে | [গাইড](guides/data.md) |

## ডিজাইন

| শব্দ | মানে | |
| --- | --- | --- |
| class | ছোট একটা নাম, যেটা একটাই কাজ করে। যেমন `p-4` মানে চারপাশে একটু ফাঁকা জায়গা | [css](https://css.brishstack.com/docs) |
| variant, ক্লাসের বেলায় | ক্লাসটা কখন কাজ করবে সেটা বলে: `hover:`, `dark:`, `md:` | [css](https://css.brishstack.com/docs/variants) |
| variant, component-এর বেলায় | একই জিনিসের আলাদা চেহারা, যেমন `primary` বা `outline` | [ui](https://ui.brishstack.com/docs/button) |
| theme | রং, কোনা আর ফন্টের তালিকা, সব component যেটা মেনে চলে | [গাইড](guides/theme.md) |
| token | থিমের একটা ভ্যালু, যেমন `--color-primary` | [css](https://css.brishstack.com/docs/themes) |
| stroke আর fill | প্রতিটা আইকনের দুই রূপ: শুধু দাগে আঁকা, নয়তো ভেতরটা ভরাট | [icons](https://icons.brishstack.com/docs/look) |

## ঠিকানা আর সার্ভার

| শব্দ | মানে | |
| --- | --- | --- |
| route | কোন ঠিকানায় কী দেখাবে, সেটা ঠিক করে | [router](https://router.brishstack.com/docs) |
| param | ঠিকানার যে অংশটা বদলায়। `/orders/42`-এ যেমন `42` | [router](https://router.brishstack.com/docs/routes) |
| server rendering | পেজটা সার্ভারেই তৈরি হয়ে আসে, তাই কোনো script চলার আগেই দেখা যায় | [গাইড](guides/server.md) |
| hydrate | সেই তৈরি পেজের দায়িত্ব ব্রাউজার বুঝে নেয়, তখন বাটন-টাটন কাজ করতে শুরু করে | [গাইড](guides/server.md#ব্রাউজারে-বাকি-কাজ) |

## টুল

| শব্দ | মানে | |
| --- | --- | --- |
| build | আপনার লেখা কোড থেকে অনলাইনে দেওয়ার মতো ফাইল বানানো | [শিখুন](learn/online.md) |
| compiler | কাজটা যে প্রোগ্রাম করে। একটা JSX-এর জন্য, একটা ক্লাসের জন্য | [js](https://js.brishstack.com/docs/compiler) |
| live example | গাইডের ভেতরের কোড, যেটা পেজেই চলে। প্রতিবার সাইট বানানোর সময় যাচাইও হয় | [press](https://press.brishstack.com/docs/writing) |
