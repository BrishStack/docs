import { onCleanup, signal } from '@brishstack/js';
import { useRouter } from '@brishstack/router';
import { Ask } from './look.tsx';
import { t } from './words.ts';

/** Asks before people leave a page with something that is not saved. */
export function Unsaved(props: { when: boolean }) {
  const [answer, setAnswer] = signal<((leave: boolean) => void) | undefined>(undefined);
  onCleanup(
    useRouter().block(
      () => props.when,
      () => new Promise<boolean>((done) => setAnswer(() => done)),
    ),
  );
  return (
    <Ask
      open={Boolean(answer())}
      title={t().leaveAsk}
      why={t().leaveWhy}
      yes={t().leave}
      no={t().stay}
      onAnswer={(leave) => {
        answer()?.(leave);
        setAnswer(undefined);
      }}
    />
  );
}
