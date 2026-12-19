import { pageHead } from '@shipwords/core/seo';
import { createFileRoute } from '@tanstack/react-router';
import { track } from '~/lib/track';
import { m } from '~/paraglide/messages.js';
import { EditorialHeader } from '~/site/editorial-header';
import site from '../../site.config';

function trackGuideClick() {
  track('guide_generate_cta', { source: 'frutiger_aero_yams' });
}

// Trend explainer page: the catchphrase background is factual (Know Your Meme, Oct-Nov 2026);
// prompts deliberately render the Frutiger Aero aesthetic on objects and scenes, not on
// people's bodies, so the page stays on the safe side of the slang.
export const Route = createFileRoute('/frutiger-aero-yams')({
  head: () =>
    pageHead(site, {
      title: m.pages_frutigerayams_meta_title({ siteName: site.name }),
      description: m.pages_frutigerayams_meta_description(),
      path: '/frutiger-aero-yams',
      image: `${site.url}/og.jpg`,
      jsonLd: [
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              question: m.pages_frutigerayams_question_meaning(),
              answer: m.pages_frutigerayams_answer_meaning(),
            },
            {
              question: m.pages_frutigerayams_question_origin(),
              answer: m.pages_frutigerayams_answer_origin(),
            },
            { question: m.pages_frutigerayams_question_make(), answer: m.pages_frutigerayams_answer_make() },
            { question: m.pages_frutigerayams_question_free(), answer: m.pages_frutigerayams_answer_free() },
          ].map(({ question, answer }) => ({
            '@type': 'Question',
            name: question,
            acceptedAnswer: { '@type': 'Answer', text: answer },
          })),
        },
      ],
    }),
  component: FrutigerAeroYamsPage,
});

function FrutigerAeroYamsPage() {
  return (
    <section className="content horizon-editorial trend-page">
      <EditorialHeader title={m.pages_frutigerayams_title()}>
        <p className="lead">{m.pages_frutigerayams_intro()}</p>
        <p>
          <a
            className="button primary"
            onClickCapture={trackGuideClick}
            href="/?preset=frutiger-aero-yams&entry_point=frutiger_aero_yams#tool"
          >
            {m.pages_frutigerayams_generate_link()}
          </a>
        </p>
      </EditorialHeader>
      <h2>{m.pages_frutigerayams_meaning_heading()}</h2>
      <p>{m.pages_frutigerayams_meaning_body()}</p>
      <h2>{m.pages_frutigerayams_origin_heading()}</h2>
      <p>{m.pages_frutigerayams_origin_body()}</p>
      <h2>{m.pages_frutigerayams_format_heading()}</h2>
      <p>{m.pages_frutigerayams_format_body()}</p>
      <h2>{m.pages_frutigerayams_make_heading()}</h2>
      <p>{m.pages_frutigerayams_make_body()}</p>
      <p>
        <a
          className="button primary"
          onClickCapture={trackGuideClick}
          href="/?preset=frutiger-aero-yams&entry_point=frutiger_aero_yams#tool"
        >
          {m.pages_frutigerayams_generate_link()}
        </a>
      </p>
      <h2>{m.pages_frutigerayams_prompt_heading()}</h2>
      <ul>
        <li>
          {m.pages_frutigerayams_prompt_1()}{' '}
          <a
            onClickCapture={trackGuideClick}
            href="/?preset=frutiger-aero-yams&entry_point=frutiger_aero_yams#tool"
          >
            {m.pages_frutigerayams_prompt_use()}
          </a>
        </li>
        <li>
          {m.pages_frutigerayams_prompt_2()}{' '}
          <a
            onClickCapture={trackGuideClick}
            href="/?preset=frutiger-aero-yams-bubbles&entry_point=frutiger_aero_yams#tool"
          >
            {m.pages_frutigerayams_prompt_use()}
          </a>
        </li>
        <li>
          {m.pages_frutigerayams_prompt_3()}{' '}
          <a
            onClickCapture={trackGuideClick}
            href="/?preset=frutiger-aero-yams-terrarium&entry_point=frutiger_aero_yams#tool"
          >
            {m.pages_frutigerayams_prompt_use()}
          </a>
        </li>
      </ul>
      <p>{m.pages_frutigerayams_prompt_note()}</p>
      <h2>{m.pages_frutigerayams_questions_heading()}</h2>
      <p>
        <strong>{m.pages_frutigerayams_question_meaning()}</strong> {m.pages_frutigerayams_answer_meaning()}
      </p>
      <p>
        <strong>{m.pages_frutigerayams_question_origin()}</strong> {m.pages_frutigerayams_answer_origin()}
      </p>
      <p>
        <strong>{m.pages_frutigerayams_question_make()}</strong> {m.pages_frutigerayams_answer_make()}
      </p>
      <p>
        <strong>{m.pages_frutigerayams_question_free()}</strong> {m.pages_frutigerayams_answer_free()}
      </p>
      <p>
        {m.pages_frutigerayams_ready()}{' '}
        <a
          onClickCapture={trackGuideClick}
          href="/?preset=frutiger-aero-yams&entry_point=frutiger_aero_yams#tool"
        >
          {m.pages_frutigerayams_generate_link()}
        </a>
      </p>
      <h2>{m.pages_frutigerayams_more_heading()}</h2>
      <p>
        {m.pages_frutigerayams_more_livery_prefix()}
        <a href="https://ai-livery-generator.vercel.app/">{m.pages_frutigerayams_more_livery_link()}</a>
        {m.pages_frutigerayams_more_livery_suffix()}
      </p>
    </section>
  );
}
