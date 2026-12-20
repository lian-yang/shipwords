import { openBillingPortal, useAccount } from '@shipwords/core/react/account';
import { type PublicJob, useGeneration } from '@shipwords/jobs/react';
import { getRouteApi, Link } from '@tanstack/react-router';
import { type MouseEvent, type ReactNode, useEffect, useRef, useState } from 'react';
import { authClient } from '~/lib/auth';
import { signupTrialDescription, useTrials } from '~/lib/trials';
import { m } from '~/paraglide/messages.js';
import { getLocale } from '~/paraglide/runtime.js';
import { AgentKeys } from '~/site/agent-keys';
import { useSharedCreditBalance } from '~/site/credit-balance';
import { openPricing, productName } from '~/site/pricing';
import site from '../../site.config';
import { GifExport } from './gif-export';
import './account.css';

// Account is a dialog like pricing: it only holds credits, my creations, orders and sign out, not worth leaving the page for.
// The /account page stays for no-JS visitors and direct links, sharing AccountPanel.

const OPEN_EVENT = 'site:account';
/** With credit packs only there is no subscription to manage, so the Customer Portal link is hidden. */
const SELLS_SUBSCRIPTIONS = site.products.some((p) => p.kind === 'subscription');

export function openAccount() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

/** Link to the account: opens the dialog with JS, falls back to /account without. */
export function AccountLink({
  className,
  title,
  ariaLabel,
  children,
}: {
  className?: string;
  title?: string;
  ariaLabel?: string;
  children: ReactNode;
}) {
  return (
    <a
      href="/account"
      className={className}
      aria-label={ariaLabel ?? m.common_account_label()}
      title={title}
      onClick={(e: MouseEvent) => {
        e.preventDefault();
        openAccount();
      }}
    >
      {children}
    </a>
  );
}

const root = getRouteApi('__root__');
const date = (ms: number) => new Date(ms).toLocaleDateString(getLocale() === 'zh' ? 'zh-CN' : 'en-US');
const money = (amount: number, currency: string) => `${(amount / 100).toFixed(2)} ${currency.toUpperCase()}`;

type Order = NonNullable<ReturnType<typeof useAccount>['data']>['orders'][number];

/** Status of a paid order: dispute first, then refund; a won dispute shows as paid. */
function orderStatus(order: Order) {
  if (order.dispute === 'open') return m.common_account_status_disputed();
  if (order.dispute === 'lost') return m.common_account_status_charged_back();
  if (order.amountRefunded >= order.amountPaid) return m.common_account_status_refunded();
  if (order.amountRefunded > 0) {
    return m.common_account_status_partly_refunded({ amount: money(order.amountRefunded, order.currency) });
  }
  return m.common_account_status_paid();
}

export function resultStatus(job: PublicJob) {
  if (job.status === 'queued' || job.status === 'submitted') return m.common_results_generating();
  if (job.status === 'failed') {
    if (job.costCredits === 0) return m.common_results_failed_free();
    if (job.settlement === 'refunded') return m.common_results_failed();
    if (job.settlement === 'charged') return m.common_results_failed_charged({ jobId: job.id });
    return m.common_results_failed_pending({ jobId: job.id });
  }
  if (job.status === 'canceled') {
    if (job.costCredits === 0) return m.common_results_canceled();
    if (job.settlement === 'refunded') return m.common_results_canceled_refunded();
    if (job.settlement === 'charged') return m.common_results_canceled_charged({ jobId: job.id });
    return m.common_results_canceled_pending({ jobId: job.id });
  }
  return null;
}

/** My creations: the last 30 jobs (the /api/jobs limit). Running jobs keep polling and become links when done. */
function MyResults() {
  const { jobs } = useGeneration({ recaptchaSiteKey: null });
  return (
    <div className="account-card account-history-card">
      <h3>{m.common_results_title()}</h3>
      {jobs.length > 0 ? (
        <ul className="orders">
          {jobs.map((job) => (
            <li key={job.id}>
              {date(job.createdAt)} ·{' '}
              {job.outputs.length > 0
                ? job.outputs.map((output, i) => (
                    <div key={output.url}>
                      {i > 0 && ' · '}
                      <a href={output.url} target="_blank" rel="noopener">
                        {m.common_results_open()}
                      </a>
                      {output.mediaType.startsWith('video/') && <GifExport source={output.url} />}
                    </div>
                  ))
                : resultStatus(job)}
            </li>
          ))}
        </ul>
      ) : (
        <p className="muted">{m.common_results_none()}</p>
      )}
    </div>
  );
}

/** Account content; in the dialog, onLeave closes it before opening the pricing dialog. */
export function AccountPanel({
  heading: Heading = 'h1',
  onLeave,
}: {
  heading?: 'h1' | 'h2';
  onLeave?: () => void;
}) {
  const config = root.useLoaderData();
  const { data, loading } = useAccount();
  const balance = useSharedCreditBalance();
  const trials = useTrials(data?.user.id, loading);

  const title = (
    <Heading id={Heading === 'h2' ? 'account-dialog-title' : 'account-title'}>
      {m.common_account_heading()}
    </Heading>
  );

  if (loading || !data) {
    return (
      <div className="account-panel">
        <header className="account-heading">{title}</header>
        <div className="account-empty">
          {loading ? (
            <p className="muted" role="status">
              {m.common_account_loading()}
            </p>
          ) : (
            <p>
              <Link to="/login" search={{ next: '/account' }}>
                {m.common_account_sign_in()}
              </Link>{' '}
              {m.common_account_sign_in_after()}
            </p>
          )}
        </div>
      </div>
    );
  }
  const subscription = data.subscription;
  return (
    <div className="account-panel">
      <header className="account-heading">
        {title}
        <p className="muted">{m.common_account_signed_in_as({ email: data.user.email })}</p>
      </header>

      <div className="account-overview">
        <div className="account-card account-credit-card">
          <h3>{m.common_account_credits()}</h3>
          {balance.status === 'ready' && balance.available !== null ? (
            <p className="balance">{Math.max(0, balance.available).toLocaleString()}</p>
          ) : balance.status === 'error' ? (
            <p className="muted">
              {m.home_balance_unavailable()}{' '}
              <button type="button" className="link-button" onClick={balance.refresh}>
                {m.home_balance_retry()}
              </button>
            </p>
          ) : (
            <p className="muted">{m.home_balance_loading()}</p>
          )}
          {data.balance.debt > 0 && (
            <p className="muted">{m.common_account_debt({ debt: data.balance.debt })}</p>
          )}
          {data.balance.nextExpiry && (
            <p className="muted">
              {m.common_account_expiry({
                amount: data.balance.nextExpiry.amount,
                date: date(data.balance.nextExpiry.at),
              })}
            </p>
          )}
          <button
            type="button"
            className="primary"
            onClick={() => {
              onLeave?.();
              openPricing('account');
            }}
          >
            {m.common_account_get_more()}
          </button>
        </div>

        <div className="account-card account-trial-card">
          <h3>{m.common_trial_title()}</h3>
          <p className="small">
            <strong>{m.common_no_watermark()}</strong>
          </p>
          <p>
            {trials.loading
              ? m.common_trial_loading()
              : trials.failed
                ? m.common_trial_load_failed()
                : signupTrialDescription(trials.data?.signup.status)}
          </p>
          {trials.data?.signup.status === 'available' && trials.data.signup.expiresAt && (
            <p className="muted">{m.common_trial_expiry({ date: date(trials.data.signup.expiresAt) })}</p>
          )}
          <details className="account-trial-details">
            <summary>{m.common_trial_details()}</summary>
            <p className="muted small">{m.common_trial_note()}</p>
          </details>
          {trials.data?.signup.status === 'available' && (
            <a className="button" href="/?trial=signup#tool">
              {m.common_trial_generate()}
            </a>
          )}
          {trials.failed && (
            <button type="button" className="link-button" onClick={() => void trials.refresh()}>
              {m.common_trial_refresh()}
            </button>
          )}
        </div>
      </div>

      {SELLS_SUBSCRIPTIONS && (
        <div className="account-card">
          <h3>{m.common_account_subscription()}</h3>
          {subscription ? (
            <p>
              {productName(subscription.productId)} · {subscription.status}
              {subscription.currentPeriodEnd &&
                ` · ${(subscription.cancelAtPeriodEnd ? m.common_account_subscription_ends : m.common_account_subscription_renews)({ date: date(subscription.currentPeriodEnd) })}`}
            </p>
          ) : (
            <p className="muted">{m.common_account_no_subscription()}</p>
          )}
          {data.orders.length > 0 && (
            <button type="button" onClick={() => void openBillingPortal('/account')}>
              {m.common_account_manage_billing()}
            </button>
          )}
        </div>
      )}

      <div className="account-history">
        <MyResults />

        <div className="account-card account-history-card">
          <h3>{m.common_account_orders()}</h3>
          {data.orders.length > 0 ? (
            <ul className="orders">
              {data.orders.map((order) => (
                <li key={order.id}>
                  {date(order.createdAt)} · {productName(order.productId)} ·{' '}
                  {money(order.amountPaid, order.currency)} · {orderStatus(order)} ·{' '}
                  <a
                    href={`/api/billing/receipt?order=${encodeURIComponent(order.id)}`}
                    target="_blank"
                    rel="noopener"
                  >
                    {m.common_account_receipt()}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">{m.common_account_no_orders()}</p>
          )}
        </div>
      </div>

      <AgentKeys />

      <button
        type="button"
        className="link-button account-sign-out"
        onClick={() =>
          void authClient(config.googleClientId)
            .signOut()
            .then(() => window.location.assign('/'))
        }
      >
        {m.common_account_sign_out()}
      </button>
    </div>
  );
}

export function AccountDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  // Mount content only while open: each open refetches the balance, so it is current after generating or buying.
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onOpen = () => {
      setOpen(true);
      dialog.current?.showModal();
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  function close() {
    dialog.current?.close();
  }

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: clicking the backdrop is a mouse shortcut; keyboards close with native Esc.
    <dialog
      ref={dialog}
      className="dialog account-dialog"
      aria-labelledby="account-dialog-title"
      onClose={() => setOpen(false)}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <button type="button" className="dialog-close" aria-label={m.common_close()} onClick={close}>
        ×
      </button>
      {open && <AccountPanel heading="h2" onLeave={close} />}
    </dialog>
  );
}
