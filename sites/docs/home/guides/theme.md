# One theme for everything

Your colours, corners and font stand in one stylesheet. Classes from `css`, components from `ui` and icons all read them. So you change them once.

```tsx live height=330
import { LeafIcon } from '@brishstack/icons/jsx';
import { signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { Switch } from '@brishstack/ui/switch';
import { ThemeScope } from '@brishstack/ui/theme-scope';

export default () => {
  const [dark, setDark] = signal(false);
  return (
    <div class="grid w-full max-w-sm gap-4">
      <label class="flex items-center justify-between gap-3">
        Dark
        <Switch checked={dark()} onCheckedChange={setDark} />
      </label>
      <ThemeScope class={`rounded-panel ${dark() ? 'dark' : 'light'}`}>
        <div class="card bg-surface p-5 text-ink">
          <h2 class="flex items-center gap-2 text-lg font-semibold">
            <LeafIcon class="text-success-text" /> Sylhet green
          </h2>
          <p class="my-3 text-quiet">Picked in spring. 40 bags left.</p>
          <Button variant="primary">Put into the basket</Button>
        </div>
      </ThemeScope>
    </div>
  );
};
```

The card is made with classes, the button comes from `ui`, and the leaf from `icons`. None of them knows about the switch.

## Set it up

```css src/app.css
@import "@brishstack/css";
@import "@brishstack/ui/theme.css";

@theme {
  --radius-control: 0.375rem;
  --font-title: Georgia, serif;
}
```

The order matters: what comes later wins. Without `ui`, leave out the second line.

For colours, do not write the values by hand. The [theme builder](https://ui.brishstack.com/builder/) shows a whole screen in your colours, sees to it that text stays readable, and gives you the lines to paste here.

## Use the names, not the colours

| Instead of | Write | Because it |
| --- | --- | --- |
| `bg-white` | `bg-surface` | is dark in the dark theme |
| `text-black` | `text-ink` | stays readable on it |
| `border-ash-200` | `border-line` | fits both |
| `bg-leaf-600` | `bg-primary text-on-primary` | follows your own colour |

With these names you hardly ever need `dark:`. [All of them](https://css.brishstack.com/docs/themes#the-colours)

Icons take the colour of the text around them, so they need nothing.

## Light and dark

By itself, the page follows the device. `class="dark"` or `class="light"` on `<html>` decides instead. To let people choose, and to remember it:

```ts src/theme.ts
export type Theme = 'light' | 'dark' | 'device';

export function setTheme(theme: Theme) {
  const { classList } = document.documentElement;
  classList.remove('light', 'dark');
  if (theme !== 'device') classList.add(theme);
  try {
    localStorage.setItem('theme', theme);
  } catch {
    // Some browsers refuse to save. Then the choice lasts until the page is closed.
  }
}
```

And in `index.html`, before anything else in the `<head>`:

```html index.html
<script>
  try {
    const theme = localStorage.getItem('theme');
    if (theme === 'light' || theme === 'dark') document.documentElement.classList.add(theme);
  } catch {}
</script>
```

This one must stand in the page itself. In a file of its own it comes too late, and a dark page flashes white first.

If you use `dark:` in your own classes, let it follow the class too. [How](https://css.brishstack.com/docs/themes#dark)

## Two themes on one page

`ThemeScope`, as in the example, gives a part of the page another theme. Menus and dialogs that open from there keep it. [More about it](https://ui.brishstack.com/docs/theming#one-part-of-the-page)
