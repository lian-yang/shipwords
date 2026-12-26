# Checkout intent

The web client sends a UUID v4 requestId to POST /api/billing/checkout. One click and its retries share one ID. A different product or return destination starts a new intent. The server scopes the ID to the signed-in user and site. The order primary key also scopes the provider idempotency key. Replays require an unchanged product, price, currency and provider, and a pending order within the retry window. A stale page without an ID must reload before purchasing. No checkout URLs are stored.

Apply the site jobs index migration separately. Existing orders remain valid for sync and webhook processing. OTPs issued before the hash switch may need to be requested again.
