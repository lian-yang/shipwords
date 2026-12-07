import { pageHead } from '@shipwords/core/seo';
import { createFileRoute } from '@tanstack/react-router';
import { m } from '~/paraglide/messages.js';
import { getLocale } from '~/paraglide/runtime.js';
import { EditorialHeader } from '~/site/editorial-header';
import {
  creditPacks,
  modelCount,
  modelRows,
  photoTrialModels,
  smallestCreditUnit,
} from '~/site/public-offer';
import site from '../../site.config';

// Comparison page generated from the live model configuration. Bump CHECKED whenever site.models.ts or
// video-options.ts change; the page text states this date, so it must reflect a real review.
const CHECKED = '2026-12-07';
const PATH = '/models';
const OMNI_DOC = 'https://aistudio.google.com/docs/omni';

// Trial models first, then alphabetical, so the free options are visible without scrolling.
const rows = [...modelRows].sort((a, b) => Number(b.guest) - Number(a.guest) || a.name.localeCompare(b.name));

function pageFacts() {
  const locale = getLocale();
  const list = new Intl.ListFormat(locale, { style: 'long', type: 'conjunction' });
  const unit = smallestCreditUnit
    ? new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: creditPacks[0]!.price.currency,
        maximumFractionDigits: 3,
      }).format(smallestCreditUnit)
    : '';
  return {
    count: modelCount,
    unit,
    expiry: creditPacks.every((pack) => pack.expiresDays === null) ? m.pages_models_note_expiry() : '',
    photoModels: list.format(photoTrialModels.map((row) => row.name)),
    date: new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(
      new Date(`${CHECKED}T00:00:00Z`),
    ),
  };
}

function faqEntries() {
  const facts = pageFacts();
  return [
    { question: m.pages_models_question_trial(), answer: m.pages_models_answer_trial() },
    {
      question: m.pages_models_question_photo(),
      answer: m.pages_models_answer_photo({ models: facts.photoModels }),
    },
    { question: m.pages_models_question_cost(), answer: m.pages_models_answer_cost() },
    {
      question: m.pages_models_question_current(),
      answer: m.pages_models_answer_current({ date: facts.date }),
    },
  ];
}

export const Route = createFileRoute('/models')({
  head: () =>
    pageHead(site, {
      title: m.pages_models_meta_title({ siteName: site.name }),
      description: m.pages_models_meta_description({ count: modelCount }),
      path: PATH,
      image: `${site.url}/og.jpg`,
      jsonLd: [
        {
          '@type': 'WebPage',
          name: m.pages_models_title(),
          url: `${site.url}${PATH}`,
          inLanguage: getLocale(),
          datePublished: CHECKED,
          dateModified: CHECKED,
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
  component: ModelsPage,
});

function ModelsPage() {
  const facts = pageFacts();
  return (
    <section className="content horizon-editorial">
      <EditorialHeader title={m.pages_models_title()}>
        <p className="lead">{m.pages_models_intro()}</p>
        <p className="editorial-actions">
          <a className="button primary" href="/#tool">
            {m.pages_models_generate_link()}
          </a>
        </p>
        <p className="editorial-date">
          <time dateTime={CHECKED}>{m.pages_models_updated({ date: facts.date })}</time>
        </p>
      </EditorialHeader>
      <div className="spec-table-scroll">
        <table className="spec-table">
          <caption className="sr-only">{m.pages_models_table_caption()}</caption>
          <thead>
            <tr>
              <th scope="col">{m.pages_models_col_model()}</th>
              <th scope="col">{m.pages_models_col_trial()}</th>
              <th scope="col">{m.pages_models_col_credits()}</th>
              <th scope="col">{m.pages_models_col_photo()}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <th scope="row">{row.name}</th>
                <td>{row.trial ? m.pages_models_trial_cell(row.trial) : m.pages_models_none()}</td>
                <td>
                  {row.minCredits !== null &&
                    m.pages_models_credits_cell({
                      resolutions: new Intl.ListFormat(getLocale()).format(row.resolutions),
                      min: row.minDuration,
                      max: row.maxDuration,
                      credits: row.minCredits,
                    })}
                </td>
                <td>{row.photo ? m.pages_models_yes() : m.pages_models_no()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h2>{m.pages_models_notes_heading()}</h2>
      <ul>
        <li>{m.pages_models_note_trial()}</li>
        <li>{m.pages_models_note_failed()}</li>
        <li>
          {m.pages_models_note_credits({ unit: facts.unit, expiry: facts.expiry })}{' '}
          <a href="/#pricing">{m.pages_models_pricing_link()}</a>
        </li>
      </ul>
      <p>
        {m.pages_models_sources_prefix()}{' '}
        <cite>
          <a href={OMNI_DOC}>{m.pages_models_source_omni()}</a>
        </cite>
        {m.pages_models_sources_suffix()}
      </p>
      <h2>{m.pages_models_questions_heading()}</h2>
      {faqEntries().map(({ question, answer }) => (
        <section key={question}>
          <h3>{question}</h3>
          <p>{answer}</p>
        </section>
      ))}
      <h2>{m.pages_models_related_heading()}</h2>
      <ul>
        <li>
          <a href="/gemini-omni-1-2-flash">{m.pages_models_related_omni()}</a>
        </li>
        <li>
          <a href="/image-to-video-ai">{m.pages_models_related_image()}</a>
        </li>
      </ul>
      <p>
        {m.pages_models_ready()} <a href="/#tool">{m.pages_models_generate_link()}</a>
      </p>
    </section>
  );
}
