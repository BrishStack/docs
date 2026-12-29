import { For, signal } from '@brishstack/js';

const teas = [
  { name: 'Assam', price: 3 },
  { name: 'Sencha', price: 4 },
  { name: 'Oolong', price: 5 },
];

function Tea(props: { name: string; price: number; onOrder: (price: number) => void }) {
  const [cups, setCups] = signal(0);

  const order = () => {
    setCups(cups() + 1);
    props.onOrder(props.price);
  };

  return (
    <button class="btn" onClick={order}>
      {props.name}, {props.price} euros: {cups()}
    </button>
  );
}

export default () => {
  const [total, setTotal] = signal(0);
  const add = (price: number) => setTotal(total() + price);

  return (
    <section class="card w-80 gap-3 p-5">
      <h1 class="text-xl font-semibold">Tea orders</h1>
      <For each={teas}>{(tea) => <Tea name={tea.name} price={tea.price} onOrder={add} />}</For>
      <p>Together: {total()} euros</p>
    </section>
  );
};
