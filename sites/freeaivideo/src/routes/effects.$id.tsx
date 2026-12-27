import { pageHead } from '@shipwords/core/seo';
import { createFileRoute, notFound } from '@tanstack/react-router';
import { isPhotoEffect, photoEffects } from '~/photo-effects';
import { effectDetails } from '~/site/effect-details';
import { EffectStudio } from '~/site/photo-effect';
import site from '../../site.config';

export const Route = createFileRoute('/effects/$id')({
  loader: ({ params: { id } }) => {
    if (!id.startsWith('fx-') || !isPhotoEffect(id)) throw notFound();
    return id;
  },
  head: ({ loaderData: id }) =>
    id
      ? pageHead(site, {
          title: `${effectDetails[id].title()} | ${site.name}`,
          description: effectDetails[id].lead(),
          path: photoEffects[id].path,
        })
      : {},
  component: ListedEffect,
});

function ListedEffect() {
  const id = Route.useLoaderData();
  const effect = effectDetails[id];
  return (
    <section className="content horizon-editorial">
      <h1>{effect.title()}</h1>
      {(effect.video || effect.motion) && <p className="lead">{effect.lead()}</p>}
      <EffectStudio key={id} id={id} />
    </section>
  );
}
