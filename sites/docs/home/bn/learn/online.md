# ৭. Deploy

ডেস্ক রেডি। এবার production build করে যেকোনো server-এ deploy করি।

```sh
npx vite build
```

পুরো app-টা এখন `dist` folder-এ: একটা page, একটা script আর একটা stylesheet। Stylesheet-এ শুধু সেই class-গুলোই আছে, যেগুলো আপনি ব্যবহার করেছেন। Upload-এর আগে একবার নিজে দেখে নিন:

```sh
npx vite preview
```

## SPA fallback

`/stock` নামে server-এ আসলে কোনো file নেই। কেউ সরাসরি ওই URL খুললে server-কে `index.html` পাঠাতে হবে, বাকিটা router সামলাবে। বেশির ভাগ host-এ এর নাম "single-page app", আর তার জন্য একটা setting-ও থাকে।

| Host | Setting |
| --- | --- |
| Nginx | `try_files $uri /index.html;` |
| Netlify | `public/_redirects` নামে একটা file, ভেতরে `/* /index.html 200` |
| Cloudflare | assets-এর setting-এ `"not_found_handling": "single-page-application"` |
| শুধু file রাখা যায়, setting নেই | [`#` দেওয়া URL](https://router.brishstack.com/docs/moving#kinds-of-address) |

## কাউকে দেখানোর আগে

1. Mouse ছাড়া, শুধু keyboard দিয়ে পুরো app-টা একবার ঘুরে আসুন।
2. Window-টা ফোনের মতো সরু করে দেখুন।
3. Device dark mode-এ নিয়ে আবার দেখুন।
4. Internet বন্ধ করে একটা অর্ডার দিন। User কী দেখছে?

`ui` আর `primitives`-এর component প্রথম তিনটা নিজেরাই handle করে। যেটুকু আপনার লেখা, সেটুকু আপনাকেই test করতে হবে।

## হয়ে গেল!

আসল দোকানে চালাতে গেলে এরপর এগুলো লাগবে:

- **Reload করলেও অর্ডার যেন না হারায়।** [Store](https://js.brishstack.com/docs/store) নিজেকে browser-এ save করে রাখতে পারে।
- **অর্ডার আসুক server থেকে।** [Data fetching](../guides/data.md), সঙ্গে loading আর error state।
- **সবাই যেন সবকিছু না দেখে।** [Auth আর protected routes](../guides/sign-in.md)
- **আজ চলছে, কালও যেন চলে।** [Testing](../guides/testing.md)
- **নিজের রং চাই।** [Theme Builder](https://ui.brishstack.com/builder/) থেকে কয়েক line copy করলেই হবে।
- **Docs লাগবে।** [press](https://press.brishstack.com) দিয়ে Markdown থেকেই এরকম একটা site হয়ে যায়।
- **আরও app দেখতে চান?** [উদাহরণে](../examples.md) পুরো app-এর code আছে।
