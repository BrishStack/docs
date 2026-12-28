// The groups and the page about logos come from the package, so they are never out of date.
import { readFileSync, writeFileSync } from 'node:fs';
const from = new URL('../../../icons/', import.meta.url);
const read = (name) => readFileSync(new URL(name, from), 'utf8');
writeFileSync(new URL('home/groups.ts', import.meta.url), `/** Made by make.mjs from icons.json. */\nexport const groups: Record<string, string[]> = ${JSON.stringify(JSON.parse(read('icons.json')))};\n`);
writeFileSync(new URL('pages/brands.md', import.meta.url), read('BRANDS.md').replaceAll('](LICENSE)', '](https://github.com/BrishStack/icons/blob/main/LICENSE)'));
