-- 0002_rls.sql : Row Level Security. Default deny; explicit grants only.
do $$
declare t text;
begin
  foreach t in array array['admin_profiles','profiles','site_settings','media_assets','projects',
    'project_gallery','project_technologies','case_studies','blog_categories','blog_tags',
    'blog_posts','blog_post_tags','services','service_features','faqs','certificates',
    'testimonials','contact_messages']
  loop
    execute format('alter table %I enable row level security', t);
    -- Admin (allowlisted) can do everything on content tables
    if t <> 'admin_profiles' then
      execute format('create policy "admin all" on %I for all to authenticated
                      using (is_admin()) with check (is_admin())', t);
    end if;
  end loop;
end $$;

-- admin_profiles: an admin may read only their own row; writes happen via SQL/service role only
create policy "admin reads self" on admin_profiles for select to authenticated
  using (user_id = auth.uid());

-- Public read: published content only
create policy "public read profile" on profiles for select to anon, authenticated using (true);
create policy "public read settings" on site_settings for select to anon, authenticated
  using (key like 'public.%');
create policy "public read projects" on projects for select to anon, authenticated
  using (status = 'published');
create policy "public read project gallery" on project_gallery for select to anon, authenticated
  using (exists (select 1 from projects p where p.id = project_id and p.status = 'published'));
create policy "public read project tech" on project_technologies for select to anon, authenticated
  using (exists (select 1 from projects p where p.id = project_id and p.status = 'published'));
create policy "public read case studies" on case_studies for select to anon, authenticated
  using (status = 'published');
create policy "public read blog posts" on blog_posts for select to anon, authenticated
  using (status = 'published' and published_at <= now());
create policy "public read categories" on blog_categories for select to anon, authenticated using (true);
create policy "public read tags" on blog_tags for select to anon, authenticated using (true);
create policy "public read post tags" on blog_post_tags for select to anon, authenticated
  using (exists (select 1 from blog_posts b where b.id = post_id and b.status = 'published'));
create policy "public read services" on services for select to anon, authenticated
  using (status = 'published');
create policy "public read service features" on service_features for select to anon, authenticated
  using (exists (select 1 from services s where s.id = service_id and s.status = 'published'));
create policy "public read faqs" on faqs for select to anon, authenticated
  using (status = 'published');
create policy "public read certificates" on certificates for select to anon, authenticated
  using (status = 'published');
create policy "public read testimonials" on testimonials for select to anon, authenticated
  using (status = 'published' and approved);

-- contact_messages: NO public policies at all. Inserts go through a server route
-- using the service-role key after validation, rate limiting and honeypot checks.
-- media_assets: admin only (no public policy).
