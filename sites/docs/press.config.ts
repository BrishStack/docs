import { site } from '../kit/site.ts';

const course = { text: { en: 'The course', bn: 'ধাপে ধাপে' }, pages: ['learn/index', 'learn/classes', 'learn/signals', 'learn/components', 'learn/icons', 'learn/own-parts', 'learn/pages', 'learn/online'] };

// The words of press in the voice of these guides: as developers in Bangladesh talk.
const bangla = {
  skip: 'সরাসরি লেখায় যান',
  main: 'মূল মেনু',
  pages: 'সব পেজ',
  onThisPage: 'এই পেজে যা আছে',
  before: 'আগের পেজ',
  next: 'পরের পেজ',
  around: 'আগের আর পরের পেজ',
  updated: 'শেষ আপডেট',
  edit: 'পেজটা এডিট করুন',
  copyPage: 'পেজটা কপি করুন',
  light: 'থিম: লাইট',
  dark: 'থিম: ডার্ক',
  device: 'থিম: ডিভাইসের মতো',
  searchLoading: 'আসছে …',
  searchFailed: 'সার্চ চালু করা গেল না। আবার চেষ্টা করেও না হলে পেজটা রিলোড করুন।',
  bestResults: 'ফলাফল: :count। সবচেয়ে কাছের :shownটা দেখাচ্ছি।',
  someResults: 'সব শব্দ একসঙ্গে কোথাও পেলাম না। এগুলোতে কয়েকটা আছে।',
  noResults: 'কিছু পাওয়া গেল না। শব্দ কমিয়ে দেখুন, বা শব্দের শুধু শুরুটা লিখুন।',
  untranslated: 'এই গাইডটা এখনো বাংলায় লেখা হয়নি, তাই ইংরেজিটাই দেখাচ্ছি।',
  notCopied: 'কপি করা গেল না। লেখাটা সিলেক্ট করা আছে, নিজে কপি করে নিন।',
  table: 'টেবিল',
  tabs: 'একটা বেছে নিন',
  failed: 'উদাহরণটা চলছে না।',
  checked: ':packages-এ চলে',
  note: 'খেয়াল করুন',
  tip: 'টিপস',
  important: 'জরুরি',
  warning: 'সাবধান',
  caution: 'খুব সাবধান',
  footnotes: 'টীকা',
  home: 'হোম',
  missing: 'পেজটা পাওয়া গেল না',
  missingText: 'এই ঠিকানায় কোনো পেজ নেই। লিংকটা হয়তো পুরোনো।',
  toHome: 'হোম পেজে যান',
  moved: 'পেজটার ঠিকানা বদলে গেছে',
};

export default site('docs', {
  languages: { en: { name: 'English' }, bn: { name: 'বাংলা', from: 'bn', texts: bangla } },
  notice: { en: 'Not released yet. Names can still change.', bn: 'এখনো রিলিজ হয়নি, নাম বদলাতে পারে।' },
  nav: [
    { text: { en: 'Start', bn: 'শুরু' }, to: '/start' },
    { text: { en: 'Learn', bn: 'শিখুন' }, to: '/learn' },
    { text: { en: 'Playground', bn: 'প্লেগ্রাউন্ড' }, to: '/playground' },
    { text: { en: 'Examples', bn: 'উদাহরণ' }, to: '/examples' },
    { text: { en: 'Packages', bn: 'প্যাকেজ' }, to: '/packages' },
  ],
  side: {
    '/': [
      { text: { en: 'Begin', bn: 'শুরু' }, pages: ['start', 'from-react', 'packages', 'cli', 'playground', 'examples'] },
      course,
      { text: { en: 'Together', bn: 'কাজের গাইড' }, pages: ['guides/forms', 'guides/sign-in', 'guides/data', 'guides/theme', 'guides/server', 'guides/testing'] },
      { text: { en: 'The project', bn: 'প্রজেক্ট' }, pages: ['project', 'words'] },
    ],
  },
});
