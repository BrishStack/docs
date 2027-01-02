// The reference of the editor names everything it gives, the help page every message, and the front page shows tested code.
import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

const editor = join(import.meta.dirname, '../../../editor');
const site = (path) => readFileSync(join(import.meta.dirname, '../editor', path), 'utf8');
const source = (path) => readFileSync(join(editor, path), 'utf8');

test('the reference of the editor names every function, type and option', () => {
  const names = ['core', 'dom', 'html', 'ime', 'libraries/react']
    .flatMap((entry) => globSync(`src/${entry}/index.{ts,tsx}`, { cwd: editor }))
    .flatMap((file) => [...source(file).matchAll(/export (?:type )?\{([^}]*)\}|export (?:const|function|interface|type) (\w+)/g)])
    .flatMap(([, list, one]) => one ?? list.split(','))
    .map((name) => name.replace('type ', '').trim())
    .filter((name) => name && name !== 'partsToHtml');
  const all = globSync('src/{core,dom}/**/*.ts', { cwd: editor }).map(source).join('\n');
  for (const type of ['EditorOptions', 'KindOptions', 'MountOptions', 'AreaOptions', 'ToolOptions', 'Editor', 'EditorEvent', 'CheckOptions', 'Problem']) {
    const body = new RegExp(`interface ${type}\\b[\\s\\S]*?\\{\\n([\\s\\S]*?)\\n\\}`).exec(all)[1];
    names.push(...[...body.matchAll(/^ {2}(?:readonly )?(\w+)[?:(<]/gm)].map(([, name]) => name));
  }
  assert.ok(names.length > 60, `only ${names.length} names found`);
  const page = site('pages/reference.md');
  assert.deepEqual([...new Set(names)].filter((name) => !new RegExp(`\`[^\`]*\\b${name}\\b`).test(page)), []);
});

test('the help page explains every message of the editor', () => {
  const page = source('docs/not-working.md');
  const messages = globSync('src/**/*.{ts,tsx}', { cwd: editor })
    .flatMap((file) => [...source(file).matchAll(/new Error\((['"`])((?:(?!\1)[^\\]|\\.)+)\1/g)])
    .map(([, , message]) => message);
  assert.ok(messages.length > 5);
  assert.deepEqual(messages.filter((message) => !message.split(/\$\{[^}]*\}/).every((part) => page.includes(part.trim()))), []);
});

test('the code on the front page is what the editor tests in real browsers', () => {
  const page = site('home/index.md');
  for (const [tab, file] of [['BrishStack', 'brishstack.tsx'], ['React', 'react.tsx'], ['Preact', 'preact.tsx'], ['Vue', 'App.vue'], ['Solid', 'solid.tsx'], ['Svelte', 'App.svelte'], ['Angular', 'angular.ts']]) {
    const code = page.match(new RegExp(`\`\`\`\\w+ tab=${tab} check=no\\n([\\s\\S]*?)\`\`\``))?.[1];
    assert.ok(code && source(`docs/libraries/first/${file}`).endsWith(code), `${tab}: not the same as in ${file}`);
  }
});
