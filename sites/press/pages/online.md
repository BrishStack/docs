# Put it online

The site is a folder of files. Any web server can send it, and many hosts do so for free.

```sh
npx bspress build
```

Now `dist` holds everything. There is no program to run on the server.

## With a host that builds for you

Netlify, Cloudflare Pages, Vercel and others ask for two things:

| They ask for | Write |
| --- | --- |
| Build command | `npx bspress build --check` |
| Folder to publish | `dist` |

With `--check` a wrong example stops the build, and the old site stays.

## With GitHub Pages

A project has its site under its name, such as `/tea`. Say so in the settings, or links lead nowhere:

```ts press.config.ts
import { defineConfig } from '@brishstack/press';

export default defineConfig({
  site: 'https://me.github.io',
  base: '/tea',
});
```

Then let GitHub build it after each push:

```yaml .github/workflows/site.yml
name: Site
on:
  push:
    branches: [main]
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  site:
    runs-on: ubuntu-latest
    environment: github-pages
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npm ci
      - run: npx bspress build --check
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
      - uses: actions/deploy-pages@v4
```

`fetch-depth: 0` brings the whole history along. Only then can press tell [when a guide was last changed](/docs/settings#updated).

## Before you tell people

- Set [`site`](/docs/settings#site). Search engines and other sites need whole addresses for `canonical`, `og:url`, and `sitemap.xml`.
- Add a [picture](/docs/settings#picture), for when someone shares a link.
- Check the generated [`llms.txt`, JSON-LD, and optional `softNav`](/docs/extensions) settings.
- Does your server send a Content Security Policy? The build [prints one](/docs/getting-started#on-the-server) that fits.
