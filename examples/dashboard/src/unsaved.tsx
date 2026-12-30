import { onCleanup, signal } from '@brishstack/js';
import { useRouter } from '@brishstack/router';
import { ConfirmDialog } from '@brishstack/ui/confirm-dialog';

/** Asks before people leave a page with something that is not saved. */
export function Unsaved(props: { when: boolean }) {
  const [answer, setAnswer] = signal<((leave: boolean) => void) | undefined>(undefined);
  const say = (leave: boolean) => {
    answer()?.(leave);
    setAnswer(undefined);
  };
  onCleanup(
    useRouter().block(
      () => props.when,
      () => new Promise<boolean>((done) => setAnswer(() => done)),
    ),
  );
  return (
    <ConfirmDialog
      title="Leave without saving?"
      description="What you changed here is lost."
      action="Leave"
      open={Boolean(answer())}
      onOpenChange={(open) => !open && say(false)}
      onConfirm={() => say(true)}
      labels={{ cancel: 'Stay' }}
    />
  );
}
