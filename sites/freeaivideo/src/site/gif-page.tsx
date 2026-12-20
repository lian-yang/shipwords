import { pageHead } from '@shipwords/core/seo';
import { useState } from 'react';
import type { GifSlug } from '~/gif-pages';
import { m } from '~/paraglide/messages.js';
import site from '../../site.config';
import { GifControls } from './gif-export';

const pages = {
  'ai-gif-generator': {
    title: m.gif_general_title,
    intro: m.gif_general_intro,
    prompt: m.gif_general_prompt,
    tip: m.gif_general_tip,
  },
  'ai-kissing-gif': {
    title: m.gif_kiss_title,
    intro: m.gif_kiss_intro,
    prompt: m.gif_kiss_prompt,
    tip: m.gif_kiss_tip,
  },
  'ai-dance-gif': {
    title: m.gif_dance_title,
    intro: m.gif_dance_intro,
    prompt: m.gif_dance_prompt,
    tip: m.gif_dance_tip,
  },
};

export function gifPrompt(slug: GifSlug) {
  return pages[slug].prompt();
}
export function gifHead(slug: GifSlug) {
  const page = pages[slug];
  return pageHead(site, {
    title: `${page.title()} | ${site.name}`,
    description: page.intro(),
    path: `/${slug}`,
    image: `${site.url}/og.jpg`,
    jsonLd: [
      {
        '@type': 'WebApplication',
        name: page.title(),
        url: `${site.url}/${slug}`,
        applicationCategory: 'MultimediaApplication',
        operatingSystem: 'Web',
      },
    ],
  });
}
export function GifIntro({ slug, apply }: { slug: GifSlug; apply: (prompt: string) => void }) {
  const page = pages[slug];
  const [file, setFile] = useState<File>();
  return (
    <>
      <div className="gif-copy">
        <h1>{page.title()}</h1>
        <p>{page.intro()}</p>
        <button className="link-button" type="button" onClick={() => apply(page.prompt())}>
          {m.gif_try()} →
        </button>
        <div className="gif-file">
          <strong>{m.gif_own()}</strong>
          <p>{m.gif_private()}</p>
          <input
            type="file"
            accept="video/*"
            aria-label={m.gif_choose()}
            onChange={(event) => setFile(event.target.files?.[0])}
          />
          {file && <GifControls key={file.name + file.lastModified + file.size} source={file} />}
        </div>
      </div>
      <div className="gif-notes">
        <h2>{m.gif_how()}</h2>
        <p>{m.gif_steps()}</p>
        <p>{page.tip()}</p>
        <nav aria-label={m.gif_more()}>
          {Object.entries(pages)
            .filter(([id]) => id !== slug)
            .map(([id, p]) => (
              <a key={id} href={`/${id}`}>
                {p.title()}
              </a>
            ))}
        </nav>
      </div>
    </>
  );
}
