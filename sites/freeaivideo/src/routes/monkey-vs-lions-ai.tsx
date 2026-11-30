import { pageHead } from '@shipwords/core/seo';
import { createFileRoute } from '@tanstack/react-router';
import { m } from '~/paraglide/messages.js';
import { EditorialHeader } from '~/site/editorial-header';
import site from '../../site.config';

export const Route = createFileRoute('/monkey-vs-lions-ai')({
  head: () =>
    pageHead(site, {
      title: m.pages_monkey_vs_lions_meta_title({ siteName: site.name }),
      description: m.pages_monkey_vs_lions_meta_description(),
      path: '/monkey-vs-lions-ai',
      image: `${site.url}/og.jpg`,
      jsonLd: [
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              question: m.pages_monkey_vs_lions_question_meaning(),
              answer: m.pages_monkey_vs_lions_answer_meaning(),
            },
            {
              question: m.pages_monkey_vs_lions_question_photo(),
              answer: m.pages_monkey_vs_lions_answer_photo(),
            },
            {
              question: m.pages_monkey_vs_lions_question_exact(),
              answer: m.pages_monkey_vs_lions_answer_exact(),
            },
            {
              question: m.pages_monkey_vs_lions_question_free(),
              answer: m.pages_monkey_vs_lions_answer_free(),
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
      <EditorialHeader title={m.pages_monkey_vs_lions_title()}>
        <p className="lead">{m.pages_monkey_vs_lions_intro()}</p>
        <p>
          <a className="button primary" href="/?preset=monkey-vs-lions#tool">
            {m.pages_monkey_vs_lions_generate_link()}
          </a>
        </p>
      </EditorialHeader>
      <h2>{m.pages_monkey_vs_lions_format_heading()}</h2>
      <p>{m.pages_monkey_vs_lions_format_body()}</p>
      <h2>{m.pages_monkey_vs_lions_make_heading()}</h2>
      <p>{m.pages_monkey_vs_lions_make_body()}</p>
      <h2>{m.pages_monkey_vs_lions_photo_heading()}</h2>
      <p>{m.pages_monkey_vs_lions_photo_body()}</p>
      <h2>{m.pages_monkey_vs_lions_prompt_heading()}</h2>
      <ul>
        <li>{m.pages_monkey_vs_lions_prompt_a()}</li>
        <li>{m.pages_monkey_vs_lions_prompt_b()}</li>
        <li>{m.pages_monkey_vs_lions_prompt_c()}</li>
      </ul>
      <p>{m.pages_monkey_vs_lions_prompt_note()}</p>
      <h2>{m.pages_monkey_vs_lions_questions_heading()}</h2>
      <p>
        <strong>{m.pages_monkey_vs_lions_question_meaning()}</strong>{' '}
        {m.pages_monkey_vs_lions_answer_meaning()}
      </p>
      <p>
        <strong>{m.pages_monkey_vs_lions_question_photo()}</strong> {m.pages_monkey_vs_lions_answer_photo()}
      </p>
      <p>
        <strong>{m.pages_monkey_vs_lions_question_exact()}</strong> {m.pages_monkey_vs_lions_answer_exact()}
      </p>
      <p>
        <strong>{m.pages_monkey_vs_lions_question_free()}</strong> {m.pages_monkey_vs_lions_answer_free()}
      </p>
      <p>
        {m.pages_monkey_vs_lions_ready()}{' '}
        <a href="/?preset=monkey-vs-lions#tool">{m.pages_monkey_vs_lions_open_generator()}</a>
      </p>
    </section>
  );
}
