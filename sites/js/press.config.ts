import { site } from '../kit/site.ts';

export default site('js', {
  without: ['engine', 'decisions', 'releasing'],
  sources: [{ from: 'pages', at: '/docs', edit: 'https://github.com/BrishStack/docs/edit/main/sites/js/pages/:path' }],
  nav: [
    { text: 'Docs', to: '/docs' },
    { text: 'Reference', to: '/docs/reference' },
    { text: 'Examples', to: '/docs/examples' },
  ],
  side: {
    '/docs': [
      { text: 'First steps', pages: ['index', 'signals', 'components', 'lists', 'examples'] },
      { text: 'Building pages', pages: ['dom', 'compiler', 'async'] },
      { text: 'Whole apps', pages: ['store', 'server', 'security'] },
      { text: 'Look it up', pages: ['reference', 'reference-web', 'reference-store', 'errors'] },
    ],
  },
});
