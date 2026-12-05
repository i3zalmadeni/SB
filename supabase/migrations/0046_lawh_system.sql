-- 0046 · نظام «لوح» (إدارة الصف والسبورة الذكية) على قاعدة النواة الرقمية.
-- يدخل المعلم بحساب النواة نفسه، ويجلب فصوله وطلابه حسب إسناد التدريس،
-- وتُحفظ بيانات لوح لكل معلم في public.lawh_docs (مستند لكل مفتاح، مطابق لتخزين لوح المحلي).

-- 1) تسجيل النظام
insert into public.systems (code, name_ar, status, description, scopes)
values ('lawh', 'لوح', 'connected', 'إدارة الصف والسبورة الذكية للمعلم: الحضور والسلوك والواجبات والدرجات', array['school:read','identity:verify'])
on conflict (code) do nothing;

-- 2) مستندات لوح: كل معلم يملك مستنداته فقط
create table if not exists public.lawh_docs (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  key text not null,
  data jsonb not null,
  device text,
  updated_at timestamptz not null default now(),
  primary key (user_id, key)
);
create index if not exists lawh_docs_user_updated on public.lawh_docs (user_id, updated_at);

create or replace function public.lawh_docs_touch() returns trigger language plpgsql set search_path = '' as $$
begin new.user_id := auth.uid(); new.updated_at := now(); return new; end $$;
drop trigger if exists t_lawh_docs_touch on public.lawh_docs;
create trigger t_lawh_docs_touch before insert or update on public.lawh_docs for each row execute function public.lawh_docs_touch();

alter table public.lawh_docs enable row level security;
drop policy if exists lawh_docs_own on public.lawh_docs;
create policy lawh_docs_own on public.lawh_docs for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
revoke all on public.lawh_docs from anon;
grant select, insert, update, delete on public.lawh_docs to authenticated;

-- 3) فصول المعلم وطلابها حسب الإسناد في العام الحالي (لا تُعاد بيانات التواصل)
create or replace function public.lawh_my_classes()
returns table (section_id uuid, section text, grade_code text, grade text, subject_code text, subject text,
               student_id uuid, student_no text, full_name text)
language sql stable security definer set search_path = '' as $$
  select t.section_id, t.section, t.grade_code, g.name_ar, t.subject_code, t.subject,
         st.id, st.student_no, st.full_name
  from public.core_teaching_of() t
  left join public.grade_levels g on g.code = t.grade_code
  left join public.student_enrollments e on e.section_id = t.section_id and e.status = 'enrolled'
  left join public.students st on st.id = e.student_id
  order by t.grade_code, t.section, t.subject_code, st.full_name $$;
revoke all on function public.lawh_my_classes() from public, anon;
grant execute on function public.lawh_my_classes() to authenticated;

-- 4) هوية المعلم المختصرة لشاشة لوح
create or replace function public.lawh_me()
returns table (staff_id uuid, full_name text, job_title text)
language sql stable security definer set search_path = '' as $$
  select id, full_name, job_title from public.staff_members
  where user_id = auth.uid() and is_active limit 1 $$;
revoke all on function public.lawh_me() from public, anon;
grant execute on function public.lawh_me() to authenticated;
