import { site } from '../kit/site.ts';
import { builder } from '../kit/sites.ts';
import { groups } from './tools/groups.ts';

export default site('ui', {
  without: ['releasing'],
  sources: [{ from: 'pages', at: '/docs', edit: 'https://github.com/BrishStack/docs/edit/main/sites/ui/pages/:path' }],
  nav: [
    { text: 'Docs', to: '/docs' },
    { text: 'Components', to: '/docs/components' },
    { text: 'Blocks', to: '/docs/blocks' },
    { text: 'Theme builder', to: builder },
  ],
  side: {
    '/docs': [
      { text: 'First steps', pages: ['start', 'index', 'theming', 'changing', 'commands', 'components', 'blocks', 'layouts', 'build-a-form', 'server'] },
      ...groups().filter(({ pages }) => !pages.includes('theming')),
    ],
  },
});
