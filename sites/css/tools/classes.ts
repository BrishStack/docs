// All classes, read out of the engine itself, in groups by what they set. The finder and the table of the page use it.
import { compile } from '@brishstack/css';
import { getCompletions } from '@brishstack/css/tooling';

/** How a class is shown: what gets it, and what stands around it. The styles are plain CSS. */
export interface Look {
  /** The box, the one in the middle, all but the last, a text, or something that moves. */
  on: 'box' | 'kid' | 'between' | 'text' | 'move';
  box?: string;
  kid?: string;
  kids?: number;
}
export interface Rule {
  name: string;
  /** Its declarations, one in each line. */
  css: string;
}
export interface Group {
  topic: string;
  title: string;
  look: Look | undefined;
  rules: Rule[];
}

const full = 'width:100%;height:100%;';
const row = `${full}display:flex;gap:4px;padding:10px;`;
const grid = `${full}display:grid;gap:4px;padding:10px;`;
const cell = 'width:auto;height:auto;min-height:10px;';
const one: Look = { on: 'kid', kids: 1, kid: 'width:44px;height:44px;' };
const stripes = 'background:repeating-linear-gradient(135deg,var(--color-turmeric-400) 0 8px,var(--color-iris-500) 8px 16px);';
const list = (box: string, kid = '', kids = 3): Look => ({ on: 'box', box, kid, kids });
const text = (box = ''): Look => ({ on: 'text', box });

/** Topic, title, the properties, and the look. The first that fits takes a class. */
const plan: [string, string, RegExp, Look?][] = [
  ['Layout', 'Display', /^display$/, list(`${full}gap:4px;padding:10px;`, 'display:inline-block;')],
  ['Layout', 'Position', /^position$/],
  ['Layout', 'Away from the edges', /^(?:inset|top|right|bottom|left)/, { on: 'kid', kids: 1, box: `${full}position:relative;`, kid: 'position:absolute;width:auto;height:auto;min-width:14px;min-height:14px;' }],
  ['Layout', 'In front or behind', /^(?:z-index|isolation)$/],
  ['Layout', 'Float and clear', /^(?:float|clear)$/],
  ['Layout', 'Columns', /^columns$/],
  ['Layout', 'Breaks', /^break-|^-webkit-box-decoration/],
  ['Layout', 'Too much inside', /^overflow(?:-[xy])?$|^overscroll/],
  ['Layout', 'Visible or not', /^visibility$|^position width|^opacity$/, { ...one, box: `${stripes}${full}display:grid;place-items:center;` }],
  ['Layout', 'Pictures in their box', /^object-/],
  ['Layout', 'Box and container', /^(?:box-sizing|container-type|contain|zoom)$/],
  ['Flex and grid', 'Direction', /^flex-direction$/, list(row)],
  ['Flex and grid', 'Wrap', /^flex-wrap$/, list(`${row}align-content:start;`, 'flex:0 0 22px;', 7)],
  ['Flex and grid', 'Grow and shrink', /^flex(?:-grow|-shrink|-basis)?$/, { on: 'kid', box: row, kid: 'min-width:0;' }],
  ['Flex and grid', 'Columns of a grid', /^grid-template-columns$/, list(grid, cell, 12)],
  ['Flex and grid', 'Rows of a grid', /^grid-template-rows$/, list(`${grid}grid-auto-flow:column;gap:2px;`, `${cell}min-height:0;`, 12)],
  ['Flex and grid', 'Place in the grid', /^grid-(?:column|row)/, { on: 'kid', box: `${grid}grid-template-columns:repeat(12,minmax(0,1fr));gap:2px;`, kid: cell }],
  ['Flex and grid', 'Flow of the grid', /^grid-auto/, list(grid, cell, 5)],
  ['Flex and grid', 'Gap', /(?:^|-)gap$/, list(`${full}display:grid;grid-template-columns:repeat(3,14px);align-content:center;justify-content:center;`, '', 6)],
  ['Flex and grid', 'Along the row', /^justify-content$/, list(row)],
  ['Flex and grid', 'Across the row', /^align-items$/, list(row)],
  ['Flex and grid', 'Rows that wrap', /^align-content$/, list(`${row}flex-wrap:wrap;`, 'flex:0 0 22px;', 7)],
  ['Flex and grid', 'One across the row', /^align-self$/, { on: 'kid', box: row }],
  ['Flex and grid', 'In their cells', /^(?:justify-items|place-items)$/, list(`${grid}grid-template-columns:1fr 1fr;`, '', 4)],
  ['Flex and grid', 'One in its cell', /^(?:justify-self|place-self)$/, { on: 'kid', box: `${grid}grid-template-columns:repeat(3,1fr);` }],
  ['Flex and grid', 'All cells together', /^place-content$/, list(`${grid}grid-template-columns:repeat(2,14px);`, '', 4)],
  ['Flex and grid', 'Order', /^order$/, { on: 'kid', box: row }],
  ['Space', 'Padding', /^padding/, list('display:grid;background:color-mix(in oklab,var(--color-lagoon-500) 30%,transparent);border-radius:4px;', 'width:26px;height:26px;', 1)],
  ['Space', 'Margin', /^margin(?!.* margin)/, { on: 'kid', box: 'display:flex;background:color-mix(in oklab,var(--color-lagoon-500) 30%,transparent);border-radius:4px;', kid: 'width:26px;height:26px;', kids: 1 }],
  ['Space', 'Space between, below each other', /^margin-block-start /, { on: 'between', box: 'display:grid;' }],
  ['Space', 'Space between', /^margin.* margin|^--bs-space/, { on: 'between', box: 'display:flex;' }],
  ['Size', 'Width', /^(?:width|inline-size)$/, { on: 'kid', box: `${full}display:flex;align-items:center;`, kids: 1, kid: 'height:16px;width:0;min-width:1px;' }],
  ['Size', 'Height', /^(?:height|block-size)$/, { on: 'kid', box: `${full}display:flex;justify-content:center;`, kids: 1, kid: 'width:16px;height:0;min-height:1px;' }],
  ['Size', 'Width and height', /^width height$/, { ...one, box: `${full}display:grid;place-items:center;` }],
  ['Size', 'Smallest size', /^min-/],
  ['Size', 'Largest size', /^max-/],
  ['Size', 'Shape', /^aspect-ratio$/, { on: 'kid', kids: 1, kid: 'width:56px;height:auto;' }],
  ['Text', 'Size of text', /^font-size/, text()],
  ['Text', 'Weight', /^font-weight$/, text('font-size:22px;')],
  ['Text', 'Font', /^font-family$/, text('font-size:22px;')],
  ['Text', 'Italic', /^font-style$/, text('font-size:22px;')],
  ['Text', 'Width and smoothness', /^font-stretch$|smoothing/],
  ['Text', 'Numbers', /^font-variant/],
  ['Text', 'Colour of text', /^color$/, text('font-size:24px;font-weight:700;')],
  ['Text', 'Space between letters', /^letter-spacing$/, text('font-size:20px;')],
  ['Text', 'Height of a line', /^line-height$/, { on: 'text', box: 'font-size:13px;width:60px;', kids: 2 }],
  ['Text', 'Side', /^text-align$/, { on: 'text', box: 'font-size:12px;width:100%;padding:0 10px;', kids: 3 }],
  ['Text', 'Line on the text', /^text-decoration-(?:line|style|thickness)$|^text-underline/, text('font-size:22px;text-decoration-line:underline;')],
  ['Text', 'Colour of the line', /^text-decoration-color$/, text('font-size:22px;text-decoration:underline 4px;')],
  ['Text', 'Capitals', /^text-transform$/, text('font-size:20px;')],
  ['Text', 'Shadow of text', /text-shadow/, text('font-size:24px;font-weight:700;text-shadow:0 2px 3px var(--bs-text-shadow-color,rgb(0 0 0 / .4));')],
  ['Text', 'Wrap and cut', /^(?:text-wrap|text-overflow|white-space|word-break|hyphens|-webkit-hyphens|overflow-wrap|overflow )/],
  ['Text', 'Lists', /^list-/],
  ['Text', 'Indent, tabs, height in the line', /^(?:text-indent|tab-size|vertical-align|content)$/],
  ['Background', 'Colour', /^background-color$/, { ...one, kid: `${one.kid}background:none;` }],
  ['Background', 'Gradient', /^background-image$/, { ...one, kid: 'width:84px;height:48px;--bs-gradient-stops:var(--bs-gradient-position),var(--color-turmeric-400),var(--color-lotus-500),var(--color-iris-600);' }],
  ['Background', 'Colours of a gradient', /^--bs-gradient/, { ...one, kid: 'width:84px;height:48px;--bs-gradient-from:var(--color-turmeric-400);--bs-gradient-to:var(--color-iris-600);--bs-gradient-position:to right in oklab;--bs-gradient-stops:var(--bs-gradient-position),var(--bs-gradient-from) var(--bs-gradient-from-position),var(--bs-gradient-to) var(--bs-gradient-to-position);background:linear-gradient(var(--bs-gradient-stops));' }],
  ['Background', 'Place, size and repeat', /^background-(?:position|size|repeat)$/, { ...one, kid: 'width:84px;height:48px;background:radial-gradient(circle,var(--color-turmeric-400) 6px,transparent 6.5px) 0 0/20px 20px no-repeat var(--color-lagoon-600);' }],
  ['Background', 'Where it is painted', /^background-(?:attachment|clip|origin)$/],
  ['Borders', 'Corners', /radius$/, one],
  ['Borders', 'Width', /^border(?!-spacing).*width$|^border-style border-width$/, { ...one, kid: `${one.kid}background:none;border-color:var(--color-ink);` }],
  ['Borders', 'Colour', /^border-color$/, { ...one, kid: `${one.kid}background:none;border:4px solid;` }],
  ['Borders', 'Line', /^border-style$/, { ...one, kid: `${one.kid}background:none;border:4px solid var(--color-ink);` }],
  ['Borders', 'Turned around', /^--bs-divide/],
  ['Borders', 'Outline', /^outline-(?:style|width|offset)|^outline-style/, { ...one, kid: 'width:36px;height:36px;outline:2px solid var(--color-ink);' }],
  ['Borders', 'Colour of the outline', /^outline-color$/, { ...one, kid: 'width:36px;height:36px;outline:4px solid;outline-offset:3px;' }],
  ['Borders', 'Colour of the ring', /^--bs-(?:inset-)?ring-color$/, { ...one, kid: 'width:40px;height:40px;background:none;box-shadow:0 0 0 5px var(--bs-ring-color,var(--bs-inset-ring-color));' }],
  ['Borders', 'More of the ring', /^--bs-ring/],
  ['Effects', 'Shadow and ring', /^box-shadow$/, { ...one, kid: `${one.kid}background:var(--color-canvas);` }],
  ['Effects', 'Colour of the shadow', /shadow-color/, { ...one, kid: `${one.kid}background:var(--color-canvas);box-shadow:0 5px 12px var(--bs-shadow-color,var(--bs-inset-shadow-color,var(--bs-drop-shadow-color,rgb(0 0 0 / .3))));` }],
  ['Effects', 'Filter', /^filter$/, { ...one, kid: 'width:60px;height:44px;background:linear-gradient(120deg,var(--color-turmeric-400),var(--color-lotus-500),var(--color-iris-600));' }],
  ['Effects', 'Filter for what is behind', /backdrop-filter/, { ...one, box: `${stripes}${full}display:grid;place-items:center;`, kid: 'width:64px;height:44px;background:rgb(255 255 255 / .15);' }],
  ['Effects', 'Blend', /^mix-blend-mode$/, { ...one, box: `${stripes}${full}display:grid;place-items:center;isolation:isolate;`, kid: 'width:64px;height:44px;' }],
  ['Effects', 'Blend of backgrounds', /^background-blend-mode$/, { ...one, kid: 'width:64px;height:44px;background:linear-gradient(90deg,var(--color-turmeric-400),var(--color-iris-600)),linear-gradient(var(--color-lotus-500),var(--color-lagoon-400));' }],
  ['Effects', 'Mask', /^mask-image mask-composite$/, { ...one, kid: 'width:84px;height:52px;background:linear-gradient(120deg,var(--color-lagoon-400),var(--color-iris-600));' }],
  ['Effects', 'More of the mask', /mask-/],
  ['Movement', 'Turn', /^rotate$/, one],
  ['Movement', 'Scale', /^scale$/, one],
  ['Movement', 'Move', /^translate$/, one],
  ['Movement', 'In space and slanted', /^transform$/, { ...one, box: 'perspective:140px;' }],
  ['Movement', 'Fixed point', /^transform-origin$/, { ...one, kid: `${one.kid}rotate:20deg;box-shadow:0 0 0 1px var(--color-ink);` }],
  ['Movement', 'Depth', /^(?:perspective|transform-|backface)/],
  ['Movement', 'Animation', /^animation$/, { ...one, kid: 'width:26px;height:26px;border-radius:50% 0 50% 50%;' }],
  ['Movement', 'Transition', /^transition-property|^transition-behavior$|^will-change$/],
  ['Movement', 'How long, how smooth, how late', /^transition-|^--bs-(?:ease|duration)/, { on: 'move' }],
  ['Colour of parts', 'Fill and line of a drawing', /^(?:fill|stroke)/],
  ['Colour of parts', 'Fields and cursor', /^(?:accent-color|caret-color|color-scheme|appearance|field-sizing|forced)/],
  ['Use', 'Pointer', /^cursor$/, { on: 'box', box: `${full}display:grid;place-items:center;`, kids: 1 }],
  ['Use', 'Touch, choose, resize', /^(?:touch-action|pointer-events|resize|-webkit-user-select)/],
  ['Use', 'Scrolling', /^scroll|^--bs-scroll/],
  ['Use', 'Tables', /^(?:border-collapse|border-spacing|caption-side|table-layout)$/],
];
const STEPS = new Set(['Size of text', 'Weight', 'Space between letters', 'Height of a line']);
/** What most people look for stands first in its group. */
const COMMON = /^(?:w|h|size|p|m|text|inset|top|gap|flex|grid-cols|col|row|items|justify|bg|border|rounded|ring|shadow|outline|opacity|blur|scale|translate|rotate|skew|duration|ease|space|max-w|min-w|overflow|cursor|scroll|z)(?:-|$)/;
const SIZES = ['none', '2xs', 'xs', 'sm', '', 'md', 'lg', 'xl', '2xl', '3xl', '4xl', 'full'];
/** The place of `rounded`, `shadow-md` or `blur-xs` among its sizes, 0 for other names. */
const step = ({ name }: Rule) => {
  const [, size] = /^(?:rounded|shadow|blur|text-shadow|backdrop-blur)(?:-(.+))?$/.exec(name) ?? [, '?'];
  return SIZES.indexOf(size ?? '') + 1;
};
/** One of each colour comes before all steps of the first, and the plain sizes before single sides. */
const rank = (rule: Rule) => (step(rule) || /^bg-[a-z]+-500$/.test(rule.name) ? 2 : Number(COMMON.test(rule.name)));
export const topics = [...new Set(plan.map(([topic]) => topic))];

/** The groups with all their classes, and the styles that their looks need. */
export function readClasses() {
  const names = getCompletions('', 99_999).filter(({ kind }) => kind === 'utility').map(({ label }) => label);
  // The looks use colours of the theme too.
  const colours = [...JSON.stringify(plan).matchAll(/--color-([a-z]+-\d+|ink|canvas)/g)].map(([, name]) => `bg-${name}`);
  const { css } = compile('@import "@brishstack/css";', { candidates: [...names, ...colours] });
  const known = new Set(names);
  const rules = new Map<string, Rule>();
  const groups: Group[] = plan.map(([topic, title, , look]) => ({ topic, title, look, rules: [] }));
  const left: string[] = [];
  for (const [, selector, body] of css.slice(css.indexOf('@layer bs.utilities {')).matchAll(/^ {2}(\S[^{\n]*) \{\n([\s\S]*?)^ {2}\}/gm)) {
    const name = /\.((?:\\.|[\w-])+)/.exec(selector!)?.[1]?.replaceAll('\\', '');
    if (!name || !known.has(name) || rules.has(name)) continue;
    // Some classes hold a rule for what is in them.
    const lines = body!.split('\n').map((line) => line.trim()).filter((line) => /^[\w-]+:.*;$/.test(line));
    const properties = lines.map((line) => line.slice(0, line.indexOf(':')));
    const own = properties.filter((property) => !property.startsWith('--'));
    const key = [...new Set(own.length ? own : properties)].join(' ');
    const rule = { name, css: lines.join('\n') };
    rules.set(name, rule);
    const at = plan.findIndex(([, , fits]) => fits.test(key));
    if (at < 0) left.push(`${name} (${key})`);
    else groups[at]!.rules.push(rule);
  }
  left.push(...names.filter((name) => !rules.has(name)));
  const theme = /@layer bs\.theme \{\n {2}:root[^{]*\{([\s\S]*?)\n {2}\}/.exec(css)?.[1] ?? '';
  // The colours with a job are those of the page, light or dark.
  const palette = theme.replace(/^ *--color-[a-z-]+: [^;]+;\n?/gm, '');
  // By name, but steps with a name of their own, such as `xs` and `lg`, from small to large.
  const order = new Intl.Collator('en', { numeric: true }).compare;
  const values = new Map([...theme.matchAll(/(--[\w-]+): ([^;]+);/g)].map(([, name, value]) => [name, value]));
  const size = ({ css }: Rule) => Number.parseFloat(css.replace(/^[^:]*: /, '').replace(/^var\((--[\w-]+)\)/, (_, name) => values.get(name) ?? ''));
  for (const group of groups)
    group.rules.sort((a, b) => (STEPS.has(group.title) ? size(a) - size(b) || 0 : 0) || rank(b) - rank(a) || step(a) - step(b) || order(a.name, b.name));
  const others = [...css.matchAll(/^( *)@(?:property|keyframes) [\s\S]*?^\1\}$/gm)].map(([rule]) => rule);
  return { groups: groups.filter((group) => group.rules.length), styles: `.finder .stage{${palette}}\n${[...new Set(others)].join('\n')}`, left };
}
