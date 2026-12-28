// The groups of the ui components, as `docs` has them, and the page that lists them all with one sentence each.
import { readFileSync, writeFileSync } from 'node:fs';
import type { SideGroup } from '@brishstack/press';
import docs from '../../../press.config.ts';

export const groups = (): SideGroup[] =>
  (docs.side?.['/ui'] ?? []).map(({ text, pages }) => ({
    text: typeof text === 'string' ? text : (text.en ?? ''),
    pages,
  }));

export function writeOverview(title: string, about: string, after = '') {
  const guide = (page: string) => readFileSync(new URL(`../../../../ui/docs/${page}.md`, import.meta.url), 'utf8');
  const row = (page: string) => {
    const [heading = '', first = ''] = guide(page).split('\n\n');
    const sentence = (/^.*?[.:](?=\s|$)/s.exec(first)?.[0] ?? '')
      .replace(/:$/, '.')
      .replaceAll('\n', ' ')
      .replace(/\]\(([\w-]+)\.md\)/g, '](/docs/$1)');
    return `| [${heading.slice(2)}](/docs/${page}) | ${sentence} |`;
  };
  const parts = groups()
    .filter(({ pages }) => !pages.includes('theming'))
    .map(({ text, pages }) => `## ${typeof text === 'string' ? text : text.en}\n\n| | For |\n| --- | --- |\n${pages.map(row).join('\n')}`);
  const tail = after ? `\n\n${after}` : '';
  writeFileSync(new URL('../pages/components.md', import.meta.url), `# ${title}\n\n${about}\n\n${parts.join('\n\n')}${tail}\n`);
}
