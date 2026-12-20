import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { gifSlugs } from '../src/gif-pages';
import { PAGES } from '../src/routes/sitemap[.]xml';
import { GifIntro, gifPrompt } from '../src/site/gif-page';
import { JobCard } from '../src/site/job-feedback';

it('keeps original downloads and offers one GIF export per video only', () => {
  const html = renderToStaticMarkup(
    createElement(JobCard, {
      job: {
        id: 'job_gif',
        status: 'succeeded',
        createdAt: 0,
        finishedAt: 1,
        modelId: 'example',
        costCredits: 0,
        settlement: 'not_applicable',
        prompt: 'wave',
        error: null,
        outputs: [
          { mediaType: 'image/png', url: '/still.png' },
          { mediaType: 'video/mp4', url: '/clip.mp4' },
        ],
      },
      onCancel: () => {},
    }),
  );
  expect(html.match(/<summary>Export GIF<\/summary>/g)).toHaveLength(1);
  expect(html).toContain('href="/clip.mp4" download');
  expect(html).toContain('href="/still.png" download');
});

it('lists each GIF tool with its own prompt, local file picker and links to both siblings', () => {
  expect(new Set(gifSlugs.map(gifPrompt)).size).toBe(3);
  for (const slug of gifSlugs) {
    expect(PAGES).toContain(`/${slug}`);
    const html = renderToStaticMarkup(createElement(GifIntro, { slug, apply: () => {} }));
    expect(html).toContain('accept="video/*"');
    for (const other of gifSlugs.filter((id) => id !== slug)) expect(html).toContain(`href="/${other}"`);
  }
});
