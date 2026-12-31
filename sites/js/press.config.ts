import { site } from '../kit/site.ts';

export default site('js', {
  without: ['engine', 'decisions', 'releasing'],
  sources: [{ from: 'tutorial', at: '/tutorial', edit: 'https://github.com/BrishStack/docs/edit/main/sites/js/tutorial/:path' }, { from: 'pages', at: '/docs', edit: 'https://github.com/BrishStack/docs/edit/main/sites/js/pages/:path' }],
  nav: [
    { text: 'Docs', to: '/docs' },
    { text: 'Tutorial', to: '/tutorial' },
    { text: 'Reference', to: '/docs/reference' },
    { text: 'Examples', to: '/docs/examples' },
  ],
  side: {
    '/tutorial': [{ text: 'Tutorial', pages: ['index', '01-show-something', '02-a-value-that-changes', '03-one-value-from-another', '04-a-component', '05-tell-the-parent', '06-a-list', '07-a-field', '08-one-or-the-other', '09-come-and-go', '10-one-store', '11-load-something', '12-when-it-fails'] }],
    '/docs': [
      { text: 'First steps', pages: ['start', 'index', 'signals', 'components', 'lists'] },
      { text: 'Building pages', pages: ['forms', 'async', 'sharing', 'store', 'dom', 'recipes', 'examples'] },
      { text: 'Whole apps', pages: ['typescript', 'testing', 'server', 'security', 'compiler'] },
      { text: 'Help', pages: ['not-updating', 'errors', 'from-solid-or-vue', 'compare'] },
      { text: 'Look it up', pages: ['reference', 'reference-web', 'reference-store', 'details'] },
    ],
  },
});
