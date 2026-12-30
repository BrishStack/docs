import { reconcile, store } from '@brishstack/store';
import { getNow, listen, type Now } from './server.ts';

const [live, setLive] = store<{ now?: Now }>({});
export { live };

/** Gets the numbers of now. After that the server sends them itself, and only what is different is drawn. */
export async function getLive({ signal }: { signal: AbortSignal }): Promise<void> {
  setLive('now', await getNow(signal));
}
listen((now) => setLive('now', live.now ? reconcile(now) : now));
