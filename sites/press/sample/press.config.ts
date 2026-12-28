import { defineConfig } from '@brishstack/press';

export default defineConfig({
  title: 'Tea',
  base: '/sample',
  codeTheme: { light: '../../../theme/brishstack-light.json', dark: '../../../theme/brishstack-dark.json' },
  side: { '/': [{ text: 'Guides', pages: ['index', 'water', 'cups', 'roast'] }] },
});
