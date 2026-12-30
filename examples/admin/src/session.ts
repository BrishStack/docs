import { signal } from '@brishstack/js';
import { type Me, type Right, signOut as tellServer } from './server.ts';

const [me, setMe] = signal<Me | undefined>(undefined);
export { me, setMe };

/** For what to show. It protects nothing: the server checks again. */
export const can = (right: Right) => Boolean(me()?.rights.includes(right));

export function signOut(): void {
  tellServer();
  setMe(undefined);
}
