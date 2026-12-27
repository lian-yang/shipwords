import { ApiError } from '@shipwords/core/react/account';
import type { PublicJob } from '@shipwords/jobs/react';
import { m } from '~/paraglide/messages.js';
import { GifExport } from './gif-export';

export const isActive = (job: PublicJob) => job.status === 'queued' || job.status === 'submitted';

export function uploadErrorText(error: unknown): string {
  const code = error instanceof ApiError ? error.code : undefined;
  switch (code) {
    case 'unsupported_type':
      return m.home_error_upload_format();
    case 'upload_limit':
      return m.home_error_upload_limit();
    case 'too_large':
      return m.home_error_upload_large();
    case 'invalid_image':
      return m.home_error_upload_invalid();
    case 'image_too_small':
      return m.home_error_upload_small();
    default:
      return m.home_tool_upload_failed();
  }
}

export function generationErrorText(code: string | undefined): string {
  switch (code) {
    case 'h3_small':
      return m.home_h3_small();
    case 'h3_ratio':
      return m.home_h3_ratio();
    case 'invalid_prompt':
      return m.home_error_prompt();
    case 'invalid_references':
      return m.home_error_references();
    case 'unknown_model':
      return m.home_error_model();
    case 'dispatch_failed':
      return m.home_error_dispatch();
    case 'job_not_found':
      return m.home_error_job_missing();
    case 'trial_quota_exhausted':
      return m.home_tool_daily_unavailable();
    case 'trial_verification_failed':
      return m.home_error_trial_verification();
    case 'trial_unavailable':
      return m.home_tool_verification_unavailable();
    case 'signup_trial_used':
      return m.home_error_signup_used();
    case 'signup_trial_expired':
      return m.home_error_signup_expired();
    case 'signup_trial_unavailable':
      return m.home_error_signup_unavailable();
    case 'signup_trial_limit':
      return m.home_error_signup_limit();
    case 'invalid_generation_mode':
      return m.home_error_mode();
    default:
      return m.home_error_generation();
  }
}

export function JobCard({
  job,
  email,
  onCancel,
  onDownload,
}: {
  onDownload?: () => void;
  job: PublicJob;
  email?: string;
  onCancel: () => void;
}) {
  const active = isActive(job);
  return (
    <article className="job">
      {job.outputs.map((output) =>
        output.mediaType.startsWith('video/') ? (
          // biome-ignore lint/a11y/useMediaCaption: generated videos have no caption track.
          <video key={output.url} src={output.url} controls playsInline />
        ) : (
          <img key={output.url} src={output.url} alt={job.prompt} loading="lazy" />
        ),
      )}
      {job.outputs.map((output) => (
        <a
          key={output.url}
          className="button"
          href={output.url}
          download
          onClick={onDownload}
          data-rybbit-event="result_download"
        >
          {m.home_job_download()}
        </a>
      ))}
      {job.outputs.map(
        (output) =>
          output.mediaType.startsWith('video/') && (
            <GifExport key={output.url} source={output.url} onDownload={onDownload} />
          ),
      )}
      {active && (
        <div className="job-pending">
          <p>{m.home_job_generating()}</p>
          {/* Only signed-in users get the completion email (the notify step in packages/jobs). */}
          {email && <p className="muted">{m.home_job_email()}</p>}
        </div>
      )}
      {job.status === 'failed' && (
        <>
          <p className="error">
            {job.costCredits === 0
              ? m.home_job_failed_free()
              : job.settlement === 'refunded'
                ? m.home_job_failed()
                : job.settlement === 'charged'
                  ? m.home_job_failed_charged({ jobId: job.id })
                  : m.home_job_failed_pending({ jobId: job.id })}
          </p>
          <p className="muted small">{m.home_reference_content_failed()}</p>
        </>
      )}
      {job.status === 'canceled' && (
        <p className="muted">
          {job.costCredits === 0
            ? m.home_job_canceled_free()
            : job.settlement === 'refunded'
              ? m.home_job_canceled_refunded()
              : job.settlement === 'charged'
                ? m.home_job_canceled_charged({ jobId: job.id })
                : m.home_job_canceled_pending({ jobId: job.id })}
        </p>
      )}
      {job.prompt && <p className="job-prompt">{job.prompt}</p>}
      {/* Only before the upstream has it: a running render bills anyway, so the engine refuses to cancel and refund it. */}
      {job.status === 'queued' && (
        <button type="button" onClick={onCancel}>
          {m.home_job_cancel()}
        </button>
      )}
    </article>
  );
}
