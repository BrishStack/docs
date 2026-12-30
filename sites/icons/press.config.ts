import { site } from '../kit/site.ts';

export default site('icons', {
  sources: [{ from: 'pages', at: '/docs', edit: 'https://github.com/BrishStack/docs/edit/main/sites/icons/pages/:path' }],
  nav: [
    { text: 'Docs', to: '/docs' },
    { text: 'All icons', to: '/docs/all' },
    { text: 'Brand logos', to: '/docs/brands' },
  ],
  side: {
    '/docs': [
      { text: 'First steps', pages: ['start', 'index', 'look', 'names'] },
      { text: 'Ways to use them', pages: ['jsx', 'element', 'server', 'files'] },
      { text: 'Your own', pages: ['own', 'drawing'] },
      { text: 'Look it up', pages: ['all', 'brands'] },
    ],
  },
});
