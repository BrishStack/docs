// The sizes that the press site tells are those of the files. Reads what `npm run sites -- build press` wrote.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { gzipSync } from 'node:zlib';

const press = join(import.meta.dirname, '../press');
const read = (path) => readFileSync(join(press, path));
// Another machine packs the same file a few bytes smaller or bigger, so the number next to it is right too.
const kB = (path) => [-0.1, 0, 0.1].map((more) => `${(gzipSync(read(path)).length / 1000 + more).toFixed(1)} kB`);

test('the script of a page weighs what the press site says', () => {
  const page = kB('dist/assets/press.js');
  const soft = kB('dist/assets/soft.js');
  for (const [file, ...sizes] of [['home/index.md', page], ['pages/compare.md', page, soft], ['pages/extensions.md', page, soft], ['../docs/dock.js', page]])
    for (const size of sizes) assert.ok(size.some((one) => read(file).includes(one)), `${file} does not say ${size[1]}`);
});
