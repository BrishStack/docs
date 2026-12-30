import type { View } from '@brishstack/press/theme';
import { type IconData, renderIcon } from '@brishstack/icons';
import * as set from '@brishstack/icons/set';

const icons = set as unknown as Record<string, IconData>;
const get = (name: string) => {
  const key = name.replace(/-(\w)/g, (_, letter: string) => letter.toUpperCase());
  return (icons[key] ?? icons[`${key}Icon`])!;
};
const lines = Array.from({ length: 25 }, (_, at) => `M${at} 0V24M0 ${at}H24`).join('');
const grid = `<svg class="ip-grid" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="${lines}" /><path class="ip-lines" d="M2 2H22V22H2ZM12 0V24M0 12H24" /></svg>`;

/** The pictures of the page of an icon. They are drawn here, so that they are there without a script. */
export function iconPage(text: string, view: View) {
  const name = view.title;
  const icon = get(name);
  const styles = (['stroke', 'fill'] as const)
    .map((variant) => {
      const file = renderIcon(icon, { variant, size: 24 });
      const sizes = [16, 20, 24, 32, 48].map((size) => `<li>${renderIcon(icon, { variant, size })}<span>${size}</span></li>`).join('');
      return `<figure><div class="ip-large">${grid}${renderIcon(icon, { variant, size: '100%' })}</div>
        <figcaption><b>${variant === 'fill' ? 'Fill' : 'Stroke'}</b><a href="data:image/svg+xml,${encodeURIComponent(file)}" download="${name}${variant === 'fill' ? '-fill' : ''}.svg">Save the SVG<span class="sr-only"> in ${variant}</span></a></figcaption>
        <ul aria-label="In pixels, ${variant}">${sizes}</ul></figure>`;
    })
    .join('');
  const near = view.groups[0]!.links.filter(({ current }) => !current).map(({ text, href }) => `<li><a href="${href}">${renderIcon(get(text), { size: 24 })}<span>${text}</span></a></li>`).join('');
  const copy = text.indexOf('<h2');
  return `${text.slice(0, copy)}<div class="ip">${styles}</div>${text.slice(copy)}<ul class="ip-near">${near}</ul>`;
}
