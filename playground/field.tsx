import { For, type Renderable } from '@brishstack/js';

// Each kind of word, with its colour from the BrishStack code theme. The first that fits wins.
const KINDS: [look: string, words: RegExp][] = [
  ['italic text-(--code-cloud)', /\/\/[^\n]*|\/\*[\s\S]*?\*\//],
  ['text-(--code-sea)', /'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|`(?:\\.|[^`\\])*`/],
  // The name of a tag, and of a type where one can stand.
  ['text-(--code-river)', /(?<=<\/|(?<![\w)\]])<)[A-Za-z][\w.]*|(?<=(?:[:<|&]|\b(?:type|interface|as|new|extends))\s*)(?:[A-Z]\w*|(?:string|number|boolean|void|unknown|any|never)\b)/],
  ['text-(--code-mist)', /(?<=\s)[A-Za-z][\w:-]*(?==["'{])/],
  ['text-(--code-dusk)', /\b(?:true|false|null|undefined|\d[\w.]*)\b/],
  [
    'text-(--code-rain)',
    /\b(?:import|export|from|default|const|let|return|if|else|for|of|in|new|async|await|function|type|interface|as|typeof|class|extends|throw|try|catch)\b/,
  ],
  ['text-(--code-dusk)', /[\w$]+(?=\s*(?:<[\w\s[\]|,]*>)?\()/],
  ['text-(--code-mark)', /[{}()[\]<>=;,.:?&|!+*/-]+/],
];
const words = new RegExp(KINDS.map(([, { source }]) => `(${source})`).join('|'), 'g');
/** The code in pieces, each with its colour. Only a guess: the compiler decides what is right. */
function pieces(code: string): { text: string; look: string }[] {
  const all: { text: string; look: string }[] = [];
  let end = 0;
  for (const match of code.matchAll(words)) {
    if (match.index > end) all.push({ text: code.slice(end, match.index), look: '' });
    all.push({ text: match[0], look: KINDS[match.slice(1).findIndex((group) => group !== undefined)]?.[0] ?? '' });
    end = match.index + match[0].length;
  }
  all.push({ text: `${code.slice(end)}\n`, look: '' });
  return all;
}

/**
 * A real text field, so typing, undo, selecting and input methods are the browser's own. Its coloured copy lies on top,
 * where a selection does not cover the words.
 */
export function CodeField(props: { value: string; wrong?: number | undefined; onChange: (code: string) => void; describedBy: string; ref: (el: HTMLTextAreaElement) => void }): Renderable {
  const lines = () => props.value.split('\n').map((_, i) => i + 1);
  let leaving = false;
  const key = (event: KeyboardEvent) => {
    const field = event.currentTarget as HTMLTextAreaElement;
    const put = (text: string) => {
      event.preventDefault();
      document.execCommand('insertText', false, text);
    };
    if (event.key === 'Escape') leaving = true;
    else if (event.key === 'Tab' && !event.shiftKey && !leaving) put('  ');
    else if (event.key === 'Enter' && !event.isComposing && !event.metaKey && !event.ctrlKey) {
      const before = field.value.slice(0, field.selectionStart);
      const line = before.slice(before.lastIndexOf('\n') + 1);
      put(`\n${/^\s*/.exec(line)?.[0]}${/[{([>]$/.test(line) && !/<\/[\w.]+>$|\/>$/.test(line) ? '  ' : ''}`);
    }
    if (event.key !== 'Escape') leaving = false;
  };
  return (
    <div lang="en" class="h-full overflow-auto bg-surface font-mono text-[.8125rem]/6 max-sm:text-base/7">
      <div class="grid min-h-full w-max min-w-full grid-cols-[auto_1fr]">
        <div aria-hidden="true" class="sticky start-0 z-1 select-none bg-surface py-4 ps-4 pe-4 text-end text-quiet tabular-nums">
          <For each={lines()}>{(line) => <div class={props.wrong === line ? 'font-bold text-danger-text' : ''}>{line}</div>}</For>
        </div>
        <div class="relative py-4 pe-6">
          <pre aria-hidden="true" class="pointer-events-none relative z-1 font-[inherit]">
            <For each={pieces(props.value)}>{({ text, look }) => <span class={look}>{text}</span>}</For>
          </pre>
          <textarea
            ref={props.ref}
            aria-label="Code"
            aria-describedby={props.describedBy}
            spellcheck="false"
            autocapitalize="off"
            autocomplete="off"
            wrap="off"
            value={props.value}
            onInput={(event) => props.onChange((event.currentTarget as HTMLTextAreaElement).value)}
            onKeyDown={key}
            class="absolute inset-0 size-full resize-none overflow-hidden bg-transparent py-4 text-transparent caret-ink outline-none selection:bg-[light-dark(#b4d5fe,#264f78)]"
          />
        </div>
      </div>
    </div>
  );
}
