import { pageHead } from '@shipwords/core/seo';
import { createFileRoute } from '@tanstack/react-router';
import { m } from '~/paraglide/messages.js';
import { EditorialHeader } from '~/site/editorial-header';
import site from '../../site.config';

export const Route = createFileRoute('/flower-from-pet-nose-ai')({
  head: () =>
    pageHead(site, {
      title: m.pages_flower_from_pet_nose_meta_title({ siteName: site.name }),
      description: m.pages_flower_from_pet_nose_meta_description(),
      path: '/flower-from-pet-nose-ai',
      image: `${site.url}/og.jpg`,
      jsonLd: [
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              question: m.pages_flower_from_pet_nose_question_meaning(),
              answer: m.pages_flower_from_pet_nose_answer_meaning(),
            },
            {
              question: m.pages_flower_from_pet_nose_question_photo(),
              answer: m.pages_flower_from_pet_nose_answer_photo(),
            },
            {
              question: m.pages_flower_from_pet_nose_question_exact(),
              answer: m.pages_flower_from_pet_nose_answer_exact(),
            },
            {
              question: m.pages_flower_from_pet_nose_question_free(),
              answer: m.pages_flower_from_pet_nose_answer_free(),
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
      <EditorialHeader title={m.pages_flower_from_pet_nose_title()}>
        <p className="lead">{m.pages_flower_from_pet_nose_intro()}</p>
        <p>
          <a className="button primary" href="/?preset=flower-from-pet-nose#tool">
            {m.pages_flower_from_pet_nose_generate_link()}
          </a>
        </p>
      </EditorialHeader>
      <h2>{m.pages_flower_from_pet_nose_format_heading()}</h2>
      <p>{m.pages_flower_from_pet_nose_format_body()}</p>
      <h2>{m.pages_flower_from_pet_nose_make_heading()}</h2>
      <p>{m.pages_flower_from_pet_nose_make_body()}</p>
      <h2>{m.pages_flower_from_pet_nose_photo_heading()}</h2>
      <p>{m.pages_flower_from_pet_nose_photo_body()}</p>
      <h2>{m.pages_flower_from_pet_nose_prompt_heading()}</h2>
      <ul>
        <li>{m.pages_flower_from_pet_nose_prompt_a()}</li>
        <li>{m.pages_flower_from_pet_nose_prompt_b()}</li>
        <li>{m.pages_flower_from_pet_nose_prompt_c()}</li>
      </ul>
      <p>{m.pages_flower_from_pet_nose_prompt_note()}</p>
      <h2>{m.pages_flower_from_pet_nose_questions_heading()}</h2>
      <p>
        <strong>{m.pages_flower_from_pet_nose_question_meaning()}</strong>{' '}
        {m.pages_flower_from_pet_nose_answer_meaning()}
      </p>
      <p>
        <strong>{m.pages_flower_from_pet_nose_question_photo()}</strong>{' '}
        {m.pages_flower_from_pet_nose_answer_photo()}
      </p>
      <p>
        <strong>{m.pages_flower_from_pet_nose_question_exact()}</strong>{' '}
        {m.pages_flower_from_pet_nose_answer_exact()}
      </p>
      <p>
        <strong>{m.pages_flower_from_pet_nose_question_free()}</strong>{' '}
        {m.pages_flower_from_pet_nose_answer_free()}
      </p>
      <p>
        {m.pages_flower_from_pet_nose_ready()}{' '}
        <a href="/?preset=flower-from-pet-nose#tool">{m.pages_flower_from_pet_nose_open_generator()}</a>
      </p>
    </section>
  );
}
