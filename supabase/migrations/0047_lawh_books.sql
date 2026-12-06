-- لوح v92: ملفات الكتب (PDF) في السحابة، لكل معلم مجلده الخاص: lawh-books/<user_id>/<book_id>.pdf
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('lawh-books', 'lawh-books', false, 52428800, array['application/pdf'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "lawh_books_select" on storage.objects;
drop policy if exists "lawh_books_insert" on storage.objects;
drop policy if exists "lawh_books_update" on storage.objects;
drop policy if exists "lawh_books_delete" on storage.objects;

create policy "lawh_books_select" on storage.objects for select to authenticated
  using (bucket_id = 'lawh-books' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "lawh_books_insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'lawh-books' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "lawh_books_update" on storage.objects for update to authenticated
  using (bucket_id = 'lawh-books' and (storage.foldername(name))[1] = auth.uid()::text)
  with check (bucket_id = 'lawh-books' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "lawh_books_delete" on storage.objects for delete to authenticated
  using (bucket_id = 'lawh-books' and (storage.foldername(name))[1] = auth.uid()::text);
