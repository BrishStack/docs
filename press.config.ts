import { defineConfig } from '@brishstack/press';

/** The guides of a package, in its repository beside this one, without those for people who change the package. */
const guides = (name: string, ...without: string[]) => ({
  from: `../${name}/docs`,
  at: `/${name}`,
  edit: `https://github.com/BrishStack/${name}/edit/main/docs/:path`,
  without,
});

/** The names of the groups in the side lists. */
const names = {
  guides: { en: 'Guides', bn: 'গাইড' },
  look: { en: 'Look', bn: 'চেহারা' },
  buttons: { en: 'Buttons and links', bn: 'বাটন ও লিংক' },
  forms: { en: 'Forms', bn: 'ফর্ম' },
  choosing: { en: 'Choosing', bn: 'বেছে নেওয়া' },
  menus: { en: 'Menus', bn: 'মেনু' },
  windows: { en: 'Windows and messages', bn: 'উইন্ডো ও বার্তা' },
  way: { en: 'Finding the way', bn: 'পথ খোঁজা' },
  things: { en: 'Showing things', bn: 'তথ্য দেখানো' },
  blocks: { en: 'Building blocks', bn: 'মূল অংশ' },
};

export default defineConfig({
  title: 'BrishStack',
  // Once the address is known, `site: 'https://…'` adds a sitemap, and whole addresses for search engines.
  sources: [
    { from: 'guide', at: '/', edit: 'https://github.com/BrishStack/docs/edit/main/guide/:path' },
    guides('js', 'engine', 'decisions', 'releasing'),
    guides('css', 'engine', 'releasing'),
    ...['ui', 'primitives', 'router', 'press'].map((name) => guides(name)),
  ],
  languages: { en: { name: 'English' }, bn: { name: 'বাংলা', from: 'bn' } },
  codeTheme: { light: './theme/brishstack-light.json', dark: './theme/brishstack-dark.json' },
  nav: [
    { text: { en: 'Start', bn: 'শুরু' }, to: '/start' },
    { text: 'js', to: '/js' },
    { text: 'css', to: '/css' },
    { text: 'ui', to: '/ui/button' },
    { text: 'primitives', to: '/primitives/dialog' },
    { text: 'router', to: '/router/routes' },
    { text: 'press', to: '/press/getting-started' },
    { text: { en: 'Playground', bn: 'প্লেগ্রাউন্ড' }, to: '/playground' },
  ],
  side: {
    '/': [{ text: names.guides, pages: ['index', 'start', 'playground'] }],
    '/js': [{ text: names.guides, pages: ['index', 'dom', 'compiler', 'async', 'store', 'server'] }],
    '/css': [
      {
        text: names.guides,
        pages: [
          ...['index', 'from-tailwind', 'differences', 'themes', 'components', 'variants', 'own-classes'],
          ...['safety', 'in-the-browser', 'editors'],
        ],
      },
    ],
    '/ui': [
      { text: names.look, pages: ['theming', 'commands', 'server'] },
      {
        text: names.buttons,
        pages: ['button', 'icon-button', 'button-group', 'split-button', 'toggle', 'toggle-group', 'toolbar', 'link'],
      },
      {
        text: names.forms,
        pages: [
          ...['form', 'form-field', 'field', 'label', 'input', 'input-group', 'textarea', 'password-input'],
          ...['search-input', 'number-input', 'pin-input', 'tags-input', 'file-upload', 'checkbox', 'radio-group'],
          ...['switch', 'segmented-control', 'slider'],
        ],
      },
      {
        text: names.choosing,
        pages: [
          ...['select', 'native-select', 'multi-select', 'combobox', 'listbox', 'date-picker', 'date-range-picker'],
          ...['date-time-picker', 'date-field', 'time-field', 'calendar', 'color-picker'],
        ],
      },
      { text: names.menus, pages: ['dropdown-menu', 'context-menu', 'menubar', 'command', 'command-dialog'] },
      {
        text: names.windows,
        pages: [
          ...['dialog', 'alert-dialog', 'confirm-dialog', 'sheet', 'drawer', 'popover', 'hover-card', 'tooltip'],
          ...['toast', 'alert', 'progress', 'spinner', 'skeleton', 'empty-state'],
        ],
      },
      { text: names.way, pages: ['sidebar', 'navigation-menu', 'breadcrumb', 'tabs', 'stepper', 'pagination'] },
      {
        text: names.things,
        pages: [
          ...['heading', 'text', 'kbd', 'badge', 'avatar', 'avatar-group', 'card', 'list', 'description-list', 'table'],
          ...['stat', 'timeline', 'tree-view', 'virtual-list', 'accordion', 'collapsible', 'carousel', 'scroll-area'],
          ...['splitter', 'separator', 'aspect-ratio'],
        ],
      },
    ],
    '/primitives': [
      { text: names.guides, pages: ['state', 'forms', 'movement', 'languages', 'server', 'testing', 'not-working'] },
      {
        text: names.forms,
        pages: [
          ...['field', 'label', 'number-input', 'pin-input', 'tags-input', 'checkbox', 'radio-group', 'switch'],
          ...['slider', 'toggle', 'toggle-group', 'toolbar'],
        ],
      },
      {
        text: names.choosing,
        pages: [
          ...['select', 'combobox', 'listbox', 'date-picker', 'date-field', 'time-field', 'calendar', 'color-picker'],
        ],
      },
      { text: names.menus, pages: ['dropdown-menu', 'context-menu', 'menubar', 'command', 'navigation-menu'] },
      {
        text: names.windows,
        pages: ['dialog', 'alert-dialog', 'popover', 'hover-card', 'tooltip', 'toast', 'progress'],
      },
      {
        text: names.things,
        pages: [
          ...['accordion', 'collapsible', 'tabs', 'pagination', 'carousel', 'tree-view', 'virtual-list', 'scroll-area'],
          ...['splitter', 'separator', 'aspect-ratio', 'avatar'],
        ],
      },
      { text: names.blocks, pages: ['focus-scope', 'presence', 'portal', 'direction', 'visually-hidden'] },
    ],
    '/router': [
      { text: names.guides, pages: ['routes', 'components', 'pages', 'loading', 'moving', 'sign-in', 'recipes', 'after-a-move', 'react', 'vue', 'solid', 'svelte', 'plain-page', 'any-framework', 'server', 'testing', 'from-react-router', 'not-working'] },
    ],
    '/press': [{ text: names.guides, pages: ['getting-started', 'writing', 'look', 'languages', 'search', 'settings'] }],
  },
});
