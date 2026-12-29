// Generates Dock homepage runtime assets into sites/docs/dist:
//   - assets/dock.css
//   - assets/dock.js, and assets/dock-bn.js with its words in Bangla
//   - assets/icons-catalog.json (all 336 real stroke & fill icons from @brishstack/icons)
//   - assets/mice/ (the cat and the mice, and the layout of the home page for phones and tablets)
//   - playground-embed.html (iframe wrapper targeting the built /assets/playground/page-*.{css,js})
import fs from 'node:fs';
import path from 'node:path';

const here = import.meta.dirname;
const distDir = path.join(here, 'dist');
const assetsDir = path.join(distDir, 'assets');
const playgroundDistDir = path.join(assetsDir, 'playground');
const iconsRoot = path.join(here, '../../../icons');
const svgStrokeDir = path.join(iconsRoot, 'dist/svg/stroke');
const svgFillDir = path.join(iconsRoot, 'dist/svg/fill');

fs.mkdirSync(assetsDir, { recursive: true });

// 1. Copy dock.css, dock.js & dock-bn.js
fs.copyFileSync(path.join(here, 'dock.css'), path.join(assetsDir, 'dock.css'));
fs.copyFileSync(path.join(here, 'dock.js'), path.join(assetsDir, 'dock.js'));
fs.copyFileSync(path.join(here, 'dock-bn.js'), path.join(assetsDir, 'dock-bn.js'));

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
