# Entry points and CLI

`@brishstack/css` has zero runtime dependencies and splits its build, runtime, and editor integrations into focused subpath exports.

## Package exports

| Export | Purpose |
| --- | --- |
| `@brishstack/css` | Core CSS compiler API |
| `@brishstack/css/merge` | `bx` class merging and `variants` helper |
| `@brishstack/css/colors` | Built-in colour palette definitions |
| `@brishstack/css/tokens` | Generate TypeScript declarations for theme tokens (`generateTokensDts`) |
| `@brishstack/css/vite` | Vite plugin (`brishstackCss()`) |
| `@brishstack/css/runtime` | Zero-build browser runtime (`startRuntime({ allowedUrls })`) |
| `@brishstack/css/tooling` | Diagnostics, sorting, completions, and hover helpers for editors |
| `@brishstack/css/prettier` | Prettier markup class sorter (`sortMarkupClasses`) |
| `@brishstack/css/index.css` | Base stylesheet and default theme |
| `@brishstack/css/presets/tailwind-colors.css` | Optional Tailwind CSS colour palette preset |

## CLI (`bscss`)

Use `bscss` in projects without Vite:

```sh
npx bscss build src/app.css -o out.css
npx bscss build src/app.css -o out.css --watch
```

## Runtime size & safety

When using `@brishstack/css/runtime` in the browser, external URLs in classes such as `bg-[url(...)]` are refused unless listed in `allowedUrls`. See [How it is made safe](/docs/safety) for the full model.
