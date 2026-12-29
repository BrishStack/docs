import { site } from '../kit/site.ts';

const course = { text: { en: 'The course', bn: 'ধাপে ধাপে' }, pages: ['learn/index', 'learn/classes', 'learn/signals', 'learn/components', 'learn/icons', 'learn/own-parts', 'learn/pages', 'learn/online'] };

// The words of press in the voice of these guides: as developers in Bangladesh talk.
const bangla = {
  skip: 'সরাসরি content-এ যান',
  menu: 'Menu',
  main: 'Main menu',
  pages: 'সব page',
  onThisPage: 'এই page-এ যা আছে',
  before: 'আগের page',
  next: 'পরের page',
  around: 'আগের আর পরের page',
  updated: 'শেষ update',
  edit: 'Page-টা edit করুন',
  copyPage: 'Page-টা copy করুন',
  light: 'Theme: Light',
  dark: 'Theme: Dark',
  device: 'Theme: System',
  searchLoading: 'Loading …',
  searchFailed: 'Search load হয়নি। আবার চেষ্টা করুন, না হলে page-টা reload দিন।',
  results: 'Result: :count',
  bestResults: 'Result: :count। সবচেয়ে কাছের :shownটা দেখাচ্ছি।',
  someResults: 'সব শব্দ একসঙ্গে কোথাও পেলাম না। এগুলোতে কয়েকটা আছে।',
  noResults: 'কিছু পাওয়া গেল না। শব্দ কমিয়ে দেখুন, বা শব্দের শুধু শুরুটা লিখুন।',
  untranslated: 'এই guide-টা এখনো বাংলায় লেখা হয়নি, তাই ইংরেজিটাই দেখাচ্ছি।',
  copy: 'Copy',
  copied: 'Copied',
  code: 'Code',
  notCopied: 'Copy করা গেল না। লেখাটা select করা আছে, নিজে copy করে নিন।',
  table: 'Table',
  tabs: 'একটা বেছে নিন',
  failed: 'উদাহরণটা চলছে না।',
  checked: ':packages-এ চলে',
  note: 'Note',
  tip: 'Tip',
  important: 'Important',
  warning: 'Warning',
  caution: 'Caution',
  footnotes: 'Footnotes',
  home: 'Home',
  missing: 'Page-টা পাওয়া গেল না',
  missingText: 'এই URL-এ কোনো page নেই। Link-টা হয়তো পুরোনো।',
  toHome: 'Home page-এ যান',
  moved: 'Page-টার URL বদলে গেছে',
};

export default site('docs', {
  languages: { en: { name: 'English' }, bn: { name: 'বাংলা', from: 'bn', texts: bangla } },
  notice: { en: 'Not released yet. Names can still change.', bn: 'এখনো release হয়নি, নাম বদলাতে পারে।' },
  nav: [
    { text: { en: 'Start', bn: 'শুরু' }, to: '/start' },
    { text: { en: 'Learn', bn: 'শিখুন' }, to: '/learn' },
    { text: { en: 'Playground', bn: 'Playground' }, to: '/playground' },
    { text: { en: 'Examples', bn: 'উদাহরণ' }, to: '/examples' },
    { text: { en: 'Packages', bn: 'Packages' }, to: '/packages' },
  ],
  side: {
    '/': [
      { text: { en: 'Begin', bn: 'শুরু' }, pages: ['start', 'from-react', 'packages', 'cli', 'playground', 'examples'] },
      course,
      { text: { en: 'Together', bn: 'Guides' }, pages: ['guides/forms', 'guides/sign-in', 'guides/data', 'guides/theme', 'guides/server', 'guides/testing'] },
      { text: { en: 'The project', bn: 'Project' }, pages: ['project', 'words'] },
    ],
  },
});
