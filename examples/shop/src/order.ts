// What a basket costs, and whether an order is right. The browser and the server both use this: in the browser it
// helps people, on the server it decides.
import { teaOf } from './teas.ts';

export const sizes = [50, 100, 250] as const;
export const MOST = 20;
export interface Line {
  id: string;
  grams: number;
  packs: number;
}
export const money = (amount: number) => `৳${amount.toLocaleString('en')}`;

const isLine = (value: unknown): value is Line => {
  const { id, grams, packs } = (value ?? {}) as Line;
  const tea = typeof id === 'string' ? teaOf(id) : undefined;
  return Boolean(tea && !tea.sold) && sizes.some((size) => size === grams) && Number.isInteger(packs) && packs >= 1 && packs <= MOST;
};
/** The lines that can be ordered. A saved basket can be old, and hold a tea that is gone. */
export const usable = (lines: unknown): Line[] => (Array.isArray(lines) ? lines.filter(isLine).slice(0, 50) : []);

export const priceOf = (id: string, grams: number) => Math.round(((teaOf(id)?.price ?? 0) * grams) / 100);
export const FREE_FROM = 3000;
const FEE = 80;
export function costOf(lines: readonly Line[], way = 'home') {
  const teas = lines.reduce((sum, { id, grams, packs }) => sum + priceOf(id, grams) * packs, 0);
  const delivery = way === 'shop' || teas >= FREE_FROM || !teas ? 0 : FEE;
  return { teas, delivery, total: teas + delivery };
}

export const towns = ['Dhaka', 'Chattogram', 'Sylhet', 'Khulna', 'Rajshahi', 'Barishal', 'Rangpur', 'Mymensingh'];
export interface Person {
  name: string;
  phone: string;
  way: string;
  town: string;
  address: string;
}
export type Problems = Partial<Record<keyof Person | 'lines', string>>;
export interface Placed {
  number: string;
  name: string;
  way: string;
  total: number;
}

/** What is wrong with an order, by field. Nothing, when it can be sent. */
export function check(person: Person, lines: unknown): Problems {
  const problems: Problems = {};
  const text = (value: unknown, most: number) => typeof value === 'string' && value.trim().length > 0 && value.length <= most;
  if (!text(person.name, 100)) problems.name = 'Write your name.';
  if (!text(person.phone, 30) || !/^(\+?88)?01[3-9]\d{8}$/.test(person.phone.replace(/[\s-]/g, '')))
    problems.phone = 'Write a mobile number, such as 01712 345678.';
  if (person.way !== 'shop') {
    if (!towns.includes(person.town)) problems.town = 'Choose a town.';
    if (!text(person.address, 300)) problems.address = 'Write the house and the street.';
  }
  if (!Array.isArray(lines) || !lines.length || usable(lines).length !== lines.length)
    problems.lines = 'Something in your basket is not for sale any more. Look at it again.';
  return problems;
}

/** Takes an order that is right. In your app it goes to a database. */
export const take = (person: Person, lines: Line[]): Placed => ({
  number: `L-${Date.now().toString(36).slice(-6).toUpperCase()}`,
  name: person.name.trim(),
  way: person.way,
  total: costOf(lines, person.way).total,
});
