export const examples: Record<string, { name: string; code: string }> = {
  counter: {
    name: 'Counter',
    code: `import { signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';

export default () => {
  const [cups, setCups] = signal(0);
  return (
    <div class="grid justify-items-center gap-4">
      <p class="text-6xl font-semibold tabular-nums">{cups()}</p>
      <Button variant="primary" onClick={() => setCups(cups() + 1)}>
        Pour a cup
      </Button>
    </div>
  );
};
`,
  },
  list: {
    name: 'To-do list',
    code: `import { For, signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { Checkbox } from '@brishstack/ui/checkbox';
import { Input } from '@brishstack/ui/input';

type Task = { id: number; text: string };

export default () => {
  const [tasks, setTasks] = signal<Task[]>([
    { id: 1, text: 'Warm the pot' },
    { id: 2, text: 'Weigh the leaves' },
  ]);
  const add = (event: SubmitEvent) => {
    event.preventDefault();
    const form = event.currentTarget as HTMLFormElement;
    const text = String(new FormData(form).get('text')).trim();
    if (text) setTasks([...tasks(), { id: Date.now(), text }]);
    form.reset();
  };
  return (
    <div class="grid w-full max-w-sm gap-4">
      <form onSubmit={add} class="flex gap-2">
        <Input name="text" aria-label="New task" placeholder="New task" />
        <Button type="submit">Add</Button>
      </form>
      <ul class="grid gap-3">
        <For each={tasks()}>
          {(task) => (
            <li>
              <Checkbox>{task.text}</Checkbox>
            </li>
          )}
        </For>
      </ul>
    </div>
  );
};
`,
  },
  toast: {
    name: 'Messages',
    code: `import { Button } from '@brishstack/ui/button';
import { createToaster, Toaster } from '@brishstack/ui/toast';

const toaster = createToaster();

const send = () =>
  toaster.add({
    title: 'Order sent',
    description: 'It arrives on Tuesday.',
    variant: 'success',
  });

export default () => (
  <>
    <Button onClick={send}>Send the order</Button>
    <Toaster toaster={toaster} />
  </>
);
`,
  },
  css: {
    name: 'Only css',
    code: `export default () => (
  <article class="max-w-sm rounded-3xl bg-linear-to-br from-emerald-700 to-teal-950 p-8 text-white shadow-xl">
    <h2 class="text-2xl font-semibold tracking-tight">First flush</h2>
    <p class="mt-2 text-emerald-50">
      Picked in March, light and a little flowery. Two minutes in water that no longer boils.
    </p>
  </article>
);
`,
  },
};

/** The names and the texts of the examples in Bangla. What is a word of the code stays. */
const BANGLA: [english: string, bangla: string][] = [
  ['Counter', 'Counter'],
  ['Pour a cup', 'এক কাপ ঢালুন'],
  ['To-do list', 'To-do list'],
  ['Warm the pot', 'কেতলি গরম করা'],
  ['Weigh the leaves', 'চা পাতা মাপা'],
  ['New task', 'নতুন task'],
  ['>Add<', '>যোগ করুন<'],
  ['Messages', 'Message'],
  ['Order sent', 'অর্ডার পাঠানো হয়েছে'],
  ['It arrives on Tuesday.', 'মঙ্গলবার পৌঁছে যাবে।'],
  ['Send the order', 'অর্ডার পাঠান'],
  ['Only css', 'শুধু css'],
  ['First flush', 'বছরের প্রথম পাতা'],
  [
    'Picked in March, light and a little flowery. Two minutes in water that no longer boils.',
    'মার্চে তোলা, হালকা স্বাদ, একটু ফুলের গন্ধ। পানি ফুটে ওঠার পর একটু জুড়োতে দিন, তারপর দুই মিনিট।',
  ],
];
export const toBangla = (text: string) => BANGLA.reduce((all, [english, bangla]) => all.replaceAll(english, bangla), text);
