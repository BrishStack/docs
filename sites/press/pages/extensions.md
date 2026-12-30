# Navigation, SEO, and hooks

Every site stays plain static HTML by default. When you want smoother page changes, richer metadata, or custom build steps, press offers opt-in settings and hooks.

## Soft navigation

Set `softNav: true` in `press.config.ts` to move between pages without a full reload using `@brishstack/router/core`.

```sh
npm install @brishstack/router
```

```ts press.config.ts
import { defineConfig } from '@brishstack/press';

export default defineConfig({
  softNav: true,
});
```

When enabled, press emits a separate module at `assets/soft.js` (8.7 kB gzipped). Sites that leave `softNav` off never load it and keep the 3.3 kB `assets/press.js` bundle.

On each internal link click, `assets/soft.js`:

- fetches the target HTML page and swaps `<main>`, the side list, `.contents-menu`, and `<aside>` (On this page);
- gives `<header>` and `<footer>` the words, links and `aria-current` of the new page;
- updates `<title>`, `<meta name="description">`, `<link rel="canonical">`, `og:title`, `og:description`, and `og:url`;
- leaves `<header>` and `<footer class="foot">` (including any canvas animation) mounted without recreating them;
- disposes previous live examples and mounts the new page's examples;
- scrolls to `#hash` or the top of the page, focuses the heading, and announces the title.

A link to the same page in another language works the same way. The reader stays at the same place when both pages have the same sections. If a page has something that must go on running, such as a scene or a game, mark it with `data-soft-keep` in every language. Then only its words change.

It falls back to a normal browser load for external links, modified or non-primary clicks, `download`, `rel="external"`, `data-no-soft-nav`, same-page `#hash` links, non-HTML/error responses, and pages that press did not make, such as an app in a folder beside the docs.

## View transitions

The base stylesheet enables native MPA view transitions while respecting the reader's motion preference:

```css
@media (prefers-reduced-motion: no-preference) {
  @view-transition {
    navigation: auto;
  }
}
```

Readers who ask for reduced motion see instant page changes.

## SEO and AI-SEO

Every built page keeps full static HTML and emits metadata inside `<head>`:

| Output | When it is emitted |
| --- | --- |
| `<link rel="canonical">` | when `site` is set, or for an untranslated fallback page |
| `<link rel="alternate" hreflang="...">` | when `site` is set and a page exists in multiple languages (plus `x-default`) |
| `<link rel="alternate" type="text/markdown">` | on guide pages, pointing at the companion `index.md` file |
| OpenGraph (`og:type`, `og:title`, `og:description`, `og:site_name`, `og:locale`, `og:url`, `og:image*`) | on guide and home pages (`og:url` requires `site`; `og:image*` requires `picture`) |
| `<meta name="twitter:card">` | `summary_large_image` when `picture` is set, otherwise `summary` |
| `<script type="application/ld+json">` | `WebSite` on home pages and `TechArticle` on guide pages (with `isPartOf` and `dateModified` when `updated` is enabled); omitted on `404.html` |
| `llms.txt` | always generated at the site root, listing every guide grouped by the side list with links to `.md` files |
| `sitemap.xml` | generated when `site` is set, including `xhtml:link` language alternates |

Values inside JSON-LD escape `<` as `\u003c` so page titles or descriptions cannot break out of the `<script>` tag.

## Extensibility hooks

Three optional hooks in `press.config.ts` let you extend Markdown rendering, `<head>` tags, and post-build work.

```ts press.config.ts
import { defineConfig } from '@brishstack/press';

export default defineConfig({
  markdown(md) {
    // Configure the isolated markdown-it instance used for reading and rendering guides.
  },
  head(page) {
    if (page.isMissing) return undefined;
    return [`<meta name="page-lang" content="${page.language}">`];
  },
  async onBuilt(summary) {
    console.log(`Built ${summary.pages} pages into ${summary.outDir}`);
  },
});
```

### `markdown`

Receives the isolated `markdown-it` instance created for this build (`(md) => void`). press caches the configured instance per hook function and applies it when both extracting headings/descriptions and rendering HTML, without mutating the default singleton.

### `head`

Receives info about the page being built (`HeadPage`: `path`, `title`, `description`, `language`, `isHome`, `isMissing`) and returns an array of extra HTML lines to append inside `<head>`, or `undefined`.

### `onBuilt`

Runs after `bspress build` finishes writing files to disk. Receives `BuildSummary`:

| Field | What it holds |
| --- | --- |
| `outDir` | absolute path to the output folder |
| `pages` | number of guide pages built |
| `examples` | number of live examples checked with TypeScript |
| `policy` | the Content Security Policy string for the site |
| `files` | sorted relative paths written to `outDir` |

`onBuilt` may return a `Promise<void>`.
