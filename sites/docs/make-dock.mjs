// Generates Dock homepage runtime assets into sites/docs/dist:
//   - assets/dock.css
//   - assets/dock.js with what is known of each package, and assets/dock-bn.js with its words in Bangla
//   - assets/icons-catalog.json (all 336 real stroke & fill icons from @brishstack/icons)
//   - assets/mice/ (the cat and the mice, and the layout of the home page for phones and tablets)
//   - playground-embed.html (iframe wrapper targeting the built /assets/playground/page-*.{css,js})
import fs from 'node:fs';
import path from 'node:path';

const here = import.meta.dirname;
const distDir = path.join(here, 'dist');
const assetsDir = path.join(distDir, 'assets');
const playgroundDistDir = path.join(assetsDir, 'playground');
const iconsRoot = path.join(here, '../../node_modules/@brishstack/icons');
const svgStrokeDir = path.join(iconsRoot, 'dist/svg/stroke');
const svgFillDir = path.join(iconsRoot, 'dist/svg/fill');

fs.mkdirSync(assetsDir, { recursive: true });

// 1. Copy dock.css, dock.js & dock-bn.js
fs.copyFileSync(path.join(here, 'dock.css'), path.join(assetsDir, 'dock.css'));
fs.copyFileSync(path.join(here, 'dock-bn.js'), path.join(assetsDir, 'dock-bn.js'));

// The search of the home page finds guides as that of every other page does.
fs.copyFileSync(path.join(here, '../../node_modules/@brishstack/press/dist/search/search.js'), path.join(assetsDir, 'search.js'));

// The dock says about each package what its guide and its package.json say.
const repos = path.join(here, '../../..');
const facts = {};
for (const id of ['js', 'css', 'primitives', 'icons', 'ui', 'router', 'press', 'editor', 'cli']) {
  const [guide, start] = {
    js: ['js/docs/start.md', 'docs/start/'],
    press: ['press/docs/getting-started.md', 'docs/getting-started/'],
    cli: ['docs/sites/docs/home/cli.md'],
  }[id] ?? [`docs/sites/${id}/pages/start.md`, 'docs/start/'];
  const text = fs.readFileSync(path.join(repos, guide), 'utf8');
  const install = ['npm', 'pnpm', 'yarn', 'bun'].map((manager) => {
    const block = text.match(new RegExp(`^\`\`\`sh tab=${manager}\\n(.*?)^\`\`\``, 'ims'))?.[1] ?? '';
    const lines = block.split('\n').filter((line) => line.includes('brishstack'));
    if (!lines.length) throw new Error(`${guide} does not say how to install with ${manager}`);
    return lines.join('\n');
  });
  // Who wants js installs web, which brings it.
  const main = id === 'js' ? 'web' : id;
  const read = (name) => JSON.parse(fs.readFileSync(path.join(repos, 'docs/node_modules/@brishstack', name, 'package.json'), 'utf8'));
  const short = (names) => names.map((name) => name.replace('@brishstack/', ''));
  const comes = new Set([main]);
  let optional = [];
  if (id !== 'cli') {
    for (const name of comes) for (const other of Object.keys(read(name).dependencies ?? {})) if (other.startsWith('@brishstack/')) comes.add(short([other])[0]);
    optional = short(Object.entries(read(main).peerDependenciesMeta ?? {}).flatMap(([name, { optional }]) => (optional && name.startsWith('@brishstack/') ? [name] : [])));
  }
  comes.delete(id);
  facts[id] = { install, start, comes: [...comes].sort(), optional: optional.filter((name) => !comes.has(name)).sort() };
}
const dock = fs.readFileSync(path.join(here, 'dock.js'), 'utf8');
if (dock.split('const FACTS = {};').length !== 2) throw new Error('dock.js has no place for the facts of the packages');
fs.writeFileSync(path.join(assetsDir, 'dock.js'), dock.replace('const FACTS = {};', () => `const FACTS = ${JSON.stringify(facts)};`));

// 2. Build icons-catalog.json (336 icons)
const iconsJson = JSON.parse(fs.readFileSync(path.join(iconsRoot, 'icons.json'), 'utf8'));
const extractSvgBody = (raw) => {
  const openEnd = raw.indexOf('>');
  const closeStart = raw.lastIndexOf('</svg>');
  const openTag = raw.slice(0, openEnd + 1);
  const body = raw.slice(openEnd + 1, closeStart).trim();
  const fm = /fill="currentColor"/.test(openTag);
  return { body, fm };
};
const categories = [];
const catalogIcons = [];
for (const [catName, list] of Object.entries(iconsJson)) {
  categories.push({ name: catName, count: list.length });
  for (const name of list) {
    const st = extractSvgBody(fs.readFileSync(path.join(svgStrokeDir, `${name}.svg`), 'utf8'));
    const fl = extractSvgBody(fs.readFileSync(path.join(svgFillDir, `${name}.svg`), 'utf8'));
    catalogIcons.push({ name, cat: catName, s: st.body, f: fl.body, fm: fl.fm ? 1 : 0 });
  }
}
fs.writeFileSync(path.join(assetsDir, 'icons-catalog.json'), JSON.stringify({ categories, icons: catalogIcons }));

// 3. Build playground-embed.html
if (fs.existsSync(playgroundDistDir)) {
  const pgFiles = fs.readdirSync(playgroundDistDir);
  const pgCss = pgFiles.find((f) => /^page-.*\.css$/.test(f));
  const pgJs = pgFiles.find((f) => /^page-.*\.js$/.test(f));
  if (pgCss && pgJs) {
    const pgEmbedHtml = `<!doctype html>
<html lang="en" dir="ltr" class="light" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>BrishStack Playground</title>
<script>(()=>{let t='light';try{const q=new URLSearchParams(location.search).get('theme');if(q==='light'||q==='dark')t=q;}catch{}const d=document.documentElement;d.classList.remove('light','dark','device');d.classList.add(t);d.dataset.theme=t;d.dataset.js='1';})()</script>
<link rel="stylesheet" href="/assets/playground/${pgCss}">
<script type="module" src="/assets/playground/${pgJs}"></script>
<style>
  html, body, #playground {
    height: 100% !important;
    width: 100% !important;
    margin: 0 !important;
    padding: 0 !important;
    overflow: hidden !important;
    background: var(--color-canvas, light-dark(#f8fafc, #0c1018));
  }
  #playground > * { height: 100% !important; }
</style>
</head>
<body>
<div id="playground" dir="ltr"></div>
<script>
  window.addEventListener('message', (e) => {
    const data = e.data;
    if (!data || data.type !== 'theme') return;
    const t = data.theme === 'dark' ? 'dark' : 'light';
    const d = document.documentElement;
    d.classList.remove('light', 'dark', 'device');
    d.classList.add(t);
    d.dataset.theme = t;
  });
</script>
</body>
</html>
`;
    fs.writeFileSync(path.join(distDir, 'playground-embed.html'), pgEmbedHtml);
  }
}

// 4. Copy the cat and the mice. The scripts next to them only make their pictures.
const mice = path.join(here, 'mice');
for (const from of [mice, path.join(mice, 'art')]) {
  for (const name of fs.readdirSync(from)) {
    if (/\.(js|css|webp)$/.test(name)) fs.cpSync(path.join(from, name), path.join(assetsDir, 'mice', name));
  }
}

console.log(`Built dock assets: ${catalogIcons.length} icons across ${categories.length} categories`);
