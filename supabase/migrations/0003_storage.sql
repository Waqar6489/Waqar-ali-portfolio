-- 0003_storage.sql : buckets with size/MIME limits and admin-only writes
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
  ('portfolio-projects', 'portfolio-projects', true,  5242880, array['image/jpeg','image/png','image/webp']),
  ('blog-images',        'blog-images',        true,  5242880, array['image/jpeg','image/png','image/webp']),
  ('case-study-images',  'case-study-images',  true,  5242880, array['image/jpeg','image/png','image/webp']),
  ('testimonials',       'testimonials',       true,  2097152, array['image/jpeg','image/png','image/webp']),
  ('profile-media',      'profile-media',      true,  5242880, array['image/jpeg','image/png','image/webp','image/svg+xml']),
  -- private: certificates may contain personal data; served through short-lived signed URLs
  ('certificates',       'certificates',       false, 10485760, array['image/jpeg','image/png','image/webp','application/pdf'])
on conflict (id) do update set public = excluded.public,
  file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

-- Public buckets are readable by URL. Writes/updates/deletes: admin only.
create policy "admin write assets" on storage.objects for all to authenticated
  using (is_admin() and bucket_id in ('portfolio-projects','blog-images','case-study-images',
                                      'testimonials','profile-media','certificates'))
  with check (is_admin() and bucket_id in ('portfolio-projects','blog-images','case-study-images',
                                           'testimonials','profile-media','certificates'));
-- No anon policy on storage.objects => certificates bucket stays private;
-- the server creates signed URLs only for rows where certificates.status = 'published'.
