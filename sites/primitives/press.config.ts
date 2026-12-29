import { site } from '../kit/site.ts';
import { groups } from './tools/groups.ts';

export default site('primitives', {
  without: ['releasing'],
  sources: [{ from: 'pages', at: '/docs', edit: 'https://github.com/BrishStack/docs/edit/main/sites/primitives/pages/:path' }],
  nav: [
    { text: 'Docs', to: '/docs' },
    { text: 'Components', to: '/docs/components' },
  ],
  side: { '/docs': [{ text: 'First steps', pages: ['start', 'index', 'styling', 'functions', 'components'] }, ...groups()] },
});
