import { site } from '../kit/site.ts';

export default site('press', {
  sources: [{ from: 'pages', at: '/docs', edit: 'https://github.com/BrishStack/docs/edit/main/sites/press/pages/:path' }],
  nav: [
    { text: 'Docs', to: '/docs/getting-started' },
    { text: 'Settings', to: '/docs/settings' },
  ],
  side: {
    '/docs': [
      { text: 'First steps', pages: ['getting-started', 'writing'] },
      { text: 'Your site', pages: ['settings', 'extensions', 'online', 'limits'] },
    ],
  },
});
