import { pageHead } from '@shipwords/core/seo';
import { createFileRoute } from '@tanstack/react-router';
import { m } from '~/paraglide/messages.js';
import { getLocale } from '~/paraglide/runtime.js';
import { EditorialHeader } from '~/site/editorial-header';
import { modelRows, photoTrialModels, trialModels } from '~/site/public-offer';
import site from '../../site.config';

// The free terms and the model table below come from the live configuration. Bump UPDATED when this page's own
// text changes; the table needs no date of its own because it cannot drift from the generator.
const UPDATED = '2026-12-07';
const OMNI_DOC = 'https://aistudio.google.com/docs/omni';

function pageFacts() {
  const locale = getLocale();
  const list = new Intl.ListFormat(locale, { style: 'long', type: 'conjunction' });
  const format = new Intl.ListFormat(locale);
  // Lengths of the fixed free trial clips across the models that accept a photo.
  const trialLengths = photoTrialModels.map((row) => row.trial?.duration ?? 0);
  return {
    count: photoTrialModels.length,
    models: list.format(photoTrialModels.map((row) => row.name)),
    min: Math.min(...trialLengths),
    max: Math.max(...trialLengths),
    // Trial models that take a photo first, then the paid models, each alphabetical.
    rows: [...modelRows]
      .filter((row) => row.photo)
      .sort((a, b) => Number(b.guest) - Number(a.guest) || a.name.localeCompare(b.name)),
    format,
    date: new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(
      new Date(`${UPDATED}T00:00:00Z`),
    ),
  };
}

function faqEntries() {
  return [
    {
      question: m.pages_image_to_video_question_meaning(),
      answer: m.pages_image_to_video_answer_meaning(),
    },
    {
      question: m.pages_image_to_video_question_photo(),
      answer: m.pages_image_to_video_answer_photo(),
    },
    {
      question: m.pages_image_to_video_question_exact(),
      answer: m.pages_image_to_video_answer_exact(),
    },
    {
      question: m.pages_image_to_video_question_free(),
      answer: m.pages_image_to_video_answer_free(),
    },
    {
      question: m.pages_image_to_video_question_account(),
      answer: m.pages_image_to_video_answer_account(),
    },
  ];
}

export const Route = createFileRoute('/image-to-video-ai')({
  head: () =>
    pageHead(site, {
      title: m.pages_image_to_video_meta_title({ siteName: site.name }),
      description: m.pages_image_to_video_meta_description({ count: trialModels.length }),
      path: '/image-to-video-ai',
      image: `${site.url}/og.jpg`,
      jsonLd: [
        {
          '@type': 'WebPage',
          name: m.pages_image_to_video_title(),
          url: `${site.url}/image-to-video-ai`,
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
  component: MemePage,
});

function MemePage() {
  const facts = pageFacts();
  return (
    <section className="content horizon-editorial trend-page">
      <EditorialHeader title={m.pages_image_to_video_title()}>
        <p className="lead">{m.pages_image_to_video_intro()}</p>
        <p>{m.pages_image_to_video_free_terms({ count: facts.count, models: facts.models })}</p>
        <p>
          <a className="button primary" href="/?preset=image-to-video#tool">
            {m.pages_image_to_video_generate_link()}
          </a>
        </p>
        <p className="editorial-date">
          <time dateTime={UPDATED}>{m.pages_image_to_video_updated({ date: facts.date })}</time>
        </p>
      </EditorialHeader>
      <h2>{m.pages_image_to_video_format_heading()}</h2>
      <p>{m.pages_image_to_video_format_body()}</p>
      <h2>{m.pages_image_to_video_make_heading()}</h2>
      <p>{m.pages_image_to_video_make_body()}</p>
      <h2>{m.pages_image_to_video_photo_heading()}</h2>
      <p>{m.pages_image_to_video_photo_body()}</p>
      <h2>{m.pages_image_to_video_table_heading()}</h2>
      <div className="spec-table-scroll">
        <table className="spec-table">
          <caption className="sr-only">{m.pages_image_to_video_table_caption()}</caption>
          <thead>
            <tr>
              <th scope="col">{m.pages_models_col_model()}</th>
              <th scope="col">{m.pages_models_col_trial()}</th>
              <th scope="col">{m.pages_models_col_credits()}</th>
            </tr>
          </thead>
          <tbody>
            {facts.rows.map((row) => (
              <tr key={row.id}>
                <th scope="row">{row.name}</th>
                <td>{row.trial ? m.pages_models_trial_cell(row.trial) : m.pages_models_none()}</td>
                <td>
                  {row.minCredits !== null &&
                    m.pages_models_credits_cell({
                      resolutions: facts.format.format(row.resolutions),
                      min: row.minDuration,
                      max: row.maxDuration,
                      credits: row.minCredits,
                    })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        {m.pages_image_to_video_sources_prefix()}{' '}
        <cite>
          <a href={OMNI_DOC}>{m.pages_image_to_video_cite_docs()}</a>
        </cite>
        {m.pages_image_to_video_sources_suffix()}
      </p>
      <h2>{m.pages_image_to_video_prompt_heading()}</h2>
      <ul>
        <li>{m.pages_image_to_video_prompt_a()}</li>
        <li>{m.pages_image_to_video_prompt_b()}</li>
        <li>{m.pages_image_to_video_prompt_c()}</li>
      </ul>
      <p>{m.pages_image_to_video_prompt_note(facts)}</p>
      <h2>{m.pages_image_to_video_questions_heading()}</h2>
      {faqEntries().map(({ question, answer }) => (
        <section key={question}>
          <h3>{question}</h3>
          <p>{answer}</p>
        </section>
      ))}
      <p>
        {m.pages_image_to_video_ready()}{' '}
        <a href="/?preset=image-to-video#tool">{m.pages_image_to_video_open_generator()}</a>
      </p>
      <p>
        {m.pages_image_to_video_related_prefix()}{' '}
        <a href="/models">{m.pages_image_to_video_related_models()}</a> {m.pages_image_to_video_related_mid()}{' '}
        <a href="/gemini-omni-1-2-flash">{m.pages_image_to_video_related_omni()}</a>
        {m.pages_image_to_video_related_suffix()}
      </p>
    </section>
  );
}
