// From the guide, by `make.mjs`.
import { NavigationMenu } from '@brishstack/primitives/navigation-menu';

export default () => (
  <NavigationMenu.Root aria-label="Tea house">
    <NavigationMenu.List class="flex items-center gap-4">
      <NavigationMenu.Item value="shop" class="relative">
        <NavigationMenu.Trigger class="btn">Shop</NavigationMenu.Trigger>
        <NavigationMenu.Content class="card absolute start-0 top-full z-10 w-max gap-2 p-4">
          <NavigationMenu.Link href="#black">Black tea</NavigationMenu.Link>
          <NavigationMenu.Link href="#green">Green tea</NavigationMenu.Link>
        </NavigationMenu.Content>
      </NavigationMenu.Item>
      <NavigationMenu.Item>
        <NavigationMenu.Link
          href="#journal"
          active
          class="aria-[current=page]:font-semibold"
        >
          Journal
        </NavigationMenu.Link>
      </NavigationMenu.Item>
    </NavigationMenu.List>
  </NavigationMenu.Root>
);
