import { pageHead } from '@shipwords/core/seo';
import { createFileRoute } from '@tanstack/react-router';
import { m } from '~/paraglide/messages.js';
import { EditorialHeader } from '~/site/editorial-header';
import site from '../../site.config';

export const Route = createFileRoute('/aura-farming-ai')({
  head: () =>
    pageHead(site, {
      title: m.pages_aura_farming_meta_title({ siteName: site.name }),
      description: m.pages_aura_farming_meta_description(),
      path: '/aura-farming-ai',
      image: `${site.url}/og.jpg`,
      jsonLd: [
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              question: m.pages_aura_farming_question_meaning(),
              answer: m.pages_aura_farming_answer_meaning(),
            },
            { question: m.pages_aura_farming_question_photo(), answer: m.pages_aura_farming_answer_photo() },
            { question: m.pages_aura_farming_question_exact(), answer: m.pages_aura_farming_answer_exact() },
            { question: m.pages_aura_farming_question_free(), answer: m.pages_aura_farming_answer_free() },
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
      <EditorialHeader title={m.pages_aura_farming_title()}>
        <p className="lead">{m.pages_aura_farming_intro()}</p>
        <p>
          <a className="button primary" href="/?preset=aura-farming#tool">
            {m.pages_aura_farming_generate_link()}
          </a>
        </p>
      </EditorialHeader>
      <h2>{m.pages_aura_farming_format_heading()}</h2>
      <p>{m.pages_aura_farming_format_body()}</p>
      <h2>{m.pages_aura_farming_make_heading()}</h2>
      <p>{m.pages_aura_farming_make_body()}</p>
      <h2>{m.pages_aura_farming_photo_heading()}</h2>
      <p>{m.pages_aura_farming_photo_body()}</p>
      <h2>{m.pages_aura_farming_prompt_heading()}</h2>
      <ul>
        <li>{m.pages_aura_farming_prompt_a()}</li>
        <li>{m.pages_aura_farming_prompt_b()}</li>
        <li>{m.pages_aura_farming_prompt_c()}</li>
      </ul>
      <p>{m.pages_aura_farming_prompt_note()}</p>
      <h2>{m.pages_aura_farming_questions_heading()}</h2>
      <p>
        <strong>{m.pages_aura_farming_question_meaning()}</strong> {m.pages_aura_farming_answer_meaning()}
      </p>
      <p>
        <strong>{m.pages_aura_farming_question_photo()}</strong> {m.pages_aura_farming_answer_photo()}
      </p>
      <p>
        <strong>{m.pages_aura_farming_question_exact()}</strong> {m.pages_aura_farming_answer_exact()}
      </p>
      <p>
        <strong>{m.pages_aura_farming_question_free()}</strong> {m.pages_aura_farming_answer_free()}
      </p>
      <p>
        {m.pages_aura_farming_ready()}{' '}
        <a href="/?preset=aura-farming#tool">{m.pages_aura_farming_open_generator()}</a>
      </p>
    </section>
  );
}
