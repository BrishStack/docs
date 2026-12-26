import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { files, palette } from './make.mjs';

test('the files are as make.mjs writes them', () => {
  for (const [name, text] of Object.entries(files))
    assert.equal(readFileSync(join(import.meta.dirname, name), 'utf8'), text, `${name}: run "npm run theme"`);
});

const light = (hex) =>
  [0.2126, 0.7152, 0.0722].reduce((sum, share, at) => {
    const part = Number.parseInt(hex.slice(1 + at * 2, 3 + at * 2), 16) / 255;
    return sum + share * (part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4);
  }, 0);

test('every colour of a word can be read on every ground', () => {
  const { ground, shade, soft, line, ...words } = palette;
  for (const [name, pair] of Object.entries(words))
    for (const [at, colour] of pair.entries())
      for (const under of [ground, shade, soft]) {
        const [low, high] = [light(colour), light(under[at])].sort((a, b) => a - b);
        const contrast = (high + 0.05) / (low + 0.05);
        assert.ok(contrast >= 4.5, `${name} ${colour} on ${under[at]}: ${contrast.toFixed(2)}`);
      }
});
