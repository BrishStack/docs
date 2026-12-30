// Writes what the keyboard view shows: the first example of each guide, and its table of keys.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { groups } from './groups.ts';

const plain = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replaceAll('`', '').trim();

export function writeShown() {
  const folder = new URL('./shown/', import.meta.url);
  rmSync(folder, { recursive: true, force: true });
  mkdirSync(folder, { recursive: true });
  const rows: string[] = [];
  for (const { pages } of groups())
    for (const page of pages) {
      const guide = readFileSync(new URL(`../../../../primitives/docs/${page}.md`, import.meta.url), 'utf8');
      const example = /\n```tsx live[^\n]*\n([\s\S]*?)```/.exec(guide)?.[1];
      const part = /\n## Key(?:s|board)\n([\s\S]*?)(?=\n## |\n<!-- |$)/.exec(guide)?.[1] ?? '';
      const keys = [...part.matchAll(/^\| (.+) \|$/gm)].slice(2).map(([, row = '']) => row.split(' | ').map(plain));
      if (!example || !keys.length) continue;
      writeFileSync(new URL(`${page}.tsx`, folder), `// From the guide, by \`make.mjs\`.\n${example}`);
      // "Enter | on the trigger | opens it" is one key and one sentence.
      const list = keys.map(([key, ...does]) => [key, does.join(': ')]);
      rows.push(`  { name: ${JSON.stringify(/^# (.+)/.exec(guide)![1])}, page: '${page}', keys: ${JSON.stringify(list)}, load: () => import('./${page}.tsx') },`);
    }
  writeFileSync(
    new URL('index.ts', folder),
    `// Written by \`make.mjs\` from the guides.\nimport type { Component } from '@brishstack/js';\n\nexport interface Shown {\n  name: string;\n  page: string;\n  keys: string[][];\n  load: () => Promise<{ default: Component }>;\n}\n\nexport const shown: Shown[] = [\n${rows.join('\n')}\n];\n`,
  );
}
