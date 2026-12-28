import { For, signal } from '@brishstack/js';
import { Calendar, type CalendarDate, today } from '@brishstack/primitives/calendar';
import { DirectionProvider } from '@brishstack/primitives/direction';

const languages = [
  { name: 'English', lang: 'en', locale: 'en-GB', dir: 'ltr', calendar: 'gregory', before: 'Previous month', after: 'Next month' },
  { name: 'العربية', lang: 'ar', locale: 'ar-EG', dir: 'rtl', calendar: 'gregory', before: 'الشهر السابق', after: 'الشهر التالي' },
  { name: 'বাংলা', lang: 'bn', locale: 'bn-BD-u-nu-beng', dir: 'ltr', calendar: 'bangla-bd', before: 'আগের মাস', after: 'পরের মাস' },
  { name: 'فارسی', lang: 'fa', locale: 'fa-IR', dir: 'rtl', calendar: 'persian', before: 'ماه قبل', after: 'ماه بعد' },
] as const;
const step = 'grid size-10 cursor-pointer place-items-center rounded-row text-2xl hover:bg-soft rtl:-scale-x-100';
const grid = 'mt-2 w-full text-base [&_th]:size-10 [&_th]:font-normal [&_th]:text-quiet [&_button]:size-10 [&_button]:cursor-pointer [&_button]:rounded-row [&_button:hover]:bg-soft [&_[data-outside]]:text-quiet [&_[data-selected]]:bg-(--brand) [&_[data-selected]]:text-white';

export default () => {
  const [day, setDay] = signal<CalendarDate>(today());
  const [at, setAt] = signal(1);
  return (
    <div class="grid w-full justify-items-center gap-5 p-5 sm:p-7">
      <div class="flex flex-wrap justify-center gap-1.5" role="group" aria-label="Language">
        <For each={languages}>{({ name, lang }, i) => <button type="button" lang={lang} aria-pressed={String(at() === i())} onClick={() => setAt(i())} class="min-h-10 cursor-pointer rounded-control px-4 text-base aria-pressed:bg-soft aria-pressed:font-semibold">{name}</button>}</For>
      </div>
      <For each={[languages[at()]!]}>
        {(each) => (
          <DirectionProvider dir={each.dir} locale={each.locale} lang={each.lang}>
            <Calendar.Root value={day()} onValueChange={setDay} calendar={each.calendar} class="rounded-panel border border-line bg-surface p-4">
              <div class="flex items-center justify-between">
                <Calendar.Previous aria-label={each.before} class={step}>‹</Calendar.Previous>
                <Calendar.Heading class="text-lg font-semibold" />
                <Calendar.Next aria-label={each.after} class={step}>›</Calendar.Next>
              </div>
              <Calendar.Grid class={grid} />
            </Calendar.Root>
          </DirectionProvider>
        )}
      </For>
    </div>
  );
};
