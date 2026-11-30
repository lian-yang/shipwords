import { pageHead } from '@shipwords/core/seo';
import { createFileRoute } from '@tanstack/react-router';
import { m } from '~/paraglide/messages.js';
import { EditorialHeader } from '~/site/editorial-header';
import site from '../../site.config';

export const Route = createFileRoute('/baby-angel-dance-ai')({
  head: () =>
    pageHead(site, {
      title: m.pages_baby_angel_dance_meta_title({ siteName: site.name }),
      description: m.pages_baby_angel_dance_meta_description(),
      path: '/baby-angel-dance-ai',
      image: `${site.url}/og.jpg`,
      jsonLd: [
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              question: m.pages_baby_angel_dance_question_meaning(),
              answer: m.pages_baby_angel_dance_answer_meaning(),
            },
            {
              question: m.pages_baby_angel_dance_question_photo(),
              answer: m.pages_baby_angel_dance_answer_photo(),
            },
            {
              question: m.pages_baby_angel_dance_question_exact(),
              answer: m.pages_baby_angel_dance_answer_exact(),
            },
            {
              question: m.pages_baby_angel_dance_question_free(),
              answer: m.pages_baby_angel_dance_answer_free(),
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
      <EditorialHeader title={m.pages_baby_angel_dance_title()}>
        <p className="lead">{m.pages_baby_angel_dance_intro()}</p>
        <p>
          <a className="button primary" href="/?preset=baby-angel-dance#tool">
            {m.pages_baby_angel_dance_generate_link()}
          </a>
        </p>
      </EditorialHeader>
      <h2>{m.pages_baby_angel_dance_format_heading()}</h2>
      <p>{m.pages_baby_angel_dance_format_body()}</p>
      <h2>{m.pages_baby_angel_dance_make_heading()}</h2>
      <p>{m.pages_baby_angel_dance_make_body()}</p>
      <h2>{m.pages_baby_angel_dance_photo_heading()}</h2>
      <p>{m.pages_baby_angel_dance_photo_body()}</p>
      <h2>{m.pages_baby_angel_dance_prompt_heading()}</h2>
      <ul>
        <li>{m.pages_baby_angel_dance_prompt_a()}</li>
        <li>{m.pages_baby_angel_dance_prompt_b()}</li>
        <li>{m.pages_baby_angel_dance_prompt_c()}</li>
      </ul>
      <p>{m.pages_baby_angel_dance_prompt_note()}</p>
      <h2>{m.pages_baby_angel_dance_questions_heading()}</h2>
      <p>
        <strong>{m.pages_baby_angel_dance_question_meaning()}</strong>{' '}
        {m.pages_baby_angel_dance_answer_meaning()}
      </p>
      <p>
        <strong>{m.pages_baby_angel_dance_question_photo()}</strong> {m.pages_baby_angel_dance_answer_photo()}
      </p>
      <p>
        <strong>{m.pages_baby_angel_dance_question_exact()}</strong> {m.pages_baby_angel_dance_answer_exact()}
      </p>
      <p>
        <strong>{m.pages_baby_angel_dance_question_free()}</strong> {m.pages_baby_angel_dance_answer_free()}
      </p>
      <p>
        {m.pages_baby_angel_dance_ready()}{' '}
        <a href="/?preset=baby-angel-dance#tool">{m.pages_baby_angel_dance_open_generator()}</a>
      </p>
    </section>
  );
}
