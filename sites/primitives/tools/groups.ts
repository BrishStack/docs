// The groups of the primitives components, as `docs` has them, and the page that lists them all with one sentence each.
import { readFileSync, writeFileSync } from 'node:fs';
import type { SideGroup } from '@brishstack/press';
import docs from '../../../press.config.ts';

export const groups = (): SideGroup[] =>
  // The first are guides, and no components.
  (docs.side?.['/primitives'] ?? []).slice(1).map(({ text, pages }) => ({
    text: typeof text === 'string' ? text : (text.en ?? ''),
    pages,
  }));

export function writeOverview(title: string, about: string) {
  const guide = (page: string) => readFileSync(new URL(`../../../../primitives/docs/${page}.md`, import.meta.url), 'utf8');
  const row = (page: string) => {
    const [heading = '', first = ''] = guide(page).split('\n\n');
    const sentence = (/^.*?[.:](?=\s|$)/s.exec(first)?.[0] ?? '')
      .replace(/:$/, '.')
      .replaceAll('\n', ' ')
      .replace(/\]\(([\w-]+)\.md\)/g, '](/docs/$1)');
    return `| [${heading.slice(2)}](/docs/${page}) | ${sentence} |`;
  };
  const parts = groups()
    .map(({ text, pages }) => `## ${typeof text === 'string' ? text : text.en}\n\n| | For |\n| --- | --- |\n${pages.map(row).join('\n')}`);
  writeFileSync(new URL('../pages/components.md', import.meta.url), `# ${title}\n\n${about}\n\n${parts.join('\n\n')}\n`);
}
