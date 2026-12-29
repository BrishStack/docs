import { onCleanup, onMount, Show, signal } from '@brishstack/js';

/** The place for the code of a step. The editor in `try/lesson.tsx` is loaded when a step is opened. */
export default () => {
  const [failed, setFailed] = signal(false);
  let box!: HTMLDivElement;

  onMount(() => {
    let left = false;
    let remove = () => {};
    onCleanup(() => {
      left = true;
      remove();
    });
    const address = '/assets/tutorial/lesson.js';
    import(/* @vite-ignore */ address).then(
      ({ mount }: { mount(box: HTMLElement): () => void }) => {
        if (!left) remove = mount(box);
      },
      () => setFailed(true),
    );
  });

  return (
    <>
      <div ref={box} class="h-full" />
      <Show when={failed()}>
        <p role="alert">The editor could not be loaded. Load the page again.</p>
      </Show>
    </>
  );
};
