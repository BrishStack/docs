import { For, signal } from '@brishstack/js';

const colours = [['Ink', 'var(--color-ink)', 'var(--color-canvas)'], ['Cobalt', 'oklch(53% .189 257)', '#fff'], ['Leaf', 'oklch(53% .167 145)', '#fff'], ['Orchid', 'oklch(53% .224 338)', '#fff']] as const;
export default () => {
  const [colour, setColour] = signal(1);
  const [round, setRound] = signal(10);
  return (
    <div class="w-full grid gap-6 p-6 sm:p-8" style={`--color-primary:${colours[colour()]![1]};--color-on-primary:${colours[colour()]![2]};--color-ring:${colours[colour()]![1]};--radius-control:${round()}px;--radius-corner:${round()}px;--radius-panel:${round() * 1.4}px`}>
      <div class="card grid gap-4 p-5">
        <div class="flex items-center justify-between"><p class="text-lg font-semibold">Darjeeling, first harvest</p><span class="badge">In stock</span></div>
        <label class="grid gap-1.5 text-sm font-semibold">Grams<input class="input font-normal" value="250" inputmode="numeric" /></label>
        <div class="flex flex-wrap gap-2"><button type="button" class="btn btn-primary">Add to basket</button><button type="button" class="btn btn-outline">Save for later</button></div>
      </div>
      <div class="flex flex-wrap items-center gap-x-8 gap-y-3 text-base">
        <div class="flex gap-1" role="group" aria-label="Main colour"><For each={colours}>{([name, value], i) => <button type="button" aria-label={name} aria-pressed={String(colour() === i())} onClick={() => setColour(i())} class="size-8 rounded-full border-4 border-canvas aria-pressed:outline-2 aria-pressed:outline-ink cursor-pointer" style={`background:${value}`} />}</For></div>
        <label class="flex items-center gap-3">Corners<input type="range" min="0" max="20" value={round()} onInput={(e) => setRound(Number((e.currentTarget as HTMLInputElement).value))} class="w-36 accent-ink" /></label>
      </div>
    </div>
  );
};
