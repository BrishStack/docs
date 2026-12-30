import { createToaster } from '@brishstack/primitives/toast';
import { Refused } from './server.ts';
import { t } from './words.ts';

export const toaster = createToaster({ duration: 6000, max: 3 });

/** Why it did not work, in the words of the page. */
export const reason = (error: unknown) => (error instanceof Refused ? t().problems[error.problem] : String(error));
export const failed = (error: unknown) => toaster.add({ title: t().failed, description: reason(error), urgent: true });
