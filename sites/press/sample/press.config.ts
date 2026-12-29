import { defineConfig } from '@brishstack/press';

export default defineConfig({
  title: 'Tea',
  base: '/sample',
  // Lets the first page of press change a guide.
  script: '../try/listen.js',
  codeTheme: { light: '../../../theme/brishstack-light.json', dark: '../../../theme/brishstack-dark.json' },
  side: { '/': [{ text: 'Guides', pages: ['index', 'water', 'cups', 'roast'] }] },
});
