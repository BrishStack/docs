// Lets the search of the docs find the pages of all sites. Runs last, when the sites are built: what each search reads
// is a list of pages, and here the lists of the others come behind our own, with their full addresses.
import { createHash } from 'node:crypto';
import { existsSync, globSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { address, names } from '../kit/sites.ts';

const dist = (name) => join(import.meta.dirname, '..', name, 'dist');
const START = 'export default ';
/** The file of a site that its search reads: the script, and the pages. */
function read(name, language = 'en') {
  const [file] = existsSync(dist(name)) ? globSync(`assets/search-${language}-*.js`, { cwd: dist(name) }) : [];
  if (!file) return undefined;
  const text = readFileSync(join(dist(name), file), 'utf8');
  // At the start of a line: guides have these words in their text too, and there no line begins.
  const at = text.search(/^export default /m);
  return { file, script: text.slice(0, at), pages: JSON.parse(text.slice(at + START.length).trim().replace(/;$/, '')) };
}

const others = [];
const missing = [];
for (const name of names) {
  if (name === 'docs') continue;
  const other = read(name);
  if (!other) missing.push(name);
  // The icons have pages with names such as "menu". They would stand before the guides about menus.
  else for (const [title, href, ...rest] of other.pages) if (!href.startsWith('/icon/')) others.push([`${title} · ${name}`, address(name) + href, ...rest]);
}
if (missing.length) console.warn(`Warning: the search of the docs has no pages of ${missing.join(', ')}. Build them first.`);

// The other sites are in English only. The Bangla pages find them too.
for (const language of ['en', 'bn']) {
  const own = read('docs', language);
  const pages = [...own.pages, ...others];
  const text = `${own.script}${START}${JSON.stringify(pages)};\n`;
  const file = `assets/search-${language}-${createHash('sha256').update(text).digest('hex').slice(0, 10)}.js`;
  rmSync(join(dist('docs'), own.file));
  writeFileSync(join(dist('docs'), file), text);
  for (const page of globSync('**/*.html', { cwd: dist('docs') })) {
    const path = join(dist('docs'), page);
    const html = readFileSync(path, 'utf8');
    if (html.includes(own.file)) writeFileSync(path, html.replaceAll(own.file, file));
  }
  console.log(`Built the search of the docs (${language}): ${pages.length} pages of ${names.length - missing.length} sites`);
}
