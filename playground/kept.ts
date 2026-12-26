// What this browser keeps between two visits. It may refuse to: then nothing is kept.
const PREFIX = 'playground-';

export function read(name: string): string | null {
  try {
    return localStorage.getItem(PREFIX + name);
  } catch {
    return null;
  }
}

/** Without a value, forgets it. */
export function keep(name: string, value?: string): void {
  try {
    if (value === undefined) localStorage.removeItem(PREFIX + name);
    else localStorage.setItem(PREFIX + name, value);
  } catch {}
}
