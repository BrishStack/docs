// Runs the sites: `npm run sites -- dev css`, `build css`, `preview css`. `build` without a name builds all.
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { names, sites } from './kit/sites.ts';

const here = import.meta.dirname;
const [command, ...chosen] = process.argv.slice(2);
const ready = names.filter((name) => existsSync(join(here, name, 'press.config.ts')));
const wrong = chosen.find((name) => !ready.includes(name));
if (!['dev', 'build', 'preview'].includes(command) || wrong || (command !== 'build' && chosen.length !== 1)) {
  console.error(`Use: npm run sites -- dev|build|preview <site>. There are: ${ready.join(', ')}`);
  process.exit(1);
}
for (const name of chosen.length ? chosen : ready) {
  const options = command === 'build' ? ['--check'] : ['--port', String(sites[name][1])];
  const bspress = join(here, '../node_modules/@brishstack/press/dist/cli.js');
  const { status } = spawnSync(process.execPath, [bspress, command, ...options], { cwd: join(here, name), stdio: 'inherit' });
  if (status) process.exit(status);
}
