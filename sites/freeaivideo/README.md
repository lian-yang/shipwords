# Free AI Video

- Site: https://www.freeaivideo.app
- Target: free AI video generator, no sign-up; Seedance 2.5 video generation.
- Models: 32 for credit videos, including six trial-eligible models; text-to-video and reference-photo support depend on the selected model. Seedance 2.5 requires credits.
- Contact: support@freeaivideo.app
- Language: English in production; English and Chinese in local preview.
- Analytics: GA4 `G-YJ3Q2BRW3C`.
- Billing: Stripe one-time credit packs, configured in `site.config.ts`.

## Configured entitlements

| Entry                | Output                                  | Allowance                                                                                                                                                                                                          |
| -------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Daily trial          | Selected model's trial settings         | One accepted request per signed device per UTC day, shared before and after sign-in; IP cap 3, site cap 10. Once the site cap is spent, the generator asks visitors to try again the next day or buy a credit pack |
| Registration voucher | Selected model's trial settings         | One voucher per eligible verified new account, valid until 30 days after registration; issuance capped at 4 per IP and 40 site-wide per UTC day                                                                    |
| Credits              | Selected model, resolution and duration | Cost shown before generation; Starter $4.99/100, Creator $19.99/500, Studio $49.99/1,250; purchased credits never expire                                                                                           |

The site adds no watermark. Photo support and aspect ratio behavior depend on the selected model. Trial settings and upstream cost ceilings are fixed per model on the server; paid cost ceilings depend on the selected specification. Earlier jobs keep their established execution policy. See [video pricing](design/video-pricing.md).

Registration vouchers are separate from credits and daily trials. `src/trials.server.ts` defines the registration eligibility timestamp, reads verified identity from D1 and excludes accounts with an earlier signup-credit grant. Existing credit balances and expiry terms are preserved. Verification establishes eligibility; the first signed-in visit to the generator or account claims the voucher when allocation is available. Its expiry is always measured from registration.

Issuance and usage markers live in existing `quota_counters` rows. Conditional assertions, quota changes and the corresponding job creation share an atomic D1 batch. The voucher limit counts issuance, not daily redemption or a hard daily cash-spend ceiling. Outstanding vouchers can be redeemed on later days before expiry.

Accepted free requests use their allowance even if later canceled or failed. They have no `quotaJson` automatic-return path, preventing a supplier charge or unknown dispatch outcome from enabling repeated free attempts. Validation, verification and transaction failures before acceptance do not consume the allowance. Paid jobs retain the shared credit settlement behavior.

## Related links in the footer

Every editorial page links to up to eight pages on the same theme, placed above the curated guide list. The pairs come from `src/site/related-index.ts`, which `tools/related-index.mjs` generates from the routes: each page's `EditorialHeader` title and a theme picked by the keyword rules in that script. Run `node tools/related-index.mjs sites/freeaivideo` after adding pages. The site `check` fails while the index is stale. When a new cluster of pages has no theme yet, add a keyword to `THEMES`.

## Verification and deployment

Use the site `check` script and the isolated workerd/D1 tests in [test/README.md](test/README.md). Tests mock upstream and CAPTCHA requests and cannot spend production credits. Deployment uses the established Worker, D1, R2 and Workflow bindings; this feature requires no database migration or new resource.
