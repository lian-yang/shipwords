import { creditsFor } from '@shipwords/jobs/models';
import { UPLOAD_ACCEPT, uploadReference, useGeneration } from '@shipwords/jobs/react';
import { getRouteApi } from '@tanstack/react-router';
import { useEffect, useRef, useState } from 'react';
import { h3PhotoError, photoModel as modelId, photoPaid } from '~/h3-photo';
import { authClient } from '~/lib/auth';
import { track } from '~/lib/track';
import { notifyCreditsChanged } from '~/lib/use-credit-balance';
import { m } from '~/paraglide/messages.js';
import { type PhotoEffect, photoEffects } from '~/photo-effects';
import events from '~/template-events.json';
import models from '../../site.models';
import { useSharedCreditBalance } from './credit-balance';
import { effectDetails } from './effect-details';
import { generationErrorText, isActive, JobCard, uploadErrorText } from './job-feedback';
import { MotionPreview } from './motion-preview';
import { PricingLink } from './pricing';
import { openSignIn } from './sign-in';
import './photo-effect.css';

const root = getRouteApi('__root__');
const credits = creditsFor(models.find((model) => model.id === modelId)!, photoPaid);
export function EffectStudio({ id }: { id: PhotoEffect }) {
  const effect = effectDetails[id];
  const source = photoEffects[id].source;
  const played = useRef(false);
  const viewed = useRef('');
  const [photo, setPhoto] = useState('');
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    if (viewed.current === source) return;
    viewed.current = source;
    played.current = false;
    setMounted(true);
    track('template_view', { source });
  }, [source]);
  return (
    <div className="effect-studio">
      {effect.video ? (
        <figure>
          <video
            controls
            playsInline
            loop
            muted
            preload="metadata"
            src={effect.video}
            poster={effect.poster}
            onPlay={() => {
              played.current = true;
              track('template_play', { source });
            }}
          />
          <figcaption>{effect.caption()}</figcaption>
          {effect.input && (
            <details className="effect-reference">
              <summary>{m.home_effect_see()}</summary>
              <img loading="lazy" src={effect.input} alt={m.home_image_case_input()} />
            </details>
          )}
        </figure>
      ) : effect.motion ? (
        <MotionPreview motion={effect.motion} key={photo} photo={photo} source={source} />
      ) : (
        <div className="effect-direction">
          <strong>{m.home_effect_experiment()}</strong>
          <p>{effect.lead()}</p>
          <small>{m.home_effect_no_sample()}</small>
        </div>
      )}
      <div className="effect-controls">
        {effect.motion && (
          <strong>
            {m.home_effect_experiment()} · {m.home_dance_paid({ credits })}
          </strong>
        )}
        <p>{effect.tip()}</p>
        {mounted && <EffectControls key={id} id={id} played={played} photo={photo} setPhoto={setPhoto} />}
        <a className="text-link" href="/#templates">
          {m.home_effect_back()}
        </a>
      </div>
    </div>
  );
}

function EffectControls({
  id,
  played,
  photo,
  setPhoto,
}: {
  id: PhotoEffect;
  played: { current: boolean };
  photo: string;
  setPhoto: (path: string) => void;
}) {
  const { source } = photoEffects[id];
  const effect = effectDetails[id];
  const config = root.useLoaderData();
  const session = authClient(config.googleClientId).useSession();
  const user = session.data?.user;
  const balance = useSharedCreditBalance();
  const [issue, setIssue] = useState('');
  const [uploading, setUploading] = useState(false);
  const [useCredits, setUseCredits] = useState(false);
  const [submittedPhoto, setSubmittedPhoto] = useState('');
  const [result, setResult] = useState('');
  const paid = Boolean(
    user && useCredits && balance.status === 'ready' && (balance.available ?? 0) >= credits,
  );
  const { jobs, generate, cancel, submitting, error, clearError } = useGeneration({ recaptchaSiteKey: null });
  // One access snapshot and one first obstruction per visit, even after focus refreshes.
  const seen = useRef(new Set<string>());
  const accepted = useRef(false);
  const blocked = useRef(false);
  function currentAccess() {
    if (session.isPending) return null;
    if (!user) return 'login';
    if (balance.status === 'error') return 'error';
    if (balance.status !== 'ready') return null;
    if ((balance.available ?? 0) >= credits) return 'credits';
    return 'purchase';
  }
  const access = currentAccess();
  useEffect(() => {
    const once = (key: string, name: string) => {
      if (seen.current.has(key)) return;
      seen.current.add(key);
      track(name, { source });
    };
    if (!access) return;
    if (!seen.current.has('access')) {
      once('access', events[`access_${access}`]);
    }
    if (!photo || accepted.current || submitting || blocked.current) return;
    if (access === 'login' || access === 'purchase' || access === 'error') {
      blocked.current = true;
      once('block', events[`blocked_${access}`]);
    }
  }, [access, photo, source, submitting]);
  const job = jobs.find((item) => item.id === result);
  const rejectedPhoto = job?.error?.reason === 'content_safety' && submittedPhoto === photo;
  const reported = useRef('');
  useEffect(() => {
    if (!job || isActive(job) || reported.current === job.id) return;
    reported.current = job.id;
    if (job.status !== 'canceled')
      track(job.status === 'succeeded' ? 'result_ready' : 'result_failed', { source });
  }, [job, source]);
  const busy = uploading || submitting || Boolean(job && isActive(job));
  async function choose(file: File) {
    track(events.photo_chosen, { source });
    if (played.current) track(events.photo_after_play, { source });
    let validated = false;
    setIssue('');
    setPhoto('');
    clearError();
    setUseCredits(false);
    setUploading(true);
    try {
      const bitmap = await createImageBitmap(file);
      const code = h3PhotoError(bitmap);
      bitmap.close();
      if (code) {
        track(events.photo_invalid, { source });
        setIssue(generationErrorText(code));
        return;
      }
      validated = true;
      setPhoto(await uploadReference(file));
      track('template_photo_ready', { source });
    } catch (e) {
      track(validated ? events.upload_failed : events.photo_invalid, { source });
      setIssue(uploadErrorText(e));
    } finally {
      setUploading(false);
    }
  }
  async function start() {
    if (!photo || !paid || busy || rejectedPhoto) return;
    const mode = 'paid';
    const input = { mode, modelId, template: id, references: [photo] };
    track('generate_click', { mode, source });
    const created = await generate(input);
    track(created ? 'generate_started' : 'generate_failed', { mode, source });
    if (!created) track(events.submit_failed, { source });
    if (created) {
      if (blocked.current && !accepted.current) track(events.blocked_recovered, { source });
      accepted.current = true;
      track(events.start_paid, { source });
      setSubmittedPhoto(photo);
      setResult(created.id);
      setUseCredits(false);
    }
    notifyCreditsChanged();
  }
  return (
    <>
      <label className="effect-photo">
        {photo && <img src={photo} alt={effect.choose()} />}
        <span>{photo ? m.home_dance_change() : effect.choose()}</span>
        <input
          type="file"
          accept={UPLOAD_ACCEPT}
          disabled={busy}
          onChange={(event) => {
            const file = event.target.files?.[0];
            event.target.value = '';
            if (file) void choose(file);
          }}
        />
      </label>
      {issue && (
        <p role="alert" className="error">
          {issue}
        </p>
      )}
      {!session.isPending && (
        <>
          {!effect.motion && <span>{m.home_dance_none()}</span>}
          {!user ? (
            <button
              type="button"
              className="button primary"
              onClick={() => {
                track(events.signin_intent, { source });
                openSignIn(undefined, 'generation_mode');
              }}
            >
              {m.home_dance_signin()}
            </button>
          ) : balance.status === 'error' ? (
            <button type="button" className="link-button" onClick={balance.refresh}>
              {m.home_dance_retry()}
            </button>
          ) : balance.status !== 'ready' ? null : (balance.available ?? 0) >= credits ? (
            <label>
              <input
                type="checkbox"
                checked={useCredits}
                disabled={busy}
                onChange={(e) => {
                  if (e.target.checked) track(events.credit_intent, { source });
                  setUseCredits(e.target.checked);
                }}
              />{' '}
              {m.home_dance_paid({ credits })}
            </label>
          ) : (
            <PricingLink
              beforeOpen={() => track(events.pack_intent, { source })}
              className="button"
              source={source}
              requiredCredits={credits}
            >
              {m.home_dance_paid({ credits })} · {m.home_compare_packs()}
            </PricingLink>
          )}
        </>
      )}
      {rejectedPhoto && (
        <p role="alert" className="notice">
          {m.home_safety_photo()}
        </p>
      )}
      {paid && (
        <button
          type="button"
          className="button primary"
          disabled={busy || !photo || rejectedPhoto}
          onClick={start}
        >
          {submitting ? m.home_dance_busy() : effect.submit()}
          {` · ${m.home_dance_paid({ credits })}`}
        </button>
      )}
      {error && (
        <p role="alert" className="error">
          {generationErrorText(error.code)}
        </p>
      )}
      {job && (
        <JobCard
          onDownload={() => track('template_download', { source })}
          job={{ ...job, prompt: '' }}
          email={user?.email}
          onCancel={() => void cancel(job.id)}
        />
      )}
    </>
  );
}
