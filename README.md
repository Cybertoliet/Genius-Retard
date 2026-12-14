# Genius Retard storefront

A responsive black-and-gold storefront for the Thousand Things oversized tee, backed by Vercel serverless functions. The browser only creates a cart and requests a Stripe Checkout URL; all prices and Printful sync variant IDs are read on the server.

## Step-by-step launch and configuration

The storefront defaults to `COMMERCE_MODE=test`. Test mode requires a Stripe **test** secret key and webhook secret, and it records paid test orders without ever submitting them to Printful. Live fulfillment is enabled only with `COMMERCE_MODE=live`, a matching Stripe **live** key/event, Printful credentials, and a valid server-side variant map. Keep Preview and Production credentials and databases separate.

Never paste credentials into chat, commit them, or put them in HTML, browser JavaScript, URLs, or `NEXT_PUBLIC_*` variables. For local development, store them in the ignored `.env.local`; for deployment, enter each value in the Vercel project’s Environment Variables settings. `.env.example` contains names and safe defaults only.

### 1. Prepare and review the product artwork

The launch product assets are in `assets/`:

| Asset | Use | Dimensions |
|---|---|---:|
| `shirt_front_print_ready.png` | Transparent RGBA front chest print artwork | 4500 × 5400 px |
| `shirt_back_print_ready.png` | Transparent RGBA full-back print artwork | 4500 × 5400 px |
| `black-oversized-tee-mockup.png` | Customer-facing front/back apparel mockup; not a print input | 1448 × 1086 px |

The storefront separates the model mockup from the front/back print files and lets visitors inspect each print. In Printful, choose the exact black oversized garment, upload the corresponding print PNG to the intended print area, verify scale/placement/colors and the provider’s artwork warnings, then sync the product. Confirm the garment SKU and all intended sizes before taking live orders.

### 2. Create and map the Printful product

1. Connect the intended Printful store and create the black oversized tee.
2. Upload the **front** PNG to the chest print area and the **back** PNG to the back print area; do not upload the model mockup as printable art.
3. Review Printful’s placement preview and product variants. Sync/publish the product to the store.
4. Copy each size’s numeric Printful **sync variant ID** into `PRINTFUL_VARIANTS_JSON`, for example `{"S":123456789,"M":123456790}`. Use the actual IDs from the synced product, not product IDs or the illustrative numbers in this guide.
5. Test mode needs the variant map to expose sizes but does **not** need a Printful API token and never creates orders. Live mode additionally requires `PRINTFUL_API_TOKEN` and `PRINTFUL_STORE_ID`.

### 3. Run a local Stripe test checkout

1. Install Node.js 20 or newer, run `npm install`, and run `npm test` before deployment.
2. Copy `.env.example` to `.env.local`. Keep `COMMERCE_MODE=test`; enter a Stripe test secret key (`sk_test_...`) and the Printful size map. Do not use a live Stripe key here.
3. Start the Vercel-compatible local server with `npm run dev` (normally `http://localhost:3000`).
4. In a second terminal, start Stripe CLI forwarding: `stripe listen --forward-to http://localhost:3000/api/webhooks/stripe`. Copy the temporary `whsec_...` shown by the CLI into `STRIPE_WEBHOOK_SECRET` in `.env.local`, then restart the local server.
5. Add the tee to the bag and complete Checkout using Stripe’s test card `4242 4242 4242 4242`, any future expiry, any CVC, and a valid US test shipping address. No real charge is made.
6. Confirm the signed webhook records the paid test order in the local CRM/admin. Its fulfillment status is `test_mode_skipped`; test-mode payments can never call Printful. The success-page redirect is informational and does not authorize an order.
7. Without `DATABASE_URL`, local development stores CRM/orders in ignored `.data/store.json`. Generate a local admin token with `node -p "require('node:crypto').randomBytes(32).toString('hex')"` and put the output in `.env.local` as `ADMIN_API_TOKEN`; generate a separate value for `UNSUBSCRIBE_SECRET` if testing announcements.

### 4. Set up persistent CRM storage and email

1. Provision a PostgreSQL database for each environment. Use a separate database for Preview/test and Production/live; do not point both at the same customer/order data.
2. Add each database connection string as `DATABASE_URL` in the matching Vercel environment. Set `DATABASE_SSL=true` only when the provider requires verified TLS. The application creates its customer/order tables and indexes on first use; Vercel deployments require the hosted database (the local JSON fallback is disabled there).
3. Set a unique random `ADMIN_API_TOKEN` in the same environment. Open `/admin.html` only for trusted operators; the token is not stored in the repository.
4. Newsletter and checkout opt-ins use double opt-in: the address is not subscribed until its owner opens a signed, one-time confirmation link. Configure `EMAIL_API_URL`, `EMAIL_API_KEY`, `EMAIL_FROM`, and a separate random `CONSENT_VERIFICATION_SECRET` (at least 32 characters) for the HTTPS email gateway in each environment where email verification is desired. Without these settings, checkout still works but marketing consent is not recorded, and newsletter signup clearly reports that verification is unavailable. Announcement campaigns additionally require a separate `UNSUBSCRIBE_SECRET`.

### 5. Deploy a test environment to Vercel

1. Import the repository into Vercel and set the project root to this app.
2. In Vercel Project Settings → Environment Variables, create **Preview** variables with `COMMERCE_MODE=test`, `sk_test_...`, the Stripe test webhook signing secret, a test database URL, and `APP_BASE_URL` set to the canonical HTTPS Preview domain. Add the actual variant map. Configure the email gateway and `CONSENT_VERIFICATION_SECRET` only if Preview should send verification emails. Do not add a production Printful token to Preview.
3. Create a Stripe **test-mode** webhook for the Preview URL `https://YOUR_PREVIEW_DOMAIN/api/webhooks/stripe`. Subscribe to `checkout.session.completed` and `checkout.session.async_payment_succeeded`; store its `whsec_...` as the Preview `STRIPE_WEBHOOK_SECRET`.
4. Deploy a Preview build and repeat the local test checkout. Check `/api/config` reports test mode and that test orders are recorded without a Printful order.

### 6. Enable live payments and fulfillment

1. Confirm the product artwork, Printful garment/size map, prices, shipping, and contact/consent flows. The editable defaults are `$48` per tee, `$6.95` US shipping, and free US shipping at `$120`; set the approved amounts in Vercel if they differ.
2. Create a separate Stripe **live-mode** webhook for `https://YOUR_PRODUCTION_DOMAIN/api/webhooks/stripe` with the two events above. Copy its live signing secret to Production `STRIPE_WEBHOOK_SECRET`.
3. In Vercel **Production** only, set `COMMERCE_MODE=live`, a Stripe live secret key (`sk_live_...`), the live webhook secret, the production `DATABASE_URL`, HTTPS `APP_BASE_URL`, real Printful token/store ID/variant map, and a separate admin token. Add email gateway settings and `CONSENT_VERIFICATION_SECRET` to enable double opt-in; add `UNSUBSCRIBE_SECRET` separately if announcements will be sent.
4. Review Vercel’s Production and Preview variable scopes, redeploy, and check `/api/config` reports live checkout ready with `checkoutMode: "live"` and `fulfillmentEnabled: true`. Make a controlled live transaction only after the account, fulfillment, address, price, and refund processes are approved. Do not test fulfillment with a live charge without intending to fulfill the order.

### Environment variables

Configure these only in `.env.local` for local work or the matching Vercel environment. Do not commit secret values.

## Vercel deployment

Deploy this repository as a Vercel project using the included `api/` functions. Configure the environment variables below in Vercel Project Settings for **Preview** and **Production** as appropriate. Do not put secret values in HTML, query strings, source control, or `NEXT_PUBLIC_*` variables.

| Variable | Required | Purpose |
|---|---|---|
| `COMMERCE_MODE` | Yes in Vercel | `test` (default; test Stripe key, no Printful submissions) or `live` (live Stripe mode and paid-only fulfillment). |
| `STRIPE_SECRET_KEY` | Yes | Server-only Stripe secret key. `sk_test_...` for test, `sk_live_...` for live; the prefix must match `COMMERCE_MODE`. |
| `STRIPE_WEBHOOK_SECRET` | Yes | Signing secret for the matching Stripe mode and webhook endpoint below. |
| `DATABASE_URL` | Yes in Vercel | Environment-specific hosted PostgreSQL connection string for customers and paid orders. The app creates its tables/indexes on first use. |
| `DATABASE_SSL` | Optional | Set to `true` when the database provider requires verified TLS. |
| `PRINTFUL_API_TOKEN` | Live only | Printful private API token with access to the target store. Not used in test mode. |
| `PRINTFUL_STORE_ID` | Live only | Numeric Printful store ID used in the `X-PF-Store-Id` header. |
| `PRINTFUL_VARIANTS_JSON` | Yes for checkout | JSON map of available sizes to real Printful **sync variant IDs**, e.g. `{"S":123456789,"M":123456790}`. Only `S`, `M`, `L`, `XL`, and `2XL` are supported. |
| `APP_BASE_URL` | Yes in Vercel | Canonical storefront origin, e.g. `https://shop.example.com`; must be HTTPS in production. |
| `ADMIN_API_TOKEN` | Yes for CRM | Long random bearer token protecting `/api/admin` and the CRM screen. Keep it private. |
| `PRODUCT_PRICE_CENTS` | Optional | Server-side tee price in USD cents; defaults to `4800`. |
| `SHIPPING_PRICE_CENTS` | Optional | US shipping in USD cents; defaults to `695`. |
| `FREE_SHIPPING_THRESHOLD_CENTS` | Optional | Free-shipping threshold in USD cents; defaults to `12000`. |
| `EMAIL_API_URL` | Optional | HTTPS endpoint for a provider-compatible outbound email gateway. |
| `EMAIL_API_KEY` | Optional | Bearer key for the outbound email gateway; server-side only. |
| `EMAIL_FROM` | Optional | Verified sender address/name passed to the email gateway. |
| `CONSENT_VERIFICATION_SECRET` | Required for marketing opt-ins | Separate random secret (at least 32 characters) used to sign one-time, 24-hour email confirmation links. |
| `UNSUBSCRIBE_SECRET` | Required to send announcements | Separate random secret used to sign individual unsubscribe links. |

`PRINTFUL_VARIANTS_JSON` must contain the actual size-to-sync-variant IDs from your Printful product. The example `{}` is intentionally empty. Test checkout requires the size map and Stripe test credentials; live checkout additionally requires live Stripe, Printful, database, and URL configuration. Never use product IDs or invented/example IDs in this mapping.

## Stripe webhook

After deploying, create a Stripe webhook endpoint at:

`https://YOUR_PRODUCTION_DOMAIN/api/webhooks/stripe`

Subscribe to:

- `checkout.session.completed`
- `checkout.session.async_payment_succeeded`

Copy the endpoint's `whsec_...` signing secret into `STRIPE_WEBHOOK_SECRET`. The function verifies Stripe's signature against the raw request body and requires the event and Checkout Session `livemode` flags to match `COMMERCE_MODE`. It records an order only when the verified Checkout Session has `payment_status: "paid"`. Test-mode paid orders are recorded as `test_mode_skipped`; they never call Printful. Only a paid live-mode order, received by the live webhook with `COMMERCE_MODE=live`, can reach the Printful handoff. The success page is informational and never authorizes fulfillment. Paid orders that lack valid shipping/product data or encounter an ambiguous Printful handoff remain visible in CRM as `needs_attention`; reconcile them against Printful before any manual retry.

## Printful fulfillment

Link the correct Printful store, create/sync the black tee variants, and copy each size's numeric sync variant ID into `PRINTFUL_VARIANTS_JSON`. In live mode, the webhook creates the order through Printful's official `POST https://api.printful.com/orders` endpoint and sets `confirm: true` only after Stripe confirms a live payment. `createPrintfulOrder` also refuses to run unless `COMMERCE_MODE=live`. Failed/ambiguous submissions are not blindly retried, to avoid duplicate production orders.

## Customer CRM and email

Open `/admin.html` and enter `ADMIN_API_TOKEN` when prompted. The token stays in the current browser tab only; the API compares it server-side. The CRM lists customer name, email, phone, shipping address, consent state, paid order totals, and fulfillment status. Admin access is bearer-token protected; use a strong unique token and restrict it to trusted operators.

Newsletter and checkout marketing opt-ins are optional and separate from receipts/order updates. A checked box only requests a verification email; it does not subscribe the address. The owner must use the explicit confirmation button at `/verify.html` within 24 hours. Links are HMAC-signed and single-use; an unsubscribe invalidates outstanding confirmation links. Paid Stripe webhook replays never set marketing consent. When the email gateway or its confirmation secret is missing, no subscription is recorded and the UI/API reports the setup requirement.

On startup, the CRM also revokes existing consent rows whose source is the old direct-opt-in flow (`newsletter_signup` or `stripe_checkout`). Newly confirmed rows use distinct `*_verified` consent sources and are retained.

The gateway must accept the following single-recipient verification message and include its `verificationUrl` as a clickable link. This request is distinct from announcement campaigns:

```json
{
  "from": "Genius Retard <drops@example.com>",
  "recipients": [
    {
      "email": "subscriber@example.com",
      "name": "Optional name",
      "verificationUrl": "https://shop.example.com/verify.html?token=..."
    }
  ],
  "subject": "Confirm your Genius Retard drop list subscription",
  "text": "Confirm your email address to receive Genius Retard drop announcements..."
}
```

Only after the confirmation endpoint consumes the valid token is the address included in announcement recipients. Configure `CONSENT_VERIFICATION_SECRET` independently from `UNSUBSCRIBE_SECRET`; neither value is sent to the email gateway. The gateway also supports announcement email requests with this shape:

```json
{
  "from": "Genius Retard <drops@example.com>",
  "recipients": [
    {
      "email": "subscriber@example.com",
      "unsubscribeUrl": "https://shop.example.com/unsubscribe.html?email=..."
    }
  ],
  "subject": "Broadcast 002",
  "text": "The next drop is live."
}
```

The gateway must deliver privately to each recipient (do not expose the recipient list in a shared To/CC header), include each recipient's `unsubscribeUrl`, and return a 2xx response only after accepting the campaign. The app makes no claim that email delivery is configured until these environment variables point to a real gateway. Unsubscribe links use an HMAC token; the confirmation action updates consent in the database.

## Artwork source files

The PNG print files and customer-facing mockup are included under `assets/`. The gallery shows the mockup separately from the print-source files, and front/back controls preview each print file. The mockup is not an uploadable print design. Confirm Printful’s product-specific image/placement requirements before publishing; the included artwork dimensions do not by themselves guarantee a correct print result.

## Brand story and launch review

The slogan is a prompt to choose what deserves limited attention—not a statistic, diagnosis, or demand for more screen time. The tee represents pausing the feed long enough to ask who wrote a rule, who benefits, who bears its costs, and what evidence supports changing it. The campaign is nonpartisan and nonviolent: encourage source-checking and lawful civic participation, never threats, harassment, or harm. Do not frame an unverified allegation as corruption.

The supplied back artwork contains firearm imagery and a portrait-like figure. Treat rights and platform review as a **launch gate**: verify the source and written rights for the illustration, any likeness, and any recognizable visual references before selling or promoting it. If any clearance is uncertain, replace it with original nonviolent art (for example, an ornate open rulebook, a broken gilded frame, or a question-mark motif). Do not imply affiliation with a game, public figure, organization, or political cause. The brand name itself contains an ableist slur; consider its accessibility, reputation, and advertising-platform risks before a paid campaign. This storefront retains the supplied brand name and does not resolve that risk.

For an evidence-led, timely content example, official Federal Register records show that the FTC published a February 12, 2026 final rule revising the Negative Option Rule after federal court decisions, then published a March 13, 2026 request for comment on possible amendments. The published comment deadline was April 13, 2026; the comment window is closed. This is a case study in tracking a rule's status, not legal advice or a claim that the 2024 amendments remain in force. Recheck the latest Federal Register and eCFR text before publishing any current legal claim:

- [FTC rule revision, February 12, 2026](https://www.federalregister.gov/documents/2026/02/12/2026-02866/revision-of-the-negative-option-rule-withdrawal-of-the-cars-rule-removal-of-the-non-compete-rule-to)
- [FTC request for comment and deadline, March 13, 2026](https://www.federalregister.gov/documents/2026/03/13/2026-04952/rule-concerning-the-use-of-prenotification-negative-option-plans)

## Static assets and security headers

The storefront no longer loads Tailwind or fonts from a runtime CDN. Tailwind is pinned as a build-time development dependency; regenerate the committed static stylesheet with `npm run build:css` after changing templates or utility classes. Each deployed page loads that same-origin stylesheet plus its page-specific CSS and external JavaScript. `vercel.json` sets a same-origin Content Security Policy and additional browser security headers. The ignored legacy HTML reference file is excluded by `.vercelignore` and is not part of the deployed storefront.
