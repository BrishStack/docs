// The code in an address, as `#code=…`: packed small, and nowhere else. `press` writes the same for "Open in playground".
const START = '#code=';
const through = async (data: BlobPart, way: ReadableWritablePair<Uint8Array, BufferSource>) =>
  new Uint8Array(await new Response(new Blob([data]).stream().pipeThrough(way as never)).arrayBuffer());

export async function toHash(code: string): Promise<string> {
  const bytes = await through(code, new CompressionStream('deflate-raw') as never);
  let text = '';
  for (const byte of bytes) text += String.fromCharCode(byte);
  return START + btoa(text).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
}

export const hasCode = (hash: string) => hash.startsWith(START);

/** Fails when there is no code in it. */
export async function fromHash(hash: string): Promise<string> {
  const text = atob(hash.slice(START.length).replaceAll('-', '+').replaceAll('_', '/'));
  const bytes = Uint8Array.from(text, (sign) => sign.charCodeAt(0));
  return new TextDecoder('utf-8', { fatal: true }).decode(await through(bytes, new DecompressionStream('deflate-raw') as never));
}
