import { pageHead } from '@shipwords/core/seo';
import { createFileRoute } from '@tanstack/react-router';
import { m } from '~/paraglide/messages.js';
import { EditorialHeader } from '~/site/editorial-header';
import site from '../../site.config';

export const Route = createFileRoute('/bull-ai')({
  head: () =>
    pageHead(site, {
      title: m.pages_bull_meta_title({ siteName: site.name }),
      description: m.pages_bull_meta_description(),
      path: '/bull-ai',
      image: `${site.url}/og.jpg`,
      jsonLd: [
        {
          '@type': 'FAQPage',
          mainEntity: [
            { question: m.pages_bull_question_meaning(), answer: m.pages_bull_answer_meaning() },
            { question: m.pages_bull_question_photo(), answer: m.pages_bull_answer_photo() },
            { question: m.pages_bull_question_exact(), answer: m.pages_bull_answer_exact() },
            { question: m.pages_bull_question_free(), answer: m.pages_bull_answer_free() },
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
      <EditorialHeader title={m.pages_bull_title()}>
        <p className="lead">{m.pages_bull_intro()}</p>
        <p>
          <a className="button primary" href="/?preset=bull#tool">
            {m.pages_bull_generate_link()}
          </a>
        </p>
      </EditorialHeader>
      <h2>{m.pages_bull_format_heading()}</h2>
      <p>{m.pages_bull_format_body()}</p>
      <h2>{m.pages_bull_make_heading()}</h2>
      <p>{m.pages_bull_make_body()}</p>
      <h2>{m.pages_bull_photo_heading()}</h2>
      <p>{m.pages_bull_photo_body()}</p>
      <h2>{m.pages_bull_prompt_heading()}</h2>
      <ul>
        <li>{m.pages_bull_prompt_a()}</li>
        <li>{m.pages_bull_prompt_b()}</li>
        <li>{m.pages_bull_prompt_c()}</li>
      </ul>
      <p>{m.pages_bull_prompt_note()}</p>
      <h2>{m.pages_bull_questions_heading()}</h2>
      <p>
        <strong>{m.pages_bull_question_meaning()}</strong> {m.pages_bull_answer_meaning()}
      </p>
      <p>
        <strong>{m.pages_bull_question_photo()}</strong> {m.pages_bull_answer_photo()}
      </p>
      <p>
        <strong>{m.pages_bull_question_exact()}</strong> {m.pages_bull_answer_exact()}
      </p>
      <p>
        <strong>{m.pages_bull_question_free()}</strong> {m.pages_bull_answer_free()}
      </p>
      <p>
        {m.pages_bull_ready()} <a href="/?preset=bull#tool">{m.pages_bull_open_generator()}</a>
      </p>
    </section>
  );
}
