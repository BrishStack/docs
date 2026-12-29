# Form, validation থেকে submit

ভালো form validation error দেখায়, focus সোজা সেই field-এ নিয়ে যায়, loading state দেখায়, আর user-এর input কখনো হারায় না। নিচের form-টা এর সবই করে।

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

// আপাতত এটাই আপনার server। প্রথমবার fail করবে।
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
      setAnswer(`${order.name}: অর্ডার save হয়েছে।`);
    } catch {
      setAnswer('Save হলো না। আপনার লেখা ঠিকই আছে, আবার চেষ্টা করুন।');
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
          Save করুন
        </Button>
      </Form.Actions>
    </Form.Root>
  );
};
```

নাম না লিখে "Save করুন" চাপুন। তারপর নাম লিখে আরও দুবার চাপুন। প্রথমবার ইচ্ছে করেই fail করবে, যেন server বন্ধ।

## কোন ধাপে কী হচ্ছে

1. **`check` value-গুলো validate করে।** এটা একটা সাধারণ function, page-এর কিছুই জানে না। তাই [test করা](testing.md) সহজ, আর একই function server-এও চালাতে পারেন।
2. **Error দেখায় ঠিক তার field-এর নিচে।** `FormField` screen reader-কেও জানিয়ে দেয় কোন error কোন field-এর।
3. **Focus যায় প্রথম error-এ।** `form.elements` field-এর `name` দিয়েই সেটা খুঁজে নেয়।
4. **`loading` মানে request চলছে।** আর `if (saving()) return` থাকায় দুবার Enter চাপলেও double submit হয় না।
5. **Save হলে তবেই form reset হয়।** Request fail করলে input আগের মতোই থাকে।

`novalidate` browser-এর নিজের message-গুলো বন্ধ রাখে, যাতে user আপনার লেখাটা দেখে। Browser-এর নিজের message একেক browser-এ একেক রকম, style-ও করা যায় না।

## এবার আসল server-এ পাঠান

`send`-এর জায়গায় এটা বসান:

```ts
const send = async (order: Order) => {
  const answer = await fetch('/api/orders', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(order),
  });
  if (!answer.ok) throw new Error(`Server error: ${answer.status}`);
};
```

Server 4xx বা 5xx status পাঠালেও `fetch` error throw করে না। তাই শেষ line-টা বাদ দেবেন না।

> [!IMPORTANT]
> Server-side validation মাস্ট। Browser-এর code যে কেউ বদলে ফেলতে পারে। Client-side validation শুধু UX-এর জন্য, security-র জন্য না।

## Unsaved changes

Save না করেই কেউ অন্য page-এ যেতে চাইলে router একটা confirmation দেখাতে পারে। [Unsaved changes](https://router.brishstack.com/docs/moving#unsaved-work)

## অন্য রকম field

`FormField`-এ অন্য জিনিসও বসানো যায়, যেমন `as={Textarea}` বা একটা [Select](https://ui.brishstack.com/docs/select)। তারিখ, file আর tag-এর জন্য [আলাদা component](https://ui.brishstack.com/docs/components) আছে। সবাই সাধারণ field-এর মতোই নিজের `name` দিয়ে value পাঠায়।
