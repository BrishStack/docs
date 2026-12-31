# Security and SSR isolation

`@brishstack/js` and `@brishstack/web` escape untrusted output by default and isolate concurrent server renders without requiring Node-specific APIs.

## CSP nonces on streaming SSR

When you serve pages with a strict Content Security Policy, pass a per-request `nonce` to `renderToStream`. The inline `<script>` chunk that swaps a finished `Suspense` boundary into place receives the attribute-escaped `nonce`.

```tsx
import { renderToStream } from '@brishstack/web/server';

const App = () => <h1>Tea</h1>;

export function handle(nonce: string) {
  return new Response(
    renderToStream(() => <App />, { nonce }).pipeThrough(new TextEncoderStream()),
    {
      headers: {
        'content-type': 'text/html; charset=utf-8',
        'content-security-policy': `default-src 'self'; script-src 'nonce-${nonce}'`,
      },
    },
  );
}
```

When `nonce` is omitted, no `nonce` attribute is emitted.

## Concurrent async SSR isolation

Each `renderToStringAsync` and `renderToStream` call captures its own `{ pending, data }` bag for every resource created during that render. When a resource resolves asynchronously and triggers a chained dependent resource, the dependent resource still registers into the originating request's bag. Overlapping requests resolving out of order never share or leak resource data, and the implementation stays zero-dependency for Node, Bun, Deno, and edge runtimes.

## URL and attribute safety

URL attributes and properties (`href`, `src`, `action`, `formAction`, `xlink:href`) are passed through `sanitizeUrl`:

- **`javascript:` and `vbscript:`** URLs (including obfuscated forms) are replaced with `#`. In `src` and `data`, which load something, a blocked address becomes `about:blank`.
- **`data:`** URLs are replaced with `#` except for safe raster images (`image/png`, `image/jpeg`, `image/gif`, `image/webp`, `image/avif`, `image/x-icon`, `image/bmp`) and empty `data:,`.
- **`classList` and `style` objects** iterate own enumerable keys only (`Object.keys` / `Object.hasOwn`), so inherited prototype properties are never toggled as class names or written as CSS properties.

For the full scope and vulnerability reporting policy, see [SECURITY.md on GitHub](https://github.com/BrishStack/js/blob/main/SECURITY.md).
