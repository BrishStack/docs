import { readFileSync } from 'node:fs';
import { scanText } from '@brishstack/css';
import { renderIcon } from '@brishstack/icons';
import { brandGithub, check, chevronDown, monitor, moon, pause, play, sun } from '@brishstack/icons/set';
import { Layout as BaseLayout, type View } from '@brishstack/press/theme';
import { html } from '@brishstack/web/html';
import { ssrRaw as raw } from '@brishstack/web/server';
import { brish, colours, letters, mark, word } from './marks.ts';
import { iconPage } from './icon-page.ts';
import { appMark } from '../docs/dock-marks.ts';
import { address, builder, inBangla, names, type Site, sites } from './sites.ts';

const icon = (of: Parameters<typeof renderIcon>[0], variant?: 'stroke' | 'fill') =>
  raw(renderIcon(of, { variant, size: '1.125rem', class: 'shrink-0' }));
// In the order of the rainbow, from left to right.
const clouds = ['icons', 'press', 'editor', 'ui', 'primitives', 'js', 'css', 'router', 'cli'] as const;
const rain = JSON.stringify({ row: letters('brishstack'), colours: Object.fromEntries(clouds.map((name) => [name, colours[name]])) });
/** A colour of that rainbow, from 0 to 1. */
const hue = (part: number) => {
  const at = part * (clouds.length - 1);
  const low = Math.floor(at);
  const of = (i: number) => colours[clouds[Math.min(i, clouds.length - 1)]!][1];
  return `color-mix(in oklab, ${of(low)}, ${of(low + 1)} ${Math.round((at - low) * 100)}%)`;
};
const hub = address('docs');
/** The words of a page in its language. Only the docs have pages in Bangla. */
const say = ({ language }: View) => (en: string, bn: string) => (language === 'bn' ? bn : en);
/** The docs in the language of the page. */
const inDocs = ({ language }: View) => (language === 'bn' ? '/bn' : '');
const about = (view: View, id: Site) => say(view)(sites[id][0], inBangla[id]);
const footer = [
  ['Learn', 'শিখুন', [['Start', 'শুরু', '/start'], ['CLI', 'CLI', '/cli'], ['The course', 'ধাপে ধাপে', '/learn'], ['Playground', 'Playground', '/playground'], ['Examples', 'উদাহরণ', '/examples'], ['Which package', 'কোন package-টা নেবেন', '/packages']]],
  ['Project', 'Project', [['Status', 'Status', '/project#status'], ['Versions', 'Versions', '/project#versions'], ['Browsers', 'Browsers', '/project#browsers'], ['Benchmarks', 'Benchmarks', '/project#benchmarks'], // Not in Bangla yet: without a name there, it is left out.
    ['Feedback', '', '/project#feedback'], ['Security', 'Security', '/project#security']]],
] as const;

/** Links to the other sites, also where a guide names a file on GitHub that is a page of ours. */
const toSites = (text: string) =>
  text
    .replaceAll('https://ui.brishstack.com/builder/', builder)
    // The README of js lists every function. The site has pages for them.
    .replaceAll('https://github.com/BrishStack/js/blob/main/README.md#reactive-core', `${address('js')}/docs/reference/`)
    .replaceAll('https://github.com/BrishStack/js/blob/main/README.md#store', `${address('js')}/docs/reference-store/`)
    .replace(/https:\/\/(\w+)\.brishstack\.com/g, (all, name) => (name in sites ? address(name) : all))
    .replace(/https:\/\/github\.com\/BrishStack\/(\w+)\/blob\/main\/docs\/([\w-]+)\.md/g, (all, name, page) =>
      name in sites && !['engine', 'releasing'].includes(page) ? `${address(name)}/docs/${page === 'index' ? '' : `${page}/`}` : all);

/** The numbers of a table, each with a bar. Every row has a scale of its own, or all share one when a row has one number. The first number is ours, or only
 * that of the row with a name in bold. */
const withBars = (text: string) =>
  text.replace(/<table>[\s\S]*?<\/table>/g, (table) => {
    if (!/<td[^>]*>[\d.,]+ (?:ms|µs|kB)<\/td>/.test(table)) return table;
    const of = (cell: string) => Number(cell.replace(/[^\d.]/g, ''));
    const cell = /<td[^>]*>([\d.,]+ (?:ms|µs|kB))<\/td>/g;
    const numbers = (text: string) => [...text.matchAll(cell)].map(([, number]) => of(number!));
    const isMarked = /<td[^>]*><strong>/.test(table);
    return table
      .replace(/<tr>[\s\S]*?<\/tr>/g, (row) => {
        const most = Math.max(...numbers(numbers(row).length > 1 ? row : table));
        let at = isMarked && !row.includes('<strong>') ? 1 : 0;
        return row.replace(cell, (_, text) => `<td><span class="bar${at++ ? '' : ' ours'}"><i style="--part:${(of(text) / most).toFixed(3)}"></i>${text}</span></td>`);
      })
      .replace(/<th[^>]*align-right[^>]*>/g, '<th>');
  });

/** The editor of the tutorial is not a part of the pages, so press does not see its classes. One page names them. */
const editorClasses = () => {
  const found = new Set<string>();
  for (const file of [new URL('../js/try/lesson.tsx', import.meta.url), new URL('../../playground/field.tsx', import.meta.url), new URL(import.meta.resolve('@brishstack/ui/splitter'))])
    scanText(readFileSync(file, 'utf8'), found);
  return [...found].filter((name) => /^(?!tut)[a-z][\w:()[\]./#%,=-]*$/.test(name)).join(' ');
};

/** A page of the tutorial stands alone, as the playground does: the way through its steps above, the text beside the code. */
const asTutorial = (text: string, links: { href: string; text: string; current?: unknown }[]) => {
  const steps = links.slice(1);
  const at = steps.findIndex(({ current }) => current) + 1;
  const editor = text.lastIndexOf('<div class="run alone"');
  const bar = `<nav class="tut-bar" aria-label="Steps"><p><b>${at ? `Step ${at} of ${steps.length}` : `${steps.length} steps`}</b><span data-done></span></p><ol>${steps
    .map(({ href, text }, i) => `<li><a href="${href}" title="${text}" data-step="${i + 1}"${i + 1 === at ? ' aria-current="step"' : ''}><span aria-hidden="true">${i + 1}</span><span class="sr-only">${text}</span></a></li>`)
    .join('')}</ol></nav>`;
  if (!at) return `<template class="${editorClasses()}"></template><div class="tut tut-start">${bar}</div>${text}`;
  return `<div class="tut">${bar}</div><div class="tut-text" id="tut-text" role="region" aria-label="What to do" tabindex="0">${text.slice(0, editor)}</div>${text.slice(editor)}`;
};

const themes = [['light', 'Light', sun], ['dark', 'Dark', moon], ['device', 'System', monitor]] as const;
/** Light, dark, or as the device. The script of all sites, rain.js, does what is chosen. */
const ThemeMenu = (view: View) => html`<details class="menu theme needs-script">
  <summary>${themes.map(([id, , of]) => html`<span class=${`theme-${id}`}>${icon(of)}<span class="sr-only">${view.texts[id]}</span></span>`)}${icon(chevronDown)}</summary>
  <ul>${themes.map(([id, name, of]) => html`<li><button type="button" data-theme-pick=${id} aria-pressed="false">${icon(of)}<span>${name}</span>${icon(check)}</button></li>`)}</ul>
</details>`;

export const parts = (own: Site) => {
  const Header = (view: View) => {
    const { SearchButton, Languages } = view.parts;
    const t = say(view);
    return html`<header class="contents">${view.notice ? html`<p class="press-notice">${view.notice}</p>` : null}<div class="top">
      <div class="top-in">
        <nav class="flex items-center gap-1" aria-label=${t('BrishStack sites', 'BrishStack-এর site')}><a class="brand" href=${view.home} aria-label=${`BrishStack ${own}, ${t('home', 'home')}`}>${raw(mark(own, 32))}${raw(word(own, 15))}</a>
        <details class="menu family">
          <summary><span class="sr-only">${t('All BrishStack sites', 'BrishStack-এর সব site')}</span>${icon(chevronDown)}</summary>
          <ul>${names.map(
            (id) => html`<li><a href=${id === 'docs' ? `${hub}${inDocs(view)}/` : address(id)} aria-current=${id === own ? 'true' : undefined}>${raw(mark(id, 36))}<span><b>${id}</b>${about(view, id) ? html`<small>${about(view, id)}</small>` : null}</span></a></li>`,
          )}<li class="family-cli"><a href=${`${hub}${inDocs(view)}/cli/`}>${raw(mark('cli', 36))}<span><b>cli</b><small>${t('Create, run & check everything (brishstack · bstack)', 'Create, run আর check, সব এখানে (brishstack · bstack)')}</small></span></a></li></ul>
        </details></nav>
        <nav aria-label=${view.texts.main} class="top-nav">${view.nav.map((link) => html`<a class="nav" href=${link.href} aria-current=${link.current}>${link.text}</a>`)}</nav>
        <div class="tools">${SearchButton(view)}${Languages(view)}${ThemeMenu(view)}<a class="github" href=${`https://github.com/BrishStack/${own}`} aria-label="GitHub">${icon(brandGithub, 'fill')}</a></div>
      </div>
    </div></header>`;
  };
  const Footer = (view: View) => {
    const t = say(view);
    return html`<footer class="foot">
    <div class="foot-in">
      <div class="foot-own"><p class="foot-logo">${raw(brish(56))}${raw(word('brishstack', 21))}</p><p>${t('MIT licensed. Made with ', 'MIT license। Site-টা বানানো ')}<a href=${address('press')}>press</a>${t('.', ' দিয়ে।')}</p><p>${t('No cookies, no trackers. Your choice of light or dark stays in this browser.', 'Cookie নেই, tracker-ও নেই। Light না dark বেছেছেন, সেটাও শুধু আপনার browser-এই থাকে।')}</p></div>
      ${footer.map(([name, bangla, links]) => html`<nav aria-label=${t(name, bangla)}><h2>${t(name, bangla)}</h2><ul>${links.filter(([text, bangla]) => t(text, bangla)).map(([text, bangla, to]) => html`<li><a href=${hub + inDocs(view) + to}>${t(text, bangla)}</a></li>`)}</ul></nav>`)}
    </div>
    <div class="rain" data-rain=${rain}>
      <canvas aria-hidden="true"></canvas>
      <div class="dry" aria-hidden="true">${raw(word('brishstack', 190, 'var(--color-line)'))}</div>
      <nav aria-label=${t('Packages', 'Package')}><ul class="clouds">${clouds.map((id, i) => html`<li style=${`--at:${i};--glow:${colours[id][1]}`}><a href=${id === 'cli' ? `${hub}${inDocs(view)}/cli/` : address(id)} data-cloud=${id}>${raw(mark(id, 64))}<span>${id}</span>${own === 'docs' ? null : html`<span class="cloud-card" aria-hidden="true">${id === 'cli' ? 'Create, run & check everything' : about(view, id)}</span>`}</a></li>`)}</ul></nav>
      <div class="rain-end"><div class="pour">
        ${own === 'docs' ? html`<ul class="drops" aria-hidden="true">${[...'brishstack'].map((_, i) => html`<li style=${`--hue:${hue(i / 9)}`}></li>`)}</ul>` : null}
        <button type="button" data-rain-toggle="" hidden>${icon(pause)}${icon(play)}</button>
      </div></div>
    </div>
  </footer>`;
  };
  const Layout = (view: View) => {
    const group = view.groups.find(({ links }) => links.some(({ current }) => current));
    const crumbs =
      view.kind === 'guide'
        ? `<p class="crumbs"><a href="${view.home}">${own}</a>${group?.text ? `<span aria-hidden="true">/</span>${group.text}` : ''}</p>`
        : '';
    // Of the many icons, the list at the side has those of one group.
    if (own === 'icons' && group?.links[0]?.href.startsWith('/icon/')) {
      const way = `<p class="crumbs"><a href="${view.home}">icons</a><span aria-hidden="true">/</span><a href="/docs/all/">All icons</a><span aria-hidden="true">/</span>${group.text}</p>`;
      return BaseLayout({ ...view, groups: [group], html: way + iconPage(view.html, { ...view, groups: [group] }) });
    }
    const text = own === 'js' && group?.links[0]?.href === '/tutorial/' ? asTutorial(view.html, group.links) : crumbs + view.html;
    // The first page is a front, not a guide: the name at the top leads to it.
    const groups = view.groups.map((each) => ({ ...each, links: each.links.filter(({ href }) => href !== view.home) })).filter(({ links }) => links.length);
    return BaseLayout({ ...view, groups, html: toSites(text) });
  };
  // press makes a section of every `##`. What stands above the first one is the opening, and the last one is the last call.
  const Home = (view: View) => {
    if (own === 'docs') {
      const t = say(view);
      const to = inDocs(view);
      const urls = Object.fromEntries(names.map((n) => [n, address(n)]));
      const dockConfig = JSON.stringify({ urls });
      const dockApps = [
        ['playground', t('Live Playground', 'Playground'), t('Playground', 'Playground'), 'ic-play'],
        ['cli', 'CLI Studio', 'CLI Studio', 'ic-cli'],
        ['icons', t('Icon Finder', 'Icon Finder'), t('Icon Finder', 'Icon Finder'), 'ic-icons'],
        ['settings', t('System Settings', 'Settings'), t('Settings', 'Settings'), 'ic-settings'],
        ['packages', t('Packages', 'Package'), t('Packages', 'Package'), 'ic-packages'],
      ] as const;
      return html`<link rel="stylesheet" href="/assets/dock.css">
      <link rel="stylesheet" href="/assets/mice/home.css">
      <div class="front-docs-minimal mac-stage" data-soft-keep="">
        <div class="sr-only">
          <h1>${t('BrishStack — Nine packages made for each other', 'BrishStack — নয়টা package, একটার সঙ্গে আরেকটা মিলিয়ে বানানো')}</h1>
          <p>${t('Nine MIT-licensed TypeScript packages built to work together or standalone:', 'নয়টা TypeScript package, license MIT। সব একসঙ্গে নিন, বা যেটা লাগে সেটা:')} @brishstack/js, @brishstack/css, @brishstack/primitives, @brishstack/icons, @brishstack/ui, @brishstack/router, @brishstack/press, @brishstack/editor, ${t('and ', '')}@brishstack/cli.</p>
          <nav aria-label=${t('Ecosystem summary', 'এক নজরে')}>
            <ul>
              <li><a href=${`${to}/start/`}>${t('Start with a small app', 'ছোট একটা app দিয়ে শুরু করুন')}</a></li>
              <li><a href=${`${to}/learn/`}>${t('Learn BrishStack', 'BrishStack শিখুন')}</a></li>
              <li><a href=${`${to}/playground/`}>${t('Playground', 'Playground')}</a></li>
              <li><a href=${`${to}/examples/`}>${t('Examples', 'উদাহরণ')}</a></li>
              <li><a href=${`${to}/cli/`}>${t('One CLI for the ecosystem', 'এক CLI-তেই সব')}</a></li>
              ${names.filter((n) => n !== 'docs').map((n) => html`<li><a href=${address(n)}>@brishstack/${n}${about(view, n) ? ` — ${about(view, n)}` : ''}</a></li>`)}
              <li><a href=${`${to}/cli/`}>@brishstack/cli — ${t('Interactive wizard, live dev hub, doctor, and lockstep upgrades.', 'Project create, dev server, health check আর upgrade, সব এক command-এ।')}</a></li>
            </ul>
          </nav>
        </div>
        <div id="macDesktop" lang=${view.language} role="region" aria-label=${t('BrishStack desktop windows', 'BrishStack desktop')} data-dock-config=${dockConfig}></div>
        <div class="mac-dock-hotzone" id="macDockHotzone" aria-hidden="true"></div>
        <nav class="mac-dock-wrap" aria-label=${t('BrishStack Dock', 'BrishStack dock')}>
          <div class="mac-dock" id="macDock">
            ${dockApps.map(([id, label, tip, cls]) => html`<div class="mac-dock-slot" data-app=${id}>
              <button type="button" class=${`mac-app ${cls}`} data-dock-app=${id} aria-label=${label}>${raw(appMark(id))}</button>
              <span class="mac-tip">${tip}</span>
              <span class="mac-dot"></span>
            </div>`)}
            <span class="mac-dock-sep" aria-hidden="true"></span>
            <div class="mac-dock-slot" data-action-slot="wave">
              <button type="button" class="mac-app ic-wave" data-dock-action="wave" aria-label=${t('Rain Wave', 'Rain wave')}>${raw(appMark('wave'))}</button>
              <span class="mac-tip">${t('Rain Wave', 'Rain wave')}</span>
            </div>
            <div class="mac-dock-slot" data-action-slot="search">
              <button type="button" class="mac-app ic-search" data-dock-action="search" aria-label=${t('Search', 'Search')}>${raw(appMark('search'))}</button>
              <span class="mac-tip">${t('Search', 'Search')} ⌘K</span>
            </div>
            <div class="mac-dock-slot" data-action-slot="start">
              <a class="mac-app ic-start" href=${`${to}/start/`} aria-label=${t('Get Started', 'শুরু করুন')}>${raw(appMark('start'))}</a>
              <span class="mac-tip">${t('Get Started', 'শুরু করুন')} →</span>
            </div>
          </div>
        </nav>
        <div class="mac-card" id="macCard" lang=${view.language} role="tooltip" aria-hidden="true">
          <div class="mac-card-head">
            <span class="mac-card-dot" id="mcDot"></span>
            <span class="mac-card-name" id="mcName"></span>
            <span class="mac-card-stat" id="mcStat"></span>
          </div>
          <p class="mac-card-desc" id="mcDesc"></p>
        </div>
        <div class="mac-toast" id="macToast" lang=${view.language} role="status"></div>
      </div>
      <script type="module" src="/assets/dock.js"></script>
      <script type="module" src="/assets/mice/scene.js"></script>`;
    }
    const drawn = withBars(
      view.html.replace(/(<li>.*?)<code>(\w+)<\/code>/g, (all, start, id) =>
        id in sites || id === 'cli' ? `${start}${mark(id as Parameters<typeof mark>[0], 36)}<small>${id}</small>` : all),
    );
    const at = drawn.indexOf('<section');
    const last = drawn.lastIndexOf('<section');
    return html`<div class=${`front guide front-${own}`}>
      <section class="opening">${raw(drawn.slice(0, at))}</section>
      ${raw(drawn.slice(at, last))}${raw(drawn.slice(last).replace('<section', '<section class="last"').replace('</section>', `<div class="last-mark" aria-hidden="true">${mark(own, 420)}</div></section>`))}
    </div>`;
  };
  return { Header, Layout, Home, Footer };
};
