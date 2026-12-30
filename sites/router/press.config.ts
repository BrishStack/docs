import { site } from '../kit/site.ts';

export default site('router', {
  without: ['releasing'],
  sources: [{ from: 'pages', at: '/docs', edit: 'https://github.com/BrishStack/docs/edit/main/sites/router/pages/:path' }],
  nav: [
    { text: 'Docs', to: '/docs' },
    { text: 'Recipes', to: '/docs/recipes' },
    { text: 'Route viewer', to: '/docs/viewer' },
    { text: 'Reference', to: '/docs/reference' },
  ],
  side: {
    '/docs': [
      { text: 'First steps', pages: ['start', 'index', 'routes', 'pages', 'from-react-router'] },
      { text: 'Building an app', pages: ['loading', 'moving', 'sign-in', 'recipes', 'after-a-move'] },
      { text: 'Your setup', pages: ['any-framework', 'server', 'testing'] },
      { text: 'Help', pages: ['not-working'] },
      { text: 'Look it up', pages: ['reference', 'viewer'] },
    ],
  },
});
