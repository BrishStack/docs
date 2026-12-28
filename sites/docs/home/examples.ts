// Names that short examples in the guides use without saying what they are. For the check only.
type Renderable = import('@brishstack/js').Renderable;
type Order = { name: string; bags: number };
declare const getTeas: () => Promise<string[]>;
declare const send: (what: unknown) => Promise<void>;
declare const cups: () => number;
declare const InBrowser: (props: { children: Renderable }) => Renderable;
declare const OrderForm: (props: { send: (order: Order) => Promise<void> }) => Renderable;

// The two files that the guide about forms makes.
declare module '*/src/order.js' {
  export const check: (order: Order) => Partial<Record<keyof Order, string>>;
}
declare module '*/src/order-form.js' {
  export const OrderForm: (props: { send: (order: Order) => Promise<void> }) => Renderable;
}
