import { createToaster } from '@brishstack/ui/toast';

export const toaster = createToaster();

/** Says that something did not work, with the words of the server. */
export const failed = (title: string, error: unknown) =>
  toaster.add({ title, description: error instanceof Error ? error.message : String(error), variant: 'danger' });
