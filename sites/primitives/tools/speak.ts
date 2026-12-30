// What a screen reader is told about an element: its name, its role and its state. Close to what browsers work out, for
// the elements that the components draw.
const ROLES: Record<string, string> = {
  a: 'link',
  button: 'button',
  h1: 'heading',
  h2: 'heading',
  h3: 'heading',
  input: 'text field',
  li: 'list item',
  ol: 'list',
  textarea: 'text field',
  ul: 'list',
};
/** The words that people hear for a role, where the role is no word. */
const WORDS: Record<string, string> = {
  alertdialog: 'alert dialog',
  combobox: 'combo box',
  gridcell: 'cell',
  listbox: 'list box',
  menubar: 'menu bar',
  menuitem: 'menu item',
  menuitemcheckbox: 'menu item, tick box',
  menuitemradio: 'menu item, radio button',
  radio: 'radio button',
  spinbutton: 'spin button',
  treeitem: 'tree item',
};

const clean = (text: string | null | undefined) => (text ?? '').replace(/\s+/g, ' ').trim();
/** The text without what is hidden from screen readers. */
function textOf(element: Element): string {
  const copy = element.cloneNode(true) as Element;
  for (const each of copy.querySelectorAll('[aria-hidden="true"], [hidden], ul, input')) each.remove();
  return clean(copy.textContent);
}

export function nameOf(element: Element): string {
  const by = element.getAttribute('aria-labelledby');
  if (by) {
    const text = by.split(/\s+/).map((id) => document.getElementById(id)).map((each) => each && (each.getAttribute('aria-label') || textOf(each))).filter(Boolean).join(' ');
    if (text) return text;
  }
  const own = element.getAttribute('aria-label');
  if (own) return own;
  const labels = (element as HTMLInputElement).labels;
  if (labels?.length) return clean([...labels].map(textOf).join(' '));
  // What holds other things is not named by all that is in it.
  const isBox = /^(?:dialog|alertdialog|menu|menubar|listbox|tree|grid|group|radiogroup|region|toolbar|tablist)$/.test(element.getAttribute('role') ?? '');
  return isBox ? '' : textOf(element) || (element.getAttribute('placeholder') ?? '');
}

export function roleOf(element: Element): string {
  const role = element.getAttribute('role');
  return role ? (WORDS[role] ?? role) : (ROLES[element.localName] ?? '');
}

export function statesOf(element: Element): string[] {
  const has = (name: string) => element.getAttribute(name);
  const states: string[] = [];
  const either = (name: string, yes: string, no?: string) => {
    if (has(name) === 'true') states.push(yes);
    else if (no && has(name) === 'false') states.push(no);
  };
  const value = has('aria-valuetext') ?? has('aria-valuenow') ?? (element.localName === 'input' ? (element as HTMLInputElement).value : '');
  if (value) states.push(value);
  // The button of a list says what is chosen in it.
  if (has('role') === 'combobox' && element.localName !== 'input') states.push(textOf(element));
  if (has('aria-checked') === 'mixed') states.push('partly ticked');
  either('aria-checked', 'ticked', 'not ticked');
  either('aria-selected', 'selected', 'not selected');
  either('aria-pressed', 'pressed', 'not pressed');
  either('aria-expanded', 'open', 'closed');
  if (has('aria-haspopup')) states.push(`opens a ${WORDS[has('aria-haspopup')!] ?? has('aria-haspopup')}`);
  if (has('aria-level')) states.push(`level ${has('aria-level')}`);
  if (has('aria-current')) states.push('this page');
  either('aria-required', 'must be filled in');
  either('aria-invalid', 'wrong');
  if (has('aria-disabled') === 'true' || (element as HTMLButtonElement).disabled) states.push('cannot be used');
  const described = has('aria-describedby')?.split(/\s+/).map((id) => clean(document.getElementById(id)?.textContent)).filter(Boolean).join(' ');
  if (described) states.push(described);
  return states.filter(Boolean);
}

/** All of it in one line, as it is read out. */
export const speak = (element: Element) => [nameOf(element), roleOf(element), ...statesOf(element)].filter(Boolean).join(', ');
