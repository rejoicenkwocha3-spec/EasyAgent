# EasyAgent: setup & Hostinger deployment

## 1. Supabase (once)
1. Open the Supabase SQL editor for your project and run `supabase/migrations/0001_init.sql` (tables, RLS policies, signup trigger, `consume_credits`).
2. Auth > URL configuration: set Site URL to your domain and add `https://YOUR-DOMAIN/auth/callback` to Redirect URLs.
3. Copy the **service_role** key (Settings > API). It is server-only.

## 2. Environment variables
See `.env.example`. Required: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `GEMINI_API_KEY`, `STRIPE_WEBHOOK_SECRET`, `NEXT_PUBLIC_SITE_URL`.
Optional: `GEMINI_MODEL`, `ADMIN_EMAILS`, `CRON_SECRET`, `NEXT_PUBLIC_STRIPE_LINK_*` (defaults to the three test links in `lib/site.ts`).

## 3. Hostinger (Node.js web app: Business / Cloud plans, or a VPS)
1. hPanel > Websites > Add website > **Node.js Apps**, import the GitHub repo `rejoicenkwocha3-spec/EasyAgent`.
2. Framework: Next.js. Node 20+. Build command: `npm install && npm run build`. Start command: `npm start` (honours `$PORT`).
3. Add the environment variables from section 2 in hPanel, then deploy. `NEXT_PUBLIC_*` values are baked in at build time, so redeploy after changing them.
4. VPS alternative: `npm ci && npm run build && PORT=3000 npm start` behind nginx/pm2.

## 4. Payments (Stripe)
Plans: Starter $47, Growth $57, Pro $97 (Payment Links). The app appends `client_reference_id` (user id) to each link.
Create a Stripe webhook to `https://YOUR-DOMAIN/api/stripe/webhook` for `checkout.session.completed`, `invoice.paid`, `customer.subscription.deleted`, and put its signing secret in `STRIPE_WEBHOOK_SECRET`.
Plans activate only after the signed webhook arrives (a redirect alone grants nothing). Fallback: an admin in `ADMIN_EMAILS` can grant a plan at `/app/admin` after checking Stripe.

## 5. Scheduled routines
Add a Hostinger cron job (hourly): `curl -s -H "Authorization: Bearer $CRON_SECRET" https://YOUR-DOMAIN/api/cron/routines`

## Known limitations
- Integrations are request-only (no live OAuth connectors yet); approvals mark drafts ready but nothing is sent externally.
- Slack/SMS/phone/meetings/Chrome extension are marked "Soon" in the UI and are not built.
- No third-party compliance certifications are claimed.
