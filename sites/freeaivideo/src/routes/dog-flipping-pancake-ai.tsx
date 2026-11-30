import { pageHead } from '@shipwords/core/seo';
import { createFileRoute } from '@tanstack/react-router';
import { m } from '~/paraglide/messages.js';
import { EditorialHeader } from '~/site/editorial-header';
import site from '../../site.config';

export const Route = createFileRoute('/dog-flipping-pancake-ai')({
  head: () =>
    pageHead(site, {
      title: m.pages_dog_flipping_pancake_meta_title({ siteName: site.name }),
      description: m.pages_dog_flipping_pancake_meta_description(),
      path: '/dog-flipping-pancake-ai',
      image: `${site.url}/og.jpg`,
      jsonLd: [
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              question: m.pages_dog_flipping_pancake_question_meaning(),
              answer: m.pages_dog_flipping_pancake_answer_meaning(),
            },
            {
              question: m.pages_dog_flipping_pancake_question_photo(),
              answer: m.pages_dog_flipping_pancake_answer_photo(),
            },
            {
              question: m.pages_dog_flipping_pancake_question_exact(),
              answer: m.pages_dog_flipping_pancake_answer_exact(),
            },
            {
              question: m.pages_dog_flipping_pancake_question_free(),
              answer: m.pages_dog_flipping_pancake_answer_free(),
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
      <EditorialHeader title={m.pages_dog_flipping_pancake_title()}>
        <p className="lead">{m.pages_dog_flipping_pancake_intro()}</p>
        <p>
          <a className="button primary" href="/?preset=dog-flipping-pancake#tool">
            {m.pages_dog_flipping_pancake_generate_link()}
          </a>
        </p>
      </EditorialHeader>
      <h2>{m.pages_dog_flipping_pancake_format_heading()}</h2>
      <p>{m.pages_dog_flipping_pancake_format_body()}</p>
      <h2>{m.pages_dog_flipping_pancake_make_heading()}</h2>
      <p>{m.pages_dog_flipping_pancake_make_body()}</p>
      <h2>{m.pages_dog_flipping_pancake_photo_heading()}</h2>
      <p>{m.pages_dog_flipping_pancake_photo_body()}</p>
      <h2>{m.pages_dog_flipping_pancake_prompt_heading()}</h2>
      <ul>
        <li>{m.pages_dog_flipping_pancake_prompt_a()}</li>
        <li>{m.pages_dog_flipping_pancake_prompt_b()}</li>
        <li>{m.pages_dog_flipping_pancake_prompt_c()}</li>
      </ul>
      <p>{m.pages_dog_flipping_pancake_prompt_note()}</p>
      <h2>{m.pages_dog_flipping_pancake_questions_heading()}</h2>
      <p>
        <strong>{m.pages_dog_flipping_pancake_question_meaning()}</strong>{' '}
        {m.pages_dog_flipping_pancake_answer_meaning()}
      </p>
      <p>
        <strong>{m.pages_dog_flipping_pancake_question_photo()}</strong>{' '}
        {m.pages_dog_flipping_pancake_answer_photo()}
      </p>
      <p>
        <strong>{m.pages_dog_flipping_pancake_question_exact()}</strong>{' '}
        {m.pages_dog_flipping_pancake_answer_exact()}
      </p>
      <p>
        <strong>{m.pages_dog_flipping_pancake_question_free()}</strong>{' '}
        {m.pages_dog_flipping_pancake_answer_free()}
      </p>
      <p>
        {m.pages_dog_flipping_pancake_ready()}{' '}
        <a href="/?preset=dog-flipping-pancake#tool">{m.pages_dog_flipping_pancake_open_generator()}</a>
      </p>
    </section>
  );
}
