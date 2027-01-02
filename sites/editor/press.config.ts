import { site } from '../kit/site.ts';

export default site('editor', {
  without: ['releasing', 'start'],
  sources: [{ from: 'pages', at: '/docs', edit: 'https://github.com/BrishStack/docs/edit/main/sites/editor/pages/:path' }],
  nav: [
    { text: 'Docs', to: '/docs/start' },
    { text: 'Recipes', to: '/docs/recipes' },
    { text: 'Reference', to: '/docs/reference' },
  ],
  side: {
    '/docs': [
      { text: 'First steps', pages: ['start', 'index', 'document'] },
      { text: 'Your framework', pages: ['any-framework', 'brishstack', 'react', 'preact', 'vue', 'solid', 'svelte', 'angular', 'plain-page'] },
      { text: 'Building with it', pages: ['files', 'own-blocks', 'commands', 'look', 'recipes'] },
      { text: 'Your setup', pages: ['server'] },
      { text: 'Help', pages: ['not-working'] },
      { text: 'Look it up', pages: ['keyboard', 'reference'] },
    ],
  },
});
