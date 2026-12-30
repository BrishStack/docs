import { signal } from '@brishstack/js';
import { store } from '@brishstack/store';
import { persist } from '@brishstack/store/persist';
import { type Line, MOST, type Placed, usable } from './order.ts';

// One basket for the browser. The server never changes it: there it would be the basket of everybody.
const [basket, setBasket] = store({ lines: [] as Line[] });
const [known, setKnown] = signal(false);
const [placed, setPlaced] = signal<Placed | undefined>(undefined);
export { basket, known, placed, setPlaced };

/** Brings back the saved basket. For `onMount`, since a server has no `localStorage` and draws the page without it. */
export function openBasket() {
  if (known()) return;
  persist(basket, setBasket, { key: 'leaf-basket', storage: () => localStorage });
  setBasket('lines', usable(basket.lines));
  setKnown(true);
}

const same = (one: Line, other: Omit<Line, 'packs'>) => one.id === other.id && one.grams === other.grams;
export const packs = () => basket.lines.reduce((sum, line) => sum + line.packs, 0);
export function add(line: Line) {
  if (!basket.lines.some((one) => same(one, line))) return setBasket('lines', (lines) => [...lines, line]);
  setBasket('lines', (one) => same(one, line), 'packs', (packs) => Math.min(packs + line.packs, MOST));
}
export const setPacks = (line: Line, packs: number) => setBasket('lines', (one) => same(one, line), 'packs', packs);
/** Takes a line out, and gives a function that puts it back in its place. */
export function takeOut(line: Line) {
  const at = basket.lines.findIndex((one) => same(one, line));
  const old = { ...line };
  setBasket('lines', (lines) => lines.filter((one) => !same(one, old)));
  return () => setBasket('lines', (lines) => (lines.some((one) => same(one, old)) ? lines : lines.toSpliced(at, 0, old)));
}
export const empty = () => setBasket('lines', []);
