-- Run in the Supabase SQL editor AFTER migrations 0001-0005. Everything rolls back.
-- Each check prints PASS or raises an exception named FAIL.
begin;
set local role anon;

do $$
declare n int;
begin
  select count(*) into n from projects where status <> 'published';
  if n <> 0 then raise exception 'FAIL: anon can read non-published projects (%)', n; end if;
  raise notice 'PASS: anon sees only published projects';

  select count(*) into n from certificates where status <> 'published';
  if n <> 0 then raise exception 'FAIL: anon can read draft certificates'; end if;
  raise notice 'PASS: anon sees only published certificates';

  select count(*) into n from testimonials where not (approved and status = 'published');
  if n <> 0 then raise exception 'FAIL: anon can read unapproved testimonials'; end if;
  raise notice 'PASS: anon sees only approved testimonials';

  select count(*) into n from contact_messages;
  if n <> 0 then raise exception 'FAIL: anon can read contact messages'; end if;
  raise notice 'PASS: anon cannot read contact messages';

  select count(*) into n from admin_profiles;
  if n <> 0 then raise exception 'FAIL: anon can read admin_profiles'; end if;
  raise notice 'PASS: anon cannot read admin_profiles';

  update projects set title = 'hacked';
  get diagnostics n = row_count;
  if n <> 0 then raise exception 'FAIL: anon updated % projects', n; end if;
  raise notice 'PASS: anon cannot update projects';

  begin
    insert into contact_messages (reference, full_name, email, project_type, message, privacy_consent)
    values ('TEST-0', 'Test', 'a@b.co', 'Other', 'direct insert attempt', true);
    raise exception 'FAIL: anon inserted a contact message directly';
  exception when insufficient_privilege then
    raise notice 'PASS: anon cannot insert contact messages directly';
  end;

  begin
    insert into faqs (question, answer) values ('x', 'y');
    raise exception 'FAIL: anon inserted a FAQ';
  exception when insufficient_privilege then
    raise notice 'PASS: anon cannot insert content';
  end;
end $$;

rollback;
-- Manual storage checks (Dashboard > Storage): the `certificates` bucket must show as PRIVATE; direct public URLs must 400/404.
