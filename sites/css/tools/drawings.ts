// Pictures for classes that need more around them than a few boxes: a scroller, a table, a field.
// `data-on` marks what gets the class. `data-on="color"` gets its value for another property.
import type { Look } from './classes.ts';

const full = 'width:100%;height:100%;box-sizing:border-box;';
const lagoon = 'background-color:var(--color-lagoon-500);border-radius:3px;';
const sun = 'background-color:var(--color-turmeric-400);border-radius:3px;';
const pale = 'background-color:color-mix(in oklab,var(--color-lagoon-500) 30%,transparent);border-radius:4px;';
const picture = 'background-image:linear-gradient(120deg,var(--color-turmeric-400),var(--color-lotus-500),var(--color-iris-600));';
const middle = `${full}display:grid;place-items:center;`;
const words = 'Assam Darjeeling Sylhet Jasmine Ceylon Nilgiri Oolong Kangra';

const box = (style: string, inside = '', more = '') => `<div ${more} style="${style}">${inside}</div>`;
const on = (style: string, inside = '', more = '') => box(style, inside, `data-on ${more}`);
const times = (count: number, one: string) => one.repeat(count);
/** What makes a box that scrolls reachable by keyboard. */
const scrolls = 'tabindex="0" role="group" aria-label="A box that scrolls"';
const row = box(`${pale}height:14px;margin-block-end:4px;`);
const drawn = (html: string, more: Partial<Look> = {}): Look => ({ on: 'drawn', html, ...more });
const SCROLL = 'Scroll in the box.';
const MOVE = 'Move it, and look at what changes slowly and what jumps.';

const word = (size: number, inside: string, more = '') => box(`${lagoon}color:white;padding:0 4px;font-size:${size}px;line-height:1.3;`, inside, more);
export const display = drawn(
  box(`${full}padding:8px;font-size:11px;line-height:1.5;`, `A cup of <span data-on style="${pale}gap:4px;width:84px;padding:3px;list-style:disc inside;">${times(3, `<b style="${lagoon}display:block;min-width:12px;height:12px;margin:1px;"></b>`)}</span> tea in the morning`),
  { tip: 'The class is on the pale one: 84 px wide, with three parts, in the middle of a line.' },
);
const sizes = (style: string, first = '', second = '') => box(`${full}display:flex;gap:4px;padding:8px;${style}`, word(10, 'Tea', first) + word(22, 'Tea', second) + word(14, 'Tea'), second ? '' : 'data-on');
export const across = drawn(sizes(''));
export const oneAcross = drawn(sizes('', '', 'data-on'));

export const position = drawn(
  box(`${full}transform:translate(0)`, box(`${full}overflow:auto;`, box('position:relative;padding:8px;', `${row}${on(`${lagoon}width:26px;height:14px;margin-block-end:4px;inset-block-start:6px;inset-inline-start:44px;`)}${times(9, row)}`), `data-scroll="13" ${scrolls}`)),
  { tip: 'It asks for a place 6 px from the top. Scroll in the box, and see whether it stays, moves along or takes no notice.' },
);
export const layer = drawn(
  box(`${middle}isolation:isolate;`, box('position:relative;width:64px;height:48px;', on(`${lagoon}position:absolute;width:40px;height:32px;inset:0 auto auto 0;`) + box(`${sun}position:absolute;z-index:15;width:40px;height:32px;inset:auto 0 0 auto;`))),
  { tip: 'The yellow one has z-index 15.' },
);
export const isolation = drawn(
  box(`${middle}isolation:isolate;`, box('position:relative;width:64px;height:48px;', on('', box(`${lagoon}position:absolute;z-index:5;width:40px;height:32px;inset:0 auto auto 0;`)) + box(`${sun}position:absolute;z-index:1;width:40px;height:32px;inset:auto 0 0 auto;`))),
  { tip: 'The blue one has z-index 5, the yellow one 1. An isolated box keeps the 5 for itself.' },
);
export const float = drawn(box(`${full}padding:8px;font-size:9px;line-height:1.3;overflow:hidden;`, on(`${lagoon}width:30px;height:30px;margin:2px 5px;`) + `${words} ${words}`));
export const clear = drawn(
  box(`${full}padding:8px;font-size:9px;line-height:1.3;`, box(`${lagoon}float:left;width:22px;height:24px;margin-inline-end:5px;`) + box(`${sun}float:right;width:22px;height:42px;margin-inline-start:5px;`) + on('', 'Assam Darjeeling')),
);
export const columns = drawn(box(`${full}overflow:hidden;padding:8px;`, on('zoom:.1;font-size:56px;line-height:1.4;', times(12, `${words} `))), { tip: 'Drawn at a tenth of its size.' });
const parts = (inside: string) => box(`${full}padding:8px;columns:3;column-gap:6px;column-fill:auto;height:80px;`, inside);
export const breaks = drawn(parts(`${row}${on(`${sun}height:14px;margin-block-end:4px;`)}${row}${row}`), { tip: 'Three columns, and the class is on the yellow one. The names with page, left and right work on paper only.' });
export const breakInside = drawn(parts(`${times(3, row)}${on(`${sun}margin-block-end:4px;`, box('height:14px') + box('height:14px') + box('height:14px'))}${row}`), { tip: 'Three columns. The yellow one is cut in two, unless it may not.' });
export const decoration = drawn(box(`${middle}padding:6px;`, box('width:78px;font-size:13px;line-height:26px;', `<span data-on style="${picture}padding:3px 7px;border-radius:8px;color:white;">Second flush Assam</span>`)));

const wide = box(`${picture}width:200px;height:170px;border-radius:3px;`);
export const overflow = drawn(box(middle, on('width:72px;height:50px;outline:1px solid var(--color-ink);', wide, scrolls)), { tip: `${SCROLL} Its picture is larger than itself.` });
export const overscroll = drawn(
  box(`${full}overflow:auto;padding:10px;`, box('width:150%;', on(`${pale}width:80px;height:50px;overflow:auto;`, box(`${picture}width:120px;height:100px;border-radius:3px;`), scrolls) + times(8, box(`${pale}height:14px;margin-block-start:6px;`))), scrolls),
  { tip: 'Scroll the inner box to its end, and go on. The class says whether the outer one follows.' },
);
const canvas = (style: string, size: string) => box(middle, `<canvas data-on ${size} style="${style}outline:1px solid var(--color-ink);"></canvas>`);
export const fit = drawn(canvas('width:96px;height:56px;', 'width="40" height="36"'));
export const fitPlace = drawn(canvas('width:96px;height:56px;object-fit:none;', 'width="40" height="28"'));
export const container = drawn(box(`${full}padding:10px;overflow:hidden;`, on(`${pale}width:80%;padding:6px;`, box(`${lagoon}width:50cqi;height:26px;`))), { tip: 'The inner box is 50cqi wide: half of its container, or half of the window when there is none.' });
export const sizing = drawn(box(middle, on(`${pale}width:60px;padding:10px;border:4px solid var(--color-lagoon-500);`, box(`${sun}height:20px;`))), { tip: 'Width 60 px, with 10 px padding and a border of 4 px.' });
export const contain = drawn(box(middle, on(`${pale}padding:5px;`, box(`${lagoon}position:relative;inset:-12px auto auto -14px;width:46px;height:30px;`))), {
  tip: 'What sticks out is cut by paint, content and strict. With size it takes no notice of what is inside. The others only make a page faster.',
});
export const zoom = drawn(box(middle, on(`${lagoon}color:white;padding:4px 8px;font-size:12px;`, 'Tea')));

const text = (style: string, inside: string) => drawn(box(middle, `<p data-on lang="en" style="width:88px;font-size:11px;line-height:1.35;overflow-wrap:normal;word-break:normal;outline:1px dashed var(--color-line);${style}">${inside}</p>`));
export const stretch = { ...text('width:auto;outline:0;font-size:22px;font-family:system-ui,sans-serif;', 'Brishti'), tip: 'Only a font that comes in several widths changes. That of this device may have one.' };
export const smooth = { ...text('width:auto;outline:0;font-size:22px;', 'Brishti'), tip: 'On a Mac letters become a little thinner. Other systems take no notice.' };
export const numbers = { ...text('width:auto;outline:0;font-size:17px;line-height:1.2;font-family:system-ui,sans-serif;', '1st 1/2<br>111.10<br>908.47'), tip: 'What a font does not have, it cannot show.' };
export const side = text('', 'The first tea of the year is light and green');
export const capitals = text('width:auto;outline:0;font-size:20px;', 'first Flush');
export const wrapText = text('width:104px;', 'The first tea of the year is light and green');
export const cut = text('overflow:hidden;white-space:nowrap;', 'Darjeeling, first harvest');
export const truncate = text('', 'Darjeeling, first harvest');
export const space = text('', 'Tea   for\n  two, and    a cake for the way');
export const breakWord = text('width:62px;', 'Tea from Darjeelinghimalaya');
export const hyphens = text('width:62px;', 'Extra&shy;ordinary understanding');
export const clamp = text('', `${words} ${words}`);
export const lists = drawn(box(middle, '<ul data-on style="list-style:disc;width:80px;font-size:12px;line-height:1.4;padding-inline-start:18px;outline:1px dashed var(--color-line);"><li>Assam</li><li>Ceylon</li></ul>'));
export const indent = text('', 'The first tea of the year is light');
export const tabs = text('white-space:pre;width:auto;', 'Tea\t2\nCake\t1');
export const inLine = drawn(box(middle, `<p style="font-size:26px;line-height:2;text-decoration:underline 1px;">Ag<span data-on style="${lagoon}display:inline-block;width:12px;height:12px;margin:0 3px;"></span><span data-on style="font-size:11px;">tea</span></p>`));
export const content = drawn(box(middle, on('font-size:14px;', 'Tea')), { tip: 'For before: and after:, which then draw nothing. On a whole element it does nothing.' });

const paint = `${picture}width:84px;height:54px;padding:9px;border:7px dashed var(--color-ink);`;
export const paintClip = drawn(box(middle, on(`${paint}font-size:22px;font-weight:800;line-height:22px;color:rgb(0 0 0 / .15);box-sizing:border-box;`, 'Tea')));
export const paintOrigin = drawn(box(middle, on(`${paint}background-repeat:no-repeat;box-sizing:border-box;`)));
export const paintScroll = drawn(box(middle, on('width:96px;height:70px;overflow:auto;background-image:linear-gradient(var(--color-turmeric-400),var(--color-iris-600));', box('height:220px;padding:6px;font-size:11px;font-weight:700;', 'Tea'), scrolls)), { tip: `${SCROLL} The colours stay, or move along with the word.` });
/** The class stands on the children here, as it does when the parent has it. */
const reverse = (name: string, way: string, property: (at: string) => string) => {
  const kid = `${pale}width:20px;height:20px;border:0 solid var(--color-ink);${property('start')}:calc(6px * var(--bs-${name}-${way}-reverse,0));${property('end')}:calc(6px * (1 - var(--bs-${name}-${way}-reverse,0)));`;
  return drawn(box(`${middle}`, box(`display:flex;flex-direction:${way === 'x' ? 'row' : 'column'}-reverse;`, times(2, on(kid)) + box(`${pale}width:20px;height:20px;`))), { tip: 'The parts stand in the opposite order here. Only with this class the lines, or the space, stand between them again.' });
};
export const reverseX = reverse('divide', 'x', (at) => `border-inline-${at}-width`);
export const reverseY = reverse('divide', 'y', (at) => `border-block-${at}-width`);
export const spaceReverseX = reverse('space', 'x', (at) => `margin-inline-${at}`);
export const spaceReverseY = reverse('space', 'y', (at) => `margin-block-${at}`);
export const ringMore = drawn(box(middle, on(`${lagoon}--bs-ring-offset-width:4px;--bs-ring-offset-color:var(--color-canvas);--bs-ring-offset-shadow:var(--bs-ring-inset,) 0 0 0 var(--bs-ring-offset-width) var(--bs-ring-offset-color);width:40px;height:40px;box-shadow:var(--bs-ring-offset-shadow),var(--bs-ring-inset,) 0 0 0 calc(4px + var(--bs-ring-offset-width)) var(--color-turmeric-400);`)), { tip: 'A ring of 4 px around it, and 4 px between them.' });

const masked = 'background:linear-gradient(120deg,var(--color-lagoon-400),var(--color-iris-600));box-sizing:border-box;width:96px;height:60px;';
/** A drop with a size of its own, 40 by 28, which `cover`, `contain` and `auto` need. */
export const DROP = `url(data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="28"><ellipse cx="20" cy="14" rx="18" ry="12" fill="#f4b23c"/></svg>')})`;
const drop = 'mask-image:radial-gradient(circle,#000 60%,transparent 62%);mask-size:24px 24px;';
export const maskPlace = drawn(box(middle, on(`${masked}${drop}mask-repeat:no-repeat;`)));
export const maskRepeat = drawn(box(middle, on(`${masked}${drop}`)));
export const maskSize = drawn(box(middle, on(`${masked}mask-image:${DROP};mask-size:14px 10px;mask-repeat:no-repeat;`)));
export const maskPart = drawn(box(middle, on(`${masked}padding:10px;border:6px solid var(--color-ink);mask-image:radial-gradient(circle closest-side,#000 96%,transparent);mask-repeat:no-repeat;mask-size:100% 100%;`)));
export const maskClip = drawn(box(middle, on(`${masked}padding:10px;border:6px solid var(--color-ink);mask-image:linear-gradient(#000,#000);`)));
export const maskMode = drawn(box(middle, on(`${masked}mask-image:linear-gradient(90deg,#fff,#000);`)), { tip: 'The mask goes from white to black. Its light counts, or only how clear it is.' });
export const maskJoin = drawn(box(middle, on(`${masked}mask-image:radial-gradient(circle at 35%,#000 24px,transparent 25px),radial-gradient(circle at 65%,#000 24px,transparent 25px);`)), { tip: 'Two round masks that overlap.' });
export const maskNone = drawn(box(middle, on(`${masked}${drop}`)));
export const maskRadial = drawn(box(middle, on(`${masked}mask-image:radial-gradient(var(--bs-mask-radial-shape,ellipse) var(--bs-mask-radial-size,farthest-corner) at var(--bs-mask-radial-position,40% 40%),#000 45%,transparent 70%);`)), { tip: 'With a round mask, such as mask-radial-from-50%.' });
export const maskType = drawn(
  box(middle, `<svg width="96" height="60" aria-hidden="true"><mask id="ID" data-on maskUnits="userSpaceOnUse" x="0" y="0" width="96" height="60"><rect width="96" height="60" fill="#444"/><circle cx="48" cy="30" r="24" fill="#fff"/></mask><rect width="96" height="60" mask="url(#ID)" style="fill:var(--color-lagoon-500)"/></svg>`),
  { tip: 'For the mask of an SVG drawing. The light of this one counts, or only how clear it is.' },
);

const turned = `${picture}width:56px;height:44px;border-radius:4px;`;
export const perspective = drawn(box(middle, on('', box(`${turned}transform:rotateY(50deg);`))), { tip: 'The picture inside is turned by 50°.' });
export const perspectivePlace = drawn(box(middle, on('perspective:90px;', box(`${turned}transform:rotateX(35deg) rotateY(35deg);`))), { tip: 'From here one looks at the turned picture.' });
export const back = drawn(box(middle, on(`${turned}color:white;display:grid;place-items:center;transform:rotateY(180deg);font-size:14px;`, 'Tea')), { tip: 'You see its back, or nothing.' });
export const inSpace = drawn(box(`${middle}perspective:200px;`, on(`${pale}width:60px;height:46px;transform:rotateY(50deg);`, box(`${lagoon}width:30px;height:30px;transform:translateZ(34px);`))), { tip: 'The small one stands 34 px in front of the large one, unless all is flat.' });
export const transformBox = drawn(box(middle, '<svg width="96" height="70" aria-hidden="true"><rect x="50" y="24" width="30" height="22" style="fill:none;stroke:var(--color-ink);stroke-dasharray:2 2"/><rect data-on x="50" y="24" width="30" height="22" style="fill:var(--color-lagoon-500);stroke:var(--color-turmeric-400);stroke-width:6;transform-origin:0 0;transform:rotate(18deg);"/></svg>'), { tip: 'For parts of a drawing: they turn around their own corner, or around that of the drawing.' });

const moves = 'translate:58px;rotate:90deg;opacity:.45;background-color:var(--color-lotus-500);box-shadow:0 0 0 6px var(--color-turmeric-400);';
export const transition = drawn(box(`${full}display:grid;align-items:center;padding-inline:14px;`, on(`${lagoon}--bs-duration:.8s;width:24px;height:24px;`, '', `data-play="${moves}"`)), { play: true, tip: MOVE });
export const discrete = drawn(box(`${full}display:grid;place-items:center;`, on(`${lagoon}width:34px;height:34px;transition:opacity .8s,display .8s;`, '', 'data-play="opacity:0;display:none;"')), { play: true, tip: 'It fades and then leaves the page. Only with discrete can one see it fade.' });
export const willChange = drawn(box(middle, on(`${lagoon}width:34px;height:34px;`)), { tip: 'Nothing to see. It tells the browser what will move soon, so that the start is smooth.' });

const drawing = (style: string) => drawn(box(middle, `<svg width="56" height="56" viewBox="0 0 24 24" aria-hidden="true"><path data-on d="M12 3c4 5 6 7.500 6 11a6 6 0 0 1-12 0c0-3.500 2-6 6-11z" style="${style}"/></svg>`));
export const fill = drawing('fill:var(--color-quiet);stroke:var(--color-ink);');
export const stroke = drawing('fill:none;stroke-width:3;');
export const strokeWidth = drawing('fill:none;stroke:var(--color-ink);stroke-width:1.5;');
export const accent = drawn(box(`${middle}align-content:center;gap:8px;`, '<input data-on type="checkbox" checked aria-label="A box to tick" style="appearance:auto;width:18px;height:18px;"><input data-on type="range" aria-label="A slider" style="appearance:auto;width:80px;">'), { tip: 'Tick it, and move the slider. This colours the fields that the browser draws.' });
const field = 'width:80px;padding:3px 7px;border:1px solid var(--color-quiet);border-radius:4px;font-size:14px;line-height:20px;background:var(--color-canvas);color:var(--color-ink);';
export const caret = drawn(box(middle, `<div style="${field}display:flex;align-items:center;" >Tea<i data-on="color" style="border-inline-start:2px solid;height:16px;margin-inline-start:1px;"></i></div><input data-on data-large aria-label="A field" value="Tea" style="${field}">`), { tip: 'Click in the field, and look at the line that blinks.' });
export const appearance = drawn(box(middle, '<select data-on aria-label="A tea" style="font-size:13px;"><option>Assam</option><option>Ceylon</option></select>'), { tip: 'Without it, a field loses all that the browser draws, so that you can draw it.' });
export const fieldSize = drawn(box(middle, `<textarea data-on cols="8" rows="2" aria-label="A field" style="${field}width:auto;height:auto;max-width:130px;resize:none;">Tea</textarea>`), { tip: 'Write something. With content the field grows along.' });
export const scheme = drawn(box(middle, on('background:Canvas;color:CanvasText;padding:8px;border-radius:4px;font-size:12px;', '<input aria-label="A field" value="Tea" style="all:revert;width:60px;">')), { tip: 'The browser takes its own colours, those of fields and scrollbars, from the light or the dark set.' });
export const forced = drawn(box(middle, on(`${lagoon}width:34px;height:34px;`)), { tip: 'Nothing to see, except where Windows shows high contrast: with none your colours stay.' });

export const press = drawn(box(middle, '<label data-on style="display:flex;gap:6px;align-items:center;font-size:13px;"><input type="checkbox" style="appearance:auto;width:18px;height:18px;accent-color:var(--color-lagoon-500);">Press me</label>'), { tip: 'Press it. With none, the pointer goes through it.' });
export const choose = drawn(box(middle, '<p data-on style="font-size:14px;">Darjeeling tea</p>'), { tip: 'Drag over the words. With all, one click takes both. With none, nothing.' });
export const resize = drawn(box(middle, on(`${pale}width:56px;height:36px;overflow:auto;`)), { tip: 'Pull the lower corner.' });
export const touch = drawn(box(middle, on(`${pale}width:96px;height:64px;overflow:auto;`, wide, scrolls)), { tip: 'Move the picture with a finger. The class says which ways the browser listens to. A mouse takes no notice.' });

const smoothBox = (inside: string) => box(middle, on(`${pale}width:96px;height:64px;overflow:auto;`, inside, `data-go ${scrolls}`));
export const behaviour = drawn(smoothBox(`${box('height:20px;padding:4px;font-size:11px;', 'Top')}${times(9, box(`${lagoon}height:12px;margin:6px;`))}${box('height:20px;padding:4px;font-size:11px;', 'End')}`), { play: true, tip: 'Move it, and see whether it glides or jumps.' });
/** One part in the middle of a large sheet, held at the start or the end of a box that scrolls. */
const held = (side: string, target: string, outer: string) =>
  drawn(box(middle, box(`position:relative;width:90px;height:64px;overflow:auto;scroll-snap-type:both mandatory;outline:1px solid var(--color-ink);`, box('width:300px;height:260px;display:grid;place-items:center;', box(`${lagoon}width:20px;height:20px;scroll-snap-align:${side};`, '', target)), `${outer} data-scroll="110" ${scrolls}`)), {
    tip: 'Scroll the box. It lets go only where this space is left around the part.',
  });
export const marginStart = held('start', 'data-on', '');
export const marginEnd = held('end', 'data-on', '');
export const paddingStart = held('start', '', 'data-on');
export const paddingEnd = held('end', '', 'data-on');
const slide = (at: string, more = '') => box(`${lagoon}flex:none;width:44px;height:36px;${more}`, '', at);
const slides = (outer: string, inner: string, style = '', more = '') => box(`${full}display:flex;align-items:center;`, box(`display:flex;gap:6px;width:100%;overflow:auto;padding:8px 0;${style}`, times(12, slide(inner, more)), `${outer} data-scroll="70" data-way="x" ${scrolls}`));
export const snapAlign = drawn(slides('', 'data-on', 'scroll-snap-type:x mandatory;'), { tip: `${SCROLL} One of the parts always stops at the start, the middle or the end.` });
export const snapStop = drawn(slides('', 'data-on', 'scroll-snap-type:x mandatory;', 'scroll-snap-align:center;'), { tip: 'Give the row a strong push. With always it stops at the next part.' });
export const snapType = drawn(slides('data-on', '', '--bs-scroll-snap-strictness:mandatory;', 'scroll-snap-align:center;'), { tip: `${SCROLL} See whether a part always comes to rest in the middle.` });
export const snapStrict = drawn(slides('data-on', '', 'scroll-snap-type:x var(--bs-scroll-snap-strictness);', 'scroll-snap-align:center;'), { tip: `${SCROLL} It always stops at a part, or only when one is near.` });
const bars = (style: string) => drawn(box(middle, on(`--bs-scrollbar-thumb:var(--color-quiet);--bs-scrollbar-track:var(--color-line);width:96px;height:66px;overflow:auto;outline:1px solid var(--color-ink);${style}`, box(`${pale}height:180px;`), `data-scroll="20" ${scrolls}`)), { tip: `${SCROLL} Some systems show the bar only while something moves.` });
export const bar = bars('');
export const gutter = bars('overflow:hidden;');

const cell = '<td style="border:2px solid var(--color-lagoon-500);padding:3px 7px;">';
const table = (style: string, inside = `<tr>${cell}Tea</td>${cell}2</td></tr><tr>${cell}Cake</td>${cell}1</td></tr>`) => drawn(box(middle, `<table data-on style="font-size:11px;line-height:1.3;border-collapse:separate;overflow-wrap:normal;${style}">${inside}</table>`));
export const borders = table('border-spacing:4px;');
export const spacing = table('--bs-border-spacing-x:0px;--bs-border-spacing-y:0px;border-spacing:0;');
export const caption = table('', `<caption style="caption-side:inherit;font-weight:700;">Order</caption><tr>${cell}Tea</td>${cell}2</td></tr>`);
export const tableLayout = table('width:104px;', `<tr>${cell}Darjeeling</td>${cell}2</td></tr>`);
