import { afterEach, describe, expect, it, vi } from 'vitest';
import { analyticsProperties, flushConfirmedPayment, recordConfirmedPayment, track } from '../src/lib/track';

function storage() {
  const data = new Map<string, string>();
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
    removeItem: (key: string) => data.delete(key),
  };
}

afterEach(() => vi.unstubAllGlobals());

describe('funnel analytics privacy and payment confirmation', () => {
  it('records a guide click with a fixed entry point and no prompt', () => {
    const gtag = vi.fn();
    vi.stubGlobal('window', { location: { pathname: '/frutiger-aero-yams' }, gtag });
    track('guide_generate_cta', { source: 'frutiger_aero_yams', prompt: 'private' });
    expect(gtag).toHaveBeenCalledWith('event', 'guide_generate_cta', {
      site_key: 'freeaivideo',
      entry_point: 'frutiger_aero_yams',
    });
  });

  it('keeps the template separate from the checkout dialog entry point', () => {
    const gtag = vi.fn();
    vi.stubGlobal('window', { location: { pathname: '/product-video-effect' }, gtag });
    track('checkout_start', { source: 'dialog', template: 'untrusted' });
    expect(gtag).toHaveBeenCalledWith('event', 'checkout_start', {
      site_key: 'freeaivideo',
      entry_point: 'dialog',
      template: 'product_light',
    });
  });

  it('only allows known dimensions and fixed values', () => {
    expect(
      analyticsProperties({
        mode: 'daily-trial',
        source: 'nav',
        error: 'private@example.com',
        reason: 'a user supplied prompt',
        product: 'pack_100',
      }),
    ).toEqual({ site_key: 'freeaivideo', mode: 'daily-trial', entry_point: 'nav', product: 'pack_100' });
  });

  it('records the pricing entry point shown when the daily free allowance is used up', () => {
    expect(analyticsProperties({ source: 'trial_quota' })).toEqual({
      site_key: 'freeaivideo',
      entry_point: 'trial_quota',
    });
  });

  it('counts a confirmed template return on the matching clean page only once', () => {
    const gtag = vi.fn();
    vi.stubGlobal('window', { location: { pathname: '/product-video-effect' }, gtag });
    vi.stubGlobal('localStorage', storage());
    vi.stubGlobal('sessionStorage', storage());
    recordConfirmedPayment('order_effect', '/product-video-effect');
    flushConfirmedPayment();
    flushConfirmedPayment();
    expect(gtag.mock.calls.filter((call) => call[1] === 'template_payment_confirmed')).toEqual([
      ['event', 'template_payment_confirmed', { site_key: 'freeaivideo', entry_point: 'product_light' }],
    ]);
  });

  it('queues only a confirmed payment, on a clean page, once per browser order', () => {
    const gtag = vi.fn();
    const currentWindow = { location: { pathname: '/billing/return' }, gtag };
    vi.stubGlobal('window', currentWindow);
    vi.stubGlobal('localStorage', storage());
    vi.stubGlobal('sessionStorage', storage());
    track('payment_confirmed');
    recordConfirmedPayment('order_analytics_test_1');
    flushConfirmedPayment();
    expect(gtag).not.toHaveBeenCalled();

    currentWindow.location.pathname = '/';
    flushConfirmedPayment();
    recordConfirmedPayment('order_analytics_test_1');
    flushConfirmedPayment();
    expect(gtag).toHaveBeenCalledTimes(1);
    expect(gtag).toHaveBeenCalledWith('event', 'payment_confirmed', { site_key: 'freeaivideo' });
  });
});
