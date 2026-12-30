import { readFileSync } from 'node:fs';
import { site } from '../kit/site.ts';

/** Every group of icons, with its names. */
const groups: Record<string, string[]> = JSON.parse(readFileSync(new URL('../../../icons/icons.json', import.meta.url), 'utf8'));

export default site('icons', {
  sources: [
    // Written by make.mjs.
    { from: 'icon', at: '/icon' },
    { from: 'pages', at: '/docs', edit: 'https://github.com/BrishStack/docs/edit/main/sites/icons/pages/:path' },
  ],
  nav: [
    { text: 'Docs', to: '/docs' },
    { text: 'All icons', to: '/docs/all' },
    { text: 'Brand logos', to: '/docs/brands' },
  ],
  side: {
    '/icon': Object.entries(groups).map(([text, pages]) => ({ text, pages })),
    '/docs': [
      { text: 'First steps', pages: ['start', 'index', 'look', 'names'] },
      { text: 'Ways to use them', pages: ['jsx', 'element', 'server', 'files'] },
      { text: 'Your own', pages: ['own', 'drawing'] },
      { text: 'Look it up', pages: ['all', 'brands'] },
    ],
  },
});
