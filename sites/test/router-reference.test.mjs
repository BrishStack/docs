// The reference of the router names everything it gives, and the help page every message. Both are read from the package.
import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

const router = join(import.meta.dirname, '../../../router');
const reference = readFileSync(join(import.meta.dirname, '../router/pages/reference.md'), 'utf8');

test('the reference of the router names every function, type and option', () => {
  const source = (path) => readFileSync(join(router, 'src', path), 'utf8');
  const names = [source('libraries/brishstack/index.ts'), source('core/index.ts')]
    .flatMap((text) => [...text.matchAll(/export (?:type )?\{([^}]*)\}|export const (\w+)/g)])
    .flatMap(([, list, one]) => one ?? list.split(','))
    .map((name) => name.replace('type ', '').trim())
    .filter(Boolean);
  // What stands in the types that people fill or read.
  for (const [file, type] of [['core/router.ts', 'RouterOptions'], ['core/router.ts', 'RouterState'], ['core/router.ts', 'Router'], ['core/router.ts', 'Match'], ['core/types.ts', 'RouteOptions'], ['core/types.ts', 'LazyOptions'], ['core/types.ts', 'Context'], ['core/after-move.ts', 'AfterMoveOptions']]) {
    const body = new RegExp(`interface ${type}\\b[\\s\\S]*?\\{\\n([\\s\\S]*?)\\n\\}`).exec(source(file))[1];
    names.push(...[...body.matchAll(/^ {2}(?:readonly )?(\w+)[?:(<]/gm)].map(([, name]) => name));
  }
  assert.ok(names.length > 80, `only ${names.length} names found`);
  assert.deepEqual([...new Set(names)].filter((name) => !new RegExp(`\`<?${name}\\b`).test(reference)), []);
});

test('the help page explains every message of the router', () => {
  const page = readFileSync(join(router, 'docs/not-working.md'), 'utf8');
  const missing = [];
  let found = 0;
  for (const file of globSync('src/**/*.{ts,tsx}', { cwd: router }))
    for (const [, , message] of readFileSync(join(router, file), 'utf8').matchAll(/(?:fail|Error)\(\s*(['"`])((?:(?!\1)[^\\]|\\.)+)\1/g)) {
      const parts = message.replace(/^@brishstack\/router: /, '').split(/\$\{(?:[^{}])*\}/).map((part) => part.trim()).filter((part) => /[a-z]{3}/.test(part));
      if (!parts.length) continue;
      found++;
      if (!parts.every((part) => page.includes(part))) missing.push(message);
    }
  assert.ok(found > 15, `only ${found} messages found`);
  assert.deepEqual(missing, []);
});

test('the apps on the front page are those that the router tests in real browsers', () => {
  const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
  const page = read('../router/home/index.md');
  for (const [tab, file] of [['BrishStack', 'first/brishstack.tsx'], ['React', 'first/react.tsx'], ['Preact', 'first/preact.tsx'], ['Vue', 'vue/first/App.vue'], ['Solid', 'first/solid.tsx'], ['Svelte', 'svelte/first/App.svelte'], ['Angular', 'first/angular.ts']]) {
    const code = page.match(new RegExp(`\`\`\`\\w+ tab=${tab} check=no\\n([\\s\\S]*?)\`\`\``))?.[1];
    assert.ok(code && read(`../../../router/docs/libraries/${file}`).endsWith(code), `${tab}: not the same as in ${file}`);
  }
});
