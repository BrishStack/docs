import { writeOverview } from './tools/groups.ts';
import { writeReference } from './tools/reference.ts';
import { writeShown } from './tools/shown.ts';

writeOverview('All components', '45 components and a few building blocks. Each has its behaviour and no look.');
writeShown();
writeReference();
