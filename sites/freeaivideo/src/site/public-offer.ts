import type { CreditPackProduct } from '@shipwords/core/site';
import { creditsFor } from '@shipwords/jobs/models';
import site from '../../site.config';
import models from '../../site.models';
import { VIDEO_OPTIONS } from '../video-options';

export const modelCount = models.length;
export const trialModels = models
  .filter((model) => model.guest)
  .map(({ id, name }) => ({ id, name, ...VIDEO_OPTIONS[id]!.trial }));
export const registrationVoucherDays = site.signup.bonusExpiresDays ?? 30;
export const creditPacks = site.products.filter((product) => product.kind === 'credits');

export function creditPackPrice(product: CreditPackProduct, locale = 'en-US') {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: product.price.currency,
  }).format(product.price.amount / 100);
}

export type ModelRow = {
  id: string;
  name: string;
  guest: boolean;
  /** The model accepts one reference photo. */
  photo: boolean;
  trial: { resolution: string; duration: number } | null;
  resolutions: readonly string[];
  minDuration: number;
  maxDuration: number;
  /** Lowest priced specification in credits; null when no specification has a price. */
  minCredits: number | null;
};

/**
 * One row per video model, for the comparison pages. Every number comes from the catalog and the generator's
 * options, and each price is read through the model's own credit function, so a page cannot drift from the
 * generator. A specification without a price is skipped rather than guessed.
 */
export const modelRows: readonly ModelRow[] = models
  .filter((model) => model.kind === 'video')
  .map((model) => {
    const options = VIDEO_OPTIONS[model.id];
    if (!options) throw new Error(`Missing video options for ${model.id}`);
    const specs = options.options.flatMap((option) =>
      option.durations.map((duration) => ({ resolution: option.resolution, duration })),
    );
    const prices = specs
      .map((spec) => {
        try {
          return creditsFor(model, { ...model.defaults, ...spec });
        } catch {
          return null;
        }
      })
      .filter((price): price is number => price !== null);
    const durations = specs.map((spec) => spec.duration);
    return {
      id: model.id,
      name: model.name,
      guest: model.guest,
      photo: model.maxReferences > 0,
      trial: model.guest ? options.trial : null,
      resolutions: options.options.map((option) => option.resolution),
      minDuration: Math.min(...durations),
      maxDuration: Math.max(...durations),
      minCredits: prices.length ? Math.min(...prices) : null,
    };
  });

/** Trial models that accept a reference photo, for pages about turning a photo into a clip. */
export const photoTrialModels = modelRows.filter((row) => row.guest && row.photo);

/** Price of a single credit at the smallest pack, in the pack's own currency. */
export const smallestCreditUnit = (() => {
  const pack = [...creditPacks].sort((a, b) => a.credits - b.credits)[0];
  return pack ? pack.price.amount / 100 / pack.credits : null;
})();
