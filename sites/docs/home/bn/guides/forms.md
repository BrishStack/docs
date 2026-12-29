# একটা ফর্ম, শুরু থেকে শেষ

ভালো ফর্ম বলে দেয় কী বাদ পড়েছে, সোজা সেই ফিল্ডে নিয়ে যায়, সেভ হচ্ছে সেটা দেখায়, আর ইউজারের লেখা কখনো হারায় না। নিচের ফর্মটা এর সবই করে।

```tsx src/order-form.tsx live height=380
import { signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { Form } from '@brishstack/ui/form';
import { FormField } from '@brishstack/ui/form-field';

type Order = { name: string; bags: number };
type Problems = Partial<Record<keyof Order, string>>;

function check(order: Order): Problems {
  const problems: Problems = {};
  if (!order.name.trim()) problems.name = 'কাস্টমারের নাম লিখুন।';
  if (!(order.bags >= 1)) problems.bags = 'অন্তত এক প্যাকেট নিন।';
  return problems;
}

// আপাতত এটাই আপনার সার্ভার। প্রথমবার ফেল করবে।
let tries = 0;
const send = async (_order: Order) => {
  await new Promise((resolve) => setTimeout(resolve, 900));
  if (tries++ === 0) throw new Error('offline');
};

export default () => {
  const [problems, setProblems] = signal<Problems>({});
  const [saving, setSaving] = signal(false);
  const [answer, setAnswer] = signal('');

  const save = async (event: SubmitEvent & { currentTarget: HTMLFormElement }) => {
    event.preventDefault();
    if (saving()) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const order = { name: String(data.get('name')), bags: Number(data.get('bags')) };

    const found = check(order);
    setProblems(found);
    setAnswer('');
    const [first] = Object.keys(found);
    if (first) return (form.elements.namedItem(first) as HTMLElement).focus();

    setSaving(true);
    try {
      await send(order);
      form.reset();
      setAnswer(`${order.name}: অর্ডার সেভ হয়েছে।`);
    } catch {
      setAnswer('সেভ হলো না। আপনার লেখা ঠিকই আছে, আবার চেষ্টা করুন।');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Form.Root onSubmit={save} novalidate class="w-full max-w-md">
      <FormField label="কাস্টমার" name="name" error={problems().name} />
      <FormField label="কয় প্যাকেট" name="bags" type="number" value="1" error={problems().bags} />
      <Form.Actions>
        <p role="status" class="text-quiet">
          {answer()}
        </p>
        <Button type="submit" variant="primary" loading={saving()}>
          সেভ করুন
        </Button>
      </Form.Actions>
    </Form.Root>
  );
};
```

নাম না লিখে "সেভ করুন" চাপুন। তারপর নাম লিখে আরও দুবার চাপুন। প্রথমবার ইচ্ছে করেই ফেল করবে, যেন সার্ভার বন্ধ।

## কোন ধাপে কী হচ্ছে

1. **`check` ভ্যালুগুলো দেখে।** এটা একটা সাধারণ ফাংশন, পেজের কিছুই জানে না। তাই [টেস্ট করা](testing.md) সহজ, আর একই ফাংশন সার্ভারেও চালাতে পারেন।
2. **যে ফিল্ডের ভুল, তার নিচেই সেটা দেখায়।** `FormField` screen reader-কেও জানিয়ে দেয় কোন ভুলটা কোন ফিল্ডের।
3. **Focus যায় প্রথম ভুলটায়।** `form.elements` ফিল্ডের `name` দিয়েই সেটা খুঁজে নেয়।
4. **`loading` দেখায় যে কাজ চলছে।** আর `if (saving()) return` থাকায় কেউ দুবার Enter চাপলেও অর্ডার দুটো হয় না।
5. **সেভ হলে তবেই ফর্ম খালি হয়।** কোনো ঝামেলা হলে যা লেখা ছিল, সব আগের মতোই থাকে।

`novalidate` ব্রাউজারের নিজের মেসেজগুলো বন্ধ রাখে, যাতে ইউজার আপনার লেখাটা দেখে। ব্রাউজারেরগুলো একেক জায়গায় একেক রকম, সাজানোও যায় না।

## এবার আসল সার্ভারে পাঠান

`send`-এর জায়গায় এটা বসান:

```ts
const send = async (order: Order) => {
  const answer = await fetch('/api/orders', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(order),
  });
  if (!answer.ok) throw new Error(`সার্ভার বলেছে ${answer.status}`);
};
```

সার্ভার "না" বললেও `fetch` সেটাকে এরর ধরে না। তাই শেষ লাইনটা বাদ দেবেন না।

> [!IMPORTANT]
> সার্ভারে সবকিছু আবার যাচাই করুন। ব্রাউজারের কোড যে কেউ বদলে ফেলতে পারে। ব্রাউজারের যাচাইটা ইউজারের সুবিধার জন্য, পাহারা দেওয়ার জন্য না।

## লেখা হারানোর আগে জিজ্ঞেস করুন

সেভ না করেই কেউ অন্য পেজে যেতে চাইলে router আগে জিজ্ঞেস করে নিতে পারে। [সেভ না করা লেখা](https://router.brishstack.com/docs/moving#unsaved-work)

## অন্য রকম ফিল্ড

`FormField`-এ অন্য জিনিসও বসানো যায়, যেমন `as={Textarea}` বা একটা [Select](https://ui.brishstack.com/docs/select)। তারিখ, ফাইল আর ট্যাগের জন্য [আলাদা component](https://ui.brishstack.com/docs/components) আছে। সবাই সাধারণ ফিল্ডের মতোই নিজের `name` দিয়ে ভ্যালু পাঠায়।
