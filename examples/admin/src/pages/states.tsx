import { type ErrorProps, Link } from '@brishstack/router';
import { button, strong } from '../look.tsx';
import { reason } from '../toaster.ts';
import { t } from '../words.ts';

const box = 'grid justify-items-start gap-4 py-10';

export const Loading = () => (
  <p role="status" class="mx-auto w-full max-w-5xl px-4 py-10 text-quiet">
    {t().loading}
  </p>
);
export const Failed = (props: ErrorProps) => (
  <div class={box}>
    <h1 class="text-3xl font-semibold">{t().failed}</h1>
    <p>{reason(props.error)}</p>
    <button type="button" class={strong} onClick={props.retry}>
      {t().tryAgain}
    </button>
  </div>
);
const Sorry = (props: { title: string; why: string }) => (
  <div class={box}>
    <h1 class="text-3xl font-semibold">{props.title}</h1>
    <p>{props.why}</p>
    <Link to="/" class={button}>
      {t().toStart}
    </Link>
  </div>
);
export const Missing = () => <Sorry title={t().notHere} why={t().notHereWhy} />;
export const NotForYou = () => <Sorry title={t().notForYou} why={t().notForYouWhy} />;
