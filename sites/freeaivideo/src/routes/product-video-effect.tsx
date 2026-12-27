import { pageHead } from '@shipwords/core/seo';
import { createFileRoute } from '@tanstack/react-router';
import { m } from '~/paraglide/messages.js';
import { EditorialHeader } from '~/site/editorial-header';
import { effectDetails } from '~/site/effect-details';
import { EffectStudio } from '~/site/photo-effect';
import site from '../../site.config';

const effect = effectDetails['product-light'];
export const Route = createFileRoute('/product-video-effect')({
  head: () =>
    pageHead(site, {
      title: `${effect.title()} | ${site.name}`,
      description: effect.lead(),
      path: '/product-video-effect',
      image: site.url + effect.poster,
    }),
  component: EffectPage,
});
function EffectPage() {
  return (
    <section className="content horizon-editorial">
      <EditorialHeader title={effect.title()}>
        <p className="lead">{effect.lead()}</p>
      </EditorialHeader>
      <EffectStudio id="product-light" />
      <details>
        <summary>{m.home_effect_see()}</summary>
        <img
          src="/examples/product-input.jpg"
          alt={m.home_image_case_product_alt()}
          width={260}
          loading="lazy"
        />
        <p>{m.home_image_case_product_settings()}</p>
        <p>{m.home_image_case_product_limit()}</p>
        <a href="/#tool">{m.home_effect_custom()}</a>
      </details>
    </section>
  );
}
