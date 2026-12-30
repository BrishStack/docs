// Every icon has a page, with pictures that are there without a script. Reads what `npm run sites -- build icons` wrote.
import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

const dist = join(import.meta.dirname, '../icons/dist');
const groups = JSON.parse(readFileSync(join(import.meta.dirname, '../../../icons/icons.json'), 'utf8'));

test('every icon has its page, with both styles in five sizes and the others of its group', () => {
  const all = Object.values(groups).flat();
  assert.deepEqual(globSync('icon/*/index.html', { cwd: dist }).map((file) => file.split(/[\\/]/)[1]).sort(), [...all].sort());
  const list = readFileSync(join(dist, 'docs/all/index.html'), 'utf8');
  for (const [group, names] of Object.entries(groups))
    for (const name of names) {
      const html = readFileSync(join(dist, 'icon', name, 'index.html'), 'utf8');
      const pictures = html.slice(html.indexOf('<div class="ip">'), html.indexOf('<h2'));
      assert.equal(pictures.match(/<svg /g)?.length, 2 * (2 + 5), name);
      assert.equal(html.match(/<ul class="ip-near">.*?<\/ul>/s)[0].match(/<a /g).length, names.length - 1, name);
      assert.ok(list.includes(`href="/icon/${name}/"`), `${name} is not in the list`);
      assert.equal(html.includes('Before you use it'), group === 'Brands', name);
    }
});
