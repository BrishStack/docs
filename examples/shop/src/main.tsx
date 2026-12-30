import './app.css';
import { RouterView } from '@brishstack/router';
import { render } from '@brishstack/web';
import { hydrate } from '@brishstack/web/hydrate';
import { makeRouter } from './router.tsx';

const app = document.querySelector('#app') as HTMLElement;
const data = document.querySelector('script#data')?.textContent;
const router = makeRouter({ data });
await router.ready();
// `npx vite` has no server part: there the page starts empty.
if (data) hydrate(() => <RouterView router={router} />, app);
else render(() => <RouterView router={router} />, app);
