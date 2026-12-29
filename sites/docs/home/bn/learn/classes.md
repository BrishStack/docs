# ১. ক্লাস দিয়ে লিস্ট

একটা অর্ডারে থাকে কাস্টমারের নাম, চায়ের নাম আর দাম। আপাতত তিনটা অর্ডার দেখাই, শুধু HTML আর ক্লাস দিয়ে।

```tsx src/app.tsx live height=360
export default () => (
  <section class="card w-full max-w-xl">
    <h2 class="px-5 py-4 text-xl font-semibold">অর্ডার</h2>
    <ul>
      <li class="flex items-center gap-4 border-t border-line px-5 py-3">
        <div class="flex-1">
          <p class="font-semibold">নাদিয়া রহমান</p>
          <p class="text-quiet">দার্জিলিং</p>
        </div>
        <span class="tabular-nums">৳360</span>
      </li>
      <li class="flex items-center gap-4 border-t border-line px-5 py-3">
        <div class="flex-1">
          <p class="font-semibold">তানভীর হাসান</p>
          <p class="text-quiet">আসাম</p>
        </div>
        <span class="tabular-nums">৳140</span>
      </li>
      <li class="flex items-center gap-4 border-t border-line px-5 py-3">
        <div class="flex-1">
          <p class="font-semibold">মেহজাবিন আলম</p>
          <p class="text-quiet">সিলেট গ্রিন</p>
        </div>
        <span class="tabular-nums">৳640</span>
      </li>
    </ul>
  </section>
);
```

## ক্লাসগুলো কী বলছে

একেকটা ক্লাসের কাজ একটাই, আর নাম দেখলেই সেটা বোঝা যায়। প্রথম সারিটা পড়ে দেখুন: `flex` মানে সব পাশাপাশি, `items-center` মানে উচ্চতায় মাঝ বরাবর, `gap-4` মানে মাঝে একটু ফাঁকা, আর ওপরে একটা দাগ।

- **ফাঁকা জায়গা** মাপা হয় সিকি `rem` করে। তাই `px-5` মানে ডানে-বাঁয়ে 1.25rem।
- **`flex-1`** বাকি সব জায়গা নামের জন্য রেখে দেয়, তাই দামগুলো একদম শেষে চলে যায়।
- **`border-line` আর `text-quiet`** রঙের নাম না, রঙের কাজের নাম। পেজ ডার্ক হলে এগুলো নিজেরাই বদলে যায়। ওপরের লাইট-ডার্ক বাটনটা চেপে দেখুন।
- **`card`** একটা বানানো জিনিস। পেছনের রং, চারপাশের দাগ আর গোল কোনা সঙ্গেই আসে।
- **`tabular-nums`** সব সংখ্যাকে সমান চওড়া করে, তাই দামগুলো এক লাইনে মেলে।

কিছু মুখস্থ করতে হবে না। [সব ক্লাসের পেজে](https://css.brishstack.com/docs/classes) কাজের নাম দিয়ে খুঁজলেই পেয়ে যাবেন।

## নিজে করে দেখুন

মাউস নিলে সারিটা ধূসর হোক: প্রথম `<li>`-তে `hover:bg-soft` যোগ করুন। কোলনের আগের অংশটা বলে দেয়, ক্লাসটা কখন কাজ করবে।

## এখনো যা ঠিক নেই

একই সারি তিনবার লেখা, আর দামগুলো নিছক লেখা, কেউ হিসাব করেনি। পরের ধাপে দুটোই ঠিক করব।
