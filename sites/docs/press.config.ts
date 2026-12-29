import { site } from '../kit/site.ts';

const course = { text: { en: 'The course', bn: 'ধাপে ধাপে' }, pages: ['learn/index', 'learn/classes', 'learn/signals', 'learn/components', 'learn/icons', 'learn/own-parts', 'learn/pages', 'learn/online'] };

export default site('docs', {
  languages: { en: { name: 'English' }, bn: { name: 'বাংলা', from: 'bn' } },
  notice: { en: 'Not released yet. Names can still change.', bn: 'এখনো প্রকাশিত হয়নি। নাম বদলাতে পারে।' },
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
      { text: { en: 'Together', bn: 'একসঙ্গে' }, pages: ['guides/forms', 'guides/sign-in', 'guides/data', 'guides/theme', 'guides/server', 'guides/testing'] },
      { text: { en: 'The project', bn: 'প্রজেক্ট' }, pages: ['project', 'words'] },
    ],
  },
});
