import {
  HomeIcon,
  LeafIcon,
  MenuIcon,
  MoonIcon,
  PackageIcon,
  SettingsIcon,
  ShoppingBagIcon,
  SunIcon,
  UsersIcon,
} from '@brishstack/icons/jsx';
import { Show, signal } from '@brishstack/js';
import { Link, Outlet } from '@brishstack/router';
import { IconButton } from '@brishstack/ui/icon-button';
import { Sheet } from '@brishstack/ui/sheet';
import { Sidebar } from '@brishstack/ui/sidebar';
import { Toaster } from '@brishstack/ui/toast';
import { live } from './live.ts';
import { isDark, setMode } from './look.ts';
import { toaster } from './toaster.ts';

/** In the docs there is a page to go back to. */
const inDocs = import.meta.env.BASE_URL.startsWith('/examples/');

/** The parts of the office, at the side of a wide window and in the menu of a phone. */
const Menu = (props: { class: string; onChoose?: () => void }) => (
  <Sidebar.Root aria-label="Office" class={props.class}>
    <Sidebar.Header>
      <LeafIcon /> Leaf & Co
    </Sidebar.Header>
    <Sidebar.Group>
      <Sidebar.Item as={Link} to="/" onClick={props.onChoose}>
        <HomeIcon /> Overview
      </Sidebar.Item>
      <Sidebar.Item as={Link} to="/orders" onClick={props.onChoose}>
        <ShoppingBagIcon /> Orders
        <Show when={live.now?.open}>
          <Sidebar.Badge>
            {live.now?.open} <span class="sr-only">open</span>
          </Sidebar.Badge>
        </Show>
      </Sidebar.Item>
      <Sidebar.Item as={Link} to="/customers" onClick={props.onChoose}>
        <UsersIcon /> Customers
      </Sidebar.Item>
      <Sidebar.Item as={Link} to="/stock" onClick={props.onChoose}>
        <PackageIcon /> Stock
        <Show when={live.now?.low}>
          <Sidebar.Badge class="text-warning-text">
            {live.now?.low} <span class="sr-only">nearly gone</span>
          </Sidebar.Badge>
        </Show>
      </Sidebar.Item>
      <Sidebar.Item as={Link} to="/settings" onClick={props.onChoose}>
        <SettingsIcon /> Settings
      </Sidebar.Item>
    </Sidebar.Group>
    <Sidebar.Footer>
      <IconButton
        variant="ghost"
        size="sm"
        label={isDark() ? 'Use light colours' : 'Use dark colours'}
        onClick={() => setMode(isDark() ? 'light' : 'dark')}
      >
        {isDark() ? <SunIcon /> : <MoonIcon />}
      </IconButton>
      <Show when={inDocs} fallback={<span class="text-quiet">A made-up shop</span>}>
        <a href="/examples/" class="text-primary-text underline">
          Back to the docs
        </a>
      </Show>
    </Sidebar.Footer>
  </Sidebar.Root>
);

/** What stands around every page. The window scrolls, so the router can bring people back to where they were. */
export function Office() {
  const [open, setOpen] = signal(false);
  return (
    <div class="min-h-dvh bg-canvas text-ink md:flex">
      <Menu class="sticky top-0 h-dvh w-56 shrink-0 rounded-none border-y-0 border-s-0 max-md:hidden" />
      <header class="sticky top-0 z-10 flex h-14 items-center gap-2 border-b border-line bg-canvas px-3 font-semibold md:hidden">
        <Sheet.Root open={open()} onOpenChange={setOpen}>
          <Sheet.Trigger as={IconButton} label="Menu" variant="ghost">
            <MenuIcon />
          </Sheet.Trigger>
          <Sheet.Content side="start" class="w-64">
            <Sheet.Title class="sr-only">Menu</Sheet.Title>
            <Menu class="h-full w-full border-0 p-0" onChoose={() => setOpen(false)} />
          </Sheet.Content>
        </Sheet.Root>
        Leaf & Co
      </header>
      <main class="mx-auto grid w-full max-w-5xl min-w-0 content-start gap-6 p-4 md:p-8">
        <Outlet />
      </main>
      <Toaster toaster={toaster} />
    </div>
  );
}
