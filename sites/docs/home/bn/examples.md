# উদাহরণ

আস্ত app আর site। পড়ুন, copy করুন, ভেঙেচুরে দেখুন। প্রতিটা repo-র একটা আলাদা folder, আর নিজে নিজেই চলে।

## App

সব `js` দিয়ে বানানো। পাঁচটা দুইভাবে লেখা আছে: একবার JSX-এ, আরেকবার `html` template-এ, যেটায় build লাগে না।

| App | এতে যা আছে | Code |
| --- | --- | --- |
| চায়ের দোকান | cart, computed price, dialog আর undo | [JSX](https://github.com/BrishStack/js/tree/main/examples/jsx/cart), [html](https://github.com/BrishStack/js/tree/main/examples/html/cart) |
| Kanban | Drag-and-drop board, card edit করার dialog | [JSX](https://github.com/BrishStack/js/tree/main/examples/jsx/kanban) |
| People | হাজারটা row-তে sort, filter, pagination আর selection | [JSX](https://github.com/BrishStack/js/tree/main/examples/jsx/grid), [html](https://github.com/BrishStack/js/tree/main/examples/html/grid) |
| Blog | Node server থেকে page আসে, তারপর browser-এ hydrate হয় | [JSX](https://github.com/BrishStack/js/tree/main/examples/jsx/blog) |

[দশটা app-ই দেখুন](https://js.brishstack.com/docs/examples), কীভাবে চালাবেন সেটাও ওখানে আছে।

## Site

css আর plain HTML দিয়ে বানানো। ছবিতে click করলে code পাবেন। নাম আর গল্পগুলো সব বানানো।

- [![Looma-র প্রথম page](../shots/ecommerce.jpg)](https://github.com/BrishStack/css/tree/main/examples/ecommerce) **Looma.** Home decor-এর online shop: product list, product page, cart।
- [![The Meridian-এর প্রথম page](../shots/news.jpg)](https://github.com/BrishStack/css/tree/main/examples/news) **The Meridian.** News site: front page, article, opinion।
- [![Pulse-এর প্রথম page](../shots/social.jpg)](https://github.com/BrishStack/css/tree/main/examples/social) **Pulse.** Social network: feed, message আর profile।
- [![Kestrel-এর প্রথম page](../shots/startup.jpg)](https://github.com/BrishStack/css/tree/main/examples/startup) **Kestrel.** Dark theme-এর একটা startup, সঙ্গে docs আর changelog।
- [![Aarav & Maya-র প্রথম page](../shots/wedding.jpg)](https://github.com/BrishStack/css/tree/main/examples/wedding) **Aarav & Maya.** বিয়ের site: দুজনের গল্প, অনুষ্ঠানের দিন, RSVP card।
- [![Field Manual-এর প্রথম page](../shots/wiki.jpg)](https://github.com/BrishStack/css/tree/main/examples/wiki) **Field Manual.** Handbook, পাশে sidebar navigation।

[এগারোটা site-ই দেখুন](https://css.brishstack.com/docs/examples), run করার নিয়মসহ।

## আলাদা আলাদা component

প্রতিটা component-এর page-এ একটা করে চালু উদাহরণ আছে: [ui-তে ৮৪টা](https://ui.brishstack.com/docs/components), design সহ, আর [primitives-এ ৪৫টা](https://primitives.brishstack.com/docs/components), unstyled। এই site-এও উদাহরণের নিচে "Playground-এ খুলুন" চাপলে code-টা playground-এ চলে যাবে, ইচ্ছেমতো বদলান।

## আপনার রঙে পুরো একটা screen

[Theme Builder](https://ui.brishstack.com/builder/)-এ নিজের রং, corner আর font বসিয়ে দেখুন পুরো screen-টা কেমন লাগে। পছন্দ হলে কয়েক line CSS দেবে, copy করলেই হলো।
