import { site } from '../kit/site.ts';

export default site('router', {
  without: ['releasing'],
  sources: [{ from: 'pages', at: '/docs', edit: 'https://github.com/BrishStack/docs/edit/main/sites/router/pages/:path' }],
  nav: [
    { text: 'Docs', to: '/docs' },
    { text: 'Any framework', to: '/docs/any-framework' },
  ],
  side: {
    '/docs': [
      { text: 'First steps', pages: ['start', 'index', 'routes'] },
      { text: 'Moving', pages: ['moving', 'after-a-move'] },
      { text: 'Data', pages: ['loading', 'server'] },
      { text: 'Drawing the pages', pages: ['pages', 'any-framework', 'reference'] },
    ],
  },
});
