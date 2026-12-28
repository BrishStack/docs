# Your first screen

Install, add the theme with one command, and build a small form that works.

## Install

> [!NOTE]
> The package is not on npm yet. Until its first release, these commands find nothing.

```sh tab=npm
npm install @brishstack/ui @brishstack/primitives @brishstack/icons @brishstack/css @brishstack/js @brishstack/web @brishstack/signals
```

```sh tab=pnpm
pnpm add @brishstack/ui @brishstack/primitives @brishstack/icons @brishstack/css @brishstack/js @brishstack/web @brishstack/signals
```

```sh tab=yarn
yarn add @brishstack/ui @brishstack/primitives @brishstack/icons @brishstack/css @brishstack/js @brishstack/web @brishstack/signals
```

```sh tab=bun
bun add @brishstack/ui @brishstack/primitives @brishstack/icons @brishstack/css @brishstack/js @brishstack/web @brishstack/signals
```

## Add the theme

```sh
npx bsui init
```

It finds your stylesheet, or makes one, and adds what is missing. You can also write the two lines yourself:

```css src/app.css
@import "@brishstack/css";
@import "@brishstack/ui/theme.css";
```

The classes in the components need [css](https://css.brishstack.com/docs) with its Vite plugin or its command, and your JSX needs [the compiler of js](https://js.brishstack.com/docs/compiler).

## Build a form

```tsx live height=340
import { signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { Form } from '@brishstack/ui/form';
import { FormField } from '@brishstack/ui/form-field';

export default () => {
  const [error, setError] = signal('');
  const send = (event: SubmitEvent) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget as HTMLFormElement);
    setError(data.get('name') ? '' : 'We need a name for the parcel.');
  };

  return (
    <Form.Root onSubmit={send} class="w-full max-w-sm">
      <FormField label="Name" name="name" error={error()} />
      <FormField label="Note" name="note" description="For the driver." />
      <Form.Actions>
        <Button type="submit" variant="primary">Send</Button>
      </Form.Actions>
    </Form.Root>
  );
};
```

Press Send without a name. The field turns red, a screen reader hears why, and no line of that is in your code.

- `FormField` is a label, a field, a description and an error in one. With `as` it takes another control, such as a [DatePicker](/docs/date-picker).
- Each component has an import of its own, so a page loads only what it uses.
- All that the element takes, the component takes too: `name`, `class`, `onClick`.

## Light and dark

The page follows the device of the visitor. To decide yourself, put `class="light"` or `class="dark"` on `<html>`.

## Next

- [Theming](/docs/theming): your colours, corners and sizes
- [Change a component](changing.md): one of them, or your own copy
- [All components](components.md)
