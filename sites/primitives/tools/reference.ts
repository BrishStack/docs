// Writes the page with every name of the package, from its source.
import { writeFileSync } from 'node:fs';
// @ts-expect-error It is plain JavaScript.
import { readFacts } from '../../../../primitives/scripts/facts.mjs';
import { groups } from './groups.ts';

interface Facts {
  name: string;
  parts: { name: string; elements: { attributes: { name: string; values: string[] }[] }[] }[];
  others: { name: string; about: string }[];
}
const code = (text: string) => `\`${text}\``;

export function writeReference() {
  const facts = new Map((readFacts() as Facts[]).map((each) => [each.name, each]));
  const sections = groups().map(({ text, pages }) => {
    const rows = pages.map((page) => {
      const { parts, others } = facts.get(page)!;
      const [title] = parts[0]!.name.split('.');
      const names = parts.length > 1 ? parts.map(({ name }) => code(name.split('.')[1]!)).join(', ') : '';
      return `| [${title}](/docs/${page}) | ${code(`@brishstack/primitives/${page}`)} | ${names} | ${others.map(({ name }) => code(`${name}()`)).join(', ')} |`;
    });
    return `## ${text}\n\n| Component | Import | Parts | Functions |\n| --- | --- | --- | --- |\n${rows.join('\n')}`;
  });

  const seen = new Map<string, { values: Set<string>; on: Set<string> }>();
  for (const { parts } of facts.values())
    for (const { name: part, elements } of parts)
      for (const { attributes } of elements)
        for (const { name, values } of attributes) {
          if (!name.startsWith('data-')) continue;
          const row = seen.get(name) ?? { values: new Set(), on: new Set() };
          row.on.add(part.split('.')[0]!);
          for (const value of values) if (/^'.+'$/.test(value)) row.values.add(value.slice(1, -1));
          seen.set(name, row);
        }
  const attributes = [...seen].sort(([a], [b]) => a.localeCompare(b)).map(([name, { values, on }]) =>
    `| ${code(name)} | ${[...values].map(code).join(', ')} | ${on.size > 12 ? 'most of them' : [...on].join(', ')} |`);

  writeFileSync(
    new URL('../pages/reference.md', import.meta.url),
    `# Every name

All imports, parts and functions of \`@brishstack/primitives\`. The options and attributes of a part are in the guide of its component.

Every component comes from \`@brishstack/primitives\` too. Your bundler leaves out what you do not use, in both ways.

${sections.join('\n\n')}

## Types

A component with options has types with its name. For Select they are \`SelectRootProps\`, what \`Select.Root\` takes, \`SelectOptions\`, what \`createSelect()\` takes, and \`SelectApi\`, what it gives. They come from the same import.

\`PartProps<'button'>\` is what a part takes that draws a \`button\`. Use it for a component of your own around a part:

\`\`\`tsx
import { type PartProps } from '@brishstack/primitives';
import { Dialog } from '@brishstack/primitives/dialog';

export const Close = (props: PartProps<'button'>) => (
  <Dialog.Close class="my-button" {...props} />
);
\`\`\`

## Attributes for your styles

| Attribute | Values | On |
| --- | --- | --- |
${attributes.join('\n')}

An attribute without values is there or not: \`[data-disabled]\`. [How to use them](styling.md)
`,
  );
}
