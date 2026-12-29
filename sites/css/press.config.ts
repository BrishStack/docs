import { site } from '../kit/site.ts';

export default site('css', {
  without: ['engine', 'releasing'],
  sources: [{ from: 'pages', at: '/docs', edit: 'https://github.com/BrishStack/docs/edit/main/sites/css/pages/:path' }],
  nav: [
    { text: 'Docs', to: '/docs' },
    { text: 'Classes', to: '/docs/classes' },
    { text: 'Colours', to: '/docs/colours' },
    { text: 'Recipes', to: '/docs/recipes' },
    { text: 'Examples', to: '/docs/examples' },
  ],
  side: {
    '/docs': [
      { text: 'First steps', pages: ['start', 'index', 'thinking', 'from-tailwind', 'differences'] },
      { text: 'Learn', pages: ['layout', 'widths', 'text-and-pictures', 'movement', 'recipes'] },
      { text: 'Make it yours', pages: ['themes', 'components', 'variants', 'own-classes'] },
      { text: 'In your project', pages: ['frameworks', 'in-the-browser', 'safety', 'editors', 'not-working'] },
      { text: 'Look it up', pages: ['classes', 'all-variants', 'colours', 'exports', 'examples'] },
    ],
  },
});
