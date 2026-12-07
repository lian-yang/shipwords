import { pageHead } from '@shipwords/core/seo';
import { createFileRoute } from '@tanstack/react-router';
import { m } from '~/paraglide/messages.js';
import { getLocale } from '~/paraglide/runtime.js';
import { EditorialHeader } from '~/site/editorial-header';
import { photoTrialModels, trialModels } from '~/site/public-offer';
import site from '../../site.config';

// New Year trend explainer page. The scene description follows the two pages cited in the text (checked
// 7 December 2026). The three prompts are original and describe the same three beats as the cited scene.
const UPDATED = '2026-12-07';
const PATH = '/hello-2027-ai-video';
const SOURCES = {
  mediaio: 'https://www.media.io/ai/explore/zone/welcome-2027-ai-video',
  makeviral: 'https://www.makeviral.ai/templates/2027-new-year-ai-trend',
  trends: 'https://trends.google.com/trends/explore?geo=US&q=new%20year%20ai%20video',
} as const;

// Trial lengths come from the live model configuration, so the page never shows a stale number.
const trialDurations = trialModels.map((model) => model.duration);
const trialRange = { min: Math.min(...trialDurations), max: Math.max(...trialDurations) };

function faqEntries() {
  return [
    { question: m.pages_hello2027_question_meaning(), answer: m.pages_hello2027_answer_meaning() },
    { question: m.pages_hello2027_question_free(), answer: m.pages_hello2027_answer_free() },
    { question: m.pages_hello2027_question_make(), answer: m.pages_hello2027_answer_make() },
    { question: m.pages_hello2027_question_template(), answer: m.pages_hello2027_answer_template() },
    {
      question: m.pages_hello2027_question_length(),
      answer: m.pages_hello2027_answer_length(trialRange),
    },
  ];
}

export const Route = createFileRoute('/hello-2027-ai-video')({
  head: () =>
    pageHead(site, {
      title: m.pages_hello2027_meta_title({ siteName: site.name }),
      description: m.pages_hello2027_meta_description(),
      path: PATH,
      image: `${site.url}/og.jpg`,
      jsonLd: [
        {
          '@type': 'WebPage',
          name: m.pages_hello2027_title(),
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
  component: Hello2027Page,
});

function Hello2027Page() {
  // The date is content metadata, so it is shown in UTC to stay the same in every time zone.
  const updated = new Intl.DateTimeFormat(getLocale(), { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(`${UPDATED}T00:00:00Z`),
  );
  return (
    <section className="content horizon-editorial trend-page">
      <EditorialHeader title={m.pages_hello2027_title()}>
        <p className="lead">{m.pages_hello2027_intro()}</p>
        <p>
          <a className="button primary" href="/?preset=hello-2027#tool">
            {m.pages_hello2027_generate_link()}
          </a>
        </p>
        <p className="editorial-date">
          <time dateTime={UPDATED}>{m.pages_hello2027_updated({ date: updated })}</time>
        </p>
      </EditorialHeader>
      <h2>{m.pages_hello2027_meaning_heading()}</h2>
      <p>
        {m.pages_hello2027_meaning_body_1()}{' '}
        <cite>
          <a href={SOURCES.mediaio}>{m.pages_hello2027_cite_mediaio()}</a>
        </cite>{' '}
        {m.pages_hello2027_cite_and()}{' '}
        <cite>
          <a href={SOURCES.makeviral}>{m.pages_hello2027_cite_makeviral()}</a>
        </cite>{' '}
        {m.pages_hello2027_meaning_body_2()}
      </p>
      <h2>{m.pages_hello2027_spike_heading()}</h2>
      <p>
        {m.pages_hello2027_spike_body_1()}{' '}
        <cite>
          <a href={SOURCES.trends}>{m.pages_hello2027_cite_trends()}</a>
        </cite>
        {m.pages_hello2027_spike_body_2()}
      </p>
      <h2>{m.pages_hello2027_format_heading()}</h2>
      <div className="spec-table-scroll">
        <table className="spec-table">
          <tbody>
            <tr>
              <th scope="row">{m.pages_hello2027_spec_format_label()}</th>
              <td>{m.pages_hello2027_spec_format_value()}</td>
            </tr>
            <tr>
              <th scope="row">{m.pages_hello2027_spec_length_label()}</th>
              <td>{m.pages_hello2027_spec_length_value(trialRange)}</td>
            </tr>
            <tr>
              <th scope="row">{m.pages_hello2027_spec_input_label()}</th>
              <td>{m.pages_hello2027_spec_input_value()}</td>
            </tr>
            <tr>
              <th scope="row">{m.pages_hello2027_spec_output_label()}</th>
              <td>{m.pages_hello2027_spec_output_value()}</td>
            </tr>
            <tr>
              <th scope="row">{m.pages_hello2027_spec_trial_label()}</th>
              <td>{m.pages_hello2027_spec_trial_value({ count: photoTrialModels.length, ...trialRange })}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>{m.pages_hello2027_make_heading()}</h2>
      <p>{m.pages_hello2027_make_body()}</p>
      <ol>
        <li>{m.pages_hello2027_step_1()}</li>
        <li>{m.pages_hello2027_step_2()}</li>
        <li>{m.pages_hello2027_step_3()}</li>
      </ol>
      <h2>{m.pages_hello2027_prompt_heading()}</h2>
      <ul>
        <li>
          {m.pages_hello2027_prompt_1()}{' '}
          <a href="/?preset=hello-2027#tool">{m.pages_hello2027_prompt_use()}</a>
        </li>
        <li>
          {m.pages_hello2027_prompt_2()}{' '}
          <a href="/?preset=hello-2027-sunrise#tool">{m.pages_hello2027_prompt_use()}</a>
        </li>
        <li>
          {m.pages_hello2027_prompt_3()}{' '}
          <a href="/?preset=hello-2027-pet#tool">{m.pages_hello2027_prompt_use()}</a>
        </li>
      </ul>
      <p>{m.pages_hello2027_prompt_note(trialRange)}</p>
      <h2>{m.pages_hello2027_variant_heading()}</h2>
      <h3>{m.pages_hello2027_variant_sunrise_heading()}</h3>
      <p>
        {m.pages_hello2027_variant_sunrise_body()}{' '}
        <a href="/?preset=hello-2027-sunrise#tool">{m.pages_hello2027_prompt_use()}</a>
      </p>
      <h3>{m.pages_hello2027_variant_pet_heading()}</h3>
      <p>
        {m.pages_hello2027_variant_pet_body()}{' '}
        <a href="/?preset=hello-2027-pet#tool">{m.pages_hello2027_prompt_use()}</a>
      </p>
      <h2>{m.pages_hello2027_questions_heading()}</h2>
      {faqEntries().map(({ question, answer }) => (
        <section key={question}>
          <h3>{question}</h3>
          <p>{answer}</p>
        </section>
      ))}
      <p>
        {m.pages_hello2027_ready()} <a href="/?preset=hello-2027#tool">{m.pages_hello2027_generate_link()}</a>
      </p>
      <p>
        {m.pages_hello2027_related_prefix()}{' '}
        <a href="/image-to-video-ai">{m.pages_hello2027_related_image()}</a> {m.pages_hello2027_related_mid()}{' '}
        <a href="/red-carpet-ai">{m.pages_hello2027_related_redcarpet()}</a>
        {m.pages_hello2027_related_suffix()}
      </p>
    </section>
  );
}
