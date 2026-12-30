import { writeOverview } from './tools/groups.ts';
import { writeReference } from './tools/reference.ts';
import { writeShown } from './tools/shown.ts';

writeOverview('All components', '45 components and a few building blocks. Each has its behaviour and no look. The guides show BrishStack. The parts and options are the same in [React](/docs/react), [Preact](/docs/preact), [Vue](/docs/vue), [Solid](/docs/solid), [Svelte](/docs/svelte) and [Angular](/docs/angular).');
writeShown();
writeReference();
