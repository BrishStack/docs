import { bx } from '@brishstack/css/merge';
import { LeafIcon } from '@brishstack/icons/jsx';
import { For, Show, signal } from '@brishstack/js';
import { PinInput } from '@brishstack/primitives/pin-input';
import { useRouter, type ViewProps } from '@brishstack/router';
import { Language } from '../frame.tsx';
import { button, card, Field, field, quiet, strong, Wrong } from '../look.tsx';
import { type Problem, Refused, type Role, sendCode, signIn } from '../server.ts';
import { setMe } from '../session.ts';
import { t } from '../words.ts';

/** In your app these are not here. */
const examples: [string, Role][] = [
  ['nadia', 'owner'],
  ['jonas', 'manager'],
  ['tomas', 'books'],
  ['mei', 'packer'],
];
const problemOf = (error: unknown): Problem => (error instanceof Refused ? error.problem : 'offline');

export function SignIn(props: ViewProps<'/sign-in', unknown, { next: string }>) {
  const router = useRouter();
  const [email, setEmail] = signal('');
  const [password, setPassword] = signal('');
  const [step, setStep] = signal<'password' | 'code'>('password');
  const [code, setCode] = signal('');
  const [problem, setProblem] = signal<Problem | undefined>(undefined);
  const [busy, setBusy] = signal(false);
  let form!: HTMLFormElement;
  const toFirst = () => queueMicrotask(() => form.querySelector('input')?.focus());

  /** Runs one step. Two presses count once. */
  const ask = async (work: () => Promise<void>) => {
    if (busy()) return;
    setBusy(true);
    setProblem(undefined);
    try {
      await work();
    } catch (error) {
      setProblem(problemOf(error));
      setCode('');
      toFirst();
    } finally {
      setBusy(false);
    }
  };
  const first = () =>
    ask(async () => {
      await signIn(email(), password());
      setStep('code');
      toFirst();
    });
  const second = () =>
    ask(async () => {
      setMe(await sendCode(code()));
      router.visit(props.search.next, { replace: true });
    });

  return (
    <main class="grid flex-1 content-center justify-items-center gap-6 bg-band px-4 py-10 text-white">
      <p class="flex items-center gap-2 text-2xl font-semibold">
        <LeafIcon class="text-spice" /> <bdi>Leaf & Co</bdi>
      </p>
      <form
        ref={form}
        novalidate
        class={`${card} grid w-full max-w-sm gap-5 p-6 text-ink`}
        onSubmit={(event) => {
          event.preventDefault();
          void (step() === 'password' ? first() : second());
        }}
      >
        <Show
          when={step() === 'password'}
          fallback={
            <>
              <h1 class="text-2xl font-semibold">{t().codeTitle}</h1>
              <p id="code-why" class="text-quiet">
                {t().codeSent(email())}
              </p>
              {/* A code reads from left to right in every language. */}
              <PinInput.Root
                dir="ltr"
                length={4}
                value={code()}
                onValueChange={setCode}
                onComplete={() => void second()}
                aria-label={t().codeTitle}
                aria-describedby="code-why"
                class="flex justify-center gap-3"
              >
                <For each={[0, 1, 2, 3]}>
                  {(at) => <PinInput.Input index={at} aria-label={t().digit(at + 1)} class={bx(field, 'size-14 p-0 text-center text-2xl')} />}
                </For>
              </PinInput.Root>
              <p role="alert">
                <Wrong problem={problem()} />
              </p>
              <button
                type="button"
                class={button}
                onClick={() => {
                  setProblem(undefined);
                  setStep('password');
                  toFirst();
                }}
              >
                {t().back}
              </button>
            </>
          }
        >
          <h1 class="text-2xl font-semibold">{t().signIn}</h1>
          <p class="text-quiet">{t().signInWhy}</p>
          <Field
            label={t().email}
            name="email"
            type="email"
            dir="ltr"
            autocomplete="username"
            value={email()}
            onInput={(event) => setEmail(event.currentTarget.value)}
          />
          <Field
            label={t().password}
            name="password"
            type="password"
            dir="ltr"
            autocomplete="current-password"
            value={password()}
            onInput={(event) => setPassword(event.currentTarget.value)}
          />
          <p role="alert">
            <Wrong problem={problem()} />
          </p>
          <button type="submit" class={strong} aria-disabled={busy() ? 'true' : undefined}>
            {t().next}
          </button>
          <div class="grid gap-3 border-t border-line pt-4">
            <p class={quiet}>
              {t().tryPassword} {t().tryAs}
            </p>
            <div class="flex flex-wrap gap-2">
              <For each={examples}>
                {([name, role]) => (
                  <button
                    type="button"
                    class={bx(button, 'min-h-9 px-4 text-sm')}
                    onClick={() => {
                      setEmail(`${name}@leaf.example`);
                      setPassword('tea');
                    }}
                  >
                    {t().roles[role]}
                  </button>
                )}
              </For>
            </div>
          </div>
        </Show>
      </form>
      <Language />
    </main>
  );
}
