import { defineConfig } from '@brishstack/press';

/** The guides of a package, in its repository beside this one. */
const guides = (name: string) => ({
  from: `../${name}/docs`,
  at: `/${name}`,
  edit: `https://github.com/BrishStack/${name}/edit/main/docs/:path`,
});

/** Only for people who change the package itself. */
const inside = (...pages: string[]) => ({ text: 'Changing the package', pages });

export default defineConfig({
  title: 'BrishStack',
  // Once the address is known, `site: 'https://…'` adds a sitemap, and whole addresses for search engines.
  sources: [
    { from: 'guide', at: '/', edit: 'https://github.com/BrishStack/docs/edit/main/guide/:path' },
    ...['js', 'css', 'ui', 'primitives', 'router', 'press'].map(guides),
  ],
  languages: { en: { name: 'English' }, bn: { name: 'বাংলা', from: 'bn' } },
  nav: [
    { text: { en: 'Start', bn: 'শুরু' }, to: '/start' },
    { text: 'js', to: '/js' },
    { text: 'css', to: '/css' },
    { text: 'ui', to: '/ui/button' },
    { text: 'primitives', to: '/primitives/dialog' },
    { text: 'router', to: '/router/routes' },
    { text: 'press', to: '/press/getting-started' },
  ],
  side: {
    '/js': [
      { text: 'Guides', pages: ['index', 'dom', 'compiler', 'async', 'store', 'server'] },
      inside('engine', 'decisions/reactive-core-algorithm', 'releasing'),
    ],
    '/css': [{ text: 'Guides', pages: ['index', 'safety'] }, inside('engine', 'releasing')],
    '/ui': [
      { text: 'Look', pages: ['theming', 'commands'] },
      {
        text: 'Buttons and links',
        pages: ['button', 'icon-button', 'button-group', 'split-button', 'toggle', 'toggle-group', 'toolbar', 'link'],
      },
      {
        text: 'Forms',
        pages: [
          ...['form', 'form-field', 'field', 'label', 'input', 'input-group', 'textarea', 'password-input'],
          ...['search-input', 'number-input', 'pin-input', 'tags-input', 'file-upload', 'checkbox', 'radio-group'],
          ...['switch', 'segmented-control', 'slider'],
        ],
      },
      {
        text: 'Choosing',
        pages: [
          ...['select', 'native-select', 'multi-select', 'combobox', 'listbox', 'date-picker', 'date-range-picker'],
          ...['date-time-picker', 'date-field', 'time-field', 'calendar', 'color-picker'],
        ],
      },
      { text: 'Menus', pages: ['dropdown-menu', 'context-menu', 'menubar', 'command', 'command-dialog'] },
      {
        text: 'Windows and messages',
        pages: [
          ...['dialog', 'alert-dialog', 'confirm-dialog', 'sheet', 'drawer', 'popover', 'hover-card', 'tooltip'],
          ...['toast', 'alert', 'progress', 'spinner', 'skeleton', 'empty-state'],
        ],
      },
      { text: 'Finding the way', pages: ['sidebar', 'navigation-menu', 'breadcrumb', 'tabs', 'stepper', 'pagination'] },
      {
        text: 'Showing things',
        pages: [
          ...['heading', 'text', 'kbd', 'badge', 'avatar', 'avatar-group', 'card', 'list', 'description-list', 'table'],
          ...['stat', 'timeline', 'tree-view', 'virtual-list', 'accordion', 'collapsible', 'carousel', 'scroll-area'],
          ...['splitter', 'separator', 'aspect-ratio'],
        ],
      },
    ],
    '/primitives': [
      {
        text: 'Forms',
        pages: [
          ...['field', 'label', 'number-input', 'pin-input', 'tags-input', 'checkbox', 'radio-group', 'switch'],
          ...['slider', 'toggle', 'toggle-group', 'toolbar'],
        ],
      },
      {
        text: 'Choosing',
        pages: [
          ...['select', 'combobox', 'listbox', 'date-picker', 'date-field', 'time-field', 'calendar', 'color-picker'],
        ],
      },
      { text: 'Menus', pages: ['dropdown-menu', 'context-menu', 'menubar', 'command', 'navigation-menu'] },
      {
        text: 'Windows and messages',
        pages: ['dialog', 'alert-dialog', 'popover', 'hover-card', 'tooltip', 'toast', 'progress'],
      },
      {
        text: 'Showing things',
        pages: [
          ...['accordion', 'collapsible', 'tabs', 'pagination', 'carousel', 'tree-view', 'virtual-list', 'scroll-area'],
          ...['splitter', 'separator', 'aspect-ratio', 'avatar'],
        ],
      },
      { text: 'Building blocks', pages: ['focus-scope', 'presence', 'portal', 'direction', 'visually-hidden'] },
    ],
    '/router': [
      { text: 'Guides', pages: ['routes', 'pages', 'moving', 'loading', 'after-a-move', 'server', 'any-framework'] },
    ],
    '/press': [{ text: 'Guides', pages: ['getting-started', 'writing', 'settings'] }],
  },
});
