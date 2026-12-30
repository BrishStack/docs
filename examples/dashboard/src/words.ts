import type { BadgeProps } from '@brishstack/ui/badge';
import type { State } from './server.ts';

export const money = (amount: number) => `৳${amount.toLocaleString('en')}`;
export const count = (many: number, one: string, more = `${one}s`) => `${many.toLocaleString('en')} ${many === 1 ? one : more}`;

const time = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
const day = new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
export const timeOf = (at: number) => time.format(at);
export const dayOf = (at: number) => day.format(at);

export const colour: Record<State, BadgeProps['variant']> = {
  New: 'info',
  Late: 'warning',
  Sent: 'success',
  Refunded: 'neutral',
};
