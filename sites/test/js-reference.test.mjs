// The reference of js names every function, and the page of messages every message. Both are read from the packages.
import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

const pages = join(import.meta.dirname, '../js/pages');
const packages = join(import.meta.dirname, '../../../js/packages');
const read = (...names) => names.map((name) => readFileSync(join(pages, name), 'utf8')).join('\n');

test('the reference names everything that the packages give', async () => {
  const text = read('reference.md', 'reference-web.md', 'reference-store.md');
  const missing = [];
  for (const entry of ['signals', 'js', 'js/async', 'web', 'web/html', 'web/server', 'web/hydrate', 'store', 'store/define', 'store/persist', 'store/devtools', 'compiler'])
    for (const name of Object.keys(await import(`@brishstack/${entry}`)))
      if (!new RegExp(`\`${name}\\b`).test(text)) missing.push(`${name} of @brishstack/${entry}`);
  assert.deepEqual(missing, []);
});

test('the page of messages explains every message', () => {
  // Without what stands for a value (`${…}`), quotes that need a backslash, and the name of the package.
  const plain = (text) => text.replace(/\\(.)/g, '$1');
  const page = read('errors.md');
  const missing = [];
  let found = 0;
  for (const file of globSync('*/src/**/*.ts', { cwd: packages })) {
    const source = readFileSync(join(packages, file), 'utf8');
    for (const [, , message] of source.matchAll(/(?:(?:Error|warn|unsupported)\(|const [A-Z_]*(?:_ERROR|NOT_A_PROXY) =)\s*(['"`])((?:\\.|(?!\1)[^\\])+)\1/g)) {
      found++;
      const parts = message.replace(/^@brishstack\/\w+: /, '').split(/(?<!\\)\$\{[^}]*\}|\\n/).map(plain).map((part) => part.replace(/^[:\s]+|[:\s]+$/g, '')).filter((part) => /[a-z]{3}/i.test(part));
      if (parts.length && !parts.every((part) => page.includes(part))) missing.push(`${file}: ${message}`);
    }
  }
  assert.ok(found > 35, `only ${found} messages found: the packages write them in another way now`);
  assert.deepEqual(missing, []);
});
