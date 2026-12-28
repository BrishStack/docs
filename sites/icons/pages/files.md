# Files and the sprite

For a design tool, an email, or a page without any script.

## One file for each icon

```text
@brishstack/icons/svg/stroke/trash.svg
@brishstack/icons/svg/fill/trash.svg
```

A file used in an `<img>` is black, since it does not see the colour of your page. To colour it, put its content into the page, or use it as a mask:

```css
.trash {
  width: 1.25rem;
  height: 1.25rem;
  background: currentColor;
  mask: url("@brishstack/icons/svg/stroke/trash.svg") center / contain no-repeat;
}
```

## One file for all

The sprite holds every icon, as `trash` and `trash-fill`. Copy `@brishstack/icons/sprite.svg` to your site:

```html
<svg width="20" height="20" aria-hidden="true">
  <use href="/sprite.svg#trash-fill"></use>
</svg>
```

- These icons do follow the colour of the text.
- Serve the file from the same site as the page. Browsers do not load `<use>` from another one.
- The browser loads the whole file once, also for a single icon, and keeps it.
