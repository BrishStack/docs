// All variants, with the condition that the engine writes for each. `make.mjs` makes the page of it.
import { compile } from '@brishstack/css';

/** A variant as somebody would write it, and when it counts. */
export const plan: [topic: string, variants: [example: string, when: string][]][] = [
  ['What the reader does', [
    ['hover', 'it is pointed at'],
    ['focus', 'it has the focus'],
    ['focus-visible', 'it has the focus, and the browser shows it: after the Tab key, not after a click'],
    ['focus-within', 'it, or something in it, has the focus'],
    ['active', 'it is being pressed'],
    ['visited', 'the link was opened before. Only colours work here'],
    ['target', 'the address of the page ends with its `id`'],
  ]],
  ['Fields', [
    ['checked', 'it is ticked or chosen'],
    ['indeterminate', 'it is neither ticked nor empty'],
    ['default', 'it is what the form starts with'],
    ['disabled', 'it cannot be used'],
    ['enabled', 'it can be used'],
    ['required', 'it has to be filled in'],
    ['optional', 'it may stay empty'],
    ['valid', 'what is in it is fine'],
    ['invalid', 'what is in it is wrong, also before anybody wrote'],
    ['user-valid', 'it is fine, and somebody has been there'],
    ['user-invalid', 'it is wrong, and somebody has been there. The better one for messages'],
    ['in-range', 'the number is between `min` and `max`'],
    ['out-of-range', 'the number is not'],
    ['read-only', 'it cannot be changed'],
    ['placeholder-shown', 'it is empty, and shows its hint'],
    ['autofill', 'the browser has filled it in'],
  ]],
  ['Open, empty, switched off', [
    ['open', 'a `details`, a dialog or a popover is open'],
    ['empty', 'there is nothing in it'],
    ['inert', 'it, or a box around it, is `inert`'],
  ]],
  ['Its place', [
    ['first', 'it is the first in its box'],
    ['last', 'it is the last'],
    ['only', 'it is the only one'],
    ['odd', 'it is number 1, 3, 5 …'],
    ['even', 'it is number 2, 4, 6 …'],
    ['nth-3', 'it is the third. Also `nth-[3n+1]`'],
    ['nth-last-2', 'it is the second from the end'],
    ['first-of-type', 'it is the first of its kind of element'],
    ['last-of-type', 'it is the last of its kind'],
    ['only-of-type', 'it is the only one of its kind'],
    ['nth-of-type-2', 'it is the second of its kind'],
    ['nth-last-of-type-2', 'it is the second of its kind from the end'],
  ]],
  ['Parts of it', [
    ['before', 'styles a part made before what is in it'],
    ['after', 'styles a part made after what is in it'],
    ['placeholder', 'styles the hint in a field'],
    ['file', 'styles the button of a file field'],
    ['marker', 'styles the dot or number of a list'],
    ['selection', 'styles text that is selected'],
    ['first-letter', 'styles the first letter'],
    ['first-line', 'styles the first line'],
    ['backdrop', 'styles what lies behind an open dialog'],
    ['details-content', 'styles what a `details` opens'],
  ]],
  ['Other elements', [
    ['group-hover', 'a box around it with `group` is pointed at. Any state can stand after `group-`'],
    ['peer-checked', 'an element before it with `peer` is ticked. Any state here too'],
    ['has-checked', 'something in it is ticked. Also `has-[img]`'],
    ['in-focus', 'something around it has the focus, with no `group`'],
    ['not-last', 'it is not the last. Any state here too'],
    ['*', 'styles its children'],
    ['**', 'styles everything in it'],
  ]],
  ['Attributes', [
    ['aria-expanded', 'it has `aria-expanded="true"`. Also `aria-[sort=ascending]`'],
    ['data-active', 'it has `data-active`. Also `data-[state=open]`'],
  ]],
  ['Width of the window', [
    ['sm', 'from 640 pixels on'],
    ['md', 'from 768 pixels on'],
    ['lg', 'from 1024 pixels on'],
    ['xl', 'from 1280 pixels on'],
    ['2xl', 'from 1536 pixels on'],
    ['min-[50rem]', 'from a width of your own on'],
    ['max-sm', 'below 640 pixels'],
    ['max-md', 'below 768 pixels'],
    ['max-lg', 'below 1024 pixels'],
    ['max-xl', 'below 1280 pixels'],
    ['max-2xl', 'below 1536 pixels'],
    ['max-[50rem]', 'below a width of your own'],
  ]],
  ['Width of the box around it', [
    ['@md', 'the box with `@container` is at least 28rem wide. From `@3xs` to `@7xl`'],
    ['@min-[30rem]', 'it is at least as wide as you say'],
    ['@max-md', 'it is less than 28rem wide'],
  ]],
  ['Wishes of the reader', [
    ['dark', 'the device is dark. [A class can do it instead](/docs/themes#dark)'],
    ['motion-safe', 'movement is fine'],
    ['motion-reduce', 'little movement, please'],
    ['contrast-more', 'more contrast, please'],
    ['contrast-less', 'less contrast, please'],
    ['forced-colors', 'the device chooses all colours'],
    ['inverted-colors', 'the device turns all colours around'],
  ]],
  ['The device and the page', [
    ['pointer-coarse', 'the main way to point is a finger'],
    ['pointer-fine', 'the main way to point is a mouse or a pen'],
    ['pointer-none', 'there is nothing to point with'],
    ['any-pointer-coarse', 'one of the ways to point is a finger'],
    ['any-pointer-fine', 'one of them is a mouse or a pen'],
    ['any-pointer-none', 'there is none at all'],
    ['portrait', 'the window is higher than wide'],
    ['landscape', 'the window is wider than high'],
    ['ltr', 'the text runs from left to right'],
    ['rtl', 'the text runs from right to left'],
    ['print', 'the page is printed'],
    ['noscript', 'scripts are switched off'],
    ['supports-[display:grid]', 'the browser can do this'],
    ['starting', 'it has just come: [where it comes from](/docs/movement#come-in)'],
  ]],
];

/** What the engine writes around a class with this variant. */
export function condition(variant: string): string {
  const name = `${variant}:flex`;
  const { css, classes } = compile('@import "@brishstack/css";', { candidates: [name] });
  if (!classes.includes(name)) throw new Error(`There is no variant ${variant}`);
  const lines = css.slice(css.lastIndexOf('@layer bs.utilities {')).split('\n').slice(1).map((line) => line.trim()).filter((line) => line.endsWith('{'));
  return lines
    .map((line) => line.slice(0, -2))
    .map((line) => (line.startsWith('@') ? line : line.replace(/\.(?:\\.|[\w-])+?\\:flex/, '&')))
    .filter((line) => line !== '&')
    .join(' ');
}
