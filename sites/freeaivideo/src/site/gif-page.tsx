import { pageHead } from '@shipwords/core/seo';
import { useEffect, useState } from 'react';
import type { GifSlug } from '~/gif-pages';
import { m } from '~/paraglide/messages.js';
import { getLocale } from '~/paraglide/runtime.js';
import site from '../../site.config';
import { GifControls } from './gif-export';

const pages = {
  'ai-gif-generator': {
    title: m.gif_general_title,
    seo: m.gif_general_seo,
    alt: m.gif_general_alt,
    effect: m.gif_general_effect,
    photo: '/examples/product-input.jpg',
    sample: '/gif-samples/bottle',
    width: 185,
    intro: m.gif_general_intro,
    prompt: m.gif_general_prompt,
    tip: m.gif_general_tip,
  },
  'ai-kissing-gif': {
    title: m.gif_kiss_title,
    seo: m.gif_kiss_seo,
    alt: m.gif_kiss_alt,
    effect: m.gif_kiss_effect,
    photo: '/gif-samples/couple.jpg',
    sample: '/gif-samples/couple',
    width: 320,
    intro: m.gif_kiss_intro,
    prompt: m.gif_kiss_prompt,
    tip: m.gif_kiss_tip,
  },
  'ai-dance-gif': {
    title: m.gif_dance_title,
    seo: m.gif_dance_seo,
    alt: m.gif_dance_alt,
    effect: m.gif_dance_effect,
    photo: '/gif-samples/corgi.jpg',
    sample: '/gif-samples/corgi',
    width: 218,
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
    title: page.seo(),
    description: page.intro(),
    path: `/${slug}`,
    image: `${site.url}${page.sample}-still.jpg`,
    jsonLd: [
      {
        '@type': 'WebApplication',
        name: page.title(),
        url: `${site.url}/${slug}`,
        applicationCategory: 'MultimediaApplication',
        operatingSystem: 'Web',
        description: page.intro(),
        inLanguage: getLocale(),
        image: {
          '@type': 'ImageObject',
          contentUrl: `${site.url}${page.sample}.gif`,
          thumbnailUrl: `${site.url}${page.sample}-still.jpg`,
          encodingFormat: 'image/gif',
          width: page.width,
          height: 320,
          caption: page.effect(),
        },
        offers: {
          '@type': 'Offer',
          name: m.gif_local_offer(),
          description: m.gif_offer_detail(),
          price: 0,
          priceCurrency: 'USD',
        },
      },
    ],
  });
}
function GifExample({ slug }: { slug: GifSlug }) {
  const page = pages[slug];
  const sequence = slug === 'ai-kissing-gif';
  const [playing, setPlaying] = useState<boolean | null>(null);
  useEffect(() => {
    setPlaying(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);
  const gif = `${page.sample}.gif`;
  const still = `${page.sample}-still.jpg`;
  return (
    <figure className="gif-example">
      <div className="gif-pair">
        <div>
          {sequence ? m.gif_first() : m.gif_photo()}
          <img src={page.photo} alt={page.alt()} />
        </div>
        <div>
          GIF · 320 px · 8 fps
          <picture>
            {playing === null && <source media="(prefers-reduced-motion: reduce)" srcSet={still} />}
            <img src={playing === false ? still : gif} width={page.width} height={320} alt={page.title()} />
          </picture>
        </div>
      </div>
      <figcaption>{page.effect()}</figcaption>
      <div className="gif-actions">
        <button type="button" className="link-button" onClick={() => setPlaying(!playing)}>
          {playing ? m.gif_pause() : m.gif_play()}
        </button>
        <a href={gif} download>
          {m.gif_save()}
        </a>
        {sequence && (
          <a href="/gif-samples/kiss-sequence.mp4" download>
            {m.gif_source()}
          </a>
        )}
      </div>
    </figure>
  );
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
        <GifExample slug={slug} />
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
