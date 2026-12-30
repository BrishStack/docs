// The shop on a plain Node server: `npm run build`, then `node server.js`.
import { readdirSync, readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { gzipSync } from 'node:zlib';
import { draw, order } from './dist/server/server.js';

const file = (name) => new URL(`dist/client/${name}`, import.meta.url);
const template = readFileSync(file('index.html'), 'utf8');
/** The scripts and styles, by address. They are few, so they stay in memory. */
const assets = new Map(readdirSync(file('assets')).map((name) => [`/assets/${name}`, readFileSync(file(`assets/${name}`))]));
const types = { js: 'text/javascript', css: 'text/css' };

/** Answers with a text, made small for the way when the browser can read that. It is about a quarter of the size. */
function send(request, response, code, body, headers) {
  const small = /\bgzip\b/.test(request.headers['accept-encoding'] ?? '');
  response.writeHead(code, { ...headers, vary: 'accept-encoding', ...(small && { 'content-encoding': 'gzip' }) });
  response.end(small ? gzipSync(body) : body);
}

/** What was sent, as text. Undefined when it is too much for an order. */
async function read(request) {
  let text = '';
  request.setEncoding('utf8');
  for await (const part of request) if ((text += part).length > 20_000) return undefined;
  return text;
}

async function answer(request, response) {
  // Programs can send anything here, such as `*` or `http://host/path`.
  if (!request.url.startsWith('/')) return response.writeHead(400).end();

  const asset = assets.get(request.url);
  // Their names change with what is in them, so browsers may keep them.
  if (asset) return send(request, response, 200, asset, { 'content-type': types[request.url.split('.').pop()], 'cache-control': 'public, max-age=31536000, immutable' });
  if (request.url.startsWith('/assets/')) return response.writeHead(404).end();

  if (request.url === '/api/orders') {
    if (request.method !== 'POST') return response.writeHead(405).end();
    let sent;
    try {
      const text = await read(request);
      if (text === undefined) return response.writeHead(413, { connection: 'close' }).end();
      sent = JSON.parse(text);
    } catch {
      return response.writeHead(400).end();
    }
    const { code, answer } = order(sent);
    return response.writeHead(code, { 'content-type': 'application/json' }).end(JSON.stringify(answer));
  }

  const page = await draw(request.url);
  if (page.location) return response.writeHead(302, { location: page.location }).end();
  const html = template.replace(/<!--(title|about|app|data)-->/g, (_, place) => page[place]);
  send(request, response, page.code, html, { 'content-type': 'text/html; charset=utf-8' });
}

const server = createServer((request, response) => {
  // One error that nobody catches would end the server for everybody.
  answer(request, response).catch((error) => {
    console.error(error);
    if (!response.headersSent) response.writeHead(500, { 'content-type': 'text/plain' });
    response.end('Something went wrong.');
  });
});
server.listen(Number(process.env.PORT ?? 3000), () => console.log(`Open http://localhost:${server.address().port}`));
