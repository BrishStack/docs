import { For, signal } from '@brishstack/js';
import { createIcon } from '@brishstack/icons';
import { bookmark, calendar, inbox, messageCircle, trash, umbrella } from '@brishstack/icons/set';

const shown = { umbrella, calendar, bookmark, trash, inbox, 'message-circle': messageCircle };
const lines = Array.from({ length: 25 }, (_, at) => at);
export default () => {
  const [name, setName] = signal<keyof typeof shown>('calendar');
  const [fill, setFill] = signal(false);
  return (
    <div class="grid w-full gap-5 p-5 sm:grid-cols-[1fr_auto] sm:p-8">
      <div class="relative mx-auto aspect-square w-full max-w-sm">
        <svg viewBox="0 0 24 24" class="absolute inset-0 size-full" aria-hidden="true" fill="none">
          <g stroke="var(--color-line)" stroke-width=".03"><For each={lines}>{(at) => <path d={`M${at} 0V24M0 ${at}H24`} />}</For></g>
          <g stroke="var(--brand)" stroke-width=".06" stroke-dasharray=".3 .3"><path d="M2 2H22V22H2Z" /><path d="M12 0V24M0 12H24" /></g>
        </svg>
        <div class="relative [&_svg]:size-full">{createIcon(shown[name()], { variant: fill() ? 'fill' : 'stroke' })}</div>
      </div>
      <div class="flex gap-2 max-sm:flex-wrap sm:flex-col" role="group" aria-label="Icon on the grid">
        <For each={Object.keys(shown) as (keyof typeof shown)[]}>{(each) => <button type="button" aria-label={each} aria-pressed={String(name() === each)} onClick={() => setName(each)} class="grid size-11 cursor-pointer place-items-center rounded-row border border-line text-2xl aria-pressed:border-ink aria-pressed:bg-soft">{createIcon(shown[each])}</button>}</For>
        <button type="button" class="btn btn-outline min-h-11 px-3" aria-pressed={String(fill())} onClick={() => setFill(!fill())}>Fill</button>
      </div>
    </div>
  );
};
