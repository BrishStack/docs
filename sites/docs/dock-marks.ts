// BrishStack-vibe 200x200 app marks for the docs homepage Dock and Spotlight.
const at = (d: string, x: number, y: number, turn = 0) => `<path transform="translate(${x} ${y}) rotate(${turn})" d="${d}"`;
const drop = (r: number) => `M0 ${-r}H${r}V0A${r} ${r} 0 1 1 0 ${-r}Z`;
const grad = (id: string, a: string, b: string, x1 = 0, y1 = 0, x2 = 1, y2 = 1) =>
  `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;

export type AppMarkKey = 'playground' | 'cli' | 'icons' | 'settings' | 'packages' | 'wave' | 'search' | 'start' | 'brish';

export function appMark(key: AppMarkKey, suffix = 'dock'): string {
  const g = `am-${key}-${suffix}`;
  let inside = '';
  if (key === 'playground') {
    inside = `<defs>${grad(`${g}1`, '#ff9ad5', '#f0419b')}${grad(`${g}2`, '#f0419b', '#6d1fc9')}</defs>`
      + `<path d="M68 48L24 90A14 14 0 0 0 24 110L68 152V124L44 100L68 76Z" fill="url(#${g}1)"/>`
      + `<path d="M132 48L176 90A14 14 0 0 1 176 110L132 152V124L156 100L132 76Z" fill="url(#${g}2)"/>`
      + `${at(drop(26), 100, 100, 45)} fill="url(#${g}1)"/>`;
  } else if (key === 'cli') {
    inside = `<defs>${grad(`${g}1`, '#67e8f9', '#0891b2')}${grad(`${g}2`, '#0891b2', '#0f4c81', 0, 0, 1, 0)}</defs>`
      + `<path d="M104 138H169A17 17 0 0 1 186 155V172H121A17 17 0 0 1 104 155Z" fill="url(#${g}2)"/>`
      + `<path d="M20 32H68L122 88A20 20 0 0 1 122 116L68 172H20L76 102Z" fill="url(#${g}1)"/>`;
  } else if (key === 'icons') {
    inside = `<defs>${grad(`${g}1`, '#fde047', '#fbab18')}${grad(`${g}2`, '#fbab18', '#ea6a05')}</defs>`
      + `${at(drop(74), 96, 104)} fill="none" stroke="url(#${g}1)" stroke-width="30"/>`
      + `${at(drop(31), 113, 87)} fill="url(#${g}2)"/>`;
  } else if (key === 'settings') {
    inside = `<defs>${grad(`${g}1`, '#7dd3fc', '#2f7bff')}${grad(`${g}2`, '#2f7bff', '#5b21d6')}</defs>`
      + `<g fill="url(#${g}2)">`
      + `<rect x="85" y="14" width="30" height="32" rx="12"/>`
      + `<rect x="85" y="154" width="30" height="32" rx="12"/>`
      + `<rect x="14" y="85" width="32" height="30" rx="12"/>`
      + `<rect x="154" y="85" width="32" height="30" rx="12"/>`
      + `</g>`
      + `${at(drop(56), 100, 100)} fill="none" stroke="url(#${g}1)" stroke-width="26"/>`
      + `${at(drop(26), 100, 100)} fill="url(#${g}2)"/>`;
  } else if (key === 'packages') {
    inside = `<defs>${grad(`${g}1`, '#c4b5fd', '#a78bfa')}${grad(`${g}2`, '#a78bfa', '#7c3aed')}${grad(`${g}3`, '#7c3aed', '#5b21d6')}</defs>`
      + `${at(drop(46), 138, 62)} fill="url(#${g}1)"/>`
      + `${at(drop(46), 100, 100)} fill="url(#${g}2)"/>`
      + `${at(drop(46), 62, 138)} fill="url(#${g}3)"/>`;
  } else if (key === 'wave') {
    inside = `<defs>${grad(`${g}1`, '#38e1f5', '#1f7bff')}${grad(`${g}2`, '#4f7dff', '#5b3df5')}${grad(`${g}3`, '#8b5cf6', '#c026d3')}`
      + `<mask id="${g}m"><rect width="200" height="200" fill="#fff"/>${at(drop(57), 100, 90, -45)} stroke="#000" stroke-width="16"/></mask>`
      + `<mask id="${g}n"><rect width="200" height="200" fill="#fff"/>${at(drop(57), 100, 114, -45)} stroke="#000" stroke-width="16"/></mask></defs>`
      + `<g mask="url(#${g}n)">${at(drop(57), 100, 138, -45)} fill="url(#${g}3)"/></g>`
      + `<g mask="url(#${g}m)">${at(drop(57), 100, 114, -45)} fill="url(#${g}2)"/></g>`
      + `${at(drop(57), 100, 90, -45)} fill="url(#${g}1)"/>`;
  } else if (key === 'search') {
    inside = `<defs>${grad(`${g}1`, '#5eead4', '#12b5a6')}${grad(`${g}2`, '#12b5a6', '#0b6f7d')}</defs>`
      + `<path d="M126 126L168 168" fill="none" stroke="url(#${g}2)" stroke-width="28" stroke-linecap="round"/>`
      + `${at(drop(54), 86, 86)} fill="none" stroke="url(#${g}1)" stroke-width="24"/>`
      + `${at(drop(18), 96, 76)} fill="url(#${g}2)"/>`;
  } else if (key === 'start') {
    inside = `<defs>${grad(`${g}1`, '#a3e635', '#22b455')}${grad(`${g}2`, '#22b455', '#047a55')}</defs>`
      + `${at(drop(70), 100, 100)} fill="none" stroke="url(#${g}1)" stroke-width="24"/>`
      + `${at(drop(26), 116, 84)} fill="url(#${g}1)"/>`
      + `${at(drop(26), 84, 116, 180)} fill="url(#${g}2)"/>`;
  } else if (key === 'brish') {
    inside = `<defs>${grad(`${g}stem`, '#4d6f93', '#24425f')}${grad(`${g}up`, '#c9e8f3', '#7dbfe0')}${grad(`${g}down`, '#1c6ea8', '#4aa6d6')}</defs>`
      + `<path d="M29 10H60V50H100V140H60V190H29Z" fill="url(#${g}stem)"/>`
      + `${at(drop(47), 106, 57, -90)} fill="url(#${g}up)"/>`
      + `${at(drop(55), 114, 135, 180)} fill="url(#${g}down)"/>`;
  }
  return `<svg class="bs-mark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" aria-hidden="true">${inside}</svg>`;
}
