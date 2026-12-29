# ১. Class দিয়ে list

একটা অর্ডারে থাকে কাস্টমারের নাম, চায়ের নাম আর দাম। আপাতত তিনটা অর্ডার দেখাই, শুধু HTML আর class দিয়ে।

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

## কোন class কী করে

একেকটা class-এর কাজ একটাই, আর নাম দেখলেই সেটা বোঝা যায়। প্রথম row-টা পড়ে দেখুন: `flex` মানে item-গুলো পাশাপাশি, `items-center` মানে vertically center করা, `gap-4` মানে item-গুলোর মাঝে gap, আর `border-t` মানে ওপরে border।

- **Spacing**-এর এক unit মানে 0.25rem। তাই `px-5` মানে ডানে-বাঁয়ে 1.25rem।
- **`flex-1`** বাকি সব জায়গা নামের জন্য রেখে দেয়, তাই দামগুলো একদম শেষে চলে যায়।
- **`border-line` আর `text-quiet`** semantic color, মানে নামটা রঙের না, কাজের। Dark mode-এ এগুলো নিজেরাই বদলে যায়। ওপরের theme button-টা চেপে দেখুন।
- **`card`** একটা ready-made component class। Background, border আর rounded corner সঙ্গেই আসে।
- **`tabular-nums`** সব digit-কে সমান width দেয়, তাই দামগুলো সুন্দর align হয়।

কিছু মুখস্থ করতে হবে না। [সব class-এর page-এ](https://css.brishstack.com/docs/classes) কী করতে চান লিখে search করলেই পেয়ে যাবেন।

## নিজে করে দেখুন

Hover করলে row-টা gray হোক: প্রথম `<li>`-তে `hover:bg-soft` যোগ করুন। `:`-এর আগের অংশটা বলে দেয়, class-টা কখন কাজ করবে।

## এখনো যা ঠিক নেই

একই row তিনবার লেখা, আর দামগুলো hard-code করা। পরের ধাপে দুটোই ঠিক করব।
