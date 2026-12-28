import { ArrowRight, Search } from 'lucide-react';
import { useState } from 'react';
import { track } from '~/lib/track';
import { m } from '~/paraglide/messages.js';
import { type PhotoEffect, photoEffects } from '~/photo-effects';
import { effectDetails } from './effect-details';
import { MotionFrame } from './motion-preview';
import { PricingLink } from './pricing';
import { creditPackPrice, creditPacks } from './public-offer';
import { RELATED_PAGES } from './related-index';
import './effect-gallery.css';

const filters = [
  ['all', m.home_effect_featured],
  ['photo', m.home_effect_photo_mode],
  ['pets', m.home_effect_pets],
  ['dance-music', m.home_effect_dance],
  ['camera-fx', m.home_effect_camera],
  ['romance', m.home_effect_romance],
] as const;
const effects = Object.keys(photoEffects) as PhotoEffect[];
const paths = new Set<string>(effects.map((id) => photoEffects[id].path));
// Registration landings, 17 Nov–16 Dec 2026. Editorial order only, never a live popularity score.
const picks = [
  'me-parece-que-te-vi-bailando-ai',
  'november-rain-ai',
  'tweenslop-ai',
  'birthday-car-ai',
  'dog-cake-smash-ai',
  'ice-drift-ai',
];
const guides = RELATED_PAGES.filter((page) => page.theme !== 'tools' && !paths.has(`/${page.slug}`)).sort(
  (a, b) =>
    Number(picks.includes(b.slug)) - Number(picks.includes(a.slug)) ||
    picks.indexOf(a.slug) - picks.indexOf(b.slug),
);
const normalize = (value: string) => value.toLowerCase().replace(/[-_]+/g, ' ').trim();
export function EffectGallery() {
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState<string>('all');
  const [expanded, setExpanded] = useState(false);
  const [limit, setLimit] = useState(6);
  const words = normalize(query).split(/\s+/);
  function matches(text: string) {
    const value = normalize(text);
    return words.every((word) => value.includes(word));
  }
  const visible = effects.filter((id) => {
    const item = effectDetails[id];
    return (
      (group === 'all' || group === 'photo' || group === item.category) &&
      matches([id, photoEffects[id].path, item.title(), item.lead(), item.tip(), item.category].join(' '))
    );
  });
  const preview = visible.filter((id) => effectDetails[id].video);
  const experimental = visible.filter((id) => !effectDetails[id].video);
  const shown = expanded || query.trim() || group !== 'all' ? experimental.length : 6;
  const results =
    group === 'photo'
      ? []
      : guides.filter(
          (row) => (group === 'all' || group === row.theme) && matches(`${row.slug} ${row.title()}`),
        );
  return (
    <section id="templates" className="effect-gallery" aria-labelledby="effects-heading">
      <div className="effects-head">
        <div>
          <span className="effects-kicker">{m.home_effect_kicker()}</span>
          <h2 id="effects-heading">
            {m.home_effect_headline()} <em>{m.home_effect_accent()}</em>
          </h2>
          <p>
            {m.home_effect_lead()}{' '}
            <PricingLink source="homepage" className="link-accent">
              {m.home_pack_entry({ price: creditPackPrice(creditPacks[0]!) })}
            </PricingLink>
          </p>
        </div>
        <label className="effect-search">
          <Search size={18} aria-hidden="true" />
          <input
            type="search"
            aria-label={m.home_effect_search()}
            placeholder={m.home_effect_search()}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setLimit(6);
              setExpanded(false);
            }}
          />
        </label>
      </div>
      <div className="effect-filters">
        {filters.map(([id, label]) => (
          <button
            type="button"
            key={id}
            aria-pressed={group === id}
            onClick={() => {
              setGroup(id);
              setLimit(6);
              setExpanded(false);
            }}
          >
            {label()}
          </button>
        ))}
        <a href="#tool">
          {m.home_effect_custom()} <ArrowRight size={15} />
        </a>
      </div>
      {preview.length > 0 && (
        <div className="effect-grid">
          {preview.map((id) => {
            const { title, video, poster } = effectDetails[id];
            const { path, source } = photoEffects[id];
            return (
              <article key={id} className="effect-card">
                <video
                  aria-label={title()}
                  src={video}
                  poster={poster}
                  controls
                  muted
                  loop
                  playsInline
                  preload={poster ? 'none' : 'metadata'}
                  onPlay={(event) => {
                    event.currentTarget.style.objectFit = 'contain';
                    for (const clip of event.currentTarget.closest('section')!.querySelectorAll('video'))
                      if (clip !== event.currentTarget) clip.pause();
                    track('template_play', { source });
                  }}
                />
                <a href={path} onClick={() => track('template_open', { source })}>
                  <span>
                    <small>{m.home_effect_photo_mode()}</small>
                    <strong>{title()}</strong>
                  </span>
                  <span className="effect-go">
                    {m.home_effect_start()} <ArrowRight size={16} />
                  </span>
                </a>
              </article>
            );
          })}
        </div>
      )}
      {experimental.length > 0 && (
        <div className="effect-experiments">
          {/* Keep links in the initial HTML, but defer offscreen SVGs until the list opens. */}
          {experimental.map((id, index) => {
            const item = effectDetails[id];
            const { source, path } = photoEffects[id];
            return (
              <a
                href={path}
                key={id}
                hidden={index >= shown}
                onClick={() => track('template_open', { source })}
              >
                {index < shown && item.motion && <MotionFrame motion={item.motion} />}
                <span>
                  <small>{m.home_effect_experiment()}</small>
                  <strong>{item.title()}</strong>
                  <span>{item.lead()}</span>
                </span>
                <ArrowRight size={20} />
              </a>
            );
          })}
        </div>
      )}
      {shown < experimental.length && (
        <button className="link-button effect-expand" type="button" onClick={() => setExpanded(true)}>
          {m.home_effect_more_templates()} ({experimental.length - shown})
        </button>
      )}
      {results.length > 0 && (
        <div className="effect-guides">
          <h2>{m.home_effect_guides()}</h2>
          <p>{m.home_effect_guide_copy()}</p>
          <div>
            {results.slice(0, limit).map((row) => (
              <a key={row.slug} href={`/${row.slug}`}>
                {row.title().replaceAll('*', '')} <ArrowRight size={15} />
              </a>
            ))}
          </div>
          {results.length > limit && (
            <button type="button" className="link-button" onClick={() => setLimit(limit + 12)}>
              {m.home_effect_more()} ({results.length - limit})
            </button>
          )}
        </div>
      )}
      {!visible.length && !results.length && (
        <p role="status">
          {m.home_effect_empty()}{' '}
          <button
            className="link-button"
            type="button"
            onClick={() => {
              setQuery('');
              setGroup('all');
              setLimit(6);
              setExpanded(false);
            }}
          >
            {m.home_effect_clear()}
          </button>
        </p>
      )}
    </section>
  );
}
