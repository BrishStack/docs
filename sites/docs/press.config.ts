import { site } from '../kit/site.ts';

const course = { text: 'The course', pages: ['learn/index', 'learn/classes', 'learn/signals', 'learn/components', 'learn/icons', 'learn/own-parts', 'learn/pages', 'learn/online'] };

export default site('docs', {
  nav: ['Start', 'Learn', 'Playground', 'Examples', 'Packages'].map((text) => ({ text, to: `/${text.toLowerCase()}` })),
  side: {
    '/': [
      { text: 'Begin', pages: ['start', 'cli', 'packages', 'playground', 'examples'] },
      course,
      { text: 'The project', pages: ['project'] },
    ],
  },
});
