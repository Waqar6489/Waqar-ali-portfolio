# Architecture (Phase 02)

## Request flow
Browser -> Next.js (Server Components by default) -> Supabase (anon key, RLS) for public reads.
Mutations: Server Actions / Route Handlers -> verify session -> verify admin allowlist -> write.
Contact form: Route Handler -> Zod -> honeypot -> rate limit -> insert (service role) -> Resend -> update notify status.

## Admin security (defence in depth)
1. Hidden segment from ADMIN_ROUTE_SEGMENT (obscurity only, never trusted).
2. middleware.ts: refresh Supabase session; unauthenticated -> login. Matches the segment read from validated env.
3. Every Server Action / route calls requireAdmin(): getUser() (not getSession) + lookup in admin_profiles.
4. RLS policy `is_admin()` on every table and on storage writes, so a bug in app code still cannot leak or modify data.
5. No signup UI. First admin: create user in Supabase Auth dashboard, then insert their id into admin_profiles via SQL editor.
6. Service-role key lives only in server modules (`import 'server-only'`).

## Contact reliability
Row is saved first with owner_notify='pending'. Email result updates owner_notify to sent/failed with notify_error.
A failed row is never lost; admin dashboard shows a "retry email" action, and a Vercel cron can retry rows where owner_notify <> 'sent'.

## Storage decisions
Public buckets: project, blog, case-study, testimonial and profile images. Private bucket: certificates (may include personal data), served by signed URLs only for published rows.

## Content model notes
- Tiptap JSON stored in jsonb; rendered server-side through an allowlist renderer (never raw HTML).
- Projects and case studies are separate; case_studies.project_id links them, so content is not duplicated.
- Verified-only fields (outcomes/results) are nullable; UI hides empty sections.

## Pending decisions (need you)
Public email, availability toggle, real logo/favicon files, redacted certificates, project screenshots.
