import { pageHead } from '@shipwords/core/seo';
import { createFileRoute } from '@tanstack/react-router';
import { m } from '~/paraglide/messages.js';
import { EditorialHeader } from '~/site/editorial-header';
import site from '../../site.config';

export const Route = createFileRoute('/ela-ke-cavucadinha-ai')({
  head: () =>
    pageHead(site, {
      title: m.pages_ela_ke_cavucadinha_meta_title({ siteName: site.name }),
      description: m.pages_ela_ke_cavucadinha_meta_description(),
      path: '/ela-ke-cavucadinha-ai',
      image: `${site.url}/og.jpg`,
      jsonLd: [
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              question: m.pages_ela_ke_cavucadinha_question_meaning(),
              answer: m.pages_ela_ke_cavucadinha_answer_meaning(),
            },
            {
              question: m.pages_ela_ke_cavucadinha_question_photo(),
              answer: m.pages_ela_ke_cavucadinha_answer_photo(),
            },
            {
              question: m.pages_ela_ke_cavucadinha_question_exact(),
              answer: m.pages_ela_ke_cavucadinha_answer_exact(),
            },
            {
              question: m.pages_ela_ke_cavucadinha_question_free(),
              answer: m.pages_ela_ke_cavucadinha_answer_free(),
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
      <EditorialHeader title={m.pages_ela_ke_cavucadinha_title()}>
        <p className="lead">{m.pages_ela_ke_cavucadinha_intro()}</p>
        <p>
          <a className="button primary" href="/?preset=ela-ke-cavucadinha#tool">
            {m.pages_ela_ke_cavucadinha_generate_link()}
          </a>
        </p>
      </EditorialHeader>
      <h2>{m.pages_ela_ke_cavucadinha_format_heading()}</h2>
      <p>{m.pages_ela_ke_cavucadinha_format_body()}</p>
      <h2>{m.pages_ela_ke_cavucadinha_make_heading()}</h2>
      <p>{m.pages_ela_ke_cavucadinha_make_body()}</p>
      <h2>{m.pages_ela_ke_cavucadinha_photo_heading()}</h2>
      <p>{m.pages_ela_ke_cavucadinha_photo_body()}</p>
      <h2>{m.pages_ela_ke_cavucadinha_prompt_heading()}</h2>
      <ul>
        <li>{m.pages_ela_ke_cavucadinha_prompt_a()}</li>
        <li>{m.pages_ela_ke_cavucadinha_prompt_b()}</li>
        <li>{m.pages_ela_ke_cavucadinha_prompt_c()}</li>
      </ul>
      <p>{m.pages_ela_ke_cavucadinha_prompt_note()}</p>
      <h2>{m.pages_ela_ke_cavucadinha_questions_heading()}</h2>
      <p>
        <strong>{m.pages_ela_ke_cavucadinha_question_meaning()}</strong>{' '}
        {m.pages_ela_ke_cavucadinha_answer_meaning()}
      </p>
      <p>
        <strong>{m.pages_ela_ke_cavucadinha_question_photo()}</strong>{' '}
        {m.pages_ela_ke_cavucadinha_answer_photo()}
      </p>
      <p>
        <strong>{m.pages_ela_ke_cavucadinha_question_exact()}</strong>{' '}
        {m.pages_ela_ke_cavucadinha_answer_exact()}
      </p>
      <p>
        <strong>{m.pages_ela_ke_cavucadinha_question_free()}</strong>{' '}
        {m.pages_ela_ke_cavucadinha_answer_free()}
      </p>
      <p>
        {m.pages_ela_ke_cavucadinha_ready()}{' '}
        <a href="/?preset=ela-ke-cavucadinha#tool">{m.pages_ela_ke_cavucadinha_open_generator()}</a>
      </p>
    </section>
  );
}
