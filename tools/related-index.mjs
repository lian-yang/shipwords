// Builds sites/<site>/src/site/related-index.ts: one row per editorial page, pairing the route
// slug with the message function that returns the page's H1. The footer uses it to link each
// page to other pages on the same theme, so a new page gets internal links the day it ships.
// Run from the repo root: node tools/related-index.mjs sites/freeaivideo
import fs from 'node:fs';
import path from 'node:path';

export const OUTPUT = 'src/site/related-index.ts';

// Hubs and tools rather than a single trend. They link to each other only.
export const HUB_SLUGS = [
  'image-to-video-ai',
  'models',
  'no-watermark',
  'seedance-2-5-free',
  'gemini-omni-1-2-flash',
  'earth-zoom-out-video-generator',
];

// Ordered: the first matching theme wins, so a GTA page with a dog stays with GTA.
export const THEMES = [
  ['gta', /gta|grand-theft/],
  [
    'christmas',
    /christmas|xmas|santa|snowman|snow-globe|elf-yourself|jingle-bell|deck-the-halls|grinch|whoville|vlogmas|winter-wonderland|second-day-of-boxing|cozy-christmas/,
  ],
  ['halloween', /halloween|spooky|grim-reaper|ghost|zombie|vampire|witch|terminator|venom|nightmare/],
  ['new-year', /hello-2027|new-year/],
  [
    'pets',
    /dog|puppy|\bcat|cat-|kitten|kitty|\bpets?\b|pet-|-pet\b|paws|parrot|\btiger\b|\blion\b|monkey|turkey|\bbull\b|cow-|hamster|shiba|panda|pikachu|\bgoat\b|horse|dinosaur|pterodactyl|reindeer|\bfrog\b|\bbear\b|\brabbit\b|\bbunny\b/,
  ],
  [
    'dance-music',
    /dance|dancing|danse|freestyle|\brap\b|rap-|-rap|song|singing|\bsing\b|dj-|-dj\b|bohemian|rhapsody|smiths|doja|jennie|kda\b|katseye|txt-|bts\b|k-pop|kpop|concert|\bmv\b|-mv\b|\bbeat\b|bailando|groove|shuffle|disco|\bparty\b|music|ballad|anthem|remix|lineup|recitation|poetry|addicted|funk|paradise|no-scrubs|november-rain|smalltown-boy|tiny-desk|juice-wrld|rock-my-world|laisse-tomber|la-mujer|bad-times|burning-bridges|my-moon/,
  ],
  [
    'sports',
    /soccer|football|\bgoal|goalkeeper|ronaldo|ozil|yamal|messi|\bnba\b|\bdunk\b|knockout|khabib|smackdown|\bwwe\b|\bkick\b|taekwondo|kung-fu|martial|handstand|cricket|rugby|tennis|basketball|baseball|skateboard|\bsurf\b|\bski\b|slope|\brun\b|run-|-run|\brace\b|racing|finish-line|\bscore\b|goalie|penalty|coach|team|dart|glove-knock|hand-of-god|mourinho/,
  ],
  [
    'cars',
    /\bcars?\b|car-|-car\b|drift|need-for-speed|wheelie|supercar|truck|motorcycle|\bdrive\b|driving|traffic|parking|garage|bicycle|\bbike\b|jet-ski|yacht|\bboat\b|\bplane\b|flight|pilot|helicopter|subway|\btrain\b|\btaxi\b/,
  ],
  [
    'camera-fx',
    /transition|orbit|\bfly\b|flying|\bwave\b|reveal|animation|-360|statue|claw-machine|mecha|levitat|mirror|portal|tiny-me|\bbox\b|umbrella|elevator|floor|wings|confetti|splash|\bfloat\b|pimpwalk|tidal/,
  ],
  [
    'characters',
    /batman|viking|baki|avengers|tom-hardy|white-chicks|amanda|\bsmith\b|villain|legends|podium|jupiter|superhero|anime|goku|saitama|joker|barbie|tung-tung|bulin|skibidi|brainrot|w-chews|nibbles|sahur|king-jin|lulwa|batu|gorilla|viking/,
  ],
  [
    'portrait',
    /filter|portrait|makeup|\bface\b|\beyes?\b|eye-|wet-look|photo|\bdress\b|transformation|\bhair\b|outfit|beauty|selfie|glow-up|\bstyle\b|fashion|costume|cosplay|\bwig\b|twin|makeover/,
  ],
  [
    'romance',
    /kiss|\bhug\b|hug-|couple|boyfriend|girlfriend|\blove\b|loves\b|romantic|wedding|\bdate\b|crush|\bheart\b|heart-|valentine|breakup|broke-up|jealous|romance|relationship|affair|girlfriend|drama|miss-you/,
  ],
  [
    'work-life',
    /office|\bboss\b|\bjob\b|school|teacher|student|\bmom\b|\bdad\b|grandma|grandpa|grandfather|grandmother|\bbaby\b|family|\bkid\b|child|\bwife\b|husband|\bmoney\b|\bpay\b|-pay|price|rich|broke|billionaire|mother|father|son\b|daughter|sister|brother|roommate|neighbour|neighbor|auntie|uncle/,
  ],
  [
    'fail-prank',
    /fail|prank|challenge|accident|oops|gone-wrong|slap|\bfight\b|caught|busted|globetrotters|interview|\bnews\b|report|surprise/,
  ],
];

export function themeOf(slug) {
  if (HUB_SLUGS.includes(slug)) return 'tools';
  const hit = THEMES.find(([, pattern]) => pattern.test(slug));
  return hit ? hit[0] : 'trends';
}

// Reads src/routes and messages/pages/en.json. System routes (account, legal, …) have no
// EditorialHeader title and are skipped.
export function relatedIndex(siteDir) {
  const routes = path.join(siteDir, 'src/routes');
  const messages = JSON.parse(fs.readFileSync(path.join(siteDir, 'messages/pages/en.json'), 'utf8'));
  const pages = [];
  for (const file of fs.readdirSync(routes).sort()) {
    if (!file.endsWith('.tsx') || file === '__root.tsx') continue;
    const source = fs.readFileSync(path.join(routes, file), 'utf8');
    const route = /createFileRoute\('([^']*)'\)/.exec(source);
    const title = /EditorialHeader\s+title=\{\s*m\.(pages_[a-z0-9_]+?)_title\(\)\s*\}/.exec(source);
    if (!route || !title) continue;
    const slug = route[1].replace(/^\//, '');
    if (!/^[a-z0-9-]+$/.test(slug) || !(`${title[1]}_title` in messages)) continue;
    pages.push({ slug, titleKey: `${title[1]}_title`, theme: themeOf(slug) });
  }
  return pages;
}

export function renderRelatedIndex(pages) {
  // Literal slugs, so a router Link built from one satisfies the typed route paths.
  const slugs = pages.map((page) => `  | '${page.slug}'`).join('\n');
  const rows = pages
    .map(
      (page) =>
        `  {\n    slug: '${page.slug}',\n    theme: '${page.theme}',\n    title: () => m.${page.titleKey}(),\n  },`,
    )
    .join('\n');
  return `// Generated by tools/related-index.mjs from src/routes. Do not edit by hand.
import { m } from '~/paraglide/messages.js';

export type RelatedSlug =
${slugs};

export interface RelatedPage {
  slug: RelatedSlug;
  theme: string;
  title: () => string;
}

export const RELATED_PAGES: readonly RelatedPage[] = [
${rows}
];
`;
}

// Used by check-site: the committed index must match what the routes say today.
export function relatedIndexProblems(siteDir) {
  const output = path.join(siteDir, OUTPUT);
  if (!fs.existsSync(output)) return [];
  const problems = [];
  try {
    if (fs.readFileSync(output, 'utf8') !== renderRelatedIndex(relatedIndex(siteDir))) {
      problems.push(`${OUTPUT} is out of date; run node tools/related-index.mjs <site>`);
    }
  } catch (error) {
    problems.push(`${OUTPUT} could not be checked: ${error.message}`);
  }
  return problems;
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(import.meta.filename)) {
  const siteDir = path.resolve(process.argv[2] ?? '');
  const pages = relatedIndex(siteDir);
  if (!pages.length) throw new Error(`No editorial pages found under ${siteDir}/src/routes`);
  fs.writeFileSync(path.join(siteDir, OUTPUT), renderRelatedIndex(pages));
  console.log(`${pages.length} pages -> ${path.join(siteDir, OUTPUT)}`);
}
