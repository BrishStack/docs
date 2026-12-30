import { ChevronDownIcon, CloseIcon, LeafIcon } from '@brishstack/icons/jsx';
import { type Renderable, Show } from '@brishstack/js';
import { DirectionProvider } from '@brishstack/primitives/direction';
import { DropdownMenu } from '@brishstack/primitives/dropdown-menu';
import { Toast } from '@brishstack/primitives/toast';
import { Link, Outlet, useRouter } from '@brishstack/router';
import { card, Face, floating, round, row } from './look.tsx';
import { can, me } from './session.ts';
import { toaster } from './toaster.ts';
import { speakOther, t } from './words.ts';

/** In the docs there is a page to go back to. */
const inDocs = import.meta.env.BASE_URL.startsWith('/examples/');
const onBand = 'outline-none focus-visible:outline-2 focus-visible:outline-spice';

export function Language() {
  const router = useRouter();
  const change = () => {
    speakOther();
    // The title in the tab follows. What was typed stays.
    router.reload();
  };
  return (
  <button
    type="button"
    lang={t().lang === 'en' ? 'ar' : 'en'}
    class={`min-h-10 cursor-pointer rounded-full px-4 font-medium hover:underline ${onBand}`}
    onClick={change}
  >
    {t().other}
  </button>
  );
}

/** Around every page: the direction and the language, also for what opens over the page. */
export const Page = () => (
  <DirectionProvider dir={t().dir} locale={t().lang} class="flex min-h-dvh flex-col">
    <Show when={inDocs}>
      <p class="bg-spice px-4 py-2 text-center text-sm text-plum-950">
        <a href="/examples/" class="underline">
          {t().docs}
        </a>
      </p>
    </Show>
    <Outlet />
    <Toast.Viewport toaster={toaster} label={t().messages} class="fixed end-4 top-4 z-40 grid w-[min(24rem,calc(100%-2rem))] gap-2">
      {(toast) => (
        <Toast.Root toast={toast} class={`${card} shadow-lg`}>
          <div class="flex items-start gap-3 p-4">
            <div class="grid min-w-0 flex-1 gap-1">
              <Toast.Title class="font-semibold">{toast.title}</Toast.Title>
              <Show when={toast.description}>
                <Toast.Description class="text-quiet">{toast.description}</Toast.Description>
              </Show>
            </div>
            <Toast.Close aria-label={t().dismiss} class={`${round} -my-2 -me-2`}>
              <CloseIcon />
            </Toast.Close>
          </div>
        </Toast.Root>
      )}
    </Toast.Viewport>
  </DirectionProvider>
);

const Tab = (props: { to: '/people' | '/rights' | '/me'; children: Renderable }) => (
  <Link
    to={props.to}
    class={`flex min-h-12 items-center border-b-4 border-transparent px-3 whitespace-nowrap hover:border-white/40 data-active:border-spice data-active:font-semibold sm:px-4 ${onBand} focus-visible:-outline-offset-2`}
  >
    {props.children}
  </Link>
);

/** For people who are signed in. */
export function Frame() {
  const router = useRouter();
  return (
    <>
      <header class="bg-band text-white">
        <div class="mx-auto flex w-full max-w-5xl flex-wrap items-center gap-x-4 px-4 pt-3">
          <p class="me-auto flex min-h-10 items-center gap-2 text-lg font-semibold">
            <LeafIcon class="text-spice" /> <bdi>Leaf & Co</bdi>
            <span class="font-normal text-white/80 max-sm:hidden">{t().staff}</span>
          </p>
          <Language />
          <Show when={me()}>
            {(me) => (
              <DropdownMenu.Root placement="bottom-end" offset={6}>
                <DropdownMenu.Trigger class={`flex min-h-10 cursor-pointer items-center gap-2 rounded-full ${onBand}`}>
                  <Face who={me()} class="size-9" />
                  <span class="max-w-32 truncate max-sm:sr-only">{me().name}</span>
                  <ChevronDownIcon />
                </DropdownMenu.Trigger>
                <DropdownMenu.Content class={`${floating} min-w-48 p-1`}>
                  <DropdownMenu.Label class="px-3 py-2 text-sm text-quiet">
                    <bdi>{me().name}</bdi>, {t().roles[me().role]}
                  </DropdownMenu.Label>
                  <DropdownMenu.Item class={row} onSelect={() => router.go('/me')}>
                    {t().myPage}
                  </DropdownMenu.Item>
                  <DropdownMenu.Item class={row} onSelect={() => router.go('/sign-in')}>
                    {t().signOut}
                  </DropdownMenu.Item>
                </DropdownMenu.Content>
              </DropdownMenu.Root>
            )}
          </Show>
          <nav aria-label={t().menu} class="-mx-1 flex w-full overflow-x-auto">
            <Show when={can('people.see')}>
              <Tab to="/people">{t().people}</Tab>
              <Tab to="/rights">{t().rights}</Tab>
            </Show>
            <Tab to="/me">{t().myPage}</Tab>
          </nav>
        </div>
      </header>
      <main class="mx-auto grid w-full max-w-5xl flex-1 content-start gap-6 px-4 py-8">
        <Outlet />
      </main>
    </>
  );
}
