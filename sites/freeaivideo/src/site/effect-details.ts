import { m } from '~/paraglide/messages.js';
import { byListing, type Motion, motionFor, type PhotoEffect, sampleFor } from '~/photo-effects';

interface Details {
  title: () => string;
  lead: () => string;
  tip: () => string;
  choose: () => string;
  submit: () => string;
  category: string;
  motion?: Motion;
  input?: string;
  video?: string;
  poster?: string;
  caption: () => string;
}
const standard = {
  choose: m.home_effect_choose,
  submit: m.home_effect_create,
  caption: m.home_effect_experiment,
};
export const effectDetails: Record<PhotoEffect, Details> = {
  ...byListing<Details>((item) => {
    const sample = sampleFor(item);
    return {
      ...standard,
      title: () => item.title,
      lead: () => item.lead,
      tip: () => item.tip,
      category: item.category,
      motion: sample ? undefined : motionFor(item),
      ...(sample && {
        input: sample.input,
        video: `/examples/${item.id}.mp4`,
        poster: `/examples/${item.id}.jpg`,
        caption: m.home_effect_product_sample,
      }),
    };
  }),
  'dougie-dog': {
    title: m.home_effect_dog,
    category: 'pets',
    lead: m.home_dance_lead,
    tip: m.home_dance_tip,
    choose: m.home_dance_photo,
    submit: m.home_dance_submit,
    video: '/examples/dougie.mp4#t=0.1',
    caption: m.home_dance_sample,
  },
  'product-light': {
    ...standard,
    title: m.home_effect_product,
    category: 'camera-fx',
    lead: m.home_effect_product_lead,
    tip: m.home_effect_product_tip,
    video: '/examples/product-video.mp4',
    poster: '/examples/product-poster.jpg',
    caption: m.home_effect_product_sample,
  },
  'cover-motion': {
    ...standard,
    title: m.home_effect_cover,
    category: 'dance-music',
    lead: m.home_effect_cover_lead,
    tip: m.home_effect_cover_tip,
    video: '/examples/music-video.mp4',
    poster: '/examples/music-poster.jpg',
    caption: m.home_effect_cover_sample,
  },
  'doodle-partner': {
    ...standard,
    title: m.home_effect_doodle,
    category: 'dance-music',
    lead: m.home_effect_doodle_lead,
    tip: m.home_effect_doodle_tip,
  },
  'rain-umbrella': {
    ...standard,
    title: m.home_effect_umbrella,
    category: 'romance',
    lead: m.home_effect_umbrella_lead,
    tip: m.home_effect_umbrella_tip,
  },
};
