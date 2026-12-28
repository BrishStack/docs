import { For, signal } from '@brishstack/js';

// The messages are those of TypeScript 7, word for word, for a router with the routes `/teas?page=` and `/teas/:id`.
const links = [
  ['A wrong path', '<Link to="/tees">', `Type '"/tees"' is not assignable to type '"/teas" | "/teas/:id"'. Did you mean '"/teas"'?`],
  ['A part is missing', '<Link to="/teas/:id">', `Property 'params' is missing in type '{ to: "/teas/:id"; children: string; }' but required in type '{ params: Values<{ id: string; }>; }'.`],
  ['A wrong name', `<Link to="/teas/:id" params={{ name: 'assam' }}>`, `Object literal may only specify known properties, and 'name' does not exist in type 'Values<{ id: string; }>'.`],
  ['A wrong value', `<Link to="/teas" search={{ page: 'two' }}>`, `Type 'string' is not assignable to type 'number'.`],
  ['A right one', `<Link to="/teas/:id" params={{ id: 'assam' }}>`, ''],
] as const;

export default () => {
  const [at, setAt] = signal(0);
  return (
    <div class="grid w-full gap-5 p-5 text-start sm:p-7">
      <div class="flex flex-wrap gap-1.5" role="group" aria-label="Link">
        <For each={links}>{([name], i) => <button type="button" class="min-h-10 cursor-pointer rounded-control px-3 text-base aria-pressed:bg-soft aria-pressed:font-semibold" aria-pressed={String(at() === i())} onClick={() => setAt(i())}>{name}</button>}</For>
      </div>
      <div class="min-h-36" role="status">
        <p class={`w-fit max-w-full font-mono text-base break-words ${links[at()]![2] ? 'underline decoration-danger decoration-wavy underline-offset-4' : ''}`}>{links[at()]![1]}</p>
        <p class={`mt-4 border-s-4 ps-4 text-base ${links[at()]![2] ? 'border-danger' : 'border-success'}`}>{links[at()]![2] || 'No mistake. It opens /teas/assam.'}</p>
      </div>
    </div>
  );
};
