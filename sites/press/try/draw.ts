// Draws a guide in the browser with the very parts of press that make the pages of a site.
import { code as copyButtons } from '@press/browser/code.js';
import { tabs } from '@press/browser/tabs.js';
import { createColours } from '@press/markdown/colours.js';
import { read, render, type Told } from '@press/markdown/index.js';
import { textsFor } from '@press/theme/texts.js';
import { createRunner } from '../../../playground/run.ts';
import dark from '../../../theme/brishstack-dark.json';
import light from '../../../theme/brishstack-light.json';

const texts = textsFor('en');
const colours = createColours({ light, dark });
const guide = document.querySelector<HTMLElement>('main .guide')!;
const sheet = new CSSStyleSheet();
document.adoptedStyleSheets.push(sheet);
// The classes that the runner of the playground gives its frame.
const FRAME = '.run:has(> iframe) { position: relative } .run > iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0 } .run > .opacity-0 { opacity: 0 }';

/** The guides of the sample, by the names that a link has. */
const PAGES: Record<string, string> = { 'index.md': '/sample/', 'water.md': '/sample/water/', 'cups.md': '/sample/cups/', 'roast.md': '/sample/roast/' };

/** Where a link leads, or what is wrong with it. */
function addressOf(href: string, ids: string[]): { href: string } | { problem: string } {
  if (/^(?:https?:\/\/|mailto:)/i.test(href)) return { href };
  if (/^[a-z][a-z\d+.-]*:/i.test(href)) return { problem: `"${href}" is not a safe address` };
  const [file = '', id] = href.split('#');
  if (!file) return ids.includes(id ?? '') ? { href } : { problem: `there is no section "#${id}" in this guide` };
  const page = Object.hasOwn(PAGES, file.replace(/^\.\//, '')) && PAGES[file.replace(/^\.\//, '')];
  return page ? { href: page + (id ? `#${id}` : '') } : { problem: `there is no "${file}"` };
}

const root = document.documentElement;
const mode = () => (root.dataset.theme === 'dark' || (root.dataset.theme !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light');

/** The code of each live example that runs, by its box. */
const running = new WeakMap<Element, { code: string; run: (code: string) => void }>();
const codeOf = (block: Element) => block.querySelector('pre')!.textContent!;

/** Runs an example in a locked frame, as the playground does: it reaches neither this page nor what the browser keeps for it. */
function start(box: HTMLElement, code: string): void {
  const runner = createRunner(box, mode, {
    // What press drew itself, or an error, stays until the new result is there.
    shown: () => box.querySelectorAll(':scope > :not(iframe)').forEach((old) => old.remove()),
    failed({ text }) {
      const line = document.createElement('p');
      line.className = 'failed';
      line.setAttribute('role', 'alert');
      line.textContent = `${box.dataset.failed} ${text}`;
      box.replaceChildren(line);
    },
  });
  new MutationObserver(runner.mode).observe(root, { attributeFilter: ['data-theme'] });
  running.set(box, { code, run: runner.run });
  void runner.run(code);
}

/** Puts the new guide in place of the old one. An example whose code is the same goes on: a frame that moves would start again. */
function put(next: HTMLElement): void {
  const olds = [...guide.querySelectorAll<HTMLElement>(':scope > .code:has(> .run[data-live])')];
  const kept = new Map<Element, HTMLElement>();
  for (const block of next.querySelectorAll<HTMLElement>(':scope > .code:has(> .run[data-live])')) {
    const old = olds.shift();
    if (old) kept.set(block, old);
  }
  const stays = new Set(kept.values());
  for (const child of [...guide.childNodes]) if (!stays.has(child as HTMLElement)) child.remove();
  let before = guide.firstChild;
  for (const child of [...next.childNodes]) {
    const old = kept.get(child as Element);
    if (!old) {
      guide.insertBefore(child, before);
      continue;
    }
    before = old.nextSibling;
    const box = old.querySelector<HTMLElement>(':scope > .run')!;
    const code = codeOf(child as Element);
    const was = running.get(box);
    if (!was && codeOf(old) !== code) start(box, code);
    else if (was && was.code !== code) {
      was.code = code;
      was.run(code);
    }
    box.dataset.height = (child as Element).querySelector<HTMLElement>('.run')!.dataset.height ?? '';
    for (const part of [...old.children]) if (part !== box) part.remove();
    old.append(...[...child.childNodes].filter((part) => !(part as Element).matches?.('.run')));
  }
  for (const box of guide.querySelectorAll<HTMLElement>('[data-live]'))
    if (!running.has(box) && !box.childElementCount) start(box, box.parentElement!.querySelector('pre')?.textContent ?? '');
}

/** Draws the guide, and gives what `bspress check` would say about it. */
export async function draw(source: string, isLast: () => boolean): Promise<Told[]> {
  const problems: Told[] = [];
  const add = (line: number, message: string) => void problems.push([line, message]);
  const { headings, advice } = read(source);
  const ids = headings.map(({ id }) => id);
  const { html } = await render(source, {
    colours: await colours,
    texts,
    link(href, line) {
      const to = addressOf(href, ids);
      if ('href' in to) return to;
      add(line, to.problem);
      return {};
    },
    picture(href, line) {
      if (/^https:\/\//i.test(href)) return { href };
      add(line, `there is no picture "${href}"`);
      return {};
    },
    example: () => ({ src: 'typed', checked: '' }),
    problem: add,
  });
  if (!isLast()) return [];
  const next = document.createElement('div');
  next.innerHTML = html;
  // Other sites do not open in a frame.
  for (const link of next.querySelectorAll<HTMLAnchorElement>('a[href^="http"]')) Object.assign(link, { target: '_blank', rel: 'noopener' });
  put(next);
  sheet.replaceSync(`${(await colours).css()}\n${FRAME}`);
  copyButtons();
  tabs();
  return [...problems, ...advice].sort(([a], [b]) => a - b);
}
