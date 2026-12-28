// Writes the page of all classes, so that it can also be read, searched and copied without a script.
import { writeFileSync } from 'node:fs';
import { readClasses } from './tools/classes.ts';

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
