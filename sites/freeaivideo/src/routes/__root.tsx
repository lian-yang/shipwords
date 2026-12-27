import { analyticsScripts } from '@shipwords/core/analytics';
import { captureAttribution } from '@shipwords/core/react/attribution';
import { createRootRoute, HeadContent, Link, Outlet, Scripts, useRouterState } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { type ReactNode, useEffect, useRef } from 'react';
import { guardAnalyticsScripts } from '~/lib/analytics-head';
import { authClient } from '~/lib/auth';
import { getPublicConfig } from '~/lib/public-config';
import { flushConfirmedPayment } from '~/lib/track';
import { useCreditBalance } from '~/lib/use-credit-balance';
import { m } from '~/paraglide/messages.js';
import { getLocale, setLocale } from '~/paraglide/runtime.js';
import { AccountDialog, AccountLink } from '~/site/account';
import { CreditBalanceContext } from '~/site/credit-balance';
import { EditorialHeader } from '~/site/editorial-header';
import shellCss from '~/site/horizon-shell.css?url';
import { SUPPORT_EMAIL } from '~/site/legal';
import { PricingDialog, PricingLink } from '~/site/pricing';
import { RelatedPages, relatedPages } from '~/site/related-pages';
import { openSignIn, promptGoogleOneTap, SignInDialog } from '~/site/sign-in';
import appCss from '~/site/styles.css?url';
import site from '../../site.config';

export const Route = createRootRoute({
  loader: () => getPublicConfig(),
  head: ({ matches }) => ({
    meta: [{ charSet: 'utf-8' }, { name: 'viewport', content: 'width=device-width, initial-scale=1' }],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'stylesheet', href: shellCss },
      { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
    ],
    // Analytics scripts are skipped in local dev so dev traffic stays out of reports.
    // Checkout returns contain an order id in the URL. Do not load any analytics
    // there, including automatic page views; the paid event is deferred to a clean URL.
    scripts:
      import.meta.env.DEV || matches.some((match) => match._notFound || match.status === 'notFound')
        ? []
        : guardAnalyticsScripts(analyticsScripts(site)),
  }),
  shellComponent: Document,
  component: Layout,
  notFoundComponent: NotFound,
});

// 404: React 19 hoists title and meta into head. Lists the main entry points; each site adds its own pages.
function NotFound() {
  return (
    <section className="horizon-editorial horizon-not-found">
      <title>{m.common_not_found_title({ name: site.name })}</title>
      <meta name="robots" content="noindex" />
      <EditorialHeader title={m.common_not_found_heading()}>
        <p className="lead">{m.common_not_found_intro()}</p>
        <div className="editorial-actions">
          <Link to="/" className="button primary">
            {m.common_not_found_home()}
          </Link>
          <a href="/#pricing" className="button">
            {m.common_nav_pricing()}
          </a>
        </div>
      </EditorialHeader>
    </section>
  );
}

function Document({ children }: { children: ReactNode }) {
  return (
    <html lang={getLocale()}>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function Layout() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const related = relatedPages(pathname);
  const pageClass = pathname === '/' ? 'page horizon-site' : 'page horizon-site horizon-inner';
  const config = Route.useLoaderData();
  const auth = authClient(config.googleClientId);
  const session = auth.useSession();
  const user = session.data?.user;
  const credits = useCreditBalance(session.isPending ? undefined : (user?.id ?? null));
  const balanceText =
    credits.status === 'ready' && credits.available !== null
      ? `${m.home_balance_available({ credits: Math.max(0, credits.available).toLocaleString() })}${credits.available < 0 ? `, ${m.home_balance_debt({ amount: (-credits.available).toLocaleString() })}` : ''}`
      : undefined;

  useEffect(() => {
    captureAttribution();
    flushConfirmedPayment();
  }, []);

  useEffect(() => {
    // Show Google One Tap when signed out; skipped when Google is not configured.
    if (session.isPending || session.data || !config.googleClientId) return;
    promptGoogleOneTap(config.googleClientId);
  }, [session.isPending, session.data, config.googleClientId]);

  return (
    <CreditBalanceContext.Provider value={credits}>
      <div className={pageClass}>
        <a className="skip-link" href="#main">
          {m.common_skip_content()}
        </a>
        <header className="site-header horizon-header">
          <Brand />
          <nav className="header-desktop-nav" aria-label={m.common_nav_label()}>
            <HeaderLinks />
          </nav>
          <div className="header-actions">
            {import.meta.env.DEV && <LocaleToggle />}
            {user ? (
              <AccountLink
                className="account-entry"
                title={user.email}
                ariaLabel={balanceText ? `${m.common_account_label()}, ${balanceText}` : undefined}
              >
                {credits.status === 'ready' && credits.available !== null && (
                  <span className="header-credit-balance">
                    {Math.max(0, credits.available).toLocaleString()}{' '}
                    <span>{m.common_account_credits()}</span>
                  </span>
                )}
                <span className="avatar" aria-hidden="true">
                  {user.image ? (
                    <img src={user.image} alt="" referrerPolicy="no-referrer" />
                  ) : (
                    (user.name || user.email).slice(0, 1).toUpperCase()
                  )}
                </span>
              </AccountLink>
            ) : (
              <a
                href="/login"
                className="sign-in-link"
                onClick={(e) => {
                  e.preventDefault();
                  openSignIn();
                }}
              >
                {m.common_nav_sign_in()}
                <ArrowUpRight className="header-sign-in-arrow" size={15} aria-hidden="true" />
              </a>
            )}
            <MobileNavigation key={pathname} />
          </div>
        </header>
        <main id="main" tabIndex={-1}>
          <Outlet />
        </main>
        <footer className="site-footer horizon-footer">
          <div className="footer-rail">
            <Brand />
            <nav aria-label={m.common_footer_label()}>
              <a href="/#faq">{m.common_footer_faq()}</a>
              <Link to="/privacy">{m.common_footer_privacy()}</Link>
              <Link to="/terms">{m.common_footer_terms()}</Link>
              <Link to="/refunds">{m.common_footer_refunds()}</Link>
              <Link to="/dmca">{m.common_footer_dmca()}</Link>
              <a href={`mailto:${SUPPORT_EMAIL}`}>{m.common_footer_contact()}</a>
            </nav>
          </div>
          <details className="footer-guides">
            <summary>
              {m.common_footer_guides()}
              <span className="footer-guides-icon" aria-hidden="true" />
            </summary>
            {/* Same-theme links first, so every editorial page links out to its neighbours. */}
            {related.length > 0 && (
              <>
                <p>{m.common_footer_related()}</p>
                <nav aria-label={m.common_footer_related()}>
                  <RelatedPages pages={related} />
                </nav>
              </>
            )}
            <nav aria-label={m.common_footer_guides()}>
              <Link to="/shoulder-carry-ai">{m.common_footer_shoulder()}</Link>
              <Link to="/tough-like-a-gorilla-ai">{m.common_footer_gorilla()}</Link>
              <Link to="/jisoo-addicted-dance-ai">{m.common_footer_jisoo()}</Link>
              <Link to="/christmas-pajama-dance-ai">{m.common_footer_xmaspajama()}</Link>
              <Link to="/housewife-dance-ai">{m.common_footer_housewife()}</Link>
              <Link to="/i-need-a-girl-dance-ai">{m.common_footer_needagirl()}</Link>
              <Link to="/ice-ice-baby-dance-ai">{m.common_footer_iceicebaby()}</Link>
              <Link to="/i-thought-we-were-having-a-nice-date-ai">{m.common_footer_nicedate()}</Link>
              <Link to="/w-chews-l-nibbles">{m.common_footer_wchews()}</Link>
              <Link to="/frutiger-aero-yams">{m.common_footer_frutigerayams()}</Link>
              <Link to="/fancy-cafe-ai">{m.common_footer_fancycafe()}</Link>
              <Link to="/red-carpet-ai">{m.common_footer_redcarpet()}</Link>
              <Link to="/mulmannan-gwangeo-ai">{m.common_footer_mulmannan()}</Link>
              <Link to="/when-two-legends-try-to-make-coffee">{m.common_footer_coffeelegends()}</Link>
              <Link to="/hello-2027-ai-video">{m.common_footer_hello2027()}</Link>
              <Link to="/gemini-omni-1-2-flash">{m.common_footer_gemini_omni()}</Link>
              <Link to="/models">{m.common_footer_models()}</Link>
              <Link to="/paws-at-you-ai">{m.common_footer_paws()}</Link>
              <Link to="/bicep-heart-ai">{m.common_footer_bicep()}</Link>
              <Link to="/epic-dunk-ai">{m.common_footer_epicdunk()}</Link>
              <Link to="/burning-bridges-ai">{m.common_footer_burningbridges()}</Link>
              <Link to="/tiptoeing-in-my-jordans-ai">{m.common_footer_tiptoejordans()}</Link>
              <Link to="/buggin-dance-ai">{m.common_footer_buggindance()}</Link>
              <Link to="/dog-elevator-prank-ai">{m.common_footer_dogelevator()}</Link>
              <Link to="/chipmunks-dance-ai">{m.common_footer_chipmunks()}</Link>
              <Link to="/anime-star-eye-ai">{m.common_footer_animestareye()}</Link>
              <Link to="/can-i-ride-dance-ai">{m.common_footer_canride()}</Link>
              <Link to="/ba-ba-ba-dance-ai">{m.common_footer_bababa()}</Link>
              <Link to="/birthday-car-ai">{m.common_footer_bdaycar()}</Link>
              <Link to="/dog-bohemian-rhapsody-ai">{m.common_footer_dogrhapsody()}</Link>
              <Link to="/fish-cutting-meme-ai">{m.common_footer_fishcut()}</Link>
              <Link to="/pimpwalk-entrance-ai">{m.common_footer_pimpwalk()}</Link>
              <Link to="/flamingo-float-ai">{m.common_footer_flamingofloat()}</Link>
              <Link to="/snatch-back-splash-ai">{m.common_footer_snatchback()}</Link>
              <Link to="/tears-falling-down-filter-ai">{m.common_footer_tearsfall()}</Link>
              <Link to="/dog-couple-dance-ai">{m.common_footer_dogcouple()}</Link>
              <Link to="/i-love-the-smiths-ai">{m.common_footer_smiths()}</Link>
              <Link to="/christmas-lights-wife-ai">{m.common_footer_xmaslights()}</Link>
              <Link to="/i-want-wings-ai">{m.common_footer_wantwings()}</Link>
              <Link to="/its-my-life-dog-ai">{m.common_footer_itslifedog()}</Link>
              <Link to="/car-alarm-ai-dance">{m.common_footer_caralarm()}</Link>
              <Link to="/earth-zoom-out-video-generator">{m.common_footer_earthzoom()}</Link>
              <Link to="/tung-tung-tung-sahur-ai">{m.common_footer_tung_tung_sahur()}</Link>
              <Link to="/bulin-47-ai">{m.common_footer_bulin()}</Link>
              <Link to="/ozil-goal-ai">{m.common_footer_ozil_goal()}</Link>
              <Link to="/raindance-ai">{m.common_footer_raindance()}</Link>
              <Link to="/smalltown-boy-ai">{m.common_footer_smalltown_boy()}</Link>
              <Link to="/alors-on-danse-ai">{m.common_footer_alors_on_danse()}</Link>
              <Link to="/cheba-man-dance-ai">{m.common_footer_cheba_man()}</Link>
              <Link to="/tiny-desk-ai">{m.common_footer_tiny_desk()}</Link>
              <Link to="/venom-makeup-ai">{m.common_footer_venom_makeup()}</Link>
              <Link to="/what-stop-sign-ai">{m.common_footer_what_stop_sign()}</Link>
              <Link to="/hotel-lobby-ai">{m.common_footer_hotel_lobby()}</Link>
              <Link to="/58th-floor-ai">{m.common_footer_fifty_eighth_floor()}</Link>
              <Link to="/crazy-frog-ai">{m.common_footer_crazy_frog()}</Link>
              <Link to="/spooky-scary-skeletons-ai">{m.common_footer_skeleton_dance()}</Link>
              <Link to="/closing-door-prank-ai">{m.common_footer_door_prank()}</Link>
              <Link to="/snow-leopard-meme-ai">{m.common_footer_snow_leopard()}</Link>
              <Link to="/kda-firestarter-ai">{m.common_footer_firestarter()}</Link>
              <Link to="/like-jennie-ai">{m.common_footer_like_jennie()}</Link>
              <Link to="/katseye-animal-ai">{m.common_footer_animal_dance()}</Link>
              <Link to="/chiikawa-dancing-nokia-ai">{m.common_footer_nokia_dance()}</Link>
              <Link to="/self-hug-sketch-ai">{m.common_footer_self_hug_sketch()}</Link>
              <Link to="/snowman-bestie-ai">{m.common_footer_snowman_bestie()}</Link>
              <Link to="/snowman-dance-ai">{m.common_footer_snowman_dance()}</Link>
              <Link to="/ugly-christmas-sweater-filter-ai">
                {m.common_footer_ugly_christmas_sweater_filter()}
              </Link>
              <Link to="/vlogmas-intro-ai-cartoon">{m.common_footer_vlogmas_intro_ai_cartoon()}</Link>
              <Link to="/whoville-ai">{m.common_footer_whoville()}</Link>
              <Link to="/ai-claw-machine">{m.common_footer_ai_claw_machine()}</Link>
              <Link to="/broke-boyfriend-hug-ai">{m.common_footer_broke_boyfriend_hug()}</Link>
              <Link to="/mexico-pterodactyl-ai">{m.common_footer_mexico_pterodactyl()}</Link>
              <Link to="/never-let-her-pay-ai">{m.common_footer_never_let_her_pay()}</Link>
              <Link to="/winter-wonderland-dance-ai">{m.common_footer_winter_wonderland_dance()}</Link>
              <Link to="/give-it-all-ai">{m.common_footer_give_it_all()}</Link>
              <Link to="/ai-sweater">{m.common_footer_ai_sweater()}</Link>
              <Link to="/ai-wedding-dress-transformation">
                {m.common_footer_ai_wedding_dress_transformation()}
              </Link>
              <Link to="/bailando-con-santa-ai">{m.common_footer_bailando_con_santa()}</Link>
              <Link to="/catch-santa-at-your-tree-ai">{m.common_footer_catch_santa_at_your_tree()}</Link>
              <Link to="/dog-playing-gta-6-ai">{m.common_footer_dog_playing_gta()}</Link>
              <Link to="/dropped-truck-gta-6-ai">{m.common_footer_dropped_truck_gta()}</Link>
              <Link to="/grand-theft-india-ai">{m.common_footer_grand_theft_india()}</Link>
              <Link to="/grandma-gta-ai">{m.common_footer_grandma_gta()}</Link>
              <Link to="/grew-up-with-gta-ai">{m.common_footer_grew_up_with_gta()}</Link>
              <Link to="/gta-6-car-wash-ai">{m.common_footer_gta_car_wash()}</Link>
              <Link to="/gta-6-chatgpt-prompt-ai">{m.common_footer_gta_chatgpt_prompt()}</Link>
              <Link to="/gta-6-end-of-the-world-ai">{m.common_footer_gta_end_of_the_world()}</Link>
              <Link to="/gta-6-jet-ski-dog-ai">{m.common_footer_gta_jet_ski_dog()}</Link>
              <Link to="/gta-6-loading-screen-ai">{m.common_footer_gta_loading_screen()}</Link>
              <Link to="/im-a-celebrity-jungle-filter-ai">
                {m.common_footer_im_a_celebrity_jungle_filter()}
              </Link>
              <Link to="/kung-fu-wall-climb-ai">{m.common_footer_kung_fu_wall_climb()}</Link>
              <Link to="/shiba-barber-dance-ai">{m.common_footer_shiba_barber_dance()}</Link>
              <Link to="/villain-trend-ai">{m.common_footer_villain_trend()}</Link>
              <Link to="/gta-5-goodbye-ai">{m.common_footer_gta_goodbye()}</Link>
              <Link to="/christmas-cat-snow-ai">{m.common_footer_christmas_cat_snow()}</Link>
              <Link to="/christmas-hug-from-heaven-ai">{m.common_footer_christmas_hug_from_heaven()}</Link>
              <Link to="/christmas-ice-queen-ai-portrait">
                {m.common_footer_christmas_ice_queen_ai_portrait()}
              </Link>
              <Link to="/ai-dog-dj">{m.common_footer_ai_dog_dj()}</Link>
              <Link to="/oouuh-ai">{m.common_footer_oouuh()}</Link>
              <Link to="/2011-jupiter-incident-ai">{m.common_footer_jupiter_incident()}</Link>
              <Link to="/frozen-viking-warrior-ai">{m.common_footer_frozen_viking_warrior()}</Link>
              <Link to="/heart-frame-portrait-ai">{m.common_footer_heart_frame_portrait()}</Link>
              <Link to="/mr-and-mrs-smith-ai">{m.common_footer_mr_and_mrs_smith()}</Link>
              <Link to="/sunlight-eye-portrait-ai">{m.common_footer_sunlight_eye_portrait()}</Link>
              <Link to="/elf-yourself-ai">{m.common_footer_elf_yourself()}</Link>
              <Link to="/gangnam-style-ai">{m.common_footer_gangnam_style()}</Link>
              <Link to="/grinch-filter-ai">{m.common_footer_grinch_filter()}</Link>
              <Link to="/funny-goalkeeper-ai">{m.common_footer_funny_goalkeeper()}</Link>
              <Link to="/what-if-you-fly-ai">{m.common_footer_what_if_you_fly()}</Link>
              <Link to="/glove-knock-ai">{m.common_footer_glove_knock()}</Link>
              <Link to="/gobble-gobble-dance-ai">{m.common_footer_gobble_gobble_dance()}</Link>
              <Link to="/gta-6-night-drive-ai">{m.common_footer_gta_night_drive()}</Link>
              <Link to="/gta-6-pc-players-ai">{m.common_footer_gta_pc_players()}</Link>
              <Link to="/gta-cat-on-the-bus-ai">{m.common_footer_gta_cat_on_the_bus()}</Link>
              <Link to="/gta-shopping-spree-ai">{m.common_footer_gta_shopping_spree()}</Link>
              <Link to="/image-to-video-ai">{m.common_footer_image_to_video()}</Link>
              <Link to="/jingle-bell-brazil-dance-ai">{m.common_footer_jingle_bell_brazil_dance()}</Link>
              <Link to="/kung-fu-turkey-ai">{m.common_footer_kung_fu_turkey()}</Link>
              <Link to="/reaching-out-cat-ai">{m.common_footer_reaching_out_cat()}</Link>
              <Link to="/gta-6-girlfriend-drama-ai">{m.common_footer_gta_girlfriend_drama()}</Link>
              <Link to="/ai-cow-makeup">{m.common_footer_ai_cow_makeup()}</Link>
              <Link to="/happiness-loves-silence-ai">{m.common_footer_happiness_loves_silence()}</Link>
              <Link to="/homesick-for-a-person-ai">{m.common_footer_homesick_for_a_person()}</Link>
              <Link to="/love-handstand-ai">{m.common_footer_love_handstand()}</Link>
              <Link to="/masterchef-cat-ai">{m.common_footer_masterchef_cat()}</Link>
              <Link to="/my-moon-my-man-ai">{m.common_footer_my_moon_my_man()}</Link>
              <Link to="/november-rain-ai">{m.common_footer_november_rain()}</Link>
              <Link to="/chibi-christmas-heart-ai">{m.common_footer_chibi_christmas_heart()}</Link>
              <Link to="/christmas-lights-car-ai">{m.common_footer_christmas_lights_car()}</Link>
              <Link to="/cozy-christmas-ai">{m.common_footer_cozy_christmas()}</Link>
              <Link to="/drunk-santa-ai">{m.common_footer_drunk_santa()}</Link>
              <Link to="/hug-my-younger-self-ai">{m.common_footer_hug_my_younger_self()}</Link>
              <Link to="/jingle-bell-rock-mean-girls-ai">
                {m.common_footer_jingle_bell_rock_mean_girls()}
              </Link>
              <Link to="/joaquin-buckley-knockout-ai">{m.common_footer_joaquin_buckley_knockout()}</Link>
              <Link to="/gta-wanted-poster-ai">{m.common_footer_gta_wanted_poster()}</Link>
              <Link to="/gta-wasted-meme-ai">{m.common_footer_gta_wasted_meme()}</Link>
              <Link to="/here-we-go-again-gta-meme-ai">{m.common_footer_here_we_go_again_gta_meme()}</Link>
              <Link to="/deck-the-halls-dance-ai">{m.common_footer_deck_the_halls_dance()}</Link>
              <Link to="/ai-pet-taxi">{m.common_footer_ai_pet_taxi()}</Link>
              <Link to="/girls-generation-gee-ai-dance">
                {m.common_footer_girls_generation_gee_ai_dance()}
              </Link>
              <Link to="/baba-aku-yok-ai">{m.common_footer_baba_aku_yok()}</Link>
              <Link to="/bull-ai">{m.common_footer_bull()}</Link>
              <Link to="/dhoom-machale-wheelie-ai">{m.common_footer_dhoom_machale_wheelie()}</Link>
              <Link to="/laisse-tomber-les-filles-ai">{m.common_footer_laisse_tomber_les_filles()}</Link>
              <Link to="/peephole-puppy-ai">{m.common_footer_peephole_puppy()}</Link>
              <Link to="/shidda-pampi-ai">{m.common_footer_shidda_pampi()}</Link>
              <Link to="/supercar-night-drive-ai">{m.common_footer_supercar_night_drive()}</Link>
              <Link to="/you-are-nice-you-are-pretty-ai">
                {m.common_footer_you_are_nice_you_are_pretty()}
              </Link>
              <Link to="/ronaldo-header-ai">{m.common_footer_ronaldo_header()}</Link>
              <Link to="/smackdown-ring-ai">{m.common_footer_smackdown_ring()}</Link>
              <Link to="/anone-daisuki-ai-dance">{m.common_footer_anone_daisuki_ai_dance()}</Link>
              <Link to="/banana-leaf-flying-ai">{m.common_footer_banana_leaf_flying()}</Link>
              <Link to="/boom-clap-confetti-ai">{m.common_footer_boom_clap_confetti()}</Link>
              <Link to="/can-i-help-you-miss-ai">{m.common_footer_can_i_help_you_miss()}</Link>
              <Link to="/cat-doing-laundry-ai">{m.common_footer_cat_doing_laundry()}</Link>
              <Link to="/cat-slap-contest-ai">{m.common_footer_cat_slap_contest()}</Link>
              <Link to="/dj-cooking-ai">{m.common_footer_dj_cooking()}</Link>
              <Link to="/gas-station-dance-ai">{m.common_footer_gas_station_dance()}</Link>
              <Link to="/oh-my-carne-asada-singing-dog-ai">
                {m.common_footer_oh_my_carne_asada_singing_dog()}
              </Link>
              <Link to="/rollie-on-my-wrist-ai">{m.common_footer_rollie_on_my_wrist()}</Link>
              <Link to="/singing-birthday-cat-ai">{m.common_footer_singing_birthday_cat()}</Link>
              <Link to="/waiting-on-my-fries-ai">{m.common_footer_waiting_on_my_fries()}</Link>
              <Link to="/gta-6-getaway-ai">{m.common_footer_gta_getaway()}</Link>
              <Link to="/la-calabaza-cat-ai">{m.common_footer_la_calabaza_cat()}</Link>
              <Link to="/monkey-vs-lions-ai">{m.common_footer_monkey_vs_lions()}</Link>
              <Link to="/pixar-snow-globe-ai-filter">{m.common_footer_pixar_snow_globe_ai_filter()}</Link>
              <Link to="/santa-hat-pet-ai">{m.common_footer_santa_hat_pet()}</Link>
              <Link to="/santa-yourself-ai">{m.common_footer_santa_yourself()}</Link>
              <Link to="/second-day-of-boxing-ai">{m.common_footer_second_day_of_boxing()}</Link>
              <Link to="/ai-vampire-transformation">{m.common_footer_ai_vampire_transformation()}</Link>
              <Link to="/talk-to-me-doja-ai">{m.common_footer_talk_to_me_doja()}</Link>
              <Link to="/tamagawa-koi-dance-ai">{m.common_footer_tamagawa_koi_dance()}</Link>
              <Link to="/3-hours-of-sleep-dog-ai">{m.common_footer_hours_of_sleep_dog()}</Link>
              <Link to="/365-elevator-ai">{m.common_footer_elevator()}</Link>
              <Link to="/baby-face-filter-ai">{m.common_footer_baby_face_filter()}</Link>
              <Link to="/bully-maguire-dance-ai">{m.common_footer_bully_maguire_dance()}</Link>
              <Link to="/dip-on-em-dance-ai">{m.common_footer_dip_on_em_dance()}</Link>
              <Link to="/garbage-collector-ai">{m.common_footer_garbage_collector()}</Link>
              <Link to="/ghost-wife-halloween-ai">{m.common_footer_ghost_wife_halloween()}</Link>
              <Link to="/giant-statue-ai">{m.common_footer_giant_statue()}</Link>
              <Link to="/hero-funk-dance-ai">{m.common_footer_hero_funk_dance()}</Link>
              <Link to="/istanbul-lion-ai">{m.common_footer_istanbul_lion()}</Link>
              <Link to="/james-bond-reveal-ai">{m.common_footer_james_bond_reveal()}</Link>
              <Link to="/lisa-crab-dance-ai">{m.common_footer_lisa_crab_dance()}</Link>
              <Link to="/little-house-on-the-prairie-ai-dance">
                {m.common_footer_little_house_on_the_prairie_ai_dance()}
              </Link>
              <Link to="/nadie-ta-frio-ai">{m.common_footer_nadie_ta_frio()}</Link>
              <Link to="/photo-to-lego-ai">{m.common_footer_photo_to_lego()}</Link>
              <Link to="/show-you-off-ai">{m.common_footer_show_you_off()}</Link>
              <Link to="/show-your-stance-ai">{m.common_footer_show_your_stance()}</Link>
              <Link to="/sidewalk-drop-in-ai">{m.common_footer_sidewalk_drop_in()}</Link>
              <Link to="/taekwondo-kick-ai">{m.common_footer_taekwondo_kick()}</Link>
              <Link to="/terminator-2-dance-ai">{m.common_footer_terminator_dance()}</Link>
              <Link to="/virtual-insanity-ai">{m.common_footer_virtual_insanity()}</Link>
              <Link to="/water-flyboard-ai">{m.common_footer_water_flyboard()}</Link>
              <Link to="/you-met-me-at-a-very-chinese-time-ai">
                {m.common_footer_you_met_me_at_a_very_chinese_time()}
              </Link>
              <Link to="/you-rock-my-world-ai">{m.common_footer_you_rock_my_world()}</Link>
              <Link to="/ai-witch-transformation">{m.common_footer_ai_witch_transformation()}</Link>
              <Link to="/the-box-mv-ai">{m.common_footer_the_box_mv()}</Link>
              <Link to="/ai-cat-dance">{m.common_footer_ai_cat_dance()}</Link>
              <Link to="/c-is-for-cherry-ai">{m.common_footer_c_is_for_cherry()}</Link>
              <Link to="/hey-bhagwan-ek-thar-de-do-ai">{m.common_footer_hey_bhagwan_ek_thar_de_do()}</Link>
              <Link to="/his-team-is-losing-ai">{m.common_footer_his_team_is_losing()}</Link>
              <Link to="/low-budget-amanda-ai">{m.common_footer_low_budget_amanda()}</Link>
              <Link to="/napoleon-dynamite-dance-ai">{m.common_footer_napoleon_dynamite_dance()}</Link>
              <Link to="/the-box-podium-meme-ai">{m.common_footer_the_box_podium_meme()}</Link>
              <Link to="/we-dont-talk-anymore-dance-ai">{m.common_footer_we_dont_talk_anymore_dance()}</Link>
              <Link to="/baki-prisoners-meme-ai">{m.common_footer_baki_prisoners_meme()}</Link>
              <Link to="/disney-couple-three-panel-ai">{m.common_footer_disney_couple_three_panel()}</Link>
              <Link to="/skibidi-babidi-boo-freestyle-ai">
                {m.common_footer_skibidi_babidi_boo_freestyle()}
              </Link>
              <Link to="/baby-angel-dance-ai">{m.common_footer_baby_angel_dance()}</Link>
              <Link to="/he-wanna-pay-full-price-ai">{m.common_footer_he_wanna_pay_full_price()}</Link>
              <Link to="/toesa-dance-ai">{m.common_footer_toesa_dance()}</Link>
              <Link to="/car-drift-ai">{m.common_footer_car_drift()}</Link>
              <Link to="/hold-up-dance-ai">{m.common_footer_hold_up_dance()}</Link>
              <Link to="/keep-going-run-ai">{m.common_footer_keep_going_run()}</Link>
              <Link to="/mama-lulwa-avengers-ai">{m.common_footer_mama_lulwa_avengers()}</Link>
              <Link to="/navier-red-dress-ai">{m.common_footer_navier_red_dress()}</Link>
              <Link to="/sky-memorial-ai">{m.common_footer_sky_memorial()}</Link>
              <Link to="/theres-such-a-difference-half-face-ai">
                {m.common_footer_theres_such_a_difference_half_face()}
              </Link>
              <Link to="/welcome-to-my-page-ai">{m.common_footer_welcome_to_my_page()}</Link>
              <Link to="/zodiac-birthday-ai">{m.common_footer_zodiac_birthday()}</Link>
              <Link to="/bad-times-ai">{m.common_footer_bad_times()}</Link>
              <Link to="/tsundere-hmph-ai">{m.common_footer_tsundere_hmph()}</Link>
              <Link to="/ai-mermaid-transformation">{m.common_footer_ai_mermaid_transformation()}</Link>
              <Link to="/dog-cake-smash-ai">{m.common_footer_dog_cake_smash()}</Link>
              <Link to="/grim-reaper-grandma-cat-ai">{m.common_footer_grim_reaper_grandma_cat()}</Link>
              <Link to="/need-for-speed-ai">{m.common_footer_need_for_speed()}</Link>
              <Link to="/plane-wing-pose-ai">{m.common_footer_plane_wing_pose()}</Link>
              <Link to="/tiger-transition-ai">{m.common_footer_tiger_transition()}</Link>
              <Link to="/will-byers-dance-ai">{m.common_footer_will_byers_dance()}</Link>
              <Link to="/huss-huss-huss-dance-ai">{m.common_footer_huss_huss_huss_dance()}</Link>
              <Link to="/ai-rap-battle">{m.common_footer_ai_rap_battle()}</Link>
              <Link to="/cat-from-every-angle-ai">{m.common_footer_cat_from_every_angle()}</Link>
              <Link to="/guzarishon-pe-ai">{m.common_footer_guzarishon_pe()}</Link>
              <Link to="/hot-chick-ice-cream-ai">{m.common_footer_hot_chick_ice_cream()}</Link>
              <Link to="/khabib-vs-goat-ai">{m.common_footer_khabib_vs_goat()}</Link>
              <Link to="/me-and-my-girlfriend-ai">{m.common_footer_me_and_my_girlfriend()}</Link>
              <Link to="/pop-pop-animation-ai">{m.common_footer_pop_pop_animation()}</Link>
              <Link to="/spiderman-fridge-fail-ai">{m.common_footer_spiderman_fridge_fail()}</Link>
              <Link to="/wow-you-can-really-dance-f1-driver-ai">
                {m.common_footer_wow_you_can_really_dance_f_driver()}
              </Link>
              <Link to="/ai-surprise-kiss">{m.common_footer_ai_surprise_kiss()}</Link>
              <Link to="/dog-flipping-pancake-ai">{m.common_footer_dog_flipping_pancake()}</Link>
              <Link to="/king-jin-ai">{m.common_footer_king_jin()}</Link>
              <Link to="/tiny-me-in-a-box-ai">{m.common_footer_tiny_me_in_a_box()}</Link>
              <Link to="/yacht-boarding-fail-ai">{m.common_footer_yacht_boarding_fail()}</Link>
              <Link to="/jatayu-edit-ai">{m.common_footer_jatayu_edit()}</Link>
              <Link to="/la-mujer-del-pelotero-ai">{m.common_footer_la_mujer_del_pelotero()}</Link>
              <Link to="/love-options-dance-ai">{m.common_footer_love_options_dance()}</Link>
              <Link to="/mews-house-london-ai">{m.common_footer_mews_house_london()}</Link>
              <Link to="/musubi-dance-ai">{m.common_footer_musubi_dance()}</Link>
              <Link to="/no-scrubs-ai">{m.common_footer_no_scrubs()}</Link>
              <Link to="/oh-you-can-make-it-cap-ai">{m.common_footer_oh_you_can_make_it_cap()}</Link>
              <Link to="/on-the-radar-ai">{m.common_footer_on_the_radar()}</Link>
              <Link to="/cleaning-my-boyfriends-ps5-ai">{m.common_footer_cleaning_my_boyfriends_ps()}</Link>
              <Link to="/colors-of-broken-heart-ai">{m.common_footer_colors_of_broken_heart()}</Link>
              <Link to="/convertible-drift-ai">{m.common_footer_convertible_drift()}</Link>
              <Link to="/cortis-redred-dance-ai">{m.common_footer_cortis_redred_dance()}</Link>
              <Link to="/tory-lanez-freestyle-ai">{m.common_footer_tory_lanez_freestyle()}</Link>
              <Link to="/club-spotlight-couple-ai">{m.common_footer_club_spotlight_couple()}</Link>
              <Link to="/dog-grooming-time-ai">{m.common_footer_dog_grooming_time()}</Link>
              <Link to="/doodle-dance-partner-ai">{m.common_footer_doodle_dance_partner()}</Link>
              <Link to="/dougie-dog-ai">{m.common_footer_dougie_dog()}</Link>
              <Link to="/flower-from-pet-nose-ai">{m.common_footer_flower_from_pet_nose()}</Link>
              <Link to="/airport-transition-ai">{m.common_footer_airport_transition()}</Link>
              <Link to="/ana-al-ghaltan-car-ai">{m.common_footer_ana_al_ghaltan_car()}</Link>
              <Link to="/arabic-poetry-recitation-ai">{m.common_footer_arabic_poetry_recitation()}</Link>
              <Link to="/aura-farming-ai">{m.common_footer_aura_farming()}</Link>
              <Link to="/bicycle-balance-challenge-ai">{m.common_footer_bicycle_balance_challenge()}</Link>
              <Link to="/big-biscuit-johnson-ai">{m.common_footer_big_biscuit_johnson()}</Link>
              <Link to="/big-rocco-football-skills-ai">{m.common_footer_big_rocco_football_skills()}</Link>
              <Link to="/black-and-white-wet-look-ai-photo">
                {m.common_footer_black_and_white_wet_look_ai_photo()}
              </Link>
              <Link to="/cycling-parrot-ai">{m.common_footer_cycling_parrot()}</Link>
              <Link to="/dart-throw-ai">{m.common_footer_dart_throw()}</Link>
              <Link to="/desi-batman-ai">{m.common_footer_desi_batman()}</Link>
              <Link to="/dog-washing-dishes-ai">{m.common_footer_dog_washing_dishes()}</Link>
              <Link to="/hair-restoration-machine-ai">{m.common_footer_hair_restoration_machine()}</Link>
              <Link to="/hand-of-god-ai">{m.common_footer_hand_of_god()}</Link>
              <Link to="/i-want-it-that-way-lineup-ai">{m.common_footer_i_want_it_that_way_lineup()}</Link>
              <Link to="/ibiza-final-boss-ai">{m.common_footer_ibiza_final_boss()}</Link>
              <Link to="/ice-drift-ai">{m.common_footer_ice_drift()}</Link>
              <Link to="/if-we-ever-broke-up-ai-dance">{m.common_footer_if_we_ever_broke_up_ai_dance()}</Link>
              <Link to="/kiss-your-phone-ai">{m.common_footer_kiss_your_phone()}</Link>
              <Link to="/kitchen-helper-ai">{m.common_footer_kitchen_helper()}</Link>
              <Link to="/kung-fu-panda-ai">{m.common_footer_kung_fu_panda()}</Link>
              <Link to="/me-parece-que-te-vi-bailando-ai">
                {m.common_footer_me_parece_que_te_vi_bailando()}
              </Link>
              <Link to="/mecha-ride-ai">{m.common_footer_mecha_ride()}</Link>
              <Link to="/meu-pai-paga-minha-faculdade-ai">
                {m.common_footer_meu_pai_paga_minha_faculdade()}
              </Link>
              <Link to="/more-like-a-quesadilla-ai">{m.common_footer_more_like_a_quesadilla()}</Link>
              <Link to="/mourinho-pressure-ai">{m.common_footer_mourinho_pressure()}</Link>
              <Link to="/rich-family-ai">{m.common_footer_rich_family()}</Link>
              <Link to="/run-around-the-earth-ai">{m.common_footer_run_around_the_earth()}</Link>
              <Link to="/seesaw-bowl-catch-ai">{m.common_footer_seesaw_bowl_catch()}</Link>
              <Link to="/she-love-the-way-i-talk-dance-ai">
                {m.common_footer_she_love_the_way_i_talk_dance()}
              </Link>
              <Link to="/sheru-bhai-ai">{m.common_footer_sheru_bhai()}</Link>
              <Link to="/stop-the-truck-ai">{m.common_footer_stop_the_truck()}</Link>
              <Link to="/suitcase-motorcycle-ai">{m.common_footer_suitcase_motorcycle()}</Link>
              <Link to="/tom-hardy-legend-edit-ai">{m.common_footer_tom_hardy_legend_edit()}</Link>
              <Link to="/tweenslop-ai">{m.common_footer_tweenslop()}</Link>
              <Link to="/umbrella-ai">{m.common_footer_umbrella()}</Link>
              <Link to="/yagmurda-takla-ai">{m.common_footer_yagmurda_takla()}</Link>
              <Link to="/yamal-dance-ai">{m.common_footer_yamal_dance()}</Link>
              <Link to="/born-from-culture-ai">{m.common_footer_born_from_culture()}</Link>
              <Link to="/chicken-nugget-song-ai">{m.common_footer_chicken_nugget_song()}</Link>
              <Link to="/french-midas-ai">{m.common_footer_french_midas()}</Link>
              <Link to="/hunger-games-dance-ai">{m.common_footer_hunger_games_dance()}</Link>
              <Link to="/yes-tokyo-ai-dance">{m.common_footer_yes_tokyo_ai_dance()}</Link>
              <Link to="/boxing-dog-ai">{m.common_footer_boxing_dog()}</Link>
              <Link to="/gangstas-paradise-ai">{m.common_footer_gangstas_paradise()}</Link>
              <Link to="/ini-present-ai">{m.common_footer_ini_present()}</Link>
              <Link to="/txt-angel-bite-dance-ai">{m.common_footer_txt_angel_bite_dance()}</Link>
              <Link to="/white-chicks-ai">{m.common_footer_white_chicks()}</Link>
              <Link to="/ai-tidal-wave">{m.common_footer_ai_tidal_wave()}</Link>
              <Link to="/bandit-juice-wrld-ai">{m.common_footer_bandit_juice_wrld()}</Link>
              <Link to="/englishman-in-new-york-ai">{m.common_footer_englishman_in_new_york()}</Link>
              <Link to="/frozen-feet-couple-ai">{m.common_footer_frozen_feet_couple()}</Link>
              <Link to="/hair-braiding-machine-ai">{m.common_footer_hair_braiding_machine()}</Link>
              <Link to="/hair-dryer-bald-prank-ai">{m.common_footer_hair_dryer_bald_prank()}</Link>
              <Link to="/olly-olly-dance-ai">{m.common_footer_olly_olly_dance()}</Link>
              <Link to="/party-popper-ai">{m.common_footer_party_popper()}</Link>
              <Link to="/ps2-filter-ai">{m.common_footer_ps_filter()}</Link>
              <Link to="/red-carpet-dance-ai">{m.common_footer_red_carpet_dance()}</Link>
              <Link to="/gta-6-lucia-ai">{m.common_footer_gta_lucia()}</Link>
              <Link to="/bathroom-broadway-ai">{m.common_footer_bathroom_broadway()}</Link>
              <Link to="/beat-it-soccer-fail-ai">{m.common_footer_beat_it_soccer_fail()}</Link>
              <Link to="/bersin-jadi-ai">{m.common_footer_bersin_jadi()}</Link>
              <Link to="/doorframe-jump-fail-ai">{m.common_footer_doorframe_jump_fail()}</Link>
              <Link to="/drunk-garbage-truck-ai">{m.common_footer_drunk_garbage_truck()}</Link>
              <Link to="/eight-legends-ai">{m.common_footer_eight_legends()}</Link>
              <Link to="/ela-ke-cavucadinha-ai">{m.common_footer_ela_ke_cavucadinha()}</Link>
              <Link to="/ninja-cat-ai">{m.common_footer_ninja_cat()}</Link>
              <Link to="/no-chick-fil-a-sauce-ai">{m.common_footer_no_chick_fil_a_sauce()}</Link>
              <Link to="/nyc-360-orbit-ai">{m.common_footer_nyc_orbit()}</Link>
              <Link to="/old-couple-money-slap-ai">{m.common_footer_old_couple_money_slap()}</Link>
            </nav>
          </details>
          <p className="footer-copyright">
            {m.common_footer_notice({ year: new Date().getFullYear(), name: site.name })}
          </p>
        </footer>
        <SignInDialog />
        <PricingDialog />
        <AccountDialog />
      </div>
    </CreditBalanceContext.Provider>
  );
}

function Brand() {
  return (
    <Link to="/" className="brand horizon-brand">
      <span className="horizon-brand-mark" aria-hidden="true" />
      {site.name}
    </Link>
  );
}

function HeaderLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      <Link to="/" hash="templates" activeOptions={{ exact: true, includeHash: true }} onClick={onNavigate}>
        {m.home_effect_nav()}
      </Link>
      <Link to="/" hash="tool" activeOptions={{ exact: true, includeHash: true }} onClick={onNavigate}>
        {m.common_nav_create()}
      </Link>
      <Link to="/ai-gif-generator" onClick={onNavigate}>
        GIF
      </Link>
      <Link to="/image-to-video-ai" onClick={onNavigate}>
        {m.common_nav_photo()}
      </Link>
      <Link to="/" hash="cases" activeOptions={{ exact: true, includeHash: true }} onClick={onNavigate}>
        {m.common_nav_examples()}
      </Link>
      <PricingLink source="nav" beforeOpen={onNavigate}>
        {m.common_nav_pricing()}
      </PricingLink>
      <Link
        to="/api-docs"
        onClick={onNavigate}
        aria-label={m.common_nav_agent_docs()}
        title={m.common_nav_agent_docs()}
      >
        API
      </Link>
    </>
  );
}

function MobileNavigation() {
  const details = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);

  function closeMenu() {
    if (details.current?.open) {
      details.current.open = false;
      trigger.current?.focus();
    }
  }

  return (
    <details
      className="header-mobile-menu"
      ref={details}
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !event.currentTarget.open) return;
        event.preventDefault();
        closeMenu();
      }}
    >
      <summary ref={trigger} aria-label={m.common_nav_label()}>
        <span aria-hidden="true" />
      </summary>
      <nav aria-label={m.common_nav_label()}>
        <HeaderLinks onNavigate={closeMenu} />
      </nav>
    </details>
  );
}

// For local review: the header globe toggles en/zh (sets a cookie and reloads). Production is English only; DEV is false in builds so this never renders.
function LocaleToggle() {
  const zh = getLocale() === 'zh';
  const label = zh ? m.common_locale_to_en() : m.common_locale_to_zh();
  return (
    <button
      type="button"
      className="locale-toggle"
      aria-label={label}
      title={label}
      onClick={() => setLocale(zh ? 'en' : 'zh')}
    >
      {zh ? 'ZH' : 'EN'}
    </button>
  );
}
