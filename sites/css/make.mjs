// Writes the pages of all classes and all variants, so that they can also be read, searched and copied without a script.
import { writeFileSync } from 'node:fs';
import { readClasses } from './tools/classes.ts';
import { condition, plan } from './tools/variants.ts';

const { groups, left } = readClasses();
if (left.length) throw new Error(`These classes have no group in tools/classes.ts: ${left.join(', ')}`);
const FIRST = 10;
const names = (rules) =>
  `${rules.slice(0, FIRST).map(({ name }) => `\`${name}\``).join(' ')}${rules.length > FIRST ? ` and ${rules.length - FIRST} more` : ''}`;
const topics = Map.groupBy(groups, ({ topic }) => topic);
const table = [...topics].map(
  ([topic, all]) => `### ${topic}\n\n| For | Classes |\n| --- | --- |\n${all.map(({ title, rules }) => `| ${title} | ${names(rules)} |`).join('\n')}`,
);
writeFileSync(
  new URL('pages/classes.md', import.meta.url),
  `# All classes

See what each class does. Type a name, a CSS property or a topic, and choose one to see it large, with its CSS.

\`\`\`tsx live=only height=900 from=finder.tsx
\`\`\`

The list comes from the engine itself, so it is never out of date. It leaves out what follows a rule: other numbers, such as \`p-13\`, other steps of a colour, such as \`text-lagoon-700\`, parts of a colour, such as \`bg-ink/40\`, values in [brackets](/docs/own-classes), and [variants](/docs/variants), which go before any class.

## As a list

${table.join('\n\n')}
`,
);

const cell = (text) => text.replaceAll('|', '\\|');
writeFileSync(
  new URL('pages/all-variants.md', import.meta.url),
  `# All variants

A variant stands before a class and says when it counts: \`hover:underline\`, \`md:flex\`. How to use them is in [variants](/docs/variants). This is the whole list, with what each becomes in CSS. There, \`&\` is the element with the class.

${plan.map(([topic, all]) => `## ${topic}\n\n| Variant | Counts when, or styles | In CSS |\n| --- | --- | --- |\n${all.map(([name, when]) => `| \`${name}\` | ${when.replace(/^styles /, '')} | \`${cell(condition(name))}\` |`).join('\n')}`).join('\n\n')}

## Your own

For one time, write the condition in brackets: \`[&_svg]:size-4\`, \`[@media(width>90rem)]:flex\`. To use it often, [give it a name](/docs/variants#your-own).
`,
);
