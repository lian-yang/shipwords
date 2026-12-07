import { type ComponentType, createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { getLocale, overwriteGetLocale } from '~/paraglide/runtime.js';
import models from '../site.models';
import { Route as OmniRoute } from '../src/routes/gemini-omni-1-2-flash';
import { Route as HelloRoute } from '../src/routes/hello-2027-ai-video';
import { Route as ImageRoute } from '../src/routes/image-to-video-ai';
import { Route as ModelsRoute } from '../src/routes/models';
import { PAGES } from '../src/routes/sitemap[.]xml';
import { getPromptPreset } from '../src/site/prompt-presets';
import { modelRows, photoTrialModels, smallestCreditUnit } from '../src/site/public-offer';
import { VIDEO_OPTIONS } from '../src/video-options';

type Head = { meta: Record<string, string>[]; scripts?: { children: string }[] };
// Any head function matches, whatever context the router passes it.
type GuideRoute = { options: { component?: ComponentType; head?: (...args: never[]) => unknown } };

// The guide pages are not covered by the meme-page test (their files do not end in -ai.tsx), so they get the
// same wiring checks plus the ones a comparison page needs: a table, a visible date, and FAQ headings that
// match the structured data.
const pages = [
  ['/hello-2027-ai-video', HelloRoute],
  ['/image-to-video-ai', ImageRoute],
  ['/models', ModelsRoute],
  ['/gemini-omni-1-2-flash', OmniRoute],
] as const;

// React's static markup escaping for the characters that appear in questions.
const escapeHtml = (text: string) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#x27;');

/** The router's own head type is far wider than what this test reads. */
function headOf(route: GuideRoute): Head {
  const head = route.options.head?.() as Head | undefined;
  if (!head) throw new Error('Missing head');
  return head;
}

describe('model comparison rows', () => {
  it('covers every video model with options, durations and a price', () => {
    expect(modelRows.map((row) => row.id)).toEqual(
      models.filter((model) => model.kind === 'video').map((model) => model.id),
    );
    for (const row of modelRows) {
      expect(row.resolutions.length, row.id).toBeGreaterThan(0);
      expect(row.minDuration, row.id).toBeGreaterThan(0);
      expect(row.maxDuration, row.id).toBeGreaterThanOrEqual(row.minDuration);
      expect(row.minCredits, `${row.id}: lowest price`).toBeGreaterThan(0);
    }
  });

  it('gives each trial model the trial settings the generator uses', () => {
    const trialModels = models.filter((model) => model.guest);
    expect(modelRows.filter((row) => row.trial).map((row) => row.id)).toEqual(trialModels.map((m) => m.id));
    for (const model of trialModels) {
      expect(modelRows.find((row) => row.id === model.id)?.trial, model.id).toEqual(
        VIDEO_OPTIONS[model.id]!.trial,
      );
    }
    expect(photoTrialModels.map((row) => row.id)).toEqual(
      trialModels.filter((model) => model.maxReferences > 0).map((model) => model.id),
    );
  });

  it('reads a single credit price from the smallest pack', () => {
    expect(smallestCreditUnit).toBeCloseTo(4.99 / 100, 6);
  });
});

describe('guide pages', () => {
  for (const locale of ['en', 'zh'] as const) {
    it(`renders each guide page in ${locale} with wired links, a table, a date and matching FAQ headings`, () => {
      const originalGetLocale = getLocale;
      overwriteGetLocale(() => locale);
      try {
        for (const [path, route] of pages) {
          const Component = route.options.component;
          if (!Component) throw new Error(`Missing page component for ${path}`);
          const html = renderToStaticMarkup(createElement(Component));
          expect(html, `${path}: one h1`).toMatch(/^[\s\S]*?<h1/);
          expect(html.match(/<h1/g), `${path}: h1 count`).toHaveLength(1);
          // React writes the attribute as dateTime; HTML attribute names are case-insensitive.
          expect(html, `${path}: visible date`).toMatch(/<time datetime="/i);
          expect(html, `${path}: spec table`).toContain('<table class="spec-table">');
          // A guide page cites at least one outside source, as a citation with a real outbound link.
          expect(
            html.match(/<cite><a href="https:\/\/[^"]+"/g)?.length ?? 0,
            `${path}: cited source`,
          ).toBeGreaterThanOrEqual(1);
          expect(html.match(/<h3>/g)?.length ?? 0, `${path}: question headings`).toBeGreaterThanOrEqual(2);

          for (const [, preset] of html.matchAll(/href="\/\?preset=([^&#]+)#tool"/g))
            expect(getPromptPreset(preset ?? ''), `${path}: preset ${preset}`).toBeTruthy();
          for (const [, target] of html.matchAll(/href="(\/[^"#?]+)"/g))
            expect(PAGES, `${path}: link ${target}`).toContain(target);
          // JSX drops the newline between a closing link and the next text node, which glues two words together.
          expect(html.match(/<\/a>[A-Za-z0-9]/g), `${path}: space after links`).toBeNull();

          const head = headOf(route);
          const jsonLd = (head.scripts ?? []).map((script) => JSON.parse(script.children));
          const faq = jsonLd.find((entry) => entry['@type'] === 'FAQPage');
          expect(faq?.mainEntity?.length, `${path}: FAQ entries`).toBeGreaterThanOrEqual(4);
          for (const entry of faq.mainEntity) {
            expect(html, `${path}: visible question "${entry.name}"`).toContain(
              `<h3>${escapeHtml(entry.name)}</h3>`,
            );
            expect(html, `${path}: visible answer`).toContain(escapeHtml(entry.acceptedAnswer.text));
          }
          expect(JSON.stringify(jsonLd), `${path}: structured data uses the page URL`).toContain(path);

          if (locale === 'en') {
            const title = head.meta.find((item) => item.title)?.title ?? '';
            const description = head.meta.find((item) => item.name === 'description')?.content ?? '';
            expect(title.length, `${path}: title length`).toBeGreaterThanOrEqual(40);
            expect(title.length, `${path}: title length`).toBeLessThanOrEqual(60);
            expect(description.length, `${path}: description length`).toBeGreaterThanOrEqual(140);
            expect(description.length, `${path}: description length`).toBeLessThanOrEqual(160);
          }
        }
      } finally {
        overwriteGetLocale(originalGetLocale);
      }
    });
  }

  it('states free trial clip lengths read from the model configuration', () => {
    const originalGetLocale = getLocale;
    overwriteGetLocale(() => 'en');
    try {
      const range = (lengths: number[]) => `${Math.min(...lengths)} to ${Math.max(...lengths)} seconds`;
      const trialLengths = models
        .filter((model) => model.guest)
        .map((model) => VIDEO_OPTIONS[model.id]!.trial.duration);
      const photoLengths = photoTrialModels.map((row) => row.trial?.duration ?? 0);
      for (const [path, route, lengths] of [
        ['/hello-2027-ai-video', HelloRoute, trialLengths],
        ['/image-to-video-ai', ImageRoute, photoLengths],
      ] as const) {
        const Component = route.options.component;
        if (!Component) throw new Error(`Missing page component for ${path}`);
        const html = renderToStaticMarkup(createElement(Component));
        expect(html, `${path}: trial length range`).toContain(range(lengths));
      }
    } finally {
      overwriteGetLocale(originalGetLocale);
    }
  });

  it('gives the guide pages distinct titles and lists them in the sitemap', () => {
    const originalGetLocale = getLocale;
    overwriteGetLocale(() => 'en');
    try {
      const titles = pages.map(([, route]) => headOf(route).meta.find((item) => item.title)?.title);
      expect(new Set(titles).size).toBe(pages.length);
      for (const [path] of pages) expect(PAGES, path).toContain(path);
    } finally {
      overwriteGetLocale(originalGetLocale);
    }
  });
});
