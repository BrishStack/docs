// Runs in the locked frame: it has an origin of its own, so it reaches neither the page nor what the browser keeps for it.
import { startRuntime } from '@brishstack/css/runtime';
import { render } from '@brishstack/web';
import { libs } from 'virtual:libs';
import theme from 'virtual:theme';

const tell = (message: object) => parent.postMessage({ playground: true, ...message }, '*');
const fail = (error: unknown) => tell({ error: (error instanceof Error && error.message) || String(error) || 'Something was thrown without a message' });
addEventListener('error', (event) => fail(event.error ?? event.message));
addEventListener('unhandledrejection', (event) => fail(event.reason));

// The packages are in this script already. Each gets a small module, so that the code can import it by its name.
const module = (code: string) => URL.createObjectURL(new Blob([code], { type: 'text/javascript' }));
Object.assign(globalThis, { __libs: libs });
const map = document.createElement('script');
map.type = 'importmap';
map.textContent = JSON.stringify({
  imports: Object.fromEntries(
    Object.entries(libs).map(([name, lib]) => {
      const names = Object.keys(lib as object).filter((key) => key !== 'default');
      return [name, module(`const m = __libs[${JSON.stringify(name)}];\n${names.map((key) => `export const ${key} = m.${key};`).join('\n')}`)];
    }),
  ),
});
document.head.append(map);
startRuntime({ css: `@import "@brishstack/css";\n${theme}`, darkMode: 'class' });

addEventListener('message', async ({ data, source }) => {
  if (source !== parent) return;
  if (data.mode) {
    document.documentElement.className = data.mode;
  }
  if (Array.isArray(data.cssPatch)) {
    const app = document.getElementById('app');
    if (!app) {
      tell({ cssPatchFailed: true });
      return;
    }
    const candidates = Array.from(app.querySelectorAll('*'));
    let matchedAll = true;
    for (const { attr, prev, next } of data.cssPatch as { attr: 'class' | 'style'; prev: string; next: string }[]) {
      const target = candidates.find((el) => (el.getAttribute(attr) ?? '').trim() === prev.trim());
      if (!target) {
        matchedAll = false;
        break;
      }
      if (next) target.setAttribute(attr, next);
      else target.removeAttribute(attr);
    }
    tell(matchedAll ? { cssPatched: true } : { cssPatchFailed: true });
    return;
  }
  if (!data.code) return;
  try {
    const { default: Example } = await import(module(data.code));
    if (typeof Example !== 'function') throw new Error('Export what to show: export default () => <p>Hello</p>');
    render(() => Example({}), document.getElementById('app') as HTMLElement);
    tell({ shown: true });
  } catch (error) {
    fail(error);
  }
});
tell({ ready: true });
