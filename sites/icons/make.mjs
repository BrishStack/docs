// The groups, the page about logos and the page of each icon come from the package, so they are never out of date.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { renderIcon } from '@brishstack/icons';
import * as set from '@brishstack/icons/set';
import { also } from './home/words.ts';

const from = new URL('../../../icons/', import.meta.url);
const read = (name) => readFileSync(new URL(name, from), 'utf8');
const write = (name, text) => writeFileSync(new URL(name, import.meta.url), text);
const groups = JSON.parse(read('icons.json'));
write('home/groups.ts', `/** Made by make.mjs from icons.json. */\nexport const groups: Record<string, string[]> = ${JSON.stringify(groups)};\n`);
write('pages/brands.md', read('BRANDS.md').replaceAll('](LICENSE)', '](https://github.com/BrishStack/icons/blob/main/LICENSE)'));

const link = (name) => `[${name}](/icon/${name})`;
write(
  'pages/all.md',
  `${readFileSync(new URL('pages/all.md', import.meta.url), 'utf8').split('\n## Every name')[0]}\n## Every name\n\nEach has a page with its picture on the grid, its code and its files.\n${Object.entries(groups)
    .map(([group, names]) => `\n**${group}:** ${names.map(link).join(', ')}\n`)
    .join('')}`,
);

/** What BRANDS.md says about each logo. */
const owners = Object.fromEntries([...read('BRANDS.md').matchAll(/^\| `([\w-]+)` \| (.+?) \| (.+?) \| (.+?) \|$/gm)].map(([, name, ...rest]) => [name, rest]));
const camel = (name) => name.replace(/-(\w)/g, (_, letter) => letter.toUpperCase());
const block = (info, code) => `\`\`\`${info}\n${code}\n\`\`\`\n\n`;

function page(name, group) {
  const key = camel(name) in set ? camel(name) : `${camel(name)}Icon`;
  const tag = `${camel(name)[0].toUpperCase()}${camel(name).slice(1)}Icon`;
  const words = Object.keys(also).filter((word) => name === also[word] || name.startsWith(`${also[word]}-`) && !(also[word] in set));
  const owner = owners[name];
  const plain = name.replaceAll('-', ' ');
  let text = `# ${name}\n\n${owner ? `This logo comes in stroke and in fill. It is not under our license. Its owner is ${owner[0].replace(/\.$/, '')}.` : `The ${plain} icon, in stroke and in fill. Free to use, also in products you sell.`}\n\n`;
  if (words.length) text += `Also found as: ${words.join(', ')}.\n\n`;
  text += '## Copy it\n\n';
  text += block('tsx tab=JSX', `import { ${tag} } from '@brishstack/icons/jsx';\n\nexport const Example = () => <${tag} ${owner ? 'variant="fill" ' : ''}/>;`);
  text += block('html tab=HTML', `<script type="module" src="/icons/bundle.js"></script>\n\n<bs-icon name="${name}"${owner ? ' variant="fill"' : ''}></bs-icon>`);
  text += block('js tab=Server', `import { renderIcon } from '@brishstack/icons';\nimport { ${key} } from '@brishstack/icons/set';\n\nconst svg = renderIcon(${key}${owner ? ", { variant: 'fill' }" : ''});`);
  for (const variant of ['stroke', 'fill']) text += block(`html tab="SVG ${variant}"`, renderIcon(set[key], { variant, size: 24 }).replaceAll('></path>', ' />').replaceAll(/(<path|<\/svg>)/g, '\n$1').replaceAll('\n<path', '\n  <path'));
  text += 'For the other style, add `variant="fill"`. [Size, colour and line](/docs/look) · [a name for screen readers](/docs/names)\n\n'.replace('variant="fill"', `variant="${owner ? 'stroke' : 'fill'}"`);
  if (/left|right|undo|redo|reply|forward|send|log-(in|out)/.test(name) && !owner) text += 'It points to one side. In Arabic and other text from right to left, turn it with [`flip`](/docs/look#right-to-left).\n\n';
  if (owner) text += `## Before you use it\n\n- **Owner:** ${owner[0]}\n- **Fill shape from:** ${owner[1]}\n- **Rules of the owner:** ${owner[2]}\n\nUse a logo only for the company it belongs to. [What we changed, and what that means](/docs/brands)\n\n`;
  return `${text}## More from ${group}\n`;
}

// Not in git: they are written anew each time.
const pages = new URL('icon/', import.meta.url);
rmSync(pages, { recursive: true, force: true });
mkdirSync(pages);
for (const [group, names] of Object.entries(groups)) for (const name of names) write(`icon/${name}.md`, page(name, group));
