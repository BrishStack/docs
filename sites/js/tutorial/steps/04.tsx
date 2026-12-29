import { signal } from '@brishstack/js';

function Tea(props: { name: string; price: number }) {
  const [cups, setCups] = signal(0);

  return (
    <button class="btn" onClick={() => setCups(cups() + 1)}>
      {props.name}, {props.price} euros: {cups()}
    </button>
  );
}

export default () => (
  <section class="card w-80 gap-3 p-5">
    <h1 class="text-xl font-semibold">Tea orders</h1>
    <Tea name="Assam" price={3} />
    <Tea name="Sencha" price={4} />
  </section>
);
