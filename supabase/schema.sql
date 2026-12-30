-- ============================================================
-- KOMEDIA (Komunikasi Media) - Supabase Database Schema & RLS
-- Jalankan seluruh skrip ini di: Supabase Dashboard > SQL Editor
-- ============================================================

-- 1. Pastikan ekstensi UUID tersedia
create extension if not exists "pgcrypto";

-- 2. Tabel: articles
create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  category text not null check (
    category in (
      'society-culture',
      'environment-public-spaces',
      'lifestyle',
      'human-interest'
    )
  ),
  summary text not null,
  content text not null,
  video_url text,
  image_url text,
  reporter text not null,
  editor text not null,
  visual_credit text not null,
  discussion_prompt text,
  editorial_quote text,
  poll_question text,
  poll_options jsonb,
  is_headline boolean not null default false,
  status text not null default 'draft' check (
    status in ('draft', 'published', 'archived')
  ),
  created_at timestamptz not null default now()
);

create index if not exists idx_articles_slug on public.articles (slug);
create index if not exists idx_articles_status_created on public.articles (status, created_at desc);
create index if not exists idx_articles_category on public.articles (category);

-- 3. Tabel: comments (Fitur Ruang Tafsir)
create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  article_id uuid not null references public.articles(id) on delete cascade,
  reader_name text not null check (char_length(trim(reader_name)) between 1 and 100),
  comment_text text not null check (char_length(trim(comment_text)) between 1 and 2000),
  created_at timestamptz not null default now()
);

create index if not exists idx_comments_article_created on public.comments (article_id, created_at desc);

-- ============================================================
-- 4. Aktifkan Row Level Security (RLS)
-- ============================================================
alter table public.articles enable row level security;
alter table public.comments enable row level security;

-- Bersihkan policy lama jika skrip dijalankan ulang
drop policy if exists "Publik baca artikel published" on public.articles;
drop policy if exists "Admin kelola semua artikel" on public.articles;
drop policy if exists "Admin baca semua artikel" on public.articles;
drop policy if exists "Admin tambah artikel" on public.articles;
drop policy if exists "Admin edit artikel" on public.articles;
drop policy if exists "Admin hapus artikel" on public.articles;

drop policy if exists "Publik baca komentar Ruang Tafsir" on public.comments;
drop policy if exists "Publik kirim komentar Ruang Tafsir" on public.comments;
drop policy if exists "Admin kelola komentar Ruang Tafsir" on public.comments;
drop policy if exists "Admin hapus komentar Ruang Tafsir" on public.comments;

-- Policy tabel articles:
-- A. Publik (anon & authenticated) boleh membaca artikel yang berstatus 'published'
create policy "Publik baca artikel published"
  on public.articles
  for select
  to anon, authenticated
  using (status = 'published');

-- B. User yang sudah login (admin) boleh membaca semua artikel (termasuk draft & archived)
create policy "Admin baca semua artikel"
  on public.articles
  for select
  to authenticated
  using (true);

-- C. User yang sudah login (admin) boleh menambah artikel
create policy "Admin tambah artikel"
  on public.articles
  for insert
  to authenticated
  with check (true);

-- D. User yang sudah login (admin) boleh mengedit artikel
create policy "Admin edit artikel"
  on public.articles
  for update
  to authenticated
  using (true)
  with check (true);

-- E. User yang sudah login (admin) boleh menghapus artikel
create policy "Admin hapus artikel"
  on public.articles
  for delete
  to authenticated
  using (true);

-- Policy tabel comments (Ruang Tafsir):
-- A. Publik (anon & authenticated) boleh membaca komentar dari artikel yang berstatus 'published'
create policy "Publik baca komentar Ruang Tafsir"
  on public.comments
  for select
  to anon, authenticated
  using (
    exists (
      select 1
      from public.articles a
      where a.id = comments.article_id
        and a.status = 'published'
    )
  );

-- B. Publik (anon & authenticated) boleh mengirim komentar pada artikel yang berstatus 'published'
create policy "Publik kirim komentar Ruang Tafsir"
  on public.comments
  for insert
  to anon, authenticated
  with check (
    char_length(trim(reader_name)) > 0
    and char_length(trim(comment_text)) > 0
    and exists (
      select 1
      from public.articles a
      where a.id = comments.article_id
        and a.status = 'published'
    )
  );

-- C. User yang sudah login (admin) boleh menghapus/moderasi komentar
create policy "Admin hapus komentar Ruang Tafsir"
  on public.comments
  for delete
  to authenticated
  using (true);

-- ============================================================
-- 5. Storage Bucket: media-portal + RLS Policy
-- ============================================================
insert into storage.buckets (id, name, public)
values ('media-portal', 'media-portal', true)
on conflict (id) do update set public = true;

-- Bersihkan storage policy lama jika dijalankan ulang
drop policy if exists "Publik lihat file media-portal" on storage.objects;
drop policy if exists "Admin upload file media-portal" on storage.objects;
drop policy if exists "Admin update file media-portal" on storage.objects;
drop policy if exists "Admin hapus file media-portal" on storage.objects;

-- A. Publik bisa melihat/mengakses foto di bucket media-portal
create policy "Publik lihat file media-portal"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'media-portal');

-- B. User yang sudah login (admin) bisa upload foto ke bucket media-portal
create policy "Admin upload file media-portal"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'media-portal');

-- C. User yang sudah login (admin) bisa update/replace file di bucket media-portal
create policy "Admin update file media-portal"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'media-portal')
  with check (bucket_id = 'media-portal');

-- D. User yang sudah login (admin) bisa menghapus file di bucket media-portal
create policy "Admin hapus file media-portal"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'media-portal');

-- ============================================================
-- Migrasi tabel existing (jika tabel articles sudah dibuat sebelumnya):
-- alter table public.articles
--   add column if not exists editorial_quote text,
--   add column if not exists poll_question text,
--   add column if not exists poll_options jsonb;
--
-- SELESAI! Verifikasi cepat (opsional):
-- select * from public.articles limit 5;
-- select * from public.comments limit 5;
-- select * from storage.buckets where id = 'media-portal';
-- ============================================================
