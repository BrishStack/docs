// The routes of the viewer: one path a line, and two spaces for each level inside.
import { type AnyRoute, createRouter, memory, route, type RouterState } from '@brishstack/router/core';

export interface Line {
  path: string;
  level: number;
  children: Line[];
}

/** Each line that has a path, in order, and the outermost of them with the others inside. */
export function read(text: string): { lines: Line[]; tree: Line[] } {
  const lines: Line[] = [];
  const tree: Line[] = [];
  const open: Line[] = [];
  for (const row of text.split('\n')) {
    const path = row.trim();
    if (!path) continue;
    // Never deeper than one level below the line before.
    const level = Math.min(Math.floor(/^\s*/.exec(row)![0].replaceAll('\t', '  ').length / 2), lines.length ? lines.at(-1)!.level + 1 : 0);
    const line: Line = { path, level, children: [] };
    open.length = level;
    (open.at(-1)?.children ?? tree).push(line);
    open.push(line);
    lines.push(line);
  }
  return { lines, tree };
}

export type Answer = { state: RouterState; lines: number[] } | { problem: string };

/** What the router itself says about an address: the lines that show, outermost first, or what is wrong. */
export function answer(text: string, address: string): Answer {
  const { lines, tree } = read(text);
  const make = (line: Line): AnyRoute => route(line.path as '/', { view: lines.indexOf(line), children: line.children.map(make) });
  try {
    const router = createRouter({ routes: tree.map(make), history: memory(address.startsWith('/') ? address : `/${address}`) });
    router.stop();
    return { state: router.state, lines: router.state.matches.map(({ view }) => view as number) };
  } catch (error) {
    return { problem: (error as Error).message.replace('@brishstack/router: ', '') };
  }
}

/** The same routes as code. */
export function write(text: string): string {
  const draw = ({ path, children }: Line, space: string): string =>
    `${space}route('${path.replace(/[\\']/g, '\\$&')}', {${children.length ? `\n${space}  view: Layout,\n${space}  children: [\n${children.map((each) => draw(each, `${space}    `)).join('')}${space}  ],\n${space}` : ' view: Page '}}),\n`;
  return `const router = createRouter({\n  routes: [\n${read(text).tree.map((line) => draw(line, '    ')).join('')}  ],\n});`;
}
