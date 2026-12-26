declare module 'virtual:names' {
  /** What the code can import. */
  export const names: string[];
}
declare module 'virtual:libs' {
  export const libs: Record<string, object>;
}
declare module 'virtual:theme' {
  const css: string;
  export default css;
}
declare module '*.css';
