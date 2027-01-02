// Puts the playground into the pages that press made for it in `dist`, and a link to it at the live examples.
import { existsSync, globSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { deflateRawSync } from 'node:zlib';
import { bundle, bundleFrame, names } from './bundle.mjs';

const root = import.meta.dirname;
/** The site is in `dist`, or in the folder that is named. A site with a theme of its own names its stylesheet too. */
const out = resolve(process.argv[2] ?? join(root, '../dist'));
const style = resolve(process.argv[3] ?? join(root, 'app.css'));
const read = (file) => readFileSync(join(out, file), 'utf8');
/** The pages, and the words of the links to them. */
const pages = Object.fromEntries(
  Object.entries({ 'playground/index.html': 'Open in playground', 'bn/playground/index.html': 'Playground-এ খুলুন' }).filter(([file]) =>
    existsSync(join(out, file)),
  ),
);
const shell = read('playground/index.html');
const [, base] = /href="([^"]*)assets\/press\.css[?"]/.exec(shell);
/** The classes of the header, which no file here has. */
const candidates = new Set([...shell.matchAll(/ class="([^"]*)"/g)].flatMap(([, names]) => names.replaceAll('&amp;', '&').split(/\s+/)));

const options = { base, style, candidates };
const frame = await bundleFrame(options);
const page = await bundle('page.tsx', { ...options, define: { 'import.meta.env.FRAME': JSON.stringify(`./${basename(frame[0].fileName)}`) } });

const assets = join(out, 'assets/playground');
rmSync(assets, { recursive: true, force: true });
mkdirSync(assets);
for (const each of [...frame, ...page]) writeFileSync(join(out, each.fileName), each.code ?? each.source);
const sheet = page.find(({ fileName }) => fileName.endsWith('.css')).fileName;

const replace = (text, from, to) => {
  if (!text.match(from)) throw new Error(`press draws its pages in another way now: there is no ${from}`);
  return text.replace(from, to);
};
for (const file of Object.keys(pages)) {
  let html = replace(read(file), /(?<=<link rel="stylesheet" href=")[^"]*assets\/press\.css[^"]*/, base + sheet);
  html = replace(html, '</head>', `<script type="module" src="${base}${page[0].fileName}"></script>\n</head>`);
  html = replace(
    html,
    /<div class="mx-auto max-w-352[^"]*">(<div class="press-bar"><nav class="side[\s\S]*?<\/nav>)<\/div><main[^>]*>([\s\S]*?<\/div>)[\s\S]*?(?=<p class="sr-only" role="status" data-said>)/,
    '<div class="shell">$1</div><main id="page:text" tabindex="-1"><div id="playground" dir="ltr"></div><noscript>$2</noscript></main></div>',
  );
  writeFileSync(join(out, file), html);
}

/** The text of a piece of HTML that has only `span`, `mark`, `ins` and `del`. */
const textOf = (html) =>
  html
    .replace(/<[^>]*>/g, '')
    .replace(/&(lt|gt|quot|amp|#39);/g, (_, sign) => ({ lt: '<', gt: '>', quot: '"', amp: '&', '#39': "'" })[sign]);
let links = 0;
for (const file of globSync('**/*.html', { cwd: out })) {
  const html = read(file);
  const to = file.startsWith('bn/') && pages['bn/playground/index.html'] ? 'bn/playground/index.html' : 'playground/index.html';
  const linked = html.replace(
    /(data-live="[^"]*"[^>]*><\/div>\n<div class="caption">.*?)(<\/div>\n<pre[^>]*><code[^>]*>)([\s\S]*?)(?=<\/code>)/g,
    (all, caption, between, code) => {
      const text = `${textOf(code)}\n`;
      // Not those that need other files or packages.
      if (![...text.matchAll(/(?:^|[\s}*])(?:from|import)\s*['"]([^'"]+)['"]/g)].every(([, name]) => names.includes(name))) return all;
      links++;
      const hash = deflateRawSync(text).toString('base64url');
      return `${caption}<a class="nav" href="${base}${to.replace('index.html', '')}#code=${hash}">${pages[to]}</a>${between}${code}`;
    },
  );
  if (linked !== html) writeFileSync(join(out, file), linked);
}
if (!links) throw new Error('no live example got a link to the playground: press draws them in another way now');
console.log(`Built the playground: ${names.length} imports, ${links} links to it`);
