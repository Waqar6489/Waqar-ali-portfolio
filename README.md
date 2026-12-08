# Waqar Ali Portfolio 2.0

Next.js (App Router) + TypeScript + Tailwind + Supabase + GSAP. Docs: `docs/ARCHITECTURE.md`, `docs/DEPLOYMENT.md`, `docs/CONTENT-CHECKLIST.md`, `docs/TESTING.md`, `docs/MOTION.md`.
> The code was written without network access, so `npm install` and `next build` have not run yet. A syntax and
> logic pass (tsc syntax check, 21 executed unit/security tests, contrast measurements) was done; run the checks
> below on your machine first and fix anything they report.

## 1. Install
```bash
npm install
npm run typecheck && npm run lint && npm test
```
See `docs/TESTING.md` for the manual checklist and `docs/MOTION.md` for the animation system.
## 2. Supabase
1. Create a project at supabase.com. Copy the Project URL, anon key and service-role key.
2. Run the SQL files in `supabase/migrations/` **in order** (SQL editor, or `supabase db push` with the CLI):
   `0001_schema` -> `0002_rls` -> `0003_storage` -> `0004_seed` -> `0005_service_details`.
3. Run `supabase/tests/rls_checks.sql`: every line must print PASS.
4. Storage: the buckets are created by `0003`. In Dashboard > Storage confirm `certificates` is **private**.

## 3. First administrator (secure)
1. Authentication > Providers > Email: turn **off** "Allow new users to sign up".
2. Authentication > Users > Add user (strong unique password).
3. Run `supabase/seed/bootstrap_admin.sql` with that email. Only users in `admin_profiles` can use the dashboard.

## 4. Private admin route
Set `ADMIN_ROUTE_SEGMENT` in `.env.local` to a long random value (12-64 chars: a-z, 0-9, hyphen), e.g. generated with
`openssl rand -hex 12`. The dashboard lives at `/<that value>`; `/admin` does not exist. A hidden URL is NOT the
security: sign-in, the admin allowlist check in `requireAdmin()` and database RLS are.

## 5. Resend (contact emails)
1. Create a Resend account, verify your sending domain, create an API key.
2. Set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` (an address on the verified domain), `CONTACT_OWNER_EMAIL` (your inbox).
3. Optional: `SEND_VISITOR_CONFIRMATION=true` to email visitors a receipt.
4. Set `IP_HASH_SALT` (random string, used to hash IPs for rate limiting) and `CRON_SECRET` (random string).
How it behaves: the message is saved to Supabase first; if the email fails the message stays saved, is marked
`failed`, and is retried daily by the Vercel cron (`vercel.json`) or by the "Retry email notification" button in the dashboard.

## 6. Run
```bash
cp .env.example .env.local   # fill in values
npm run dev
```
## 7. Deploy (Vercel)
Import the GitHub repo, add every variable from `.env.example` (server-only ones WITHOUT the `NEXT_PUBLIC_` prefix),
deploy, then repeat the admin and contact-form checks on the production URL.
