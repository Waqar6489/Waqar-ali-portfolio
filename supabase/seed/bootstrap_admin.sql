-- Create the FIRST administrator securely.
-- 1. Supabase Dashboard > Authentication > Providers > Email: DISABLE "Allow new users to sign up".
-- 2. Dashboard > Authentication > Users > "Add user" (use a strong, unique password).
-- 3. Run this in the SQL editor with that user's email. Only users listed here are administrators.
insert into admin_profiles (user_id, email)
select id, email from auth.users where email = 'REPLACE-WITH-YOUR-ADMIN-EMAIL'
on conflict (user_id) do nothing;
