// Runs the code: compiles it, and shows it in a frame that is locked and new each time.
import { names } from 'virtual:names';
import { keep, read } from './kept.js';

export interface Problem {
  text: string;
  line?: number;
}
interface Told {
  /** The new result shows. */
  shown(): void;
  failed(problem: Problem): void;
  /** Any other message of the frame that shows. */
  said?(data: { [name: string]: unknown }): void;
}

const RUNS = 'runs';
/** The code ran the last time and never came to an end: it would freeze the page again. */
export const wasStuck = read(RUNS) !== null;

const page = (script: string, mode: string) => `<!doctype html>
<html lang="en" class="${mode}">
<meta name="viewport" content="width=device-width">
<style>
html { color-scheme: light }
html.dark { color-scheme: dark }
body { margin: 0; font-family: system-ui, sans-serif; background: var(--color-canvas); color: var(--color-ink) }
/* As the examples of the guides stand. */
#app { display: flex; flex-wrap: wrap; align-content: center; align-items: center; justify-content: center; gap: .75rem; box-sizing: border-box; min-height: 100vh; padding: 1.625rem }
/* In a layer, so that the classes of the code win. */
@layer first { #app > * { min-width: 0; max-width: 100% } }
</style>
<div id="app"></div>
<script>${script.replaceAll('</script', '<\\/script')}</script>
</html>`;

/** What is wrong with the code, in the words of the compiler without its places. */
function problemOf(error: unknown): Problem {
  const { message, loc } = error as Error & { loc?: { line: number } };
  const [first = ''] = message.split('\n');
  const text = first.replace(/^playground\.tsx: /, '').replace(/ \(\d+:\d+\)$/, '');
  return loc ? { text, line: loc.line } : { text };
}

function checkImports(code: string, compiled: string): void {
  for (const [, from, plain] of compiled.matchAll(/^(?:(?:import|export)\b[\w$\s{},*]*?\bfrom\s*|import\s*(?=['"]))(?:['"]([^'"]+)['"])/gm)) {
    const name = from ?? plain ?? '';
    if (names.includes(name)) continue;
    const line = code.split('\n').findIndex((each) => each.includes(`'${name}'`) || each.includes(`"${name}"`)) + 1;
    const known = name.startsWith('@brishstack/') ? 'has no such part' : 'is not here. You can import the packages of BrishStack, such as @brishstack/ui/button';
    throw Object.assign(new Error(`"${name}" ${known}`), line && { loc: { line } });
  }
}

interface CssUpdate {
  attr: 'class' | 'style';
  prev: string;
  next: string;
}

/** Extract static class/className/style string attributes and replace them with placeholders. */
function extractStyleSkeleton(source: string): { skeleton: string; attrs: { attr: 'class' | 'style'; value: string }[] } {
  const attrs: { attr: 'class' | 'style'; value: string }[] = [];
  const skeleton = source.replace(
    /\b(className|class|style)\s*=\s*(?:"([^"]*)"|'([^']*)')/g,
    (_, rawAttr: string, dq?: string, sq?: string) => {
      const attr: 'class' | 'style' = rawAttr === 'style' ? 'style' : 'class';
      const value = dq ?? sq ?? '';
      const id = attrs.length;
      attrs.push({ attr, value });
      return `${rawAttr}="__BS_CSS_${id}__"`;
    },
  );
  return { skeleton, attrs };
}

/** Returns live CSS/style attribute updates if ONLY static class/style strings changed. */
function getCssOnlyPatch(prevSource: string, nextSource: string): CssUpdate[] | null {
  const prev = extractStyleSkeleton(prevSource);
  const next = extractStyleSkeleton(nextSource);
  if (prev.skeleton !== next.skeleton || prev.attrs.length !== next.attrs.length) return null;
  const updates: CssUpdate[] = [];
  for (let i = 0; i < prev.attrs.length; i++) {
    if (prev.attrs[i]!.value !== next.attrs[i]!.value) {
      updates.push({ attr: next.attrs[i]!.attr, prev: prev.attrs[i]!.value, next: next.attrs[i]!.value });
    }
  }
  return updates;
}

export function createRunner(place: HTMLElement, mode: () => string, told: Told) {
  let script: Promise<string> | undefined;
  let compiler: Promise<typeof import('./compile.js')> | undefined;
  let turn = 0;
  let current: HTMLIFrameElement | undefined;
  let currentSource: string | undefined;
  let next: { frame: HTMLIFrameElement; code: string; source: string } | undefined;

  let calm: ReturnType<typeof setTimeout> | undefined;
  const ended = new AbortController();

  const drop = () => {
    clearTimeout(calm);
    next?.frame.remove();
    next = undefined;
    keep(RUNS);
  };
  addEventListener('message', ({ data, source }) => {
    if (!data?.playground || !source) return;
    if (source === current?.contentWindow) {
      if ('error' in data) told.failed({ text: data.error });
      else told.said?.(data);
    }
    if (source === current?.contentWindow && data.cssPatched) {
      keep(RUNS);
      told.shown();
      return;
    }
    if (source === current?.contentWindow && data.cssPatchFailed && currentSource !== undefined) {
      const retry = currentSource;
      currentSource = undefined;
      void api.run(retry);
      return;
    }
    if (!next || source !== next.frame.contentWindow) return;
    if (data.ready) next.frame.contentWindow?.postMessage({ code: next.code, mode: mode() }, '*');
    if (data.shown) {
      current?.remove();
      current = next.frame;
      currentSource = next.source;
      current.classList.remove('opacity-0');
      next = undefined;
      // A loop may start a little after the first result.
      calm = setTimeout(() => keep(RUNS), 1000);
      told.shown();
    }
    if ('error' in data) {
      drop();
      told.failed({ text: data.error });
    }
  }, ended);
  // Whoever leaves can leave: it was not stuck.
  addEventListener('pagehide', () => keep(RUNS), ended);

  const api = {
    mode: () => current?.contentWindow?.postMessage({ mode: mode() }, '*'),
    ask: (message: object) => current?.contentWindow?.postMessage(message, '*'),
    /** Takes the result away. */
    stop() {
      turn++;
      ended.abort();
      drop();
      current?.remove();
      current = undefined;
    },
    async run(code: string): Promise<void> {
      const mine = ++turn;
      if (current?.contentWindow && currentSource !== undefined) {
        const patch = getCssOnlyPatch(currentSource, code);
        if (patch) {
          if (patch.length === 0) {
            current.contentWindow.postMessage({ mode: mode() }, '*');
            told.shown();
            return;
          }
          currentSource = code;
          current.contentWindow.postMessage({ cssPatch: patch, mode: mode() }, '*');
          return;
        }
      }
      drop();
      try {
        script ??= fetch(new URL(import.meta.env.FRAME, import.meta.url)).then((answer) => (answer.ok ? answer.text() : Promise.reject()));
        compiler ??= import('./compile.js');
        await Promise.all([script, compiler]);
      } catch {
        script = compiler = undefined;
        if (mine === turn) told.failed({ text: 'The playground could not be loaded. Are you connected? Change the code to try again.' });
        return;
      }
      if (mine !== turn) return;
      try {
        const compiled = (await compiler).compile(code);
        checkImports(code, compiled);
        const frame = document.createElement('iframe');
        frame.title = 'Result';
        // Never `allow-same-origin`: the code could then do all that this site can.
        frame.setAttribute('sandbox', 'allow-scripts allow-forms allow-modals allow-popups');
        frame.className = 'absolute inset-0 size-full opacity-0';
        frame.srcdoc = page(await script, mode());
        next = { frame, code: compiled, source: code };
        keep(RUNS, '1');
        place.append(frame);
      } catch (error) {
        told.failed(problemOf(error));
      }
    },
  };
  return api;
}
