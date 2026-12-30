// What the sites say about the seven libraries is what was measured: `js/bench/libraries/results`.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { newest, tables } from '../../../js/bench/libraries/report.mjs';

const sites = join(import.meta.dirname, '..');
const read = (path) => readFileSync(join(sites, path), 'utf8');
const result = newest();
const { summary } = result;

test('the page that compares the libraries has the measured numbers', () => {
  const page = read('js/pages/compare.md');
  for (const table of Object.values(tables(result))) assert.ok(page.includes(table), `not the same as\n${table}`);
  for (const [name, { versions }] of Object.entries(summary))
    if (!['brishstack', 'by-hand'].includes(name)) assert.ok(page.toLowerCase().includes(`${name} ${Object.values(versions)[0]}`), name);
});

test('so do the front page of js and the page about the project', () => {
  const kB = (name) => `${summary[name].size.table.gzip.toFixed(1)} kB`;
  const front = read('js/home/index.md');
  for (const [text, name] of [['**js**', 'brishstack'], ['Preact', 'preact'], ['Solid', 'solid'], ['Svelte', 'svelte'], ['Vue', 'vue'], ['Angular', 'angular'], ['React', 'react']])
    assert.ok(front.includes(`| ${text} | ${kB(name)} |`), name);
  const { brishstack, react, solid } = summary;
  const project = read('docs/home/project.md');
  for (const line of [
    `| ${kB('brishstack')} | ${kB('react')} | React`,
    `| ${kB('preact')} | Preact`,
    `| ${brishstack.steps.create.toFixed(1)} ms | ${react.steps.create.toFixed(1)} ms | React`,
    `| ${solid.steps.create.toFixed(1)} ms | Solid`,
    `| ${brishstack.steps.remove.toFixed(2)} ms | ${solid.steps.remove.toFixed(2)} ms | Solid`,
  ])
    assert.ok(project.includes(line), line);
});
