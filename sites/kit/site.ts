import { type Config, defineConfig } from '@brishstack/press';
import { parts } from './parts.ts';
import { address, type Site } from './sites.ts';

/** The settings that all eight sites share. */
export const site = (own: Site, { without = [], sources = [], ...rest }: Config & { without?: string[] }) =>
  defineConfig({
    title: own === 'docs' ? 'BrishStack' : own,
    ...(process.env.ONLINE ? { site: address(own) } : {}),
    theme: './theme.css',
    icon: `../../../${own}/logo/${own}.svg`,
    script: '../kit/rain.js',
    notice: 'Not released yet. Names can still change.',
    updated: true,
    softNav: true,
    codeTheme: {
      light: '../../theme/brishstack-light.json',
      dark: '../../theme/brishstack-dark.json',
    },
    sources: [
      { from: 'home', at: '/' },
      ...(own === 'docs' || own === 'icons'
        ? []
        : [
            {
              from: `../../../${own}/docs`,
              at: '/docs',
              edit: `https://github.com/BrishStack/${own}/edit/main/docs/:path`,
              without,
            },
          ]),
      ...sources,
    ],
    parts: parts(own),
    ...rest,
  });
