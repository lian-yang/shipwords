import { pageHead } from '@shipwords/core/seo';
import { createFileRoute } from '@tanstack/react-router';
import { m } from '~/paraglide/messages.js';
import { EditorialHeader } from '~/site/editorial-header';
import { EffectStudio } from '~/site/photo-effect';
import site from '../../site.config';

export const Route = createFileRoute('/dougie-dog-ai')({
  head: () =>
    pageHead(site, {
      title: m.pages_dougie_dog_meta_title({ siteName: site.name }),
      description: m.pages_dougie_dog_meta_description(),
      path: '/dougie-dog-ai',
      image: `${site.url}/og.jpg`,
      jsonLd: [
        {
          '@type': 'FAQPage',
          mainEntity: [
            { question: m.pages_dougie_dog_question_meaning(), answer: m.pages_dougie_dog_answer_meaning() },
            { question: m.pages_dougie_dog_question_photo(), answer: m.pages_dougie_dog_answer_photo() },
            { question: m.pages_dougie_dog_question_exact(), answer: m.pages_dougie_dog_answer_exact() },
            { question: m.pages_dougie_dog_question_free(), answer: m.pages_dougie_dog_answer_free() },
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
      <EditorialHeader title={m.pages_dougie_dog_title()}>
        <p className="lead">{m.home_dance_lead()}</p>
      </EditorialHeader>
      <EffectStudio id="dougie-dog" />
      <details>
        <summary>{m.home_dance_advanced()}</summary>
        <p className="lead">{m.pages_dougie_dog_intro()}</p>
        <p>
          <a className="button primary" href="/?preset=dougie-dog#tool">
            {m.pages_dougie_dog_generate_link()}
          </a>
        </p>
        <h2>{m.pages_dougie_dog_format_heading()}</h2>
        <p>{m.pages_dougie_dog_format_body()}</p>
        <h2>{m.pages_dougie_dog_make_heading()}</h2>
        <p>{m.pages_dougie_dog_make_body()}</p>
        <h2>{m.pages_dougie_dog_photo_heading()}</h2>
        <p>{m.pages_dougie_dog_photo_body()}</p>
        <h2>{m.pages_dougie_dog_prompt_heading()}</h2>
        <ul>
          <li>{m.pages_dougie_dog_prompt_a()}</li>
          <li>{m.pages_dougie_dog_prompt_b()}</li>
          <li>{m.pages_dougie_dog_prompt_c()}</li>
        </ul>
        <p>{m.pages_dougie_dog_prompt_note()}</p>
        <h2>{m.pages_dougie_dog_questions_heading()}</h2>
        <p>
          <strong>{m.pages_dougie_dog_question_meaning()}</strong> {m.pages_dougie_dog_answer_meaning()}
        </p>
        <p>
          <strong>{m.pages_dougie_dog_question_photo()}</strong> {m.pages_dougie_dog_answer_photo()}
        </p>
        <p>
          <strong>{m.pages_dougie_dog_question_exact()}</strong> {m.pages_dougie_dog_answer_exact()}
        </p>
        <p>
          <strong>{m.pages_dougie_dog_question_free()}</strong> {m.pages_dougie_dog_answer_free()}
        </p>
        <p>
          {m.pages_dougie_dog_ready()}{' '}
          <a href="/?preset=dougie-dog#tool">{m.pages_dougie_dog_open_generator()}</a>
        </p>
      </details>
    </section>
  );
}
