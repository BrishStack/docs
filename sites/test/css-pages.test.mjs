// The pages of css against the package itself: each function, variant, colour and class that they name is there, and none is missing.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { compile } from '@brishstack/css';
import { colors } from '@brishstack/css/colors';
import { tokenNames } from '@brishstack/css/tokens';
import { plan } from '../css/tools/variants.ts';

const pages = join(import.meta.dirname, '../css/pages');
const css = join(import.meta.dirname, '../../../css');
const read = (name) => readFileSync(join(pages, name), 'utf8');

test('the reference names everything that the package gives', async () => {
  const text = read('exports.md');
  const { exports } = JSON.parse(readFileSync(join(css, 'package.json'), 'utf8'));
  const missing = [];
  for (const [entry, file] of Object.entries(exports))
    if (typeof file !== 'string')
      for (const name of Object.keys(await import(`@brishstack/css${entry.slice(1)}`)))
        if (name !== 'default' && !new RegExp(`\`${name}\\b`).test(text)) missing.push(`${name} of ${entry}`);
  assert.deepEqual(missing, []);
  const help = execFileSync(process.execPath, [join(css, 'dist/cli.js'), '--help'], { encoding: 'utf8' });
  for (const [option] of help.matchAll(/--\w+/g)) assert.ok(text.includes(option), option);
});

test('the page of variants has all of them', () => {
  const source = readFileSync(join(css, 'src/variants.ts'), 'utf8');
  const names = (list) => [...new RegExp(`const ${list}[^=]*= \\{([\\s\\S]*?)\\n\\};`).exec(source)[1].matchAll(/^ {2}'?([\w-]+)'?:/gm)].map(([, name]) => name);
  const shown = plan.flatMap(([, all]) => all.map(([name]) => name));
  const fixed = ['ELEMENTS', 'PSEUDO', 'MEDIA'].flatMap(names);
  assert.ok(fixed.length > 55, `only ${fixed.length} found: variants.ts is written in another way now`);
  const order = [.../const ORDER = \[([\s\S]*?)\n\];/.exec(source)[1].matchAll(/^ {2}'([^']+)'/gm)].map(([, name]) => name);
  const starts = order.filter((name) => !fixed.includes(name)).filter((name) => !shown.some((each) => each === name || each.startsWith(`${name}-`) || (name === '@' && each === '@md')));
  assert.deepEqual([fixed.filter((name) => !shown.includes(name)), starts], [[], []]);
  assert.equal(new Set(shown).size, shown.length);
});

test('the page of colours names all of them', () => {
  const text = read('colours.md');
  const missing = colors.flatMap(([name]) => name.slice(8).split(/-(?=\d+$)/)).filter((part) => !text.includes(`\`${part}\``));
  assert.deepEqual([...new Set(missing)], []);
});

test('the dark theme to copy has a value for each colour with a job', () => {
  const block = /```css src\/app\.css\n(@theme dark \{[\s\S]*?)```/.exec(readFileSync(join(css, 'docs/themes.md'), 'utf8'))[1];
  const { css: light, warnings } = compile(`@import "@brishstack/css";\n${block}`, { candidates: [...colors.map(([name]) => `bg-${name.slice(8)}`), 'btn'] });
  assert.deepEqual(warnings, []);
  const jobs = tokenNames().filter((name) => /^--color-[a-z-]+$/.test(name) && !/-(?:black|white)$/.test(name));
  assert.ok(jobs.length > 25);
  assert.deepEqual(jobs.filter((name) => !block.includes(`${name}: `)), []);
  assert.deepEqual([...block.matchAll(/var\((--[\w-]+)\)/g)].map(([, name]) => name).filter((name) => !light.includes(`${name}: `)), []);
});

test('every class in the guides exists', () => {
  /** Names of the guides' own, names for `group-` and `peer-`, and the wrong ones in the guide about them. */
  const own = new Set(['group', 'peer', 'group/row', 'ticket', 'content-auto', 'flexx', 'hocus:underline', 'on', 'finder', 'colours', 'kit-chip', 'kit-chip-sm', 'dark', 'light', 'bg-brand', '…', '...', 'group-of-classes', 'tile', 'line', 'stage', 'large', 'looking', 'kit-glass-dialog']);
  const wrong = [];
  let found = 0;
  for (const file of [...globSync('docs/*.md', { cwd: css }).filter((name) => !/engine|releasing/.test(name)).map((name) => join(css, name)), ...globSync('*.{md,tsx}', { cwd: pages }).map((name) => join(pages, name))]) {
    const text = readFileSync(file, 'utf8').replaceAll('{{', '{ {');
    for (const [, words] of text.matchAll(/(?<!:)\bclass(?:Name)?="([^"]+)"/g))
      for (const name of words.split(/\s+/)) {
        if (own.has(name) || !name) continue;
        found++;
        const { warnings } = compile('@import "@brishstack/css";', { candidates: [name] });
        if (warnings.length) wrong.push(`${file.split('/').at(-1)}: ${warnings[0]}`);
      }
  }
  assert.ok(found > 400, `only ${found}`);
  assert.deepEqual(wrong, []);
});

test('no live example on any site shows a box, dot, slider or list as the browser draws it', () => {
  const root = join(import.meta.dirname, '../../..');
  const files = globSync(['{js,css,ui,primitives,icons,router,press}/docs/**/*.md', 'docs/sites/*/{pages,home}/**/*.{md,tsx}'], { cwd: root });
  assert.ok(files.length > 200);
  const plain = [];
  for (const file of files) {
    const text = readFileSync(join(root, file), 'utf8');
    const examples = file.endsWith('.tsx') ? [text] : (text.match(/^```\w+[^\n]*\blive\b[\s\S]*?^```/gm) ?? []);
    for (const [tag, name] of examples.join('\n').matchAll(/<(input|select)\b(?:=>|[^>])*>/g)) {
      const type = name === 'select' ? name : /type="(range|checkbox|radio)"/.exec(tag)?.[1];
      const own = type === 'checkbox' ? 'checkbox|toggle' : type;
      if (type && !new RegExp(`class="(?:[^"]* )?(?:${own})[ "]`).test(tag)) plain.push(`${file}: ${tag}`);
    }
  }
  assert.deepEqual(plain, []);
});
