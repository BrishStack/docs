// The logos and the letters of BrishStack, as SVG. The files to share are in the `logo` folder of each repository.
import type { Site } from './sites.ts';

let id = 0;
const at = (d: string, x: number, y: number, turn = 0) => `<path transform="translate(${x} ${y}) rotate(${turn})" d="${d}"`;
const drop = (r: number) => `M0 ${-r}H${r}V0A${r} ${r} 0 1 1 0 ${-r}Z`; // its tip is at the top right
export type MarkName = Site | 'cli';
const C: Record<MarkName, Colours> = {
  docs: ['#22d3ee', '#2563eb', '#7c3aed'], js: ['#7dd3fc', '#2f7bff', '#1a3fd6'], css: ['#5eead4', '#12b5a6', '#0b6f7d'],
  primitives: ['#c4b5fd', '#8b5cf6', '#5b21d6'], icons: ['#fde047', '#fbab18', '#ea6a05'], ui: ['#ff9ad5', '#f0419b', '#b3128a'],
  router: ['#a3e635', '#22b455', '#047a55'], press: ['#ffb199', '#ff6a3d', '#d92c20'], cli: ['#67e8f9', '#0891b2', '#0f4c81'],
  editor: ['#fda4af', '#f43f5e', '#9f1239'],
};
const grad = (n: string, a: string, b: string, x1 = 0, y1 = 0, x2 = 1, y2 = 1) => `<linearGradient id="${n}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
type Colours = [string, string, string];
const draw: Record<MarkName, (colours: Colours, id: string) => string> = {
  // One drop, in three layers: rain and stack.
  docs: (_, g) => `<defs>${grad(`${g}1`, '#38e1f5', '#1f7bff')}${grad(`${g}2`, '#4f7dff', '#5b3df5')}${grad(`${g}3`, '#8b5cf6', '#c026d3')}<mask id="${g}m"><rect width="200" height="200" fill="#fff"/>${at(drop(57), 100, 90, -45)} stroke="#000" stroke-width="16"/></mask><mask id="${g}n"><rect width="200" height="200" fill="#fff"/>${at(drop(57), 100, 114, -45)} stroke="#000" stroke-width="16"/></mask></defs>
    <g mask="url(#${g}n)">${at(drop(57), 100, 138, -45)} fill="url(#${g}3)"/></g><g mask="url(#${g}m)">${at(drop(57), 100, 114, -45)} fill="url(#${g}2)"/></g>${at(drop(57), 100, 90, -45)} fill="url(#${g}1)"/>`,
  // A change grows from one point.
  js: ([a, b, c], g) => `<defs>${grad(`${g}1`, a, '#a5dcff')}${grad(`${g}2`, b, '#54a4ff')}${grad(`${g}3`, c, b)}</defs>${at(drop(88), 98, 102)} fill="url(#${g}1)"/>${at(drop(60), 126, 74)} fill="url(#${g}2)"/>${at(drop(32), 154, 46)} fill="url(#${g}3)"/>`,
  // Layers that fall over each other: the cascade.
  css: ([a, b, c], g) => `<defs>${grad(`${g}1`, a, '#99f6e4')}${grad(`${g}2`, b, '#2dd4bf')}${grad(`${g}3`, c, '#0e9f9a')}</defs>${at(drop(50), 142, 58)} fill="url(#${g}1)"/>${at(drop(50), 100, 100)} fill="url(#${g}2)"/>${at(drop(50), 58, 142)} fill="url(#${g}3)"/>`,
  // The four first shapes.
  primitives: ([a, b, c], g) => `<defs>${grad(`${g}1`, b, c)}${grad(`${g}2`, a, b)}</defs>${at(drop(43), 53, 53, 90)} fill="url(#${g}1)"/><circle cx="147" cy="53" r="43" fill="url(#${g}2)"/><path d="M10 104H96V190A86 86 0 0 1 10 104Z" fill="url(#${g}2)"/>${at(drop(43), 147, 147, -90)} fill="url(#${g}1)"/>`,
  // Drawn twice: as a line and filled.
  icons: ([a, b, c], g) => `<defs>${grad(`${g}1`, a, b)}${grad(`${g}2`, b, c)}</defs>${at(drop(74), 96, 104)} fill="none" stroke="url(#${g}1)" stroke-width="30"/>${at(drop(31), 113, 87)} fill="url(#${g}2)"/>`,
  // Four parts that turn into one.
  ui: ([a, b], g) => `<defs>${grad(`${g}1`, a, b)}${grad(`${g}2`, '#c2189a', '#6d1fc9', 0, 0, 0, 1)}</defs><path d="M26 10H82V116A18 18 0 0 0 118 116V60H174V190H100A74 74 0 0 1 26 116Z" fill="url(#${g}1)"/><path d="M118 10H174V190A56 74 0 0 1 118 116Z" fill="url(#${g}2)"/>`,
  // Two rings in one another: a link.
  router: ([a, b, c], g) => `<defs>${grad(`${g}1`, a, b)}${grad(`${g}2`, b, c)}<clipPath id="${g}c"><path d="M200 0V200H0Z"/></clipPath></defs>${at(drop(52), 124, 76)} fill="none" stroke="url(#${g}1)" stroke-width="26"/>${at(drop(52), 76, 124, 180)} fill="none" stroke="url(#${g}2)" stroke-width="26"/><g clip-path="url(#${g}c)">${at(drop(52), 124, 76)} fill="none" stroke="url(#${g}1)" stroke-width="26"/></g>`,
  // Leaves of a book, open.
  press: ([a, b], g) => `<defs>${grad(`${g}1`, a, b)}${grad(`${g}2`, '#ff4d3d', '#a3123a', 0, 0, 0, 1)}</defs><path d="M38 10H94V162A28 28 0 0 1 66 190H38Z" fill="url(#${g}2)"/><path fill-rule="evenodd" d="M38 134V72A62 62 0 1 1 100 134ZM100 46A26 26 0 1 0 100 98A26 26 0 1 0 100 46Z" fill="url(#${g}1)"/>`,
  // The caret, and the drop it has just written.
  editor: ([a, b, c], g) => `<defs>${grad(`${g}1`, a, b)}${grad(`${g}2`, b, c)}</defs><path d="M138 10H174V172A18 18 0 0 1 156 190H138Z" fill="url(#${g}2)"/>${at(drop(54), 68, 136)} fill="url(#${g}1)"/>`,
  // A prompt chevron and cursor bar built from BrishStack drop geometry.
  cli: ([a, b, c], g) => `<defs>${grad(`${g}1`, a, b)}${grad(`${g}2`, b, c, 0, 0, 1, 0)}</defs><path d="M104 138H169A17 17 0 0 1 186 155V172H121A17 17 0 0 1 104 155Z" fill="url(#${g}2)"/><path d="M20 32H68L122 88A20 20 0 0 1 122 116L68 172H20L76 102Z" fill="url(#${g}1)"/>`,
};

/** The logo of a package. */
export const mark = (name: MarkName, size: number) =>
  svg(size, draw[name](C[name], `g${id++}`));
const svg = (size: number, inside: string) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="${size}" height="${size}">${inside}</svg>`;

/** The logo of BrishStack itself: a B of a storm cloud and two raindrops. */
export const brish = (size: number) => {
  const g = `b${id++}`;
  return svg(size, `<defs>${grad(`${g}stem`, '#4d6f93', '#24425f')}${grad(`${g}up`, '#c9e8f3', '#7dbfe0')}${grad(`${g}down`, '#1c6ea8', '#4aa6d6')}</defs><path d="M29 10H60V50H100V140H60V190H29Z" fill="url(#${g}stem)"/>${at(drop(47), 106, 57, -90)} fill="url(#${g}up)"/>${at(drop(55), 114, 135, 180)} fill="url(#${g}down)"/>`);
};

// Middle lines on a field 190 high, for a line of 34: [width, path].
const L: Record<string, [number, string]> = {
  A: [154, 'M17 190V77A60 60 0 0 1 77 17H137V190M17 118H137'], B: [150, 'M17 91V17H86A37 37 0 0 1 86 91ZM17 91H92A41 41 0 0 1 92 173H17Z'],
  C: [142, 'M142 17H77A60 60 0 0 0 17 77V113A60 60 0 0 0 77 173H142'], D: [154, 'M17 17H77A60 60 0 0 1 137 77V113A60 60 0 0 1 77 173H17Z'],
  E: [138, 'M138 17H77A60 60 0 0 0 17 77V113A60 60 0 0 0 77 173H138M17 95H122'], H: [154, 'M17 0V190M137 0V190M17 95H137'], I: [34, 'M17 0V190'],
  J: [146, 'M129 0V117A56 56 0 0 1 73 173A56 56 0 0 1 17 117V112'], K: [150, 'M17 0V190M17 95H73A60 60 0 0 0 133 35V0M73 95A60 60 0 0 1 133 155V190'],
  M: [214, 'M17 190V17H62A45 45 0 0 1 107 62V190M107 62A45 45 0 0 1 152 17A45 45 0 0 1 197 62V190'], N: [154, 'M17 190V17H77A60 60 0 0 1 137 77V190'],
  O: [158, 'M81 17H141V113A60 60 0 0 1 81 173H77A60 60 0 0 1 17 113V77A60 60 0 0 1 77 17Z'], P: [148, 'M17 190V17H82A49 49 0 0 1 82 115H17'],
  R: [150, 'M17 190V17H84A47 47 0 0 1 84 111H17M84 111A49 49 0 0 1 133 160V190'], S: [146, 'M136 17H56A39 39 0 0 0 56 95H90A39 39 0 0 1 90 173H10'],
  T: [146, 'M0 17H146M73 17V190'], U: [154, 'M17 0V113A60 60 0 0 0 137 113V0'], V: [154, 'M17 0V53A120 120 0 0 0 77 156.9A120 120 0 0 0 137 53V0'],
};
const GAP = 24;
/** The letters of a name with their places, and how wide it is. */
export const letters = (text: string) => {
  let x = 0;
  const all = [...text.toUpperCase()].map((letter) => {
    const [wide, d] = L[letter]!;
    const place = { d, x };
    x += wide + GAP;
    return place;
  });
  return { all, wide: x - GAP };
};
export const word = (text: string, height: number, colour?: string) => {
  const { all, wide } = letters(text);
  const key = text.toLowerCase();
  const body = all.map(({ d, x }) => `<path d="${d}" transform="translate(${x})"/>`).join('');
  if (colour) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${wide} 190" height="${height}" fill="none" stroke="${colour}" stroke-width="34" stroke-miterlimit="10">${body}</svg>`;
  }
  const light = colours[key as keyof typeof colours];
  if (!light) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${wide} 190" height="${height}" fill="none" stroke="currentColor" stroke-width="34" stroke-miterlimit="10">${body}</svg>`;
  }
  const g = `w${id++}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" class="word word-${key}" viewBox="0 0 ${wide} 190" height="${height}"><defs><linearGradient id="${g}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${wide}" y2="0"><stop class="s1"/><stop offset="0.5" class="s2"/><stop offset="1" class="s3"/></linearGradient><mask id="${g}m" maskUnits="userSpaceOnUse" x="0" y="0" width="${wide}" height="190"><g fill="none" stroke="#fff" stroke-width="34" stroke-miterlimit="10">${body}</g></mask></defs><rect width="${wide}" height="190" fill="url(#${g})" mask="url(#${g}m)"/></svg>`;
};
/** Light, middle and deep. */
export const colours = { docs: ['#38e1f5', '#1f7bff', '#8b5cf6'], js: ['#7dd3fc', '#2f7bff', '#1a3fd6'], css: ['#5eead4', '#12b5a6', '#0b6f7d'], primitives: ['#c4b5fd', '#8b5cf6', '#5b21d6'], icons: ['#fde047', '#fbab18', '#ea6a05'], ui: ['#ff9ad5', '#f0419b', '#6d1fc9'], router: ['#a3e635', '#22b455', '#047a55'], press: ['#ffb199', '#ff6a3d', '#a3123a'], cli: ['#67e8f9', '#0891b2', '#0f4c81'], editor: ['#fda4af', '#f43f5e', '#9f1239'], brishstack: ['#7dbfe0', '#2f86bd', '#24425f'] };
export const onDark = { docs: ['#38e1f5', '#4a95ff', '#a98aff'], js: ['#a5dcff', '#54a4ff', '#4a7dff'], css: ['#7ff0dc', '#2dd4bf', '#14a3b0'], primitives: ['#d6cbff', '#a98aff', '#8b5cf6'], icons: ['#fde047', '#fbab18', '#ea6a05'], ui: ['#ff9ad5', '#f050ab', '#a064ff'], router: ['#b8ef5a', '#35d673', '#12a87c'], press: ['#ffc4b0', '#ff7d55', '#f0506c'], cli: ['#a5f3fc', '#22d3ee', '#3b82f6'], editor: ['#fecdd3', '#fb7185', '#e11d48'], brishstack: ['#c9e8f3', '#6cc0ea', '#5f8fc0'] };
