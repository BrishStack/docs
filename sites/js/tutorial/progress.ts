/** How far a reader is. It stays in this browser, and goes nowhere else. */
export interface Progress {
  /** `seen`: the answer was shown, and not written. */
  steps: { [step: number]: 'done' | 'seen' };
  /** What was written in a step. */
  code: { [step: number]: string };
}
const NAME = 'tutorial';
export const COUNT = 12;

/** Shared by the start page and the editor, which are two scripts. */
const shared = globalThis as { tutorialProgress?: Progress };
export function progress(): Progress {
  if (shared.tutorialProgress) return shared.tutorialProgress;
  let kept: Partial<Progress> | null = null;
  try {
    kept = JSON.parse(localStorage.getItem(NAME)!);
  } catch {}
  return (shared.tutorialProgress = { steps: kept?.steps ?? {}, code: kept?.code ?? {} });
}

export function save(): void {
  try {
    localStorage.setItem(NAME, JSON.stringify(progress()));
  } catch {}
  show();
}

export function forget(): void {
  shared.tutorialProgress = { steps: {}, code: {} };
  save();
}

/** The steps that were not done by the reader's own hand. */
export const left = () => Array.from({ length: COUNT }, (_, i) => i + 1).filter((step) => progress().steps[step] !== 'done');

/** Marks the steps at the top of the page. */
export function show(): void {
  const { steps } = progress();
  for (const link of document.querySelectorAll<HTMLElement>('.tut-bar [data-step]')) {
    const step = Number(link.dataset.step);
    const state = steps[step];
    link.dataset.state = state ?? '';
    link.firstElementChild!.textContent = state === 'done' ? '✓' : String(step);
    link.title = link.lastElementChild!.textContent = link.title.replace(/ \((done|seen)\)$/, '') + (state ? ` (${state})` : '');
  }
  const done = document.querySelector('.tut-bar [data-done]');
  if (done) done.textContent = `${COUNT - left().length} done`;
}
