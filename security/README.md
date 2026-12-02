# Security deployment checklist

The browser bundle uses a Supabase publishable key. That key is visible by design; it is safe only when database grants and Row Level Security (RLS) enforce the rules below. Never place a Supabase secret/service-role key in `VITE_*` variables or frontend code.

## Supabase project checks

Run [`supabase-audit.sql`](./supabase-audit.sql) in the Supabase SQL Editor using an owner account. It is read-only. Verify that:

- RLS is enabled on every table exposed through the Data API, especially `registrations` and `contact_messages`.
- Anonymous users cannot select, update, or delete registration or contact-message rows. Public forms should have only the minimum insert access they need.
- Authenticated write policies for content and administrative data require a trusted administrator claim in `auth.jwt()->'app_metadata'`; do not authorize with user-editable `user_metadata` or a client-only route check.
- Registration policies validate event eligibility, duplicate USNs, team size, fee/status fields, and payment state in PostgreSQL or a trusted Edge Function. Browser validation and `checkClientRateLimit` are only UX controls and can be bypassed.
- `get_registration_count` returns only an aggregate, has a fixed safe `search_path` if it is `SECURITY DEFINER`, and is executable only by roles that need it.
- Public Storage access is limited to intentionally public assets; uploads and deletes require an administrator policy.

Use Supabase Auth project settings to enable email verification, leaked-password protection, MFA for admins, and the strictest practical auth rate limits/CAPTCHA. These project settings cannot be changed from this static frontend repository.

## Hosting checks

- Deploy through Vercel to apply `vercel.json` response headers. `public/_headers` is for hosts such as Cloudflare Pages. The repository also contains a GitHub Pages workflow; GitHub Pages does not apply arbitrary response headers, so the meta CSP is only defense-in-depth there and cannot replace HTTP security headers.
- Keep all deployment variables containing `service_role`, `sb_secret_`, database passwords, signing keys, and third-party secrets out of `VITE_*` variables.
- Confirm the deployed response includes CSP, HSTS, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, and `Permissions-Policy` after deployment.
