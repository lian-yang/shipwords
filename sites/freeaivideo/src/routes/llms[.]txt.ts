import { llmsTxt } from '@shipwords/core/seo';
import { createFileRoute } from '@tanstack/react-router';
import {
  creditPackPrice,
  creditPacks,
  modelCount,
  registrationVoucherDays,
  trialModels,
} from '~/site/public-offer';
import { DEFAULT_TRIAL_MODEL_ID } from '~/video-options';
import site from '../../site.config';

const trialSettings = trialModels
  .map(({ name, resolution, duration }) => `${name} at ${resolution} for ${duration} seconds`)
  .join(', ');
const defaultTrialModel = trialModels.find(({ id }) => id === DEFAULT_TRIAL_MODEL_ID);
const packPrices = creditPacks
  .map((pack) => `${creditPackPrice(pack)} for ${pack.credits.toLocaleString('en-US')} credits`)
  .join(', ');
const summary = [
  `Free AI Video turns a prompt or reference photo into a short video. It offers ${modelCount} models for credit generation. ${trialModels.length} also support a free trial with fixed settings (${trialSettings}).`,
  defaultTrialModel ? `${defaultTrialModel.name} is selected by default for trials.` : '',
  `When daily trials are available, the device limit is ${site.guest.dailyPerDevice} per day, shared before and after sign-in. It resets at 00:00 UTC. Network and shared daily limits apply. Eligible new verified accounts may receive one separate registration trial voucher valid for ${registrationVoucherDays} days from registration, subject to daily allocation.`,
  'An accepted free request counts toward the daily trial or uses the voucher, even if it later fails or is canceled. Some models require a reference photo.',
  `The generator shows the credit cost before you submit a request. It depends on the model, resolution and duration. One-time packs cost ${packPrices}.`,
  creditPacks.every((pack) => pack.expiresDays === null) ? 'Purchased credits never expire.' : '',
  'Credits already issued keep their original terms. Free AI Video adds no watermark and charges no separate export fee. Credit returns for generation depend on confirmed provider billing. The refund policy covers credit pack purchases.',
]
  .filter(Boolean)
  .join(' ');

export const Route = createFileRoute('/llms.txt')({
  server: {
    handlers: {
      GET: () =>
        llmsTxt(
          site,
          // Keep model eligibility, trial settings and pack prices tied to the public offer.
          summary,
          [
            {
              title: 'AI Video Generator',
              path: '/#tool',
              description:
                'Generate a short AI video from a text prompt or a reference photo, depending on the model.',
            },
            // Core pages stay above the trend pages, so readers meet the product before a long list.
            {
              title: 'Video Models, Free Trials and Credit Costs',
              path: '/models',
              description:
                'Every model with its free trial settings, credit settings and credit prices, generated from the live configuration.',
            },
            {
              title: 'Free AI Image to Video Generator',
              path: '/image-to-video-ai',
              description:
                'Turn one photo into a short clip without an account. How it works, the free trial terms and three editable motion prompts.',
            },
            {
              title: 'Gemini Omni 1.2 Flash Video Generator',
              path: '/gemini-omni-1-2-flash',
              description:
                'Try Gemini Omni 1.2 Flash with the daily free trial or credits. Settings, credit costs and how it differs from Google Flow.',
            },
            {
              title: 'Hello 2027 AI Video',
              path: '/hello-2027-ai-video',
              description:
                'The New Year photo-to-video trend: climb giant 2027 numbers on a mountain summit. Three editable prompts and a free daily trial.',
            },
            {
              title: 'Frequently Asked Questions',
              path: '/#faq',
              description:
                'Free trials, registration vouchers, watermark-free downloads, models, settings, and credit returns.',
            },
            {
              title: 'Pricing',
              path: '/#pricing',
              description: 'One-time credit packs for additional videos.',
            },
            {
              title: 'Seedance 2.5 Video Generation',
              path: '/seedance-2-5-free',
              description:
                'Seedance 2.5 requires credits. See its supported settings and the models available for a free trial.',
            },
            {
              title: 'AI Video Generator with No Watermark',
              path: '/no-watermark',
              description: 'How free and paid video downloads work without a site-added watermark.',
            },
            {
              title: 'Free AI Video API and MCP Documentation',
              path: '/api-docs',
              description:
                'Connect an application or AI agent with the agent API or MCP: models, balance, uploads, jobs and results.',
            },
            {
              title: 'Generated Video Examples',
              path: '/#cases',
              description: 'See real clips and prompts from text-to-video and image-to-video requests.',
            },
            {
              title: 'Credit Packs and Free Trials in Markdown',
              path: '/pricing.md',
              description: 'Read pack prices, credit amounts, expiry, trial rules, and credit returns.',
            },
            {
              title: 'Agent API and MCP Guide in Markdown',
              path: '/agent-api.md',
              description:
                'Read the paid API and MCP setup, model options, upload, job, and retry instructions.',
            },
            {
              title: 'Refund Policy',
              path: '/refunds',
              description:
                'Read the rules for credit pack purchase refunds and credit returns for generation.',
            },
            {
              title: 'Shoulder Carry AI',
              path: '/shoulder-carry-ai',
              description:
                'The parking-garage shoulder-lift flip guide with editable video prompts and an announcement-line finish.',
            },
            {
              title: 'Tough Like a Gorilla AI',
              path: '/tough-like-a-gorilla-ai',
              description:
                'The mirror-chant flatbread trend with the shocked headphone friend, explained with editable video prompts.',
            },
            {
              title: 'Jisoo Addicted Dance AI',
              path: '/jisoo-addicted-dance-ai',
              description:
                'The hallway cat-paw choreography guide with editable video prompts and optional single-photo input.',
            },
            {
              title: 'Christmas Pajama Dance AI',
              path: '/christmas-pajama-dance-ai',
              description:
                'The matching plaid pajama kitchen duo dance guide with editable video prompts and a pet remix option.',
            },
            {
              title: 'Housewife Dance AI',
              path: '/housewife-dance-ai',
              description:
                'The wide-stance hip-swing solo dance guide with editable video prompts and a hind-leg pet version.',
            },
            {
              title: 'I Need a Girl Dance AI',
              path: '/i-need-a-girl-dance-ai',
              description:
                'The night parking-lot duo dance guide with the spoken intro and peace-sign drop, with editable prompts.',
            },
            {
              title: 'Ice Ice Baby Dance AI',
              path: '/ice-ice-baby-dance-ai',
              description:
                'The wet winter basketball court windbreaker routine guide with editable video prompts.',
            },
            {
              title: 'I Thought We Were Having a Nice Date AI',
              path: '/i-thought-we-were-having-a-nice-date-ai',
              description:
                'The dinner-date giggle-to-tears turn guide with editable video prompts and a pet-at-the-table remix.',
            },
            {
              title: 'W Chews / L Nibbles',
              path: '/w-chews-l-nibbles',
              description:
                'What the October 2026 food slang pair means and how to make your own version with the free generator.',
            },
            {
              title: 'Frutiger Aero Yams',
              path: '/frutiger-aero-yams',
              description:
                'What the late-2026 Frutiger Aero aesthetic catchphrase means and how to render the look as a free AI video.',
            },
            {
              title: 'First Time in a Fancy Cafe',
              path: '/fancy-cafe-ai',
              description:
                'The viral chair-versus-table cafe sketch format and how to make your own version with the free generator.',
            },
            {
              title: 'Red Carpet AI Video',
              path: '/red-carpet-ai',
              description:
                'Turn a photo into a cinematic premiere arrival with paparazzi flashbulbs, free with the daily try.',
            },
            {
              title: 'Mulmannan Gwangeo AI Floor Dance',
              path: '/mulmannan-gwangeo-ai',
              description:
                'Understand the floor-dance format and start an original short video with an editable example prompt.',
            },
            {
              title: 'When Two Legends Try to Make Coffee',
              path: '/when-two-legends-try-to-make-coffee',
              description:
                'A guide to the two-person coffee-fail format, with original prompts and an optional single reference photo.',
            },
            {
              title: 'Paws at You AI',
              path: '/paws-at-you-ai',
              description:
                'A pet paw-at-the-camera guide with original prompts and optional single-photo input.',
            },
            {
              title: 'Bicep Heart AI',
              path: '/bicep-heart-ai',
              description:
                'A bicep heart pose guide with editable video prompts and optional single-photo input.',
            },
            {
              title: 'Epic Dunk AI',
              path: '/epic-dunk-ai',
              description:
                'A slam dunk highlight guide with editable video prompts and optional single-photo input.',
            },
            {
              title: 'Burning Bridges AI',
              path: '/burning-bridges-ai',
              description:
                'A walk-away-from-the-explosion guide with original video prompts and optional single-photo input.',
            },
            {
              title: 'Tip Toeing in My Jordans AI',
              path: '/tiptoeing-in-my-jordans-ai',
              description:
                'A tiptoe sneaker meme guide with editable video prompts and optional single-photo input.',
            },
            {
              title: 'Buggin Dance AI',
              path: '/buggin-dance-ai',
              description:
                'A witch-hat pet dance trend guide with editable video prompts and optional single-photo input.',
            },
            {
              title: 'Dog Elevator Prank AI',
              path: '/dog-elevator-prank-ai',
              description:
                'A dog elevator prank guide with original security-camera style video prompts and optional single-photo input.',
            },
            {
              title: 'Chipmunks Dance AI',
              path: '/chipmunks-dance-ai',
              description:
                'A three-person rotation dance guide with editable video prompts and optional single-photo input.',
            },
            {
              title: 'Anime Star Eye AI',
              path: '/anime-star-eye-ai',
              description:
                'A sparkle-eye trend guide with editable video prompts and optional single-photo input.',
            },
            {
              title: 'Can I Ride Dance AI',
              path: '/can-i-ride-dance-ai',
              description:
                'A dusk parking-lot face-off dance guide with editable video prompts and optional single-photo input.',
            },
            {
              title: 'Ba Ba Ba Dance AI',
              path: '/ba-ba-ba-dance-ai',
              description:
                'A locker-hallway relay duo dance guide with editable video prompts and optional single-photo input.',
            },
            {
              title: 'Birthday Car AI',
              path: '/birthday-car-ai',
              description:
                'A car-window candle blow-out guide with editable video prompts and optional single-photo input.',
            },
            {
              title: 'Dog Bohemian Rhapsody AI',
              path: '/dog-bohemian-rhapsody-ai',
              description:
                'A stadium piano pet-performance guide with editable video prompts and optional single-photo input.',
            },
            {
              title: 'Fish Cutting Meme AI',
              path: '/fish-cutting-meme-ai',
              description:
                'A cowboy-hat precision fish-cutting guide with editable video prompts and optional single-photo input.',
            },
            {
              title: 'Pimpwalk Entrance AI',
              path: '/pimpwalk-entrance-ai',
              description:
                'A slow-motion door entrance guide with editable video prompts and optional single-photo input.',
            },
            {
              title: 'Flamingo Float AI',
              path: '/flamingo-float-ai',
              description:
                'A rooftop infinity-pool flamingo drift guide with editable video prompts and optional single-photo input.',
            },
            {
              title: 'Snatch Back Splash AI',
              path: '/snatch-back-splash-ai',
              description:
                'A crowd-view steal-back three-pointer guide with editable video prompts and optional single-photo input.',
            },
            {
              title: 'Tears Falling Down AI',
              path: '/tears-falling-down-filter-ai',
              description:
                'A quiet tear-filter close-up guide with editable video prompts and optional single-photo input.',
            },
            {
              title: 'Dog Couple Dance AI',
              path: '/dog-couple-dance-ai',
              description:
                'A mirrored pet slow-dance guide with editable video prompts and optional single-photo input.',
            },
            {
              title: 'I Love the Smiths AI',
              path: '/i-love-the-smiths-ai',
              description:
                'An elevator eye-contact meme guide with editable video prompts and optional one- or two-photo input.',
            },
            {
              title: 'Christmas Lights Wife AI',
              path: '/christmas-lights-wife-ai',
              description:
                'A holiday lights-drag sprint guide with editable video prompts and optional one- or two-photo input.',
            },
            {
              title: 'I Want Wings AI',
              path: '/i-want-wings-ai',
              description:
                'A roach-to-butterfly glow-up guide with editable two-beat prompts and optional single-photo input.',
            },
            {
              title: 'Its My Life Dog AI',
              path: '/its-my-life-dog-ai',
              description:
                'A split-screen highway pet lip-sync guide with editable video prompts and optional single-photo input.',
            },
            {
              title: 'Car Alarm AI Dance',
              path: '/car-alarm-ai-dance',
              description:
                'A car-alarm pet dance guide with editable video prompts and optional single-photo input.',
            },
            {
              title: 'Earth Zoom Out Video Generator',
              path: '/earth-zoom-out-video-generator',
              description:
                'A photo-to-space-and-back Earth zoom out guide with editable prompts and optional single-photo input; name any target country.',
            },
            {
              title: "Tung Tung Tung Sahur AI",
              path: "/tung-tung-tung-sahur-ai",
              description:
                "The Indonesian brainrot stick-man meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Bulin 47 AI",
              path: "/bulin-47-ai",
              description:
                "A Dame Hombro shoulder-shake dance guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Ozil Goal AI",
              path: "/ozil-goal-ai",
              description:
                "A chip-collision-finish football goal meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Raindance AI",
              path: "/raindance-ai",
              description:
                "A lean-and-rock dance challenge guide with editable prompts and optional one- or two-photo input.",
            },
            {
              title: "Smalltown Boy AI",
              path: "/smalltown-boy-ai",
              description:
                "An 80s photo-dance trend guide with editable prompts and two-photo input.",
            },
            {
              title: "Alors On Danse AI",
              path: "/alors-on-danse-ai",
              description:
                "A white-studio keyboard duo meme guide with editable prompts and two-photo input.",
            },
            {
              title: "Cheba Man Dance AI",
              path: "/cheba-man-dance-ai",
              description:
                "A red-stage Tecktonik revival dance guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Tiny Desk AI",
              path: "/tiny-desk-ai",
              description:
                "An office-concert band meme guide with editable prompts and up-to-five-photo input.",
            },
            {
              title: "Venom Makeup AI",
              path: "/venom-makeup-ai",
              description:
                "A symbiote half-face transformation guide with editable prompts and single-photo input.",
            },
            {
              title: "What Stop Sign AI",
              path: "/what-stop-sign-ai",
              description:
                "A night traffic-stop misunderstanding meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Hotel Lobby AI",
              path: "/hotel-lobby-ai",
              description:
                "An orange-studio hanging-mic duet guide with editable prompts and two-photo input.",
            },
            {
              title: "58th Floor AI",
              path: "/58th-floor-ai",
              description:
                "A teal-studio verse-trading duet guide with editable prompts and two-photo input.",
            },
            {
              title: "Crazy Frog AI",
              path: "/crazy-frog-ai",
              description:
                "An invisible-motorcycle pose chase guide with editable prompts and full-body photo input.",
            },
            {
              title: "Spooky Scary Skeletons AI",
              path: "/spooky-scary-skeletons-ai",
              description:
                "A Halloween skeleton dance guide with editable prompts; photos optional.",
            },
            {
              title: "Closing Door Prank AI",
              path: "/closing-door-prank-ai",
              description:
                "A countdown-sprint-squeeze prank guide with editable prompts and full-body photo input.",
            },
            {
              title: "Snow Leopard Meme AI",
              path: "/snow-leopard-meme-ai",
              description:
                "A big-eyes paws-at-you pleading meme guide with editable prompts and optional pet photo input.",
            },
            {
              title: "K/DA Firestarter AI",
              path: "/kda-firestarter-ai",
              description:
                "A neon-stage K-pop dance trend guide with editable prompts and single-photo input.",
            },
            {
              title: "Like Jennie AI",
              path: "/like-jennie-ai",
              description:
                "A slick-back hair-sweep dance challenge guide with editable prompts and single-photo input.",
            },
            {
              title: "KATSEYE Animal AI",
              path: "/katseye-animal-ai",
              description:
                "A dark-pop hair-flip and prowl-crouch dance guide with editable prompts and up-to-three-photo input.",
            },
            {
              title: "Chiikawa Dancing Nokia AI",
              path: "/chiikawa-dancing-nokia-ai",
              description:
                "A chibi phone-dance loop trend guide with editable prompts; photos optional.",
            },
            {
              title: "Claw Machine Meme AI",
              path: "/ai-claw-machine",
              description:
                "A tiny-you-in-the-claw-machine meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Broke Boyfriend Hug AI",
              path: "/broke-boyfriend-hug-ai",
              description:
                "A perfume-counter cling meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Mexico Pterodactyl AI",
              path: "/mexico-pterodactyl-ai",
              description:
                "A pterodactyl-on-a-chain meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Never Let Her Pay AI",
              path: "/never-let-her-pay-ai",
              description:
                "A sponge-wallet restaurant meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "What If You Fly AI",
              path: "/what-if-you-fly-ai",
              description:
                "A fall-then-fly bedroom desk meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Glove Knock AI",
              path: "/glove-knock-ai",
              description:
                "A cartoon-boxing-gloves deadpan selfie meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Gobble Gobble Dance AI",
              path: "/gobble-gobble-dance-ai",
              description:
                "A four-move Thanksgiving dance meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Winter Wonderland Dance AI",
              path: "/winter-wonderland-dance-ai",
              description:
                "A Christmas pajama duo dance guide with a partner entrance, editable prompts and optional single-photo input.",
            },
            {
              title: "Goodbye GTA 5 AI",
              path: "/gta-5-goodbye-ai",
              description:
                "A sunset pier farewell meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Give It All AI",
              path: "/give-it-all-ai",
              description:
                "A cinema-lobby hanging-mic rap meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "ChatGPT Sweater Trend AI",
              path: "/ai-sweater",
              description:
                "A one-color knit portrait meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "AI Wedding Dress Transformation",
              path: "/ai-wedding-dress-transformation",
              description:
                "A beaded-gown bridal portrait meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Bailando con Santa AI",
              path: "/bailando-con-santa-ai",
              description:
                "A Santa dance duet meme guide with editable prompts, optional single-photo input and Santa described in words.",
            },
            {
              title: "Catch Santa at Your Tree AI",
              path: "/catch-santa-at-your-tree-ai",
              description:
                "A caught-on-home-camera Santa meme guide with editable prompts and an optional photo of your own tree.",
            },
            {
              title: "Christmas Cat Snow Play AI",
              path: "/christmas-cat-snow-ai",
              description:
                "A Santa-hat kitten snow hug meme guide with editable prompts and one optional pet photo.",
            },
            {
              title: "Christmas Hug From Heaven AI",
              path: "/christmas-hug-from-heaven-ai",
              description:
                "A hug-from-behind remembrance meme guide with editable prompts and one optional photo of yourself.",
            },
            {
              title: "Christmas Ice Queen AI",
              path: "/christmas-ice-queen-ai-portrait",
              description:
                "A snowy triple-portrait poster meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Elf Yourself AI",
              path: "/elf-yourself-ai",
              description:
                "A dancing-elf Christmas meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Gangnam Style AI",
              path: "/gangnam-style-ai",
              description:
                "A horse-riding dance meme guide with a three-way close-up line-up, editable prompts and optional single-photo input.",
            },
            {
              title: "Grinch Filter AI",
              path: "/grinch-filter-ai",
              description:
                "A green furry Christmas grump filter guide with editable prompts and optional single-photo input for people and pets.",
            },
            {
              title: "Self Hug Sketch AI",
              path: "/self-hug-sketch-ai",
              description:
                "A gray-wall pencil-sketch hug meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Snowman Bestie AI",
              path: "/snowman-bestie-ai",
              description:
                "A goofy snowman winter-selfie meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Snowman Dance AI",
              path: "/snowman-dance-ai",
              description:
                "A Sia-song couple dance meme guide with editable prompts, optional single-photo input and the partner described in words.",
            },
            {
              title: "Ugly Christmas Sweater Filter AI",
              path: "/ugly-christmas-sweater-filter-ai",
              description:
                "A loud-knit holiday sweater photo filter guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Cartoon Vlogmas Intro AI",
              path: "/vlogmas-intro-ai-cartoon",
              description:
                "A hand-drawn Vlogmas cartoon intro meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Whoville Character AI",
              path: "/whoville-ai",
              description:
                "A tall-curls Christmas storybook makeover meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Dog Playing GTA 6 AI",
              path: "/dog-playing-gta-6-ai",
              description:
                "A gamer dog unplugged mid-game meme guide with editable prompts and optional single pet-photo input.",
            },
            {
              title: "Dropped Truck GTA 6 AI",
              path: "/dropped-truck-gta-6-ai",
              description:
                "A lowered-truck downtown burnout meme guide with editable prompts and optional single vehicle-photo input.",
            },
            {
              title: "Grand Theft India AI",
              path: "/grand-theft-india-ai",
              description:
                "A fake game-title reveal prank meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Grandma GTA AI",
              path: "/grandma-gta-ai",
              description:
                "A headscarf grandma joining a street crew meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Grew Up With GTA AI",
              path: "/grew-up-with-gta-ai",
              description:
                "A same-couch-through-every-game-city nostalgia meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "GTA 6 Car Wash AI",
              path: "/gta-6-car-wash-ai",
              description:
                "A game-camera car wash with a mission-passed banner meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "GTA 6 ChatGPT Prompt AI",
              path: "/gta-6-chatgpt-prompt-ai",
              description:
                "An animated game-cover meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "GTA 6 End of the World AI",
              path: "/gta-6-end-of-the-world-ai",
              description:
                "A gamer-apocalypse meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "GTA 6 Jet Ski Dog AI",
              path: "/gta-6-jet-ski-dog-ai",
              description:
                "A jet ski rescue dog meme guide with editable prompts and optional pet photo input.",
            },
            {
              title: "GTA 6 Loading Screen AI",
              path: "/gta-6-loading-screen-ai",
              description:
                "A photo-to-painted-poster meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "GTA 6 Night Drive AI",
              path: "/gta-6-night-drive-ai",
              description:
                "A neon convertible cruise meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "GTA 6 PC Players Meme AI",
              path: "/gta-6-pc-players-ai",
              description:
                "A strafe-and-shove gamer meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "GTA Cat on the Bus AI",
              path: "/gta-cat-on-the-bus-ai",
              description:
                "A pet guarding a new console on a bus meme guide with editable prompts and optional pet photo input.",
            },
            {
              title: "GTA Shopping Spree AI",
              path: "/gta-shopping-spree-ai",
              description:
                "A luxury handbag heist meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Dog DJ Meme AI",
              path: "/ai-dog-dj",
              description:
                "A stadium bass drop pet DJ meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Oouuh AI",
              path: "/oouuh-ai",
              description:
                "A kitchen ukulele duet meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "2011 Jupiter Incident AI",
              path: "/2011-jupiter-incident-ai",
              description:
                "A fictional streamer space-disaster crew-card meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Frozen Viking Warrior AI",
              path: "/frozen-viking-warrior-ai",
              description:
                "A photo-to-Viking whirlwind transformation meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Funny Goalkeeper AI",
              path: "/funny-goalkeeper-ai",
              description:
                "A hanging-crossbar impossible-saves meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Heart Frame Portrait AI",
              path: "/heart-frame-portrait-ai",
              description:
                "A black-and-white hand heart over one eye meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "I'm a Celebrity Filter AI",
              path: "/im-a-celebrity-jungle-filter-ai",
              description:
                "A jungle cast-portrait selfie guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Kung Fu Wall Climb AI",
              path: "/kung-fu-wall-climb-ai",
              description:
                "A two-wall bounce-and-flip stunt meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Mr and Mrs Smith Edit AI",
              path: "/mr-and-mrs-smith-ai",
              description:
                "A black-and-white couple fight-then-memories edit guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Shiba Barber Dance AI",
              path: "/shiba-barber-dance-ai",
              description:
                "A pet fresh-cut hind-legs dance and dash meme guide with editable prompts and optional pet photo input.",
            },
            {
              title: "Sunlight Eye Portrait AI",
              path: "/sunlight-eye-portrait-ai",
              description:
                "A one-strip-of-sun eye portrait trend guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Villain Trend AI",
              path: "/villain-trend-ai",
              description:
                "A chair-lean villain reveal meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Jingle Bell Brazil Dance AI",
              path: "/jingle-bell-brazil-dance-ai",
              description:
                "A blue-light Santa-hat line dance meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Kung Fu Turkey AI",
              path: "/kung-fu-turkey-ai",
              description:
                "A roast-turkey-fights-back Thanksgiving meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Reaching Out Cat AI",
              path: "/reaching-out-cat-ai",
              description:
                "A reach-then-cat-scoop meme guide with editable prompts and optional pet photo input.",
            },
            {
              title: "GTA 6 Girlfriend Drama AI",
              path: "/gta-6-girlfriend-drama-ai",
              description:
                "A neighbor-window couple skit guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Cow Makeup AI",
              path: "/ai-cow-makeup",
              description:
                "A cow makeup transition meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Happiness Loves Silence AI",
              path: "/happiness-loves-silence-ai",
              description:
                "A tape-mouth shh cartoon couple meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Homesick for a Person AI",
              path: "/homesick-for-a-person-ai",
              description:
                "A black-and-white memory tribute trend guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Love Handstand AI",
              path: "/love-handstand-ai",
              description:
                "A legs-as-the-V-in-LOVE headstand trend guide with editable prompts and optional single-photo input.",
            },
            {
              title: "MasterChef Cat AI",
              path: "/masterchef-cat-ai",
              description:
                "A cat that keeps plating after time is called meme guide with editable prompts and optional pet photo input.",
            },
            {
              title: "My Moon, My Man AI",
              path: "/my-moon-my-man-ai",
              description:
                "A held-note reveal and hidden-bouquet painting meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "November Rain AI",
              path: "/november-rain-ai",
              description:
                "A desert chapel guitar solo meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Christmas Chibi AI",
              path: "/chibi-christmas-heart-ai",
              description:
                "A big-head Santa finger-heart meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Christmas Lights Car AI",
              path: "/christmas-lights-car-ai",
              description:
                "A fairy-lit car in the snow meme guide with editable prompts and one optional photo of your car.",
            },
            {
              title: "Cozy Christmas AI",
              path: "/cozy-christmas-ai",
              description:
                "A tiny-elves storybook montage meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Drunk Santa AI",
              path: "/drunk-santa-ai",
              description:
                "A tipsy-Santa trash can dive meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Hug My Younger Self AI",
              path: "/hug-my-younger-self-ai",
              description:
                "An adult-and-child self-hug meme guide with editable prompts and optional single-photo input; the child is described in words.",
            },
            {
              title: "Mean Girls Jingle Bell Rock AI",
              path: "/jingle-bell-rock-mean-girls-ai",
              description:
                "A four-in-a-row Santa-outfit Christmas dance guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Joaquin Buckley Knockout AI",
              path: "/joaquin-buckley-knockout-ai",
              description:
                "A caught-kick spinning back kick knockout meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "GTA Wanted Poster AI",
              path: "/gta-wanted-poster-ai",
              description:
                "A walk-past-your-own-wanted-poster meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Wasted Meme AI",
              path: "/gta-wasted-meme-ai",
              description:
                "A fail-then-freeze death screen meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Here We Go Again Meme AI",
              path: "/here-we-go-again-gta-meme-ai",
              description:
                "A back-view alley walk meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Deck the Halls Dance AI",
              path: "/deck-the-halls-dance-ai",
              description:
                "A deadpan Christmas pajama dance meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Pet Taxi Meme AI",
              path: "/ai-pet-taxi",
              description:
                "A bus-sized pet taxi ride-home meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Girls' Generation Gee AI Dance",
              path: "/girls-generation-gee-ai-dance",
              description:
                "A face-framing hands and sideways crab shuffle dance guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Baba Akü Yok AI: Vizontele Battery Scene",
              path: "/baba-aku-yok-ai",
              description:
                "A stolen-battery Turkish comedy scene meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Bull AI Trend",
              path: "/bull-ai",
              description:
                "A rammed-then-kick-it-back bull comeback meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Dhoom Machale Wheelie AI",
              path: "/dhoom-machale-wheelie-ai",
              description:
                "A crouched no-hands wheelie meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Laisse Tomber Les Filles AI",
              path: "/laisse-tomber-les-filles-ai",
              description:
                "A giant self-eyes projection meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Peephole Puppy AI",
              path: "/peephole-puppy-ai",
              description:
                "A fisheye door-peephole pet meme guide with editable prompts and optional single pet photo input.",
            },
            {
              title: "Shidda Pampi Meme AI",
              path: "/shidda-pampi-ai",
              description:
                "A dough-swing, slam and top-speed tearing baker meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Supercar Night Drive AI",
              path: "/supercar-night-drive-ai",
              description:
                "A fuel-stop-then-highway car edit trend guide with editable prompts and optional single-photo input.",
            },
            {
              title: "You Are Nice You Are Pretty AI",
              path: "/you-are-nice-you-are-pretty-ai",
              description:
                "A pet-says-four-kind-lines-then-droops meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Ronaldo Header AI",
              path: "/ronaldo-header-ai",
              description:
                "An evening-gown slow-motion header meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "SmackDown Ring AI",
              path: "/smackdown-ring-ai",
              description:
                "A fan-jumps-into-the-ring wrestling meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Anone Daisuki Dance AI",
              path: "/anone-daisuki-ai-dance",
              description:
                "A squat, hand-heart and overhead J-pop dance guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Banana Leaf Flying AI",
              path: "/banana-leaf-flying-ai",
              description:
                "A banana-leaf glider over a crocodile river meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Boom Clap Confetti AI",
              path: "/boom-clap-confetti-ai",
              description:
                "A confetti cannon sing-along meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Can I Help You Miss AI",
              path: "/can-i-help-you-miss-ai",
              description:
                "A dog food bag store skit guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Cat Doing Laundry AI",
              path: "/cat-doing-laundry-ai",
              description:
                "An aproned cat at a laundromat sink meme guide with editable prompts and optional pet photo input.",
            },
            {
              title: "Cat Slap Contest AI",
              path: "/cat-slap-contest-ai",
              description:
                "A little-paw-versus-giant flour slap meme guide with editable prompts and optional pet photo input.",
            },
            {
              title: "DJ Cooking AI",
              path: "/dj-cooking-ai",
              description:
                "A kitchen DJ wok fireball meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Gas Station Dance AI",
              path: "/gas-station-dance-ai",
              description:
                "A golden hour three-friend gas station dance guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Oh My Carne Asada AI",
              path: "/oh-my-carne-asada-singing-dog-ai",
              description:
                "A howl-stare-grin singing dog meme guide with editable prompts and optional pet photo input.",
            },
            {
              title: "Rollie On My Wrist AI",
              path: "/rollie-on-my-wrist-ai",
              description:
                "A shoulder-carry turn-and-reveal couple trick guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Singing Birthday Cat AI",
              path: "/singing-birthday-cat-ai",
              description:
                "A cat that holds a birthday cake and sings meme guide with editable prompts and optional pet photo input.",
            },
            {
              title: "Waiting on My Fries AI",
              path: "/waiting-on-my-fries-ai",
              description:
                "A forgotten-fries deadpan taco shop dance skit guide with editable prompts and optional single-photo input.",
            },
            {
              title: "GTA 6 Getaway AI",
              path: "/gta-6-getaway-ai",
              description:
                "A neon coastal convertible chase trailer look guide with editable prompts and optional single-photo input.",
            },
            {
              title: "La Calabaza Cat AI",
              path: "/la-calabaza-cat-ai",
              description:
                "A three-kittens-in-a-row night-street dance guide with a Santa-hat remake, editable prompts and optional pet photo input.",
            },
            {
              title: "Monkey vs Lions AI",
              path: "/monkey-vs-lions-ai",
              description:
                "A motorbike-riding monkey passing staring lions meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Pixar Snow Globe AI Filter",
              path: "/pixar-snow-globe-ai-filter",
              description:
                "A big-eyed 3D cartoon figure in a Christmas snow globe guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Santa Hat Pet AI",
              path: "/santa-hat-pet-ai",
              description:
                "A giant-Santa-hat pet reel guide with glowing glasses, a snowy street, editable prompts and optional pet photo input.",
            },
            {
              title: "Santa Yourself AI",
              path: "/santa-yourself-ai",
              description:
                "A keep-your-face Santa Claus portrait meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Second Day of Boxing AI",
              path: "/second-day-of-boxing-ai",
              description:
                "A duck-and-swing-at-a-bottle boxing lessons meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Vampire Transformation Meme AI",
              path: "/ai-vampire-transformation",
              description:
                "A red eyes, fangs and cape vampire reveal meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Talk To Me Doja AI",
              path: "/talk-to-me-doja-ai",
              description:
                "A shy hands-under-the-chin sway dance meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Tamagawa Koi Dance AI",
              path: "/tamagawa-koi-dance-ai",
              description:
                "A riverbank hand-heart J-pop dance meme guide with pink-tutu cats, editable prompts and optional pet photo input.",
            },
            {
              title: "3 Hours of Sleep Dog AI",
              path: "/3-hours-of-sleep-dog-ai",
              description:
                "A sleepy pet cracks eggs wrong meme guide with editable prompts and optional pet photo input.",
            },
            {
              title: "365 Elevator AI",
              path: "/365-elevator-ai",
              description:
                "A steel-lift deadpan duo edit meme guide set to Sampagne's song, with editable prompts and optional single-photo input.",
            },
            {
              title: "Baby Face Filter AI",
              path: "/baby-face-filter-ai",
              description:
                "A doll-baby tiny-eyes face filter meme guide with editable prompts and single-photo input.",
            },
            {
              title: "Bully Maguire Dance AI",
              path: "/bully-maguire-dance-ai",
              description:
                "A cocky black-suit strut and dance meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Dip On Em Dance AI",
              path: "/dip-on-em-dance-ai",
              description:
                "A low-dip duo dance meme guide with editable prompts, optional single-photo input and the partner described in words.",
            },
            {
              title: "Garbage Collector AI",
              path: "/garbage-collector-ai",
              description:
                "A dancing-on-the-garbage-truck-step Brazilian reel guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Ghost Wife Halloween AI",
              path: "/ghost-wife-halloween-ai",
              description:
                "A Halloween look-alike ghost skit guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Giant Statue AI",
              path: "/giant-statue-ai",
              description:
                "A hide-inside-the-giant-horse-statue AI story guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Hero Funk Dance AI",
              path: "/hero-funk-dance-ai",
              description:
                "A head bop, squat, fist pump, jump and stop hand dance meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Istanbul Lion AI",
              path: "/istanbul-lion-ai",
              description:
                "A lost-lioness-as-stray-cat trend guide with editable prompts and optional pet photo input.",
            },
            {
              title: "James Bond Reveal AI",
              path: "/james-bond-reveal-ai",
              description:
                "A darkness-to-hard-light tuxedo reveal guide with editable prompts and optional single-photo input.",
            },
            {
              title: "LISA Crab Dance AI",
              path: "/lisa-crab-dance-ai",
              description:
                "A crab-claw hands and poker face dance meme guide with editable prompts and optional pet or person photo input.",
            },
            {
              title: "Little House on the Prairie AI Dance",
              path: "/little-house-on-the-prairie-ai-dance",
              description:
                "A pioneer-costume modern dance meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Nadie Ta Frío AI",
              path: "/nadie-ta-frio-ai",
              description:
                "A kitchen-counter hand-roll drill dance guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Lego AI Trend",
              path: "/photo-to-lego-ai",
              description:
                "A photo-to-toy-brick minifigure trend guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Show You Off Meme AI",
              path: "/show-you-off-ai",
              description:
                "An arm's-length fisheye pool party dance and swim meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Show Your Stance Meme AI",
              path: "/show-your-stance-ai",
              description:
                "A shop-counter flirt, calm lean and hair-flip exit couple skit guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Sidewalk Drop-In Meme AI",
              path: "/sidewalk-drop-in-ai",
              description:
                "A boots-land, camera-tilt-up, long-coat city walk meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Taekwondo Kick AI",
              path: "/taekwondo-kick-ai",
              description:
                "A hang-in-the-air kick pad trend guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Terminator 2 Dance AI",
              path: "/terminator-2-dance-ai",
              description:
                "A behind-the-scenes desert line dance trend guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Virtual Insanity AI",
              path: "/virtual-insanity-ai",
              description:
                "A moving-white-room glide dance trend guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Flyboard AI",
              path: "/water-flyboard-ai",
              description:
                "A water jet flyboard flight trend guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Very Chinese Time Cutscene AI",
              path: "/you-met-me-at-a-very-chinese-time-ai",
              description:
                "A low-poly cutscene meme guide with an editable subtitle line, three prompts and optional single-photo input.",
            },
            {
              title: "You Rock My World AI",
              path: "/you-rock-my-world-ai",
              description:
                "A couple glow-up wipe-transition meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Witch Transformation Meme AI",
              path: "/ai-witch-transformation",
              description:
                "A golden smoke hat-and-robe witch reveal meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "The Box MV AI",
              path: "/the-box-mv-ai",
              description:
                "A three-act rap video meme guide (cash table, burning car, press podium) with editable prompts and optional single-photo input.",
            },
            {
              title: "Cat Dance Meme AI",
              path: "/ai-cat-dance",
              description:
                "A cat dances while another cat films it meme guide with editable prompts and optional pet photo input.",
            },
            {
              title: "C Is for Cherry AI",
              path: "/c-is-for-cherry-ai",
              description:
                "A fast-then-slow sign language fingerspelling meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Hey Bhagwan Ek Thar Dedo AI",
              path: "/hey-bhagwan-ek-thar-de-do-ai",
              description:
                "An Indian wish-list dance and pose-cut meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "His Team Is Losing AI",
              path: "/his-team-is-losing-ai",
              description:
                "A girlfriend pulled through the TV onto the pitch to score meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Low Budget Amanda AI",
              path: "/low-budget-amanda-ai",
              description:
                "A lip-sync and dance to the mews house remix meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Napoleon Dynamite Dance AI",
              path: "/napoleon-dynamite-dance-ai",
              description:
                "A solo school-stage awkward dance meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "2020 President Candidate AI",
              path: "/the-box-podium-meme-ai",
              description:
                "A press-podium line and fireball walk-away meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "We Don't Talk Anymore Dance AI",
              path: "/we-dont-talk-anymore-dance-ai",
              description:
                "A loose freestyle dance trend guide, on stage or barefoot on a night street, with editable prompts and optional single-photo input.",
            },
            {
              title: "Baki Prisoners Meme AI",
              path: "/baki-prisoners-meme-ai",
              description:
                "A five-friends low-angle anime lineup meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Disney Couple Three-Panel AI",
              path: "/disney-couple-three-panel-ai",
              description:
                "A three-panel eyes-hug-eyes couple edit guide with editable prompts and optional single couple photo input.",
            },
            {
              title: "Skibidi Babidi Boo Freestyle AI",
              path: "/skibidi-babidi-boo-freestyle-ai",
              description:
                "A dark-booth nonsense freestyle with huge eyes and a temple tap meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "BABY ANGEL Dance Meme AI",
              path: "/baby-angel-dance-ai",
              description:
                "A K-pop challenge dance meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "He Wanna Pay Full Price AI",
              path: "/he-wanna-pay-full-price-ai",
              description:
                "A birthday-week-after-Valentine's lip-sync reaction guide with editable prompts and optional single-photo input.",
            },
            {
              title: "I'm Gonna TOESA AI",
              path: "/toesa-dance-ai",
              description:
                "A quit-job K-pop stage dance meme guide (sky-blue mic, arms up) with editable prompts and optional single-photo input.",
            },
            {
              title: "Car Drift AI Video",
              path: "/car-drift-ai",
              description:
                "A wet-intersection sideways drift reel guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Hold Up Dance AI",
              path: "/hold-up-dance-ai",
              description:
                "A kick, squat and hard bend solo dance meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Keep Going Run AI",
              path: "/keep-going-run-ai",
              description:
                "A runner-cheered-by-a-masked-truck-crew meme guide with editable prompts and optional photo input.",
            },
            {
              title: "Mama Lulwa AI",
              path: "/mama-lulwa-avengers-ai",
              description:
                "A grandma-does-her-chores-among-superheroes meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Navier Red Dress AI",
              path: "/navier-red-dress-ai",
              description:
                "A wine-red empress gown and sheer cape photo trend guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Sky Memorial Meme AI",
              path: "/sky-memorial-ai",
              description:
                "A lost loved one as a glowing figure in storm clouds laying a hand on your head meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "There's Such a Difference Between Us AI",
              path: "/theres-such-a-difference-half-face-ai",
              description:
                "A half-child half-adult split portrait trend guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Welcome to My Page AI",
              path: "/welcome-to-my-page-ai",
              description:
                "A pink and green digital scrapbook intro trend guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Zodiac Birthday AI",
              path: "/zodiac-birthday-ai",
              description:
                "A star-sign birthday trailer meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Bad Times Meme AI",
              path: "/bad-times-ai",
              description:
                "An angry kitchen argument dance meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Tsundere Hmph AI",
              path: "/tsundere-hmph-ai",
              description:
                "A stomp-pout-turn-away sulky dance meme guide with editable prompts and optional single-photo or pet input.",
            },
            {
              title: "Mermaid Transformation AI",
              path: "/ai-mermaid-transformation",
              description:
                "A splash-to-underwater mermaid reveal meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Dog Cake Smash AI",
              path: "/dog-cake-smash-ai",
              description:
                "A pet-shares-cake-then-smashes-it meme guide with editable prompts and optional single pet photo input.",
            },
            {
              title: "Grim Reaper Grandma Cat AI",
              path: "/grim-reaper-grandma-cat-ai",
              description:
                "A take-him-instead Grim Reaper Christmas skit guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Need for Speed AI",
              path: "/need-for-speed-ai",
              description:
                "A small-town burnout car-movie scene guide with editable prompts and an optional photo of your own vehicle.",
            },
            {
              title: "Plane Wing Pose AI",
              path: "/plane-wing-pose-ai",
              description:
                "A scream-then-pose private jet wing meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Tiger Transition AI",
              path: "/tiger-transition-ai",
              description:
                "A plain-to-glam hand-over-the-lens glow-up trend guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Will Byers Dance AI",
              path: "/will-byers-dance-ai",
              description:
                "A bouncy hip sway dance meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Huss Huss Huss AI",
              path: "/huss-huss-huss-dance-ai",
              description:
                "A gym exhale workout and basketball court meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Rooftop Rap Battle AI",
              path: "/ai-rap-battle",
              description:
                "A costumed writers' rooftop rap battle meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Cat From Every Angle AI",
              path: "/cat-from-every-angle-ai",
              description:
                "A still-cat multi-angle edit meme guide with editable prompts and optional pet photo input.",
            },
            {
              title: "Guzarishon Pe Gaur Kijiye AI",
              path: "/guzarishon-pe-ai",
              description:
                "A book-sweep festive outfit transition reel guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Hot Chick Ice Cream Scene AI",
              path: "/hot-chick-ice-cream-ai",
              description:
                "An it's-on-the-house smitten server scene meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Khabib vs Goat AI",
              path: "/khabib-vs-goat-ai",
              description:
                "A forehead-push-with-a-goat pun meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Me and My Girlfriend AI",
              path: "/me-and-my-girlfriend-ai",
              description:
                "A shoulder-hide and peek mirror selfie meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Pop Pop Animation AI",
              path: "/pop-pop-animation-ai",
              description:
                "A hand-drawn pancake-stack anime meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Spiderman Fridge Fail Meme AI",
              path: "/spiderman-fridge-fail-ai",
              description:
                "A superhero crouch on the fridge, a jump caught by the freezer door meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Wow You Can Really Dance AI",
              path: "/wow-you-can-really-dance-f1-driver-ai",
              description:
                "An F1 drivers lip-sync and dance duet trend guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Surprise Kiss Reaction AI",
              path: "/ai-surprise-kiss",
              description:
                "A sudden cheek kiss and pout reaction couple skit guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Dog Flipping Pancake AI",
              path: "/dog-flipping-pancake-ai",
              description:
                "A pet takes the pan and flips the pancake meme guide with editable prompts and optional single pet photo input.",
            },
            {
              title: "King Jin AI",
              path: "/king-jin-ai",
              description:
                "A neon-street crowd-bows-to-you photo trend guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Tiny Me in a Box AI",
              path: "/tiny-me-in-a-box-ai",
              description:
                "A room-in-a-box and giant-me illusion trend guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Yacht Boarding Fail AI",
              path: "/yacht-boarding-fail-ai",
              description:
                "A yacht ladder fold-and-fall fail trend guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Jatayu Edit AI",
              path: "/jatayu-edit-ai",
              description:
                "A giant-eagle terrace reveal meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "La Mujer del Pelotero AI",
              path: "/la-mujer-del-pelotero-ai",
              description:
                "A bat-swing dance meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Love Options Dance AI",
              path: "/love-options-dance-ai",
              description:
                "A side-step duet dance meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Mews House London AI",
              path: "/mews-house-london-ai",
              description:
                "A reunion-argument meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Musubi Dance AI",
              path: "/musubi-dance-ai",
              description:
                "A side-steps and synchronized arm lifts duet dance guide with editable prompts and optional single-photo input.",
            },
            {
              title: "No Scrubs Dance AI",
              path: "/no-scrubs-ai",
              description:
                "A three-dancer unison routine in a futuristic elevator set, with editable prompts and optional single-photo input for the center dancer.",
            },
            {
              title: "Oh You Can Make It Cap AI",
              path: "/oh-you-can-make-it-cap-ai",
              description:
                "A handbag full-turn and hand-over-mouth laugh meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "On The Radar AI",
              path: "/on-the-radar-ai",
              description:
                "A green neon booth duet guide, one singer and one hype partner, with editable prompts and optional single-photo input.",
            },
            {
              title: "Cleaning My Boyfriend's PS5 AI",
              path: "/cleaning-my-boyfriends-ps5-ai",
              description:
                "A bathtub console prank meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Colors of Broken Heart AI",
              path: "/colors-of-broken-heart-ai",
              description:
                "A paint-splash portrait meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Convertible Drift AI",
              path: "/convertible-drift-ai",
              description:
                "A red-convertible donuts and grin meme guide with editable prompts and optional single-photo or pet input.",
            },
            {
              title: "REDRED Dance AI",
              path: "/cortis-redred-dance-ai",
              description:
                "A low-camera flapping-hands dance meme guide with editable prompts and optional full-body photo input.",
            },
            {
              title: "Tory Lanez Freestyle AI",
              path: "/tory-lanez-freestyle-ai",
              description:
                "A calm-rapper, chaotic-stream-room meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Club Spotlight Couple AI",
              path: "/club-spotlight-couple-ai",
              description:
                "A balcony-gaze-to-spotlight club reveal meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Dog Grooming Time AI",
              path: "/dog-grooming-time-ai",
              description:
                "A dog-fights-the-groomers kung fu meme guide with editable prompts and optional pet photo input.",
            },
            {
              title: "Doodle Dance Partner AI",
              path: "/doodle-dance-partner-ai",
              description:
                "A white line-art dance twin meme guide with editable prompts and optional full-body photo input.",
            },
            {
              title: "Dougie Dog AI",
              path: "/dougie-dog-ai",
              description:
                "A dropped-treat hallway Dougie dance dog meme guide with editable prompts and optional pet photo input.",
            },
            {
              title: "Flower From Pet Nose AI",
              path: "/flower-from-pet-nose-ai",
              description:
                "A pet-pulls-a-rose-from-its-nose meme guide with editable prompts and optional single-pet-photo input.",
            },
            {
              title: "Airport Transition AI",
              path: "/airport-transition-ai",
              description:
                "A finger-circle gate-to-neon-city teleport meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Ana Al Ghaltan Car AI",
              path: "/ana-al-ghaltan-car-ai",
              description:
                "A dusk hand-moves and rear-lights car reveal meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Arabic Poetry Recitation AI",
              path: "/arabic-poetry-recitation-ai",
              description:
                "A seated poet, rising hand and arms-up crowd-roar meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Aura Farming AI",
              path: "/aura-farming-ai",
              description:
                "A calm boat-tip sway and arm-roll meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Bicycle Balance Challenge AI",
              path: "/bicycle-balance-challenge-ai",
              description:
                "A plank-over-a-bicycle keep-ups meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Big Biscuit Johnson AI",
              path: "/big-biscuit-johnson-ai",
              description:
                "A beige-suit cake stall stare meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Big Rocco Football Skills AI",
              path: "/big-rocco-football-skills-ai",
              description:
                "A big-man freestyle keep-ups in slide sandals meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Black and White Wet Look AI",
              path: "/black-and-white-wet-look-ai-photo",
              description:
                "A black and white wet-hair face portrait trend guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Cycling Parrot AI",
              path: "/cycling-parrot-ai",
              description:
                "A tiny-helmet parrot-on-a-toy-bike meme guide with editable prompts and optional pet photo input.",
            },
            {
              title: "Dart Throw AI",
              path: "/dart-throw-ai",
              description:
                "A one-take dart-through-Paris flight meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Desi Batman AI",
              path: "/desi-batman-ai",
              description:
                "A village suit-up-and-ride-the-buffalo meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Dog Washing Dishes AI",
              path: "/dog-washing-dishes-ai",
              description:
                "A sink-side sponge-in-the-phone-box pet prank meme guide with editable prompts and optional pet photo input.",
            },
            {
              title: "Hair Restoration Machine AI",
              path: "/hair-restoration-machine-ai",
              description:
                "A bald-to-full-hair salon machine meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Hand of God AI",
              path: "/hand-of-god-ai",
              description:
                "A golden hands lift-you-into-the-sky meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "I Want It That Way Lineup AI",
              path: "/i-want-it-that-way-lineup-ai",
              description:
                "A five-suspect singing lineup meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Ibiza Final Boss AI",
              path: "/ibiza-final-boss-ai",
              description:
                "A pool-party crowd strut meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Winter Drift AI",
              path: "/ice-drift-ai",
              description:
                "A toy-to-full-size snow drift car meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "If We Ever Broke Up Dance AI",
              path: "/if-we-ever-broke-up-ai-dance",
              description:
                "An emoji hand dance meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Kiss Your Phone AI",
              path: "/kiss-your-phone-ai",
              description:
                "A jealous splash prank meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Yaye Kitchen Helper AI",
              path: "/kitchen-helper-ai",
              description:
                "A take-the-spoon-for-mom tribute meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Kung Fu Panda AI",
              path: "/kung-fu-panda-ai",
              description:
                "A banquet host four-directions pointing meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Me Parece Que Te Vi Bailando AI",
              path: "/me-parece-que-te-vi-bailando-ai",
              description:
                "A three-friends cumbia car ride jersey swap meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Mecha Ride AI",
              path: "/mecha-ride-ai",
              description:
                "A motorcycle-folds-into-armor transformation meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Meu Pai Paga Minha Faculdade AI",
              path: "/meu-pai-paga-minha-faculdade-ai",
              description:
                "A white-kit football band singing meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "More Like a Quesadilla AI",
              path: "/more-like-a-quesadilla-ai",
              description:
                "A straight-face-then-jaw-drop reaction meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Mourinho Pressure AI",
              path: "/mourinho-pressure-ai",
              description:
                "A calm-interview football edit meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Rich Family AI",
              path: "/rich-family-ai",
              description:
                "A gold mall walk meme guide with a baby, a toddler and a bodyguard, plus editable prompts and optional single-photo input.",
            },
            {
              title: "Run Around the Earth AI",
              path: "/run-around-the-earth-ai",
              description:
                "A start-line sprint that laps the planet in 9.83 seconds, with editable prompts and optional single-photo input.",
            },
            {
              title: "Seesaw Bowl Catch AI",
              path: "/seesaw-bowl-catch-ai",
              description:
                "A seesaw launch into a bowl-tower handstand stunt meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "She Love the Way I Talk Dance AI",
              path: "/she-love-the-way-i-talk-dance-ai",
              description:
                "A five-beat rap dance meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Sheru Bhai AI",
              path: "/sheru-bhai-ai",
              description:
                "A white-lion billionaire auction meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Stop the Truck AI",
              path: "/stop-the-truck-ai",
              description:
                "A bare-handed runaway truck stop meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Suitcase Motorcycle AI",
              path: "/suitcase-motorcycle-ai",
              description:
                "A suitcase that unfolds into a superbike meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Tom Hardy Legend Edit AI",
              path: "/tom-hardy-legend-edit-ai",
              description:
                "A 1960s London gangster montage meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Tweenslop AI",
              path: "/tweenslop-ai",
              description:
                "A sticker cut-out bounce animation meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Umbrella AI Trend",
              path: "/umbrella-ai",
              description:
                "An umbrella-couple courtship meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Silah Olurum Patlarım AI",
              path: "/yagmurda-takla-ai",
              description:
                "A rain puddle flips meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Yamal Dance AI",
              path: "/yamal-dance-ai",
              description:
                "A banquet hall dance meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Born From Culture AI",
              path: "/born-from-culture-ai",
              description:
                "A folk dance in traditional dress meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Chicken Nugget Song AI",
              path: "/chicken-nugget-song-ai",
              description:
                "A lip-sync outside a famous black front door meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "French Midas AI",
              path: "/french-midas-ai",
              description:
                "A gold-suited dancer in a street crowd meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Hunger Games Dance AI",
              path: "/hunger-games-dance-ai",
              description:
                "A cinema-lobby duo dance meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Yes Tokyo Dance AI",
              path: "/yes-tokyo-ai-dance",
              description:
                "An arms-wide, quick-steps, big-point dance challenge guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Boxing Dog Meme AI",
              path: "/boxing-dog-ai",
              description:
                "A calm-then-jabs passenger-seat pet boxing meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Gangsta's Paradise AI",
              path: "/gangstas-paradise-ai",
              description:
                "A candlelit verse-then-hook duet meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "INI Present Dance AI",
              path: "/ini-present-ai",
              description:
                "A close-up hand-gesture dance meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "TXT Angel Bite Dance AI",
              path: "/txt-angel-bite-dance-ai",
              description:
                "A back-to-camera turn and lens-cover dance meme guide with editable prompts and optional full-body photo input.",
            },
            {
              title: "White Chicks Car Singalong AI",
              path: "/white-chicks-ai",
              description:
                "A driver-sings, passenger-side-eyes car singalong meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "AI Tidal Wave",
              path: "/ai-tidal-wave",
              description:
                "A giant wave breaking over a posing group at a night seafront meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Bandit AI Trend",
              path: "/bandit-juice-wrld-ai",
              description:
                "A rap-duo music video swap guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Englishman in New York AI",
              path: "/englishman-in-new-york-ai",
              description:
                "A calm-in-the-chaos umbrella man walk meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Frozen Feet Couple AI",
              path: "/frozen-feet-couple-ai",
              description:
                "A frozen-in-bed 3D cartoon couple meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Hair Braiding Machine AI",
              path: "/hair-braiding-machine-ai",
              description:
                "A cornrows-in-seconds salon machine meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Hair Dryer Bald Prank AI",
              path: "/hair-dryer-bald-prank-ai",
              description:
                "A barber-loses-his-own-hair blow-dry prank meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Olly Olly Dance AI",
              path: "/olly-olly-dance-ai",
              description:
                "A bounce, fist-pump and sprint-out-of-frame dance guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Party Popper AI: Baby Boom Trend",
              path: "/party-popper-ai",
              description:
                "A party popper and confetti lip sync guide with editable prompts and optional single-photo input.",
            },
            {
              title: "PS2 Filter AI",
              path: "/ps2-filter-ai",
              description:
                "An early-2000s game-cutscene look guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Red Carpet Dance AI",
              path: "/red-carpet-dance-ai",
              description:
                "A street red carpet rollout and freestyle dance guide with editable prompts and optional single-photo input.",
            },
            {
              title: "GTA 6 Lucia AI",
              path: "/gta-6-lucia-ai",
              description:
                "A guest-joins-the-couple-photo meme guide with editable prompts and optional single couple photo input.",
            },
            {
              title: "Bathroom Broadway AI",
              path: "/bathroom-broadway-ai",
              description:
                "A pet-sings-in-the-mirror meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Beat It Soccer Fail AI",
              path: "/beat-it-soccer-fail-ai",
              description:
                "A ball-spin slow-motion prank meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Bersin Jadi AI",
              path: "/bersin-jadi-ai",
              description:
                "A sneeze-and-it-becomes motorbike morph meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Doorframe Jump Fail AI",
              path: "/doorframe-jump-fail-ai",
              description:
                "A jump-for-the-doorframe-and-miss slapstick meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Drunk Garbage Truck AI",
              path: "/drunk-garbage-truck-ai",
              description:
                "A wet-street stumble and nap-in-the-truck meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Eight Legends Trend AI",
              path: "/eight-legends-ai",
              description:
                "A grainy black and white legend portrait trend guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Ela Ké Cavucadinha AI",
              path: "/ela-ke-cavucadinha-ai",
              description:
                "A green-shirt cartwheel dance meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "Ninja Cat AI",
              path: "/ninja-cat-ai",
              description:
                "A pet-in-a-ski-mask reveal meme guide with editable prompts and optional pet photo input.",
            },
            {
              title: "No Chick-fil-A Sauce AI",
              path: "/no-chick-fil-a-sauce-ai",
              description:
                "A wide-eyed fried chicken counter double take meme guide with editable prompts and optional single-photo input.",
            },
            {
              title: "NYC 360 Orbit AI",
              path: "/nyc-360-orbit-ai",
              description:
                "A camera-circles-a-still-person-on-a-rainy-NYC-street trend guide with editable prompts and optional full-body photo input.",
            },
            {
              title: "Old Couple Money Slap AI",
              path: "/old-couple-money-slap-ai",
              description:
                "A grandma palm-out cash skit guide with editable prompts and optional single-photo input.",
            },
          ],
        ),
    },
  },
});
