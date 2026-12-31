import samples from './effect-samples.json';
import listed from './listed-effects.json';

export const fireworksTemplateId = 'fx-new-year-2027-transition' satisfies keyof typeof samples;

interface Listing {
  id: string;
  title: string;
  lead: string;
  tip: string;
  category: string;
}

// An edited motion must not keep the illustration or render instructions of its previous version.
const motionLeads = {
  'fx-vhs-tracking':
    'A band of static rolls up the picture. The colors slip sideways, then snap back into sync.',
  'fx-camera-focus':
    'The background starts sharp, then the camera shifts focus to the object closest to you.',
  'fx-face-stretch': 'Both cheeks stretch out like soft rubber, then spring back into a smile.',
  'fx-tabletop-race': 'A tiny chalk race car draws itself on the table and zips past a checkered flag.',
  'fx-midnight-clock':
    'A gold clock appears above the skyline. Its hands meet at midnight and the dial dissolves into stars.',
  'fx-rainbow-breath': 'A thin rainbow ribbon curls out with one gentle breath, then fades into the air.',
  'fx-dog-hearts': 'A dog tilts its head as three pink hearts float up between its ears.',
  'fx-calendar-flip-2027': 'A paper corner lifts and a single page flips over to reveal your 2027 calendar.',
  'fx-neon-eyes': 'A cyan glow builds into two fine laser beams, then the eyes return to normal.',
  'fx-retro-film': 'A warm light leak sweeps across the photo, leaving soft film grain and amber shadows.',
  'fx-afterimage-dance': 'One side step leaves two colorful afterimages that catch up as the dancer stops.',
  'fx-crystal-nails': 'A tiny crystal glints on each nail in turn as the hand tilts toward the light.',
  'fx-wok-toss': 'Fried rice flies up in a golden arc and lands back in the wok with a puff of steam.',
  'fx-cat-tear': 'A cat blinks slowly and one sparkling cartoon tear rolls down its cheek.',
  'fx-anniversary-petals': 'Rose petals drift past a couple as they lean their foreheads together.',
  'fx-gift-reveal': 'A glossy ribbon unties and slides off both sides to reveal the product beneath it.',
  'fx-roller-coaster-trail':
    'A streak of light draws a roller coaster track in the sky, then races over the last hill.',
  'fx-photo-slice':
    'Three horizontal strips slide apart over a dark backdrop, then snap back into your photo.',
};
export type Motion = keyof typeof motionLeads;
const motionIds = Object.keys(motionLeads) as Motion[];
export function motionFor(item: Listing) {
  return motionIds.find((id) => id === item.id && motionLeads[id] === item.lead);
}

// A changed motion requires its own approved example.
export function sampleFor(item: Listing) {
  const sample = Object.entries(samples).find(([id, value]) => id === item.id && value.lead === item.lead);
  return sample?.[1];
}

export const listings: Listing[] = listed;
export function byListing<T>(select: (item: Listing) => T) {
  return Object.fromEntries(listings.map((item) => [item.id, select(item)])) as Record<`fx-${string}`, T>;
}

// Stable identifiers for the request, shared links and anonymous analytics.
export const photoEffects = {
  ...byListing(({ id }) => ({ path: `/effects/${id}`, source: id.replaceAll('-', '_') })),
  'dougie-dog': { path: '/dougie-dog-ai', source: 'dougie_dog' },
  'product-light': { path: '/product-video-effect', source: 'product_light' },
  'cover-motion': { path: '/album-cover-motion', source: 'cover_motion' },
  'doodle-partner': { path: '/doodle-dance-partner-ai', source: 'doodle_partner' },
  'rain-umbrella': { path: '/umbrella-ai', source: 'rain_umbrella' },
} as const;

export type PhotoEffect = keyof typeof photoEffects;
export function isPhotoEffect(value: unknown): value is PhotoEffect {
  return typeof value === 'string' && Object.hasOwn(photoEffects, value);
}
