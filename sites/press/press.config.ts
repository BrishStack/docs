import { site } from '../kit/site.ts';

export default site('press', {
  without: ['releasing'],
  sources: [{ from: 'pages', at: '/docs', edit: 'https://github.com/BrishStack/docs/edit/main/sites/press/pages/:path' }],
  nav: [
    { text: 'Docs', to: '/docs/getting-started' },
    { text: 'Settings', to: '/docs/settings' },
  ],
  side: {
    '/docs': [
      { text: 'First steps', pages: ['getting-started', 'writing', 'compare'] },
      { text: 'Your site', pages: ['look', 'languages', 'search', 'online'] },
      { text: 'Look it up', pages: ['settings', 'extensions', 'limits'] },
    ],
  },
});
