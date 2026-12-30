import { createRoot, effect } from '@brishstack/js';
import { store } from '@brishstack/store';
import { persist } from '@brishstack/store/persist';

export type Mode = 'system' | 'light' | 'dark';
export const colours = ['black', 'jade', 'cobalt', 'plum', 'clay'] as const;

const [look, setLook] = store({ mode: 'system' as Mode, colour: 'black', css: '' });
export { look };

const system = matchMedia('(prefers-color-scheme: dark)');
export const isDark = () => (look.mode === 'system' ? system.matches : look.mode === 'dark');
export const setMode = (mode: Mode) => setLook('mode', mode);

/** The part that works out a theme is only fetched when someone chooses a colour. Its CSS is kept for the next visit. */
export async function setColour(colour: string): Promise<void> {
  const { createTheme } = await import('@brishstack/ui/theme');
  setLook({ colour, css: colour === 'black' ? '' : createTheme({ color: colour, selector: ':root' }).css });
}

createRoot(() => {
  persist(look, setLook, { key: 'leaf-look', storage: () => localStorage });
  const style = document.head.appendChild(document.createElement('style'));
  effect(() => {
    document.documentElement.classList.toggle('dark', look.mode === 'dark');
    document.documentElement.classList.toggle('light', look.mode === 'light');
    style.textContent = look.css;
  });
});
