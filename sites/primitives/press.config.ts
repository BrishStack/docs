import { site } from '../kit/site.ts';
import { groups } from './tools/groups.ts';

export default site('primitives', {
  without: ['releasing'],
  sources: [{ from: 'pages', at: '/docs', edit: 'https://github.com/BrishStack/docs/edit/main/sites/primitives/pages/:path' }],
  nav: [
    { text: 'Docs', to: '/docs' },
    { text: 'Components', to: '/docs/components' },
    { text: 'Keyboard view', to: '/docs/keyboard' },
    { text: 'Reference', to: '/docs/reference' },
  ],
  side: {
    '/docs': [
      { text: 'First steps', pages: ['start', 'index', 'styling', 'components'] },
      { text: 'Your framework', pages: ['any-library', 'react', 'preact', 'vue', 'solid', 'svelte', 'angular'] },
      { text: 'Building with it', pages: ['state', 'forms', 'movement', 'languages', 'functions', 'server', 'testing'] },
      { text: 'Help', pages: ['not-working'] },
      { text: 'Look it up', pages: ['keyboard', 'reference'] },
      ...groups(),
    ],
  },
});
