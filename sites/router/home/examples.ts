type Component = import('@brishstack/js').Component;

declare const Tea: Component;
declare const Teas: Component;
declare const Wait: Component;
declare const Failed: Component;
declare const getTea: (id: string, options: { signal: AbortSignal }) => Promise<{ name: string }>;
declare module '*/router.js' {
  export const router: import('@brishstack/router').Router<{ '/teas/:id': unknown }>;
}
