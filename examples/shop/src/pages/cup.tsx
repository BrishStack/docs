/** A cup of tea, seen from above. It is drawn, so there is no picture to wait for. */
export const Cup = (props: { colour: string; class?: string }) => (
  <svg viewBox="0 0 120 120" aria-hidden="true" class={props.class}>
    <circle cx="60" cy="60" r="52" fill="var(--color-surface)" stroke="var(--color-line)" />
    <path d="M91 42c18-8 26 4 20 13s-13 10-17 11" fill="none" stroke="var(--color-edge)" stroke-width="5" stroke-linecap="round" />
    <circle cx="60" cy="60" r="36" fill="#fff" stroke="var(--color-edge)" stroke-width="1.5" />
    <circle cx="60" cy="60" r="31" fill={props.colour} />
    <path d="M38 50a25 25 0 0 1 20-14" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".5" />
  </svg>
);
