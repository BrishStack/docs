import { renderIcon } from '@brishstack/icons';
import { brandGithub, chevronDown, pause, play } from '@brishstack/icons/set';
import { Layout as BaseLayout, type View } from '@brishstack/press/theme';
import { html } from '@brishstack/web/html';
import { ssrRaw as raw } from '@brishstack/web/server';
import { brish, colours, letters, mark, word } from './marks.ts';
import { appMark } from '../docs/dock-marks.ts';
import { address, builder, names, type Site, sites } from './sites.ts';

const icon = (of: Parameters<typeof renderIcon>[0], variant?: 'stroke' | 'fill') =>
  raw(renderIcon(of, { variant, size: '1.125rem', class: 'shrink-0' }));
// In the order of the rainbow, from left to right.
const clouds = ['icons', 'press', 'ui', 'primitives', 'js', 'css', 'router', 'cli'] as const;
const rain = JSON.stringify({ row: letters('brishstack'), colours: Object.fromEntries(clouds.map((name) => [name, colours[name]])) });
/** A colour of that rainbow, from 0 to 1. */
const hue = (part: number) => {
  const at = part * (clouds.length - 1);
  const low = Math.floor(at);
  const of = (i: number) => colours[clouds[Math.min(i, clouds.length - 1)]!][1];
  return `color-mix(in oklab, ${of(low)}, ${of(low + 1)} ${Math.round((at - low) * 100)}%)`;
};
const hub = address('docs');
const footer = [
  ['Learn', [['Start', '/start'], ['CLI', '/cli'], ['The course', '/learn'], ['Playground', '/playground'], ['Examples', '/examples'], ['Which package', '/packages']]],
  ['Project', [['Status', '/project#status'], ['Versions', '/project#versions'], ['Browsers', '/project#browsers'], ['Benchmarks', '/project#benchmarks'], ['Security', '/project#security']]],
] as const;

/** Links to the other sites, also where a guide names a file on GitHub that is a page of ours. */
const toSites = (text: string) =>
  text
    .replaceAll('https://ui.brishstack.com/builder/', builder)
    .replace(/https:\/\/(\w+)\.brishstack\.com/g, (all, name) => (name in sites ? address(name) : all))
    .replace(/https:\/\/github\.com\/BrishStack\/(\w+)\/blob\/main\/docs\/([\w-]+)\.md/g, (all, name, page) =>
      name in sites && !['engine', 'releasing'].includes(page) ? `${address(name)}/docs/${page === 'index' ? '' : `${page}/`}` : all);

/** The numbers of a table, each with a bar. Every row has a scale of its own, or all share one when a row has one number. */
const withBars = (text: string) =>
  text.replace(/<table>[\s\S]*?<\/table>/g, (table) => {
    if (!/<td[^>]*>[\d.,]+ (?:ms|µs|kB)<\/td>/.test(table)) return table;
    const of = (cell: string) => Number(cell.replace(/[^\d.]/g, ''));
    const cell = /<td[^>]*>([\d.,]+ (?:ms|µs|kB))<\/td>/g;
    const numbers = (text: string) => [...text.matchAll(cell)].map(([, number]) => of(number!));
    return table
      .replace(/<tr>[\s\S]*?<\/tr>/g, (row) => {
        const most = Math.max(...numbers(numbers(row).length > 1 ? row : table));
        let at = 0;
        return row.replace(cell, (_, text) => `<td><span class="bar${at++ ? '' : ' ours'}"><i style="--part:${(of(text) / most).toFixed(3)}"></i>${text}</span></td>`);
      })
      .replace(/<th[^>]*align-right[^>]*>/g, '<th>');
  });

export const parts = (own: Site) => {
  const Header = (view: View) => {
    const { SearchButton, Languages, ThemeButton } = view.parts;
    return html`<header class="contents"><p class="press-notice">${view.notice}</p><div class="top">
      <div class="top-in">
        <nav class="flex items-center gap-1" aria-label="BrishStack sites"><a class="brand" href=${view.home} aria-label=${`BrishStack ${own}, home`}>${raw(mark(own, 32))}${raw(word(own, 15))}</a>
        <details class="menu family">
          <summary><span class="sr-only">All BrishStack sites</span>${icon(chevronDown)}</summary>
          <ul>${names.map(
            (id) => html`<li><a href=${address(id)} aria-current=${id === own ? 'true' : undefined}>${raw(mark(id, 36))}<span><b>${id}</b><small>${sites[id][0]}</small></span></a></li>`,
          )}<li class="family-cli"><a href=${`${hub}/cli/`}>${raw(mark('cli', 36))}<span><b>cli</b><small>Create, run &amp; check everything (brishstack · bstack)</small></span></a></li></ul>
        </details></nav>
        <nav aria-label=${view.texts.main} class="top-nav">${view.nav.map((link) => html`<a class="nav" href=${link.href} aria-current=${link.current}>${link.text}</a>`)}</nav>
        <div class="tools">${SearchButton(view)}${Languages(view)}${ThemeButton(view)}<a class="github" href=${`https://github.com/BrishStack/${own}`} aria-label="GitHub">${icon(brandGithub, 'fill')}</a></div>
      </div>
    </div></header>`;
  };
  const Footer = () => html`<footer class="foot">
    <div class="foot-in">
      <div class="foot-own"><p class="foot-logo">${raw(brish(56))}${raw(word('brishstack', 21))}</p><p>MIT licensed. Made with <a href=${address('press')}>press</a>.</p><p>No cookies, no trackers. Your choice of light or dark stays in this browser.</p></div>
      ${footer.map(([name, links]) => html`<nav aria-label=${name}><h2>${name}</h2><ul>${links.map(([text, to]) => html`<li><a href=${hub + to}>${text}</a></li>`)}</ul></nav>`)}
    </div>
    <div class="rain" data-rain=${rain}>
      <canvas aria-hidden="true"></canvas>
      <div class="dry" aria-hidden="true">${raw(word('brishstack', 190, 'var(--color-line)'))}</div>
      <nav aria-label="Packages"><ul class="clouds">${clouds.map((id, i) => html`<li style=${`--at:${i};--glow:${colours[id][1]}`}><a href=${id === 'cli' ? `${hub}/cli/` : address(id)} data-cloud=${id}>${raw(mark(id, 64))}<span>${id}</span></a></li>`)}</ul></nav>
      <div class="rain-end"><div class="pour">
        <p>Hold to pour</p>
        <ul class="drops" aria-hidden="true">${[...'brishstack'].map((_, i) => html`<li style=${`--hue:${hue(i / 9)}`}></li>`)}</ul>
        <button type="button" data-rain-toggle="" hidden>${icon(pause)}${icon(play)}</button>
      </div></div>
    </div>
  </footer>`;
  const Layout = (view: View) => {
    const group = view.groups.find(({ links }) => links.some(({ current }) => current));
    const crumbs =
      view.kind === 'guide'
        ? `<p class="crumbs"><a href="${view.home}">${own}</a>${group?.text ? `<span aria-hidden="true">/</span>${group.text}` : ''}</p>`
        : '';
    // The first page is a front, not a guide: the name at the top leads to it.
    const groups = view.groups.map((each) => ({ ...each, links: each.links.filter(({ href }) => href !== view.home) })).filter(({ links }) => links.length);
    return BaseLayout({ ...view, groups, html: crumbs + toSites(view.html) });
  };
  // press makes a section of every `##`. What stands above the first one is the opening, and the last one is the last call.
  const Home = (view: View) => {
    if (own === 'docs') {
      const urls = Object.fromEntries(names.map((n) => [n, address(n)]));
      const dockConfig = JSON.stringify({ urls });
      const dockApps = [
        ['playground', 'Live Playground', 'Playground', 'ic-play'],
        ['cli', 'CLI Studio', 'CLI Studio', 'ic-cli'],
        ['icons', 'Icon Finder', 'Icon Finder', 'ic-icons'],
        ['settings', 'System Settings', 'Settings', 'ic-settings'],
        ['packages', 'Packages', 'Packages', 'ic-packages'],
      ] as const;
      return html`<link rel="stylesheet" href="/assets/dock.css">
      <link rel="stylesheet" href="/assets/mice/home.css">
      <noscript><style>.mac-dock-wrap, #macDesktop, .mac-card { display: none !important; }</style></noscript>
      <div class="front-docs-minimal mac-stage">
        <div class="sr-only">
          <h1>BrishStack — Eight packages made for each other</h1>
          <p>Eight MIT-licensed TypeScript packages built to work together or standalone: @brishstack/js, @brishstack/css, @brishstack/primitives, @brishstack/icons, @brishstack/ui, @brishstack/router, @brishstack/press, and @brishstack/cli.</p>
          <nav aria-label="Ecosystem summary">
            <ul>
              <li><a href="/start/">Start with a small app</a></li>
              <li><a href="/learn/">Learn BrishStack</a></li>
              <li><a href="/playground/">Playground</a></li>
              <li><a href="/examples/">Examples</a></li>
              <li><a href="/cli/">One CLI for the ecosystem</a></li>
              ${names.filter((n) => n !== 'docs').map((n) => html`<li><a href=${address(n)}>@brishstack/${n} — ${sites[n][0]}</a></li>`)}
              <li><a href="/cli/">@brishstack/cli — Interactive wizard, live dev hub, doctor, and lockstep upgrades.</a></li>
            </ul>
          </nav>
        </div>
        <div id="macDesktop" role="region" aria-label="BrishStack desktop windows" data-dock-config=${dockConfig}></div>
        <div class="mac-dock-hotzone" id="macDockHotzone" aria-hidden="true"></div>
        <nav class="mac-dock-wrap" aria-label="BrishStack Dock">
          <div class="mac-dock" id="macDock">
            ${dockApps.map(([id, label, tip, cls]) => html`<div class="mac-dock-slot" data-app=${id}>
              <button type="button" class=${`mac-app ${cls}`} data-dock-app=${id} aria-label=${label}>${raw(appMark(id))}</button>
              <span class="mac-tip">${tip}</span>
              <span class="mac-dot"></span>
            </div>`)}
            <span class="mac-dock-sep" aria-hidden="true"></span>
            <div class="mac-dock-slot" data-action-slot="wave">
              <button type="button" class="mac-app ic-wave" data-dock-action="wave" aria-label="Rain Wave">${raw(appMark('wave'))}</button>
              <span class="mac-tip">Rain Wave</span>
            </div>
            <div class="mac-dock-slot" data-action-slot="search">
              <button type="button" class="mac-app ic-search" data-dock-action="search" aria-label="Search">${raw(appMark('search'))}</button>
              <span class="mac-tip">Search ⌘K</span>
            </div>
            <div class="mac-dock-slot" data-action-slot="start">
              <a class="mac-app ic-start" href="/start/" aria-label="Get Started">${raw(appMark('start'))}</a>
              <span class="mac-tip">Get Started →</span>
            </div>
          </div>
        </nav>
        <div class="mac-card" id="macCard" role="tooltip" aria-hidden="true">
          <div class="mac-card-head">
            <span class="mac-card-dot" id="mcDot"></span>
            <span class="mac-card-name" id="mcName"></span>
            <span class="mac-card-stat" id="mcStat"></span>
          </div>
          <p class="mac-card-desc" id="mcDesc"></p>
        </div>
        <div class="mac-toast" id="macToast" role="status"></div>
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
