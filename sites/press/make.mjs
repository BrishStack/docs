// Builds the small site that the first page shows, and takes its guides as texts.
import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const here = (path) => new URL(path, import.meta.url);
const pages = [['Text and lists', 'index'], ['Tables', 'water'], ['Code', 'cups'], ['Live example', 'roast']];
writeFileSync(
  here('home/pages.ts'),
  `/** Made by make.mjs from the guides of the sample. */\nexport const pages = ${JSON.stringify(pages.map(([name, file]) => ({ name, file: `${file}.md`, address: `/sample/${file === 'index' ? '' : `${file}/`}`, text: readFileSync(here(`sample/docs/${file}.md`), 'utf8') })), null, 2)};\n`,
);
const { status } = spawnSync(
  process.execPath,
  [fileURLToPath(here('../../node_modules/@brishstack/press/dist/cli.js')), 'build', '--check'],
  { cwd: fileURLToPath(here('sample/')), stdio: ['ignore', 'ignore', 'inherit'] },
);
if (status) throw new Error('The sample was not built');
