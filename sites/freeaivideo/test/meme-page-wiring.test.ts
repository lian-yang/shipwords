import { type ComponentType, createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { getLocale, overwriteGetLocale } from '~/paraglide/runtime.js';
import { Route as KissingRoute } from '../src/routes/ai-kissing-video-generator';
import { Route as SurpriseKissRoute } from '../src/routes/ai-surprise-kiss';
import { PAGES } from '../src/routes/sitemap[.]xml';
import { getPromptPreset } from '../src/site/prompt-presets';

type MemeRoute = { Route: { options: { component?: ComponentType } } };

// A page batch can add dozens of routes at once, and one wiring slip would ship a button that opens
// an empty generator. So every meme page is rendered in both languages and each prompt link resolved.
// A page named for what people search for, not for a trend, keeps its own file name, so the glob misses it.
const named = [
  ['/ai-surprise-kiss', SurpriseKissRoute],
  ['/ai-kissing-video-generator', KissingRoute],
] as const;

const pages = [
  ...Object.entries(import.meta.glob<MemeRoute>('../src/routes/*-ai.tsx', { eager: true })).map(
    ([file, module]) => ({
      path: `/${file
        .split('/')
        .pop()
        ?.replace(/\.tsx$/, '')}`,
      component: module.Route.options.component,
    }),
  ),
  ...named.map(([path, route]) => ({ path, component: route.options.component })),
];

describe('meme page wiring', () => {
  for (const locale of ['en', 'zh'] as const) {
    it(`renders every meme page in ${locale} with prompt links that resolve`, () => {
      const originalGetLocale = getLocale;
      overwriteGetLocale(() => locale);
      try {
        for (const { path, component } of pages) {
          if (!component) throw new Error(`Missing page component for ${path}`);
          const html = renderToStaticMarkup(createElement(component));
          expect(html, `${path}: heading`).toContain('<h1');
          const presets = [...html.matchAll(/href="\/\?preset=([^&#]+)#tool"/g)].map(
            (match) => match[1] ?? '',
          );
          // The opening call to action and the closing link both load the page's own prompt.
          expect(presets.length, `${path}: prompt links`).toBeGreaterThanOrEqual(2);
          for (const preset of presets)
            expect(getPromptPreset(preset), `${path}: preset ${preset}`).toBeTruthy();
        }
      } finally {
        overwriteGetLocale(originalGetLocale);
      }
    });
  }

  it('lists every meme page in the sitemap', () => {
    const paths = new Set(pages.map((page) => page.path));
    for (const path of paths) expect(PAGES, path).toContain(path);
    for (const path of PAGES.filter((page) => page.endsWith('-ai'))) expect(paths, path).toContain(path);
  });
});
