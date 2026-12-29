import { site } from '../kit/site.ts';

export default site('css', {
  without: ['engine', 'releasing'],
  sources: [{ from: 'pages', at: '/docs', edit: 'https://github.com/BrishStack/docs/edit/main/sites/css/pages/:path' }],
  nav: [
    { text: 'Docs', to: '/docs' },
    { text: 'Classes', to: '/docs/classes' },
    { text: 'Examples', to: '/docs/examples' },
  ],
  side: {
    '/docs': [
      { text: 'First steps', pages: ['start', 'index', 'from-tailwind', 'differences'] },
      { text: 'Styling', pages: ['themes', 'components', 'variants', 'own-classes'] },
      { text: 'Going further', pages: ['safety', 'in-the-browser', 'editors'] },
      { text: 'Look up', pages: ['classes', 'examples', 'exports'] },
    ],
  },
});
