# Testing

## Automated (run locally: `npm test`)
Pure-logic and security tests using Node's built-in test runner (no extra framework).
- Admin route segment validation (rejects short, reserved and malformed values)
- Contact form schema (email, lengths, consent, honeypot, allowed project types)
- Rich text renderer safety (escaped text, dangerous links dropped, unknown nodes dropped, foreign images dropped, unique heading ids)
- Upload type detection by magic bytes (disguised executables, HTML, SVG, GIF rejected)
- Tiptap plain-text conversion

Before every release also run: `npm run typecheck`, `npm run lint`, `npm run build`.

## Manual checklist (needs a browser and your Supabase project)
Tick each box on the deployed preview URL.

### Public site
- [ ] Every route loads: /, /about, /services, /projects, /case-studies, /blog, /contact, /privacy-policy, /terms-of-service
- [ ] A made-up URL shows the 404 page with navbar and footer
- [ ] Draft project/post URLs return 404 (create a draft, copy its slug, open it logged out)
- [ ] Navbar: sticky, border appears on scroll, active link highlighted
- [ ] Mobile menu: opens, Escape closes it and returns focus to the button, link click closes it, page does not scroll behind it
- [ ] Projects search and category filter; empty search result message
- [ ] Blog: category filter, table of contents links jump to headings, share links open
- [ ] FAQ: opens/closes with mouse and keyboard (Tab, Enter/Space, arrow keys, Home/End)
- [ ] Testimonials section is absent until a testimonial is approved AND published
- [ ] Certificates open in the detail dialog; Escape closes it

### Contact form
- [ ] Empty submit shows field errors; keyboard focus order is sensible
- [ ] Valid submit shows the reference and the message appears in the dashboard
- [ ] Owner email arrives; replying goes to the visitor
- [ ] With a wrong RESEND_API_KEY the message is still saved and shows "failed"; the Retry button works after fixing the key
- [ ] 6th submission within an hour is refused (rate limit)
- [ ] Filling the hidden "Website" field (dev tools) saves nothing

### Admin
- [ ] /admin and /cms return 404; the private segment shows the login page
- [ ] Wrong password: generic error. A Supabase user NOT in admin_profiles is refused
- [ ] Logged out, every dashboard URL redirects to login
- [ ] CRUD works for FAQs, services, certificates, testimonials, projects, case studies, blog posts
- [ ] Upload a renamed .exe as an image: rejected. Upload a >5 MB image: rejected
- [ ] Deleting a record removes its files from Storage
- [ ] Editor: every toolbar button, image upload with alt/caption, content blocks, move block up/down, undo/redo
- [ ] Publish, unpublish and preview for blog posts and case studies

### Security (Supabase)
- [ ] `supabase/tests/rls_checks.sql` prints PASS for every check
- [ ] Storage > `certificates` bucket is private; its public URL pattern returns an error
- [ ] `SUPABASE_SERVICE_ROLE_KEY` does not appear in the browser (search the built JS in dev tools > Sources)

### Accessibility and motion
- [ ] Keyboard-only run through the homepage; focus ring always visible
- [ ] Screen reader spot check: headings order, form labels, FAQ expanded state
- [ ] OS "reduce motion" ON: no animation, all content visible immediately
- [ ] Lighthouse (mobile): record Performance, Accessibility, SEO scores and fix anything under 90
- [ ] View source of /sitemap.xml and /robots.txt; drafts and the admin URL are not listed

## Colour contrast (measured)
Computed WCAG ratios for the colours in use. Normal text needs 4.5:1, large text and UI borders 3:1.
- Body muted text #5B6A77 on white 5.57, on #F4F5F7 5.10
- Small orange text/links #B45309 on white 5.02, on #F4F5F7 4.60
- Brand orange #FE9237 on navy 5.30; navy text on orange buttons 6.61; gold on navy 6.87; white on navy 11.86
- Form field borders navy at 60% on white 3.69
Brand orange #FE9237 on white is only 2.24, so it is used for fills and decoration, never for text on light backgrounds.
