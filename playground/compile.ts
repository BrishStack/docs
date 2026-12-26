// The compiler, in the browser. It is loaded after the page shows.
import { transform } from '@brishstack/compiler';
export const compile = (code: string): string => transform(code, { filename: 'playground.tsx', stripTypes: true, sourceMap: false }).code;
