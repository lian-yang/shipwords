import { pageHead } from '@shipwords/core/seo';
import { createFileRoute, notFound } from '@tanstack/react-router';
import { isPhotoEffect, photoEffects } from '~/photo-effects';
import { effectDetails } from '~/site/effect-details';
import { effectGuides } from '~/site/effect-guides';
import { EffectStudio } from '~/site/photo-effect';
import site from '../../site.config';

export const Route = createFileRoute('/effects/$id')({
  loader: ({ params: { id } }) => {
    if (!id.startsWith('fx-') || !isPhotoEffect(id)) throw notFound();
    return id;
  },
  head: ({ loaderData: id }) => {
    if (!id) return {};
    const effect = effectDetails[id];
    const guide = effect.motion && effectGuides[effect.motion];
    return pageHead(site, {
      title: `${effect.title()} | ${site.name}`,
      description: guide?.description ?? effect.lead(),
      path: photoEffects[id].path,
    });
  },
  component: ListedEffect,
});

function ListedEffect() {
  const id = Route.useLoaderData();
  const effect = effectDetails[id];
  const guide = effect.motion && effectGuides[effect.motion];
  return (
    <section className="content horizon-editorial">
      <h1>{effect.title()}</h1>
      {(effect.video || effect.motion) && <p className="lead">{effect.lead()}</p>}
      <EffectStudio key={id} id={id} />
      {guide && (
        <>
          <h2>{guide.question}</h2>
          <p>{guide.advice}</p>
          <p>
            <a className="link-accent" href={guide.related.path}>
              {guide.related.label}
            </a>
          </p>
        </>
      )}
    </section>
  );
}
