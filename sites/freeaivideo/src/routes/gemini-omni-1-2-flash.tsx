import { pageHead } from '@shipwords/core/seo';
import { creditsFor } from '@shipwords/jobs/models';
import { createFileRoute } from '@tanstack/react-router';
import { m } from '~/paraglide/messages.js';
import { getLocale } from '~/paraglide/runtime.js';
import { EditorialHeader } from '~/site/editorial-header';
import { creditPacks, smallestCreditUnit, trialModels } from '~/site/public-offer';
import { VIDEO_OPTIONS } from '~/video-options';
import site from '../../site.config';
import models from '../../site.models';

// Model page. Facts about this site come from the catalog and the generator's options; facts about Google are
// quoted from the three pages linked in Sources (checked 7 December 2026). Bump UPDATED when either side changes.
const UPDATED = '2026-12-07';
const PATH = '/gemini-omni-1-2-flash';
const MODEL_ID = 'gemini-omni-1-2-flash-v2';
const SOURCES = {
  docs: 'https://aistudio.google.com/docs/omni',
  flowLimits: 'https://support.google.com/flow/answer/16352836',
  flowCredits: 'https://support.google.com/flow/answer/16526234',
} as const;
// Lengths shown in the price table; the generator offers every whole second in the range.
const SHOWN_LENGTHS = [3, 5, 8, 10, 15] as const;

// A missing catalog entry must fail the tests, not publish a page about a model the site lacks.
function definition() {
  const model = models.find((item) => item.id === MODEL_ID);
  const options = VIDEO_OPTIONS[MODEL_ID];
  if (!model || !options)
    throw new Error(`The Omni page describes ${MODEL_ID}; update it when the catalog changes.`);
  return { model, options };
}

const { model, options } = definition();

const trial = model.guest ? options.trial : null;
const durations = options.options.flatMap((option) => option.durations);

function pageFacts() {
  const locale = getLocale();
  const list = new Intl.ListFormat(locale, { style: 'long', type: 'conjunction' });
  return {
    trialResolution: trial?.resolution ?? '',
    trialDuration: trial?.duration ?? 0,
    resolutions: list.format(options.options.map((option) => option.resolution)),
    min: Math.min(...durations),
    max: Math.max(...durations),
    others: trialModels.filter((item) => item.id !== MODEL_ID).length,
    unit: smallestCreditUnit
      ? new Intl.NumberFormat(locale, {
          style: 'currency',
          currency: creditPacks[0]!.price.currency,
          maximumFractionDigits: 3,
        }).format(smallestCreditUnit)
      : '',
    date: new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(
      new Date(`${UPDATED}T00:00:00Z`),
    ),
  };
}

function priceRows() {
  return options.options.flatMap((option) =>
    SHOWN_LENGTHS.filter((seconds) => option.durations.includes(seconds)).map((seconds) => {
      let credits: number | null = null;
      try {
        credits = creditsFor(model, { ...model.defaults, resolution: option.resolution, duration: seconds });
      } catch {
        credits = null;
      }
      return {
        resolution: option.resolution,
        seconds,
        credits,
        free: trial?.resolution === option.resolution && trial.duration === seconds,
      };
    }),
  );
}

function faqEntries() {
  const facts = pageFacts();
  return [
    { question: m.pages_omni_question_real(), answer: m.pages_omni_answer_real() },
    {
      question: m.pages_omni_question_free(),
      answer: trial ? m.pages_omni_answer_free_trial(facts) : m.pages_omni_answer_free_credits(),
    },
    {
      question: m.pages_omni_question_account(),
      answer: trial ? m.pages_omni_answer_account_trial() : m.pages_omni_answer_account_credits(),
    },
    // The page only promises photo input while the catalog allows a reference image.
    ...(model.maxReferences > 0
      ? [{ question: m.pages_omni_question_photo(), answer: m.pages_omni_answer_photo() }]
      : []),
    {
      question: m.pages_omni_question_length(),
      answer: [m.pages_omni_answer_length(facts), trial ? m.pages_omni_trial_sentence(facts) : '']
        .filter(Boolean)
        .join(' '),
    },
    { question: m.pages_omni_question_sound(), answer: m.pages_omni_answer_sound() },
    {
      question: m.pages_omni_question_flow(),
      answer: trial ? m.pages_omni_answer_flow_trial(facts) : m.pages_omni_answer_flow_credits(),
    },
  ];
}

export const Route = createFileRoute('/gemini-omni-1-2-flash')({
  head: () =>
    pageHead(site, {
      title: trial
        ? m.pages_omni_meta_title_trial({ siteName: site.name })
        : m.pages_omni_meta_title_credits({ siteName: site.name }),
      description: trial
        ? m.pages_omni_meta_description_trial(pageFacts())
        : m.pages_omni_meta_description_credits(pageFacts()),
      path: PATH,
      image: `${site.url}/og.jpg`,
      jsonLd: [
        {
          '@type': 'WebPage',
          name: m.pages_omni_title(),
          url: `${site.url}${PATH}`,
          inLanguage: getLocale(),
          datePublished: UPDATED,
          dateModified: UPDATED,
          author: { '@type': 'Organization', name: site.name },
          publisher: { '@type': 'Organization', name: site.name },
        },
        {
          '@type': 'FAQPage',
          mainEntity: faqEntries().map(({ question, answer }) => ({
            '@type': 'Question',
            name: question,
            acceptedAnswer: { '@type': 'Answer', text: answer },
          })),
        },
      ],
    }),
  component: OmniPage,
});

function OmniPage() {
  const facts = pageFacts();
  const compare = [
    [
      m.pages_omni_row_account(),
      trial ? m.pages_omni_here_account_trial() : m.pages_omni_here_account_credits(),
      m.pages_omni_flow_account(),
    ],
    [
      m.pages_omni_row_allowance(),
      trial ? m.pages_omni_here_allowance_trial() : m.pages_omni_here_allowance_credits(),
      m.pages_omni_flow_allowance(),
    ],
    [
      m.pages_omni_row_free_clip(),
      trial ? m.pages_omni_here_free_clip_trial(facts) : m.pages_omni_here_free_clip_credits(),
      m.pages_omni_flow_free_clip(),
    ],
    [
      m.pages_omni_row_busy(),
      trial ? m.pages_omni_here_busy_trial() : m.pages_omni_here_busy_credits(),
      m.pages_omni_flow_busy(),
    ],
    [m.pages_omni_row_longer(), m.pages_omni_here_longer(facts), m.pages_omni_flow_longer()],
    [
      m.pages_omni_row_models(),
      facts.others > 0 ? m.pages_omni_here_models({ others: facts.others }) : m.pages_omni_here_models_none(),
      m.pages_omni_flow_models(),
    ],
  ] as const;
  return (
    <section className="content horizon-editorial">
      <EditorialHeader title={m.pages_omni_title()}>
        <p className="lead">
          {trial ? m.pages_omni_intro_trial(facts) : m.pages_omni_intro_credits()}{' '}
          {m.pages_omni_intro_base(facts)}
        </p>
        <p className="editorial-actions">
          <a className="button primary" href="/#tool">
            {m.pages_omni_generate_link()}
          </a>
        </p>
        <p className="editorial-date">
          <time dateTime={UPDATED}>{m.pages_omni_updated({ date: facts.date })}</time>
        </p>
      </EditorialHeader>
      <h2>{m.pages_omni_model_heading()}</h2>
      <p>
        {m.pages_omni_model_body_1()}
        <cite>
          <a href={SOURCES.docs}>{m.pages_omni_cite_docs()}</a>
        </cite>
        {m.pages_omni_model_body_2({ resolutions: facts.resolutions })}
      </p>
      <h2>{m.pages_omni_settings_heading()}</h2>
      <div className="spec-table-scroll">
        <table className="spec-table">
          <caption className="sr-only">{m.pages_omni_table_caption()}</caption>
          <thead>
            <tr>
              <th scope="col">{m.pages_omni_col_resolution()}</th>
              <th scope="col">{m.pages_omni_col_length()}</th>
              <th scope="col">{m.pages_omni_col_cost()}</th>
            </tr>
          </thead>
          <tbody>
            {priceRows().map((row) => (
              <tr key={`${row.resolution}-${row.seconds}`}>
                <th scope="row">{row.resolution}</th>
                <td>{m.pages_omni_seconds({ seconds: row.seconds })}</td>
                <td>
                  {row.free
                    ? m.pages_omni_free_trial()
                    : row.credits !== null && m.pages_omni_credits({ credits: row.credits })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>{m.pages_omni_table_note({ unit: facts.unit })}</p>
      <h2>{trial ? m.pages_omni_free_heading_trial() : m.pages_omni_free_heading_credits()}</h2>
      <p>
        {trial ? m.pages_omni_free_body_trial(facts) : m.pages_omni_free_body_credits()}{' '}
        <a href="/#tool">{m.pages_omni_generate_link()}</a>
      </p>
      <h2>{m.pages_omni_compare_heading()}</h2>
      <p>{m.pages_omni_compare_intro({ date: facts.date })}</p>
      <div className="spec-table-scroll">
        <table className="spec-table">
          <caption className="sr-only">{m.pages_omni_compare_caption()}</caption>
          <thead>
            <tr>
              <th scope="col">{m.pages_omni_col_item()}</th>
              <th scope="col">{m.pages_omni_col_here()}</th>
              <th scope="col">{m.pages_omni_col_flow()}</th>
            </tr>
          </thead>
          <tbody>
            {compare.map(([item, here, flow]) => (
              <tr key={item}>
                <th scope="row">{item}</th>
                <td>{here}</td>
                <td>{flow}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        {m.pages_omni_flow_sources_prefix()}{' '}
        <cite>
          <a href={SOURCES.flowLimits}>{m.pages_omni_cite_flow_limits()}</a>
        </cite>{' '}
        {m.pages_omni_and()}{' '}
        <cite>
          <a href={SOURCES.flowCredits}>{m.pages_omni_cite_flow_credits()}</a>
        </cite>
        {m.pages_omni_flow_sources_suffix()}
      </p>
      <h2>{m.pages_omni_how_heading()}</h2>
      <p>{m.pages_omni_how_body()}</p>
      <h2>{m.pages_omni_questions_heading()}</h2>
      {faqEntries().map(({ question, answer }) => (
        <section key={question}>
          <h3>{question}</h3>
          <p>{answer}</p>
        </section>
      ))}
      <h2>{m.pages_omni_sources_heading()}</h2>
      <ul>
        <li>
          <a href={SOURCES.docs}>{m.pages_omni_source_docs_title()}</a>
        </li>
        <li>
          <a href={SOURCES.flowLimits}>{m.pages_omni_source_limits_title()}</a>
        </li>
        <li>
          <a href={SOURCES.flowCredits}>{m.pages_omni_source_credits_title()}</a>
        </li>
      </ul>
      <p>
        {m.pages_omni_ready()} <a href="/#tool">{m.pages_omni_generate_link()}</a>
      </p>
      <p>
        {m.pages_omni_related_prefix()} <a href="/models">{m.pages_omni_related_models()}</a>
        {m.pages_omni_related_suffix()}
      </p>
    </section>
  );
}
