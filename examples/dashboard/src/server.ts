// A pretend server. It keeps everything in memory, answers after a moment, and can be made slow or made to fail.
// In your app, each function here is a `fetch`.

export type State = 'New' | 'Late' | 'Sent' | 'Refunded';
export interface Line {
  tea: string;
  packs: number;
  price: number;
}
export interface Step {
  what: State | 'Placed';
  at: number;
}
export interface Order {
  id: number;
  name: string;
  town: string;
  at: number;
  state: State;
  total: number;
  lines: Line[];
  note: string;
  history: Step[];
}
export interface Customer {
  id: number;
  name: string;
  town: string;
  orders: number;
  spent: number;
}
export interface Tea {
  id: number;
  name: string;
  kind: string;
  price: number;
  amount: number;
  /** Time to buy more below this. */
  least: number;
}
export interface Shop {
  name: string;
  email: string;
  phone: string;
  address: string;
}
export interface Now {
  today: number;
  open: number;
  late: number;
  refunds: number;
  /** How many teas are nearly gone. */
  low: number;
  /** Orders that came in since the start, to see whether a list is still up to date. */
  arrived: number;
  /** Thirty days, the last one is today. */
  days: { id: number; total: number }[];
  newest: Order[];
}
export interface Query {
  words: string;
  state: string;
  sort: string;
  page: number;
}

const DAY = 86_400_000;
const FIRST = 'Nadia Jonas Mei Tomás Amara Lena Rafiq Clara Owen Priya Marek Sofia Kwame Yuki Hana Luca Farida Elif Noah Ines'.split(' ');
const LAST =
  'Rahman Weber Tanaka Vega Okafor Vogt Islam Dubois Hughes Nair Nowak Rossi Mensah Sato Kim Moretti Haque Demir Berg Costa'.split(
    ' ',
  );
const TOWNS = ['Dhaka', 'Sylhet', 'Chattogram', 'Khulna', 'Rajshahi', 'Barishal', 'Rangpur', 'Mymensingh'];

// The same numbers on every visit.
let seed = 7;
const chance = () => {
  seed = (seed * 16_807) % 2_147_483_647;
  return seed / 2_147_483_647;
};
const upTo = (most: number) => Math.floor(chance() * most);
const oneOf = <T>(list: readonly T[]) => list[upTo(list.length)] as T;

const customers: Customer[] = Array.from({ length: 10_000 }, (_, index) => ({
  id: index + 1,
  name: `${oneOf(FIRST)} ${oneOf(LAST)}`,
  town: oneOf(TOWNS),
  orders: 1 + upTo(30),
  spent: 400 + upTo(900) * 50,
}));

const teas: Tea[] = [
  ['Assam', 'Black', 450],
  ['Darjeeling', 'Black', 780],
  ['Ceylon', 'Black', 420],
  ['Earl Grey', 'Black', 520],
  ['Sencha', 'Green', 640],
  ['Sylhet green', 'Green', 380],
  ['Matcha', 'Green', 1450],
  ['Jasmine', 'Green', 560],
  ['Oolong', 'Oolong', 820],
  ['Milk oolong', 'Oolong', 940],
  ['White peony', 'White', 1120],
  ['Silver needle', 'White', 1680],
  ['Rooibos', 'Herbal', 410],
  ['Peppermint', 'Herbal', 290],
  ['Chamomile', 'Herbal', 340],
  ['Ginger', 'Herbal', 310],
].map(([name, kind, price], index) => ({
  id: index + 1,
  name: name as string,
  kind: kind as string,
  price: price as number,
  amount: { 2: 9, 5: 0, 10: 4 }[index] ?? 20 + upTo(80),
  least: 10,
}));

const midnight = (at = Date.now()) => new Date(at).setHours(0, 0, 0, 0);
let shop: Shop = {
  name: 'Leaf & Co',
  email: 'hello@leaf.example',
  phone: '+880 1700 000000',
  address: '12 Lake Road, Dhaka',
};
let arrived = 0;

function makeOrder(id: number, at: number, state: State): Order {
  const { name, town } = oneOf(customers);
  const lines = Array.from({ length: 1 + upTo(3) }, () => {
    const tea = oneOf(teas);
    return { tea: tea.name, packs: 1 + upTo(4), price: tea.price };
  });
  const total = lines.reduce((sum, line) => sum + line.packs * line.price, 0);
  const history: Step[] = [{ what: 'Placed', at }];
  if (state === 'Sent' || state === 'Refunded') history.push({ what: 'Sent', at: Math.min(at + DAY / 4, Date.now()) });
  if (state === 'Refunded') history.push({ what: 'Refunded', at: Date.now() });
  return { id, name, town, at, state, total, lines, note: '', history };
}

// Newest first. Today: nine open, two given back. Yesterday: three that should be gone by now.
const orders: Order[] = [];
for (let ago = 29, id = 800; ago >= 0; ago--) {
  const start = midnight() - ago * DAY;
  const length = ago ? DAY : Date.now() - start;
  const count = ago ? 6 + upTo(6) : 18;
  for (let index = 0; index < count; index++) {
    const state =
      ago === 0 && index >= 9 ? 'New' : ago === 0 && index < 2 ? 'Refunded' : ago === 1 && index < 3 ? 'Late' : 'Sent';
    orders.unshift(makeOrder(id++, start + ((index + 0.5) / count) * length, state));
  }
}

const isOpen = (order: Order) => order.state === 'New' || order.state === 'Late';
const copy = <T>(value: T): T => structuredClone(value);

function now(): Now {
  const start = midnight();
  const days = Array.from({ length: 30 }, (_, index) => ({ id: midnight(start - (29 - index) * DAY + DAY / 2), total: 0 }));
  for (const order of orders) {
    const day = days.find(({ id }) => id === midnight(order.at));
    if (day && order.state !== 'Refunded') day.total += order.total;
  }
  return copy({
    today: days.at(-1)?.total ?? 0,
    open: orders.filter(isOpen).length,
    late: orders.filter(({ state }) => state === 'Late').length,
    refunds: orders.filter(({ state, history }) => state === 'Refunded' && (history.at(-1)?.at ?? 0) >= start).length,
    low: teas.filter(({ amount, least }) => amount < least).length,
    arrived,
    days,
    newest: orders.slice(0, 5),
  });
}

/** How the server behaves. The settings page changes this. */
export const mood = { slow: false, fails: false };

/** Answers after a moment, and stops waiting when `signal` ends. */
function answer<T>(work: () => T, signal?: AbortSignal): Promise<T> {
  const { slow, fails } = mood;
  return new Promise((done, fail) => {
    const timer = setTimeout(
      () => {
        if (fails) fail(new Error('The server does not answer.'));
        else done(copy(work()));
      },
      slow ? 2000 : 120 + Math.random() * 180,
    );
    signal?.addEventListener('abort', () => {
      clearTimeout(timer);
      fail(signal.reason);
    });
  });
}

const listeners = new Set<(now: Now) => void>();
const tell = () => {
  const message = now();
  for (const listener of listeners) listener(message);
};
/** Changes something, and then tells everyone who listens, as a server does over a WebSocket. */
const change = <T>(work: () => T) =>
  answer(() => {
    const result = work();
    setTimeout(tell);
    return result;
  });

/** Runs `listener` with the numbers of now after each change. Gives a function that stops it. */
export function listen(listener: (now: Now) => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

// Somebody orders something every 20 seconds.
setInterval(() => {
  orders.unshift(makeOrder((orders[0]?.id ?? 0) + 1, Date.now(), 'New'));
  arrived++;
  tell();
}, 20_000);

export const getNow = (signal?: AbortSignal) => answer(now, signal);

const PER_PAGE = 12;
export const getOrders = ({ words, state, sort, page }: Query, signal?: AbortSignal) =>
  answer(() => {
    const text = words.trim().toLowerCase();
    const found = orders.filter(
      (order) =>
        (!state || (state === 'open' ? isOpen(order) : order.state === state)) &&
        `${order.id} ${order.name}`.toLowerCase().includes(text),
    );
    if (sort) found.sort((a, b) => (sort === 'most' ? b.total - a.total : a.total - b.total));
    return { list: found.slice((page - 1) * PER_PAGE, page * PER_PAGE), count: found.length, pages: Math.ceil(found.length / PER_PAGE), arrived };
  }, signal);

export const getOrder = (id: number, signal?: AbortSignal) => answer(() => orders.find((order) => order.id === id), signal);

function find(id: number): Order {
  const order = orders.find((one) => one.id === id);
  if (!order) throw new Error(`There is no order ${id}.`);
  return order;
}
/** Marks orders as sent or refunded. */
export const setState = (ids: number[], state: State) =>
  change(() => {
    for (const order of ids.map(find)) {
      order.state = state;
      order.history.push({ what: state, at: Date.now() });
    }
  });
export const setNote = (id: number, note: string) =>
  change(() => {
    find(id).note = note;
  });

export const getCustomers = (signal?: AbortSignal) => answer(() => customers, signal);

export const getTeas = (signal?: AbortSignal) => answer(() => teas, signal);
export const setAmount = (id: number, amount: number) =>
  change(() => {
    const tea = teas.find((one) => one.id === id);
    if (tea) tea.amount = amount;
  });

export const getShop = (signal?: AbortSignal) => answer(() => shop, signal);
export const setShop = (next: Shop) =>
  change(() => {
    shop = next;
  });
