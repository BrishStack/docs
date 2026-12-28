import { writeOverview } from './tools/groups.ts';

writeOverview(
  'All components',
  '84 components in one look, in groups by what you want to do. Each page starts with one that you can try.',
  `## Also exported

- \`@brishstack/ui/theme\`: \`createTheme()\`, \`encodeTheme()\` and \`decodeTheme()\` — see [Theming](/docs/theming) and [Commands](/docs/commands).
- \`@brishstack/ui/theme-scope\`: \`<ThemeScope>\` to apply a light, dark or custom theme to part of a page (including portaled dialogs and menus) — see [Theming](/docs/theming#one-part-of-the-page).
- \`npx bsui\`: \`init\`, \`apply\`, \`import\` and \`add\` commands — see [Commands](/docs/commands).`,
);
