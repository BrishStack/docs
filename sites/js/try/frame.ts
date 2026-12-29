// The locked frame of the playground, which can also try the app that it shows, and say what is missing.
import './timers.js';
import '../../../playground/frame.js';
import { check } from './checks.js';

addEventListener('message', async ({ data, source }) => {
  if (source === parent && data.check) parent.postMessage({ playground: true, checked: await check(data.check) }, '*');
});
