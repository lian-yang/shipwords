import { pageHead } from '@shipwords/core/seo';
import { createFileRoute } from '@tanstack/react-router';
import { m } from '~/paraglide/messages.js';
import { EditorialHeader } from '~/site/editorial-header';
import { EffectStudio } from '~/site/photo-effect';
import site from '../../site.config';

export const Route = createFileRoute('/doodle-dance-partner-ai')({
  head: () =>
    pageHead(site, {
      title: m.pages_doodle_dance_partner_meta_title({ siteName: site.name }),
      description: m.pages_doodle_dance_partner_meta_description(),
      path: '/doodle-dance-partner-ai',
      image: `${site.url}/og.jpg`,
      jsonLd: [
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              question: m.pages_doodle_dance_partner_question_meaning(),
              answer: m.pages_doodle_dance_partner_answer_meaning(),
            },
            {
              question: m.pages_doodle_dance_partner_question_photo(),
              answer: m.pages_doodle_dance_partner_answer_photo(),
            },
            {
              question: m.pages_doodle_dance_partner_question_exact(),
              answer: m.pages_doodle_dance_partner_answer_exact(),
            },
            {
              question: m.pages_doodle_dance_partner_question_free(),
              answer: m.pages_doodle_dance_partner_answer_free(),
            },
          ].map(({ question, answer }) => ({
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
  return (
    <section className="content horizon-editorial trend-page">
      <EditorialHeader title={m.pages_doodle_dance_partner_title()}>
        <p className="lead">{m.home_effect_photo_mode()}</p>
      </EditorialHeader>
      <EffectStudio id="doodle-partner" />
      <details>
        <summary>{m.home_dance_advanced()}</summary>
        <p className="lead">{m.pages_doodle_dance_partner_intro()}</p>
        <p>
          <a className="button primary" href="/?preset=doodle-dance-partner#tool">
            {m.pages_doodle_dance_partner_generate_link()}
          </a>
        </p>

        <h2>{m.pages_doodle_dance_partner_format_heading()}</h2>
        <p>{m.pages_doodle_dance_partner_format_body()}</p>
        <h2>{m.pages_doodle_dance_partner_make_heading()}</h2>
        <p>{m.pages_doodle_dance_partner_make_body()}</p>
        <h2>{m.pages_doodle_dance_partner_photo_heading()}</h2>
        <p>{m.pages_doodle_dance_partner_photo_body()}</p>
        <h2>{m.pages_doodle_dance_partner_prompt_heading()}</h2>
        <ul>
          <li>{m.pages_doodle_dance_partner_prompt_a()}</li>
          <li>{m.pages_doodle_dance_partner_prompt_b()}</li>
          <li>{m.pages_doodle_dance_partner_prompt_c()}</li>
        </ul>
        <p>{m.pages_doodle_dance_partner_prompt_note()}</p>
        <h2>{m.pages_doodle_dance_partner_questions_heading()}</h2>
        <p>
          <strong>{m.pages_doodle_dance_partner_question_meaning()}</strong>{' '}
          {m.pages_doodle_dance_partner_answer_meaning()}
        </p>
        <p>
          <strong>{m.pages_doodle_dance_partner_question_photo()}</strong>{' '}
          {m.pages_doodle_dance_partner_answer_photo()}
        </p>
        <p>
          <strong>{m.pages_doodle_dance_partner_question_exact()}</strong>{' '}
          {m.pages_doodle_dance_partner_answer_exact()}
        </p>
        <p>
          <strong>{m.pages_doodle_dance_partner_question_free()}</strong>{' '}
          {m.pages_doodle_dance_partner_answer_free()}
        </p>
        <p>
          {m.pages_doodle_dance_partner_ready()}{' '}
          <a href="/?preset=doodle-dance-partner#tool">{m.pages_doodle_dance_partner_open_generator()}</a>
        </p>
      </details>
    </section>
  );
}
