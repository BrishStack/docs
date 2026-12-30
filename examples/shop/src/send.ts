import { check, type Line, type Person, type Placed, type Problems, take } from './order.ts';

/** Sends an order. The server checks it once more, and works out the price itself. */
export async function send(person: Person, lines: Line[]): Promise<{ placed?: Placed; problems?: Problems }> {
  // The docs show this shop without a server: `make-pages.mjs`.
  if (import.meta.env.MODE === 'pages') {
    await new Promise((done) => setTimeout(done, 600));
    const problems = check(person, lines);
    return Object.keys(problems).length ? { problems } : { placed: take(person, lines) };
  }
  const answer = await fetch('/api/orders', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ person, lines }),
  });
  if (!answer.ok && answer.status !== 422) throw new Error(`The server said ${answer.status}`);
  return answer.json();
}
