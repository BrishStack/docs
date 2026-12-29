import { signal } from '@brishstack/js';

export default () => {
  const [cups, setCups] = signal(0);

  return (
    <section class="card w-80 gap-3 p-5">
      <h1 class="text-xl font-semibold">Tea orders</h1>
      <p>{cups()} cups</p>
      <button class="btn" onClick={() => setCups(cups() + 1)}>
        Add a cup
      </button>
    </section>
  );
};
