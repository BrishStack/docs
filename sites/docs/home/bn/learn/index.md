---
title: অর্ডার ডেস্ক বানাই
---

# চলুন একটা অর্ডার ডেস্ক বানাই

একটা চায়ের দোকানের জন্য অর্ডার ডেস্ক বানাবেন। তাতে থাকবে অর্ডারের list, নতুন অর্ডার নেওয়ার form, filter, আর স্টক দেখার আলাদা page। সময় লাগবে ঘণ্টাখানেক। প্রতি ধাপের শেষেই কিছু একটা চলবে, তাই মাঝপথে থামলেও ক্ষতি নেই।

শেষে জিনিসটা এমন হবে। হাত দিয়ে দেখুন: একটা অর্ডার যোগ করুন, filter চাপুন, স্টকে যান।

```tsx live=only height=470 from=final.tsx
```

## আগে থেকে কী জানতে হবে

HTML, একটু CSS আর একটু JavaScript। কোনো framework জানা লাগবে না। Code TypeScript-এ লেখা, আর যেখানে type লাগছে, কেন লাগছে সেটাও বলে দিয়েছি।

## ধাপগুলো

| ধাপ | যা শিখবেন | Package |
| --- | --- | --- |
| [১. Class দিয়ে list](classes.md) | আলাদা stylesheet ছাড়াই spacing, border আর color | css |
| [২. Reactive data](signals.md) | Data বদলালে UI কীভাবে update হয় | js |
| [৩. Ready-made component](components.md) | Button, dialog, আর form validation | ui |
| [৪. Icon](icons.md) | Accessible icon, screen reader-ও যেটা বোঝে | icons |
| [৫. Custom component](own-parts.md) | নিজের style-এর filter, keyboard support সহ | primitives |
| [৬. Routing](pages.md) | URL, link আর Back button | router |
| [৭. Deploy](online.md) | Production build আর server config | |

## সঙ্গে সঙ্গে করুন

- **Browser-এই।** প্রতিটা উদাহরণের নিচে "Playground-এ খুলুন" আছে। চাপলে ওই ধাপের code খুলে যাবে, ইচ্ছেমতো বদলান। কিছু install করা লাগবে না।
- **নিজের computer-এ।** [Start guide](../start.md)-এর ছোট app-টা বানিয়ে নিন, তারপর প্রতি ধাপের code `src/app.tsx`-এ বসান। ৩ নম্বর ধাপ থেকে আরও package লাগবে, কোনটা লাগবে ওখানেই বলা আছে।

[প্রথম ধাপে যাই](classes.md)
