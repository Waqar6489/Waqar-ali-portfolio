# Deployment guide (Phase 10)

Use Node.js 22 LTS. Do the steps in order and tick them off.

## A. Check the code locally first
```bash
npm install
npm run typecheck
npm run lint
npm test
npm run build
```
Fix anything that fails before deploying. (The code was written without network access, so this is the first real compile.)

## B. Supabase (production project)
1. supabase.com > New project. Save the database password somewhere safe.
2. Project Settings > API: copy the Project URL, `anon` key and `service_role` key. The service-role key is a secret: never put it in a `NEXT_PUBLIC_` variable and never commit it.
3. SQL Editor: run these files in order: `0001_schema.sql`, `0002_rls.sql`, `0003_storage.sql`, `0004_seed.sql`, `0005_service_details.sql`.
4. Run `supabase/tests/rls_checks.sql`. Every line must print PASS. If one prints FAIL, stop and fix it before going further.
5. Storage: confirm the six buckets exist and `certificates` is **private**.
6. Authentication > Providers > Email: turn **off** "Allow new users to sign up".
7. Authentication > Users > Add user: your admin email and a strong unique password.
8. SQL Editor: run `supabase/seed/bootstrap_admin.sql` with that email (edit the placeholder first).
9. Authentication > URL Configuration: set Site URL to your production URL.

## C. Resend
1. resend.com: add and verify your domain (add the DNS records they show).
2. Create an API key. Choose a from-address on that domain.
3. Until the domain is verified, Resend only lets you test with limited sender addresses; the contact form will mark emails "failed" and keep the messages.

## D. Vercel
1. Push the repo to GitHub (the `.gitignore` already excludes `.env` files).
2. vercel.com > Add New > Project > import the repo. Framework: Next.js (auto-detected).
3. Settings > Environment Variables. Add all of these for Production (and Preview if you want previews to work):

| Variable | Value | Visible to browser? |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | your final URL, e.g. https://yourdomain.com | yes |
| `NEXT_PUBLIC_SUPABASE_URL` | Project URL | yes |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | anon key | yes (safe, protected by RLS) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | public email shown on the site | yes |
| `SUPABASE_SERVICE_ROLE_KEY` | service_role key | **NO** |
| `ADMIN_ROUTE_SEGMENT` | a long random value: `openssl rand -hex 12` | **NO** |
| `RESEND_API_KEY` | Resend key | **NO** |
| `CONTACT_OWNER_EMAIL` | the inbox that receives enquiries | **NO** |
| `CONTACT_FROM_EMAIL` | e.g. `Waqar Ali <no-reply@yourdomain.com>` | **NO** |
| `SEND_VISITOR_CONFIRMATION` | `true` or `false` | **NO** |
| `IP_HASH_SALT` | long random string | **NO** |
| `CRON_SECRET` | long random string (Vercel sends it to the cron route) | **NO** |

4. Deploy. Your dashboard is at `https://<your-domain>/<ADMIN_ROUTE_SEGMENT>`. Bookmark it; do not share it.
5. Custom domain: Settings > Domains. After it works, make sure `NEXT_PUBLIC_SITE_URL` matches it exactly and redeploy (canonical URLs and the sitemap use it).

## E. After the first deploy
1. Work through `docs/TESTING.md` on the live URL, especially: contact form end-to-end, admin login, RLS check, certificates bucket private.
2. Sign in to the dashboard, Settings: set the public email, check links, decide on the "Available" switch.
3. Review and edit the seeded FAQs, services and project text. Publish only what is accurate.
4. Upload real content (see `docs/CONTENT-CHECKLIST.md`).
5. Google Search Console: add the site, submit `/sitemap.xml`.
6. Run Lighthouse (mobile) on /, /projects and a blog post; fix anything under 90.

## F. Ongoing safety
- Rotate the service-role key and `RESEND_API_KEY` if they are ever exposed.
- If you change `ADMIN_ROUTE_SEGMENT`, the old dashboard URL stops working immediately.
- Keep dependencies updated (`npm outdated`) and review the privacy policy whenever you add analytics or new services.
