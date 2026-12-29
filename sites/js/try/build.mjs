// Bundles the editor of the tutorial, with the field and the runner of the playground. A step loads it when it is opened.
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { bundle, bundleFrame } from '../../../playground/bundle.mjs';

/** Writes it into the built site. */
export async function buildTry(out) {
  const options = { base: '/', folder: 'assets/tutorial', candidates: new Set() };
  const frame = await bundleFrame(options, join(import.meta.dirname, 'frame.ts'));
  const files = await bundle(join(import.meta.dirname, 'lesson.tsx'), {
    ...options,
    define: { 'import.meta.env.FRAME': JSON.stringify(`./${basename(frame[0].fileName)}`) },
    output: { entryFileNames: 'assets/tutorial/[name].js' },
  });
  rmSync(join(out, 'assets/tutorial'), { recursive: true, force: true });
  mkdirSync(join(out, 'assets/tutorial'));
  for (const file of [...frame, ...files]) if (!file.fileName.endsWith('.css')) writeFileSync(join(out, file.fileName), file.code ?? file.source);
}
