// Uses the app of a step as a person would, and says the first thing that is missing. It looks at what the app does,
// not at how it is written.
import { timers } from './timers.js';

export interface Answer {
  ok: boolean;
  text: string;
  hint?: string;
}

class Missing extends Error {
  constructor(
    text: string,
    readonly hint: string,
  ) {
    super(text);
  }
}
function need(there: unknown, text: string, hint: string): asserts there {
  if (!there) throw new Missing(text, hint);
}

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));
const app = () => document.getElementById('app')!;
const numbers = (text: string) => [...text.matchAll(/\d+(?:\.\d+)?/g)].map(([number]) => Number(number));
const textOf = (el: Element) => (el.textContent ?? '').replace(/\s+/g, ' ').trim();
/** The texts that stand on the page, without those of buttons. */
const blocks = () =>
  [...app().querySelectorAll('*')]
    .filter((el) => !el.closest('button, script, style, option') && [...el.childNodes].some((node) => node instanceof Text && node.data.trim()))
    .map((el) => ({ el, text: textOf(el) }));
const buttons = () => [...app().querySelectorAll('button')];
/** The buttons that order a tea: they say a price or a count. */
const teas = () => buttons().filter((button) => !button.closest('form') && numbers(textOf(button)).length);
const tea = (name: string) => teas().find((button) => textOf(button).includes(name));
/** The name on a button, for a sentence about it. */
const nameOf = (button: Element) => /\p{L}+/u.exec(textOf(button))?.[0] ?? 'the tea';
/** A short stop after each press, so that whoever looks on can follow. */
const press = async (button: HTMLElement) => {
  button.click();
  await wait(220);
};
/** Whether one of the numbers is one more than before. */
const counted = (before: string, after: string) => {
  const old = numbers(before);
  return numbers(after).some((number, i) => number === old[i]! + 1);
};
/** All numbers outside the buttons that can be a total: those of a clock can not. */
const totals = () => blocks().filter(({ text }) => !/open for|second|\d\s*s\b/i.test(text)).flatMap(({ text }) => numbers(text));
/** Waits until something is there, but not for ever. */
const until = async <T>(find: () => T | undefined | false, ms = 3000) => {
  for (const end = performance.now() + ms; performance.now() < end; await wait(50)) {
    const found = find();
    if (found) return found;
  }
  return undefined;
};
/** The button in the row of a tea that takes it out. */
const outOf = (button: HTMLElement) => {
  for (let row = button.parentElement; row && row !== app(); row = row.parentElement) {
    if ([...row.querySelectorAll('button')].filter((each) => teas().includes(each)).length > 1) return undefined;
    const found = [...row.querySelectorAll('button')].find((each) => each !== button && !each.closest('form') && !numbers(textOf(each)).length);
    if (found) return found;
  }
  return undefined;
};
const field = () => app().querySelector<HTMLInputElement>('input:not([type=checkbox], [type=radio], [type=hidden])');
/** Writes a name in the field and sends the form, as Enter does. */
const add = async (name: string) => {
  const input = field();
  need(input, 'There is no field to write in yet.', 'Put a <form> with an <input> and a button into the section.');
  input.value = name;
  input.dispatchEvent(new InputEvent('input', { bubbles: true, data: name }));
  await wait(220);
  need(input.form, 'The field is there, but in no form, so Enter does nothing.', 'Put a <form> around the field and its button.');
  let stopped = false;
  const last = (event: Event) => {
    stopped = event.defaultPrevented;
    event.preventDefault();
  };
  addEventListener('submit', last);
  input.form.requestSubmit();
  removeEventListener('submit', last);
  need(stopped, 'Sending the form would load the whole page again.', 'Call event.preventDefault() first in onSubmit.');
  await wait(220);
};

const steps: { done: string; use(): Promise<void> }[] = [
  {
    done: 'The heading and the line below it are there.',
    async use() {
      const heading = app().querySelector('h1, h2, h3');
      need(heading, 'There is no heading any more.', 'Keep the <h1>, and change only the word in it.');
      need(/^tea orders$/i.test(textOf(heading)), `The heading says “${textOf(heading)}”, not “Tea orders”.`, 'Change the word between <h1 …> and </h1>.');
      need(
        blocks().some(({ el, text }) => el !== heading && /what may it be today/i.test(text)),
        'The heading is right. The line below it is missing.',
        'Write <p>What may it be today?</p> on a new line after </h1>.',
      );
    },
  },
  {
    done: 'Each press adds a cup.',
    async use() {
      const button = buttons()[0];
      need(button, 'There is no button yet.', 'Put the <button> of the text below the <p>.');
      need(numbers(textOf(app())).includes(0), 'The number of cups is missing. It begins at 0.', 'Make the signal with signal(0), and write {cups()} in the <p>.');
      for (const cups of [1, 2]) {
        await press(button);
        need(
          numbers(textOf(app())).includes(cups),
          `The button was pressed, but the page does not say ${cups}.`,
          'Is it {cups()} with the brackets? And does onClick call setCups(cups() + 1)?',
        );
      }
    },
  },
  {
    done: 'The price follows the cups by itself.',
    async use() {
      const button = buttons()[0];
      need(button, 'The button is gone.', 'Keep the button of the step before. Reset brings it back.');
      for (const cups of [1, 2]) {
        await press(button);
        const all = numbers(textOf(app()));
        need(all.includes(cups), `The button was pressed, but the page does not say ${cups}.`, 'Keep {cups()} in the text.');
        need(
          all.includes(cups * 3),
          `There ${cups === 1 ? 'is 1 cup' : `are ${cups} cups`}, but the page does not say ${cups * 3} euros.`,
          'Is there an arrow in const price = () => cups() * 3, and are there brackets in {price()}?',
        );
      }
    },
  },
  {
    done: 'Both teas are there, and each counts for itself.',
    async use() {
      for (const [name, price] of [['Assam', 3], ['Sencha', 4]] as const) {
        const button = tea(name);
        need(button, `There is no button for ${name} yet.`, `Write <Tea name="${name}" price={${price}} /> in the app, and show {props.name} on the button.`);
        need(numbers(textOf(button)).includes(price), `The button for ${name} does not say its price, ${price}.`, 'Show {props.price} on the button.');
      }
      const [assam, sencha] = [textOf(tea('Assam')!), textOf(tea('Sencha')!)];
      await press(tea('Assam')!);
      need(counted(assam, textOf(tea('Assam')!)), 'Assam was pressed, but its button does not count.', 'Show {cups()} on the button, and add one in its onClick.');
      need(textOf(tea('Sencha')!) === sencha, 'Assam was pressed, and Sencha counted too.', 'Make the signal inside of Tea, so that each tea has its own.');
      await press(tea('Sencha')!);
      need(counted(sencha, textOf(tea('Sencha')!)), 'Sencha was pressed, but its button does not count.', 'Show {cups()} on the button, and add one in its onClick.');
    },
  },
  {
    done: 'The teas tell the app, and the total is right.',
    async use() {
      const assam = tea('Assam');
      const sencha = tea('Sencha');
      need(assam && sencha, 'The two teas are not there any more.', 'Keep both <Tea … /> in the app. Reset brings them back.');
      need(totals().includes(0), 'There is no total below the teas yet. It begins at 0.', 'Make the signal total in the app, and show it: <p>Together: {total()} euros</p>');
      const before = textOf(assam);
      await press(assam);
      need(totals().includes(3), 'One Assam was ordered, but the total is not 3.', 'Does Tea call props.onOrder(props.price)? And did Assam get onOrder={add}?');
      need(counted(before, textOf(tea('Assam')!)), 'The total is right, but the button does not count its cup any more.', 'Do both when it is pressed: setCups(cups() + 1) and props.onOrder(props.price).');
      await press(sencha);
      need(totals().includes(7), 'One Assam and one Sencha were ordered, but the total is not 7.', 'Did Sencha get onOrder={add} too? And does add count on: setTotal(total() + price)?');
    },
  },
  {
    done: 'The list draws the teas, and the new one counts too.',
    async use() {
      const count = teas().length;
      need(count >= 3, `There ${count === 1 ? 'is 1 tea' : `are ${count} teas`}. A third one is missing.`, 'Add one more { name: …, price: … } to the list, and let For draw them all.');
      for (const at of [0, count - 1]) {
        const button = teas()[at]!;
        const prices = numbers(textOf(button)).filter((number) => number > 0);
        const before = Math.max(0, ...totals());
        await press(button);
        need(
          prices.some((price) => totals().includes(before + price)),
          `${nameOf(button)} was ordered, but the total did not grow by its price.`,
          'Inside For, write <Tea name={tea.name} price={tea.price} onOrder={add} />.',
        );
      }
    },
  },
  {
    done: 'A new tea comes into the list, and the others keep their cups.',
    async use() {
      const first = teas()[0];
      need(first, 'The list of teas is gone.', 'Read it with its brackets: <For each={teas()}>');
      const name = nameOf(first);
      const count = teas().length;
      await press(first);
      const ordered = textOf(tea(name) ?? first);
      await add('Yunnan');
      need(tea('Yunnan'), '“Yunnan” was written and sent, but it is not in the list.', 'Give the signal a new list: setTeas([...teas(), { name: name(), price: 3 }]), and read it as teas() in For.');
      need(teas().length === count + 1, 'The new tea is there, but the others are not all left.', 'Put the old ones first: [...teas(), { … }]');
      need(textOf(tea(name)!) === ordered, 'The new tea is there, but the others lost their cups.', 'Let For draw the list: it leaves the old rows alone.');
      need(field()?.value === '', 'The new tea is there, but the field still has its name.', "Call setName('') after adding, and write value={name()} at the field.");
    },
  },
  {
    done: 'Teas can go, and the empty shop says so.',
    async use() {
      const first = teas()[0];
      need(first, 'The list of teas is gone.', 'Keep For, inside of the Show.');
      const name = nameOf(first);
      const count = teas().length;
      const out = outOf(first);
      need(out, `There is no button beside ${name} that takes it out.`, 'In For, put the tea and a second <button> into a <div class="flex gap-2">.');
      await press(out);
      need(!tea(name), `The button beside ${name} was pressed, but ${name} is still there.`, 'Give the signal the list without it: setTeas(teas().filter((each) => each !== tea))');
      need(teas().length === count - 1, `${name} is out, but other teas went too.`, 'Keep all the others: each !== tea');
      let before = blocks().map(({ text }) => text);
      for (let last = teas()[0]; last; last = teas()[0]) {
        before = blocks().map(({ text }) => text);
        const next = outOf(last);
        need(next, `There is no button beside ${nameOf(last)} that takes it out.`, 'Put the button inside of For, so that each row has one.');
        const left = teas().length;
        await press(next);
        need(teas().length < left, `The button beside ${nameOf(last)} does not take it out.`, 'Compare with the tea of the row: each !== tea');
      }
      need(blocks().some(({ text }) => !before.includes(text)), 'All teas are out, and the page says nothing about it.', 'Put <Show when={teas().length > 0} fallback={<p>All sold.</p>}> around For.');
      await add('Yunnan');
      need(tea('Yunnan'), 'A tea was added to the empty shop, but it does not come.', 'Is For inside of the Show, and does the Show ask teas().length > 0?');
    },
  },
  {
    done: 'The clock comes, goes, and cleans up behind itself.',
    async use() {
      /** The text that counts. */
      const clock = async () => {
        const before = new Map(blocks().map(({ el, text }) => [el, text]));
        return until(() => blocks().find(({ el, text }) => before.has(el) && before.get(el) !== text && numbers(text).length), 2500);
      };
      const running = await clock();
      need(running, 'Nothing on the page counts the seconds.', 'Start the timer in onMount, show {seconds()}, and put <Clock /> into the app.');
      const outs = teas().map(outOf);
      const door = () => buttons().find((button) => !button.closest('form') && !teas().includes(button) && !outs.includes(button));
      const close = door();
      need(close, 'There is no button that closes the shop.', 'Make a signal open, and a button with onClick={() => setOpen(!open())}.');
      const before = timers.size;
      await press(close);
      need(!running.el.isConnected, 'The shop was closed, but the clock is still there.', 'Put the clock into <Show when={open()}>.');
      need(!before || timers.size < before, 'The clock is gone, but its timer runs on, unseen.', 'Stop it in onMount: onCleanup(() => clearInterval(timer))');
      const open = door();
      need(open, 'The shop was closed, and the button is gone.', 'Put the button outside of the Show.');
      await press(open);
      const again = await clock();
      need(again, 'The shop was opened again, but no clock runs.', 'Does the button change the signal back: setOpen(!open())?');
      need(numbers(again.text).some((number) => number <= 1), 'The clock went on counting. It should begin at 0 again.', 'Make the signal for the seconds inside of Clock.');
    },
  },
  {
    done: 'The total is right, also after a tea is taken out.',
    async use() {
      const first = teas()[0];
      need(first, 'The list of teas is gone.', 'Draw it from the store: <For each={state.teas}>');
      const name = nameOf(first);
      const prices = numbers(textOf(first)).filter((number) => number > 0);
      await press(first);
      need(prices.some((price) => totals().includes(price)), `One ${name} was ordered, but the total does not say its price.`, 'Add up the prices times the cups: state.teas.reduce((sum, tea) => sum + tea.price * tea.cups, 0)');
      const out = tea(name) && outOf(tea(name)!);
      need(out, `There is no button beside ${name} that takes it out.`, 'Keep the second button of each row.');
      await press(out);
      need(!tea(name), `The button beside ${name} was pressed, but ${name} is still there.`, "Take it out of the store: setState('teas', (teas) => teas.filter((_, i) => i !== at()))");
      need(totals().includes(0), `${name} was ordered and taken out again, but the total still counts it.`, 'Work the total out from the store, in place of a signal of its own.');
    },
  },
  {
    done: 'The shop works at once, and the tea of the day comes when it is there.',
    async use() {
      const before = blocks();
      const shop = teas().length;
      const arrived = await until(() => blocks().some(({ text }) => text.includes('Darjeeling')));
      need(arrived, 'The tea of the day does not come.', 'Show {tea()} in Special, and put <Special /> into the app.');
      need(shop, 'While it loads, the whole shop is gone.', 'Put the Suspense only around <Special />.');
      need(
        before.some(({ el, text }) => !el.isConnected && !text.includes('Darjeeling')),
        'The tea comes, but nothing says that it is on its way.',
        'Give the Suspense a fallback: <Suspense fallback={<p>Asking …</p>}>',
      );
    },
  },
  {
    done: 'When the server fails, the shop stays, and one press asks again.',
    async use() {
      const before = buttons();
      const again = await until(() => (blocks().some(({ text }) => text.includes('Darjeeling')) ? 'came' : buttons().find((button) => !before.includes(button) && !teas().includes(button))));
      need(again !== 'came', 'The server answered at once, so nothing failed.', 'Put the new fetchSpecial in place of the old one.');
      need(again, 'The server failed, and no button came that asks again.', 'Give the ErrorBoundary the fallback of the text, with its button.');
      need(teas().length, 'The server failed, and the whole shop is gone.', 'Put the ErrorBoundary only around the Suspense.');
      await press(again);
      need(
        await until(() => blocks().some(({ text }) => text.includes('Darjeeling'))),
        'The button was pressed, but the tea of the day does not come.',
        'The fallback gets reset as its second value: write onClick={reset}.',
      );
    },
  },
];

export async function check(step: number): Promise<Answer> {
  try {
    const { use, done } = steps[step - 1]!;
    await use();
    return { ok: true, text: done };
  } catch (error) {
    if (error instanceof Missing) return { ok: false, text: error.message, hint: error.hint };
    throw error;
  }
}
