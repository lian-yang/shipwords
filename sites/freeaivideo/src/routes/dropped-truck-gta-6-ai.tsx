import { pageHead } from '@shipwords/core/seo';
import { createFileRoute } from '@tanstack/react-router';
import { m } from '~/paraglide/messages.js';
import { EditorialHeader } from '~/site/editorial-header';
import site from '../../site.config';

export const Route = createFileRoute('/dropped-truck-gta-6-ai')({
  head: () =>
    pageHead(site, {
      title: m.pages_dropped_truck_gta_meta_title({ siteName: site.name }),
      description: m.pages_dropped_truck_gta_meta_description(),
      path: '/dropped-truck-gta-6-ai',
      image: `${site.url}/og.jpg`,
      jsonLd: [
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              question: m.pages_dropped_truck_gta_question_meaning(),
              answer: m.pages_dropped_truck_gta_answer_meaning(),
            },
            {
              question: m.pages_dropped_truck_gta_question_photo(),
              answer: m.pages_dropped_truck_gta_answer_photo(),
            },
            {
              question: m.pages_dropped_truck_gta_question_exact(),
              answer: m.pages_dropped_truck_gta_answer_exact(),
            },
            {
              question: m.pages_dropped_truck_gta_question_free(),
              answer: m.pages_dropped_truck_gta_answer_free(),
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
      <EditorialHeader title={m.pages_dropped_truck_gta_title()}>
        <p className="lead">{m.pages_dropped_truck_gta_intro()}</p>
        <p>
          <a className="button primary" href="/?preset=dropped-truck-gta-6#tool">
            {m.pages_dropped_truck_gta_generate_link()}
          </a>
        </p>
      </EditorialHeader>
      <h2>{m.pages_dropped_truck_gta_format_heading()}</h2>
      <p>{m.pages_dropped_truck_gta_format_body()}</p>
      <h2>{m.pages_dropped_truck_gta_make_heading()}</h2>
      <p>{m.pages_dropped_truck_gta_make_body()}</p>
      <h2>{m.pages_dropped_truck_gta_photo_heading()}</h2>
      <p>{m.pages_dropped_truck_gta_photo_body()}</p>
      <h2>{m.pages_dropped_truck_gta_prompt_heading()}</h2>
      <ul>
        <li>{m.pages_dropped_truck_gta_prompt_a()}</li>
        <li>{m.pages_dropped_truck_gta_prompt_b()}</li>
        <li>{m.pages_dropped_truck_gta_prompt_c()}</li>
      </ul>
      <p>{m.pages_dropped_truck_gta_prompt_note()}</p>
      <h2>{m.pages_dropped_truck_gta_questions_heading()}</h2>
      <p>
        <strong>{m.pages_dropped_truck_gta_question_meaning()}</strong>{' '}
        {m.pages_dropped_truck_gta_answer_meaning()}
      </p>
      <p>
        <strong>{m.pages_dropped_truck_gta_question_photo()}</strong>{' '}
        {m.pages_dropped_truck_gta_answer_photo()}
      </p>
      <p>
        <strong>{m.pages_dropped_truck_gta_question_exact()}</strong>{' '}
        {m.pages_dropped_truck_gta_answer_exact()}
      </p>
      <p>
        <strong>{m.pages_dropped_truck_gta_question_free()}</strong> {m.pages_dropped_truck_gta_answer_free()}
      </p>
      <p>
        {m.pages_dropped_truck_gta_ready()}{' '}
        <a href="/?preset=dropped-truck-gta-6#tool">{m.pages_dropped_truck_gta_open_generator()}</a>
      </p>
    </section>
  );
}
