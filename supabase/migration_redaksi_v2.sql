-- ============================================================
-- KOMEDIA — Migrasi 1-Klik Supabase (Lensa Warga & Peta Bandung)
-- Salin seluruh isi file ini dan jalankan di:
-- Supabase Dashboard > SQL Editor > New Query > Run
-- ============================================================

-- 1. Tabel kotak masuk privat Lensa Warga (editorial_pitches)
create table if not exists public.editorial_pitches (
  id uuid primary key default gen_random_uuid(),
  sender_name text not null check (char_length(trim(sender_name)) between 1 and 80),
  location text not null check (char_length(trim(location)) between 1 and 120),
  story_brief text not null check (char_length(trim(story_brief)) between 10 and 1000),
  status text not null default 'baru' check (status in ('baru', 'sedang_diriset', 'selesai')),
  created_at timestamptz not null default now()
);

create index if not exists idx_editorial_pitches_status_created
  on public.editorial_pitches (status, created_at desc);

-- Hak akses dasar (GRANT): publik hanya boleh INSERT; admin login boleh SELECT/UPDATE/DELETE
grant insert on public.editorial_pitches to anon, authenticated;
grant select, update, delete on public.editorial_pitches to authenticated;

alter table public.editorial_pitches enable row level security;

drop policy if exists "Publik kirim usulan editorial_pitches" on public.editorial_pitches;
drop policy if exists "Admin baca usulan editorial_pitches" on public.editorial_pitches;
drop policy if exists "Admin ubah status editorial_pitches" on public.editorial_pitches;
drop policy if exists "Admin hapus editorial_pitches" on public.editorial_pitches;

create policy "Publik kirim usulan editorial_pitches"
  on public.editorial_pitches
  for insert
  to anon, authenticated
  with check (
    char_length(trim(sender_name)) > 0
    and char_length(trim(location)) > 0
    and char_length(trim(story_brief)) >= 10
  );

create policy "Admin baca usulan editorial_pitches"
  on public.editorial_pitches
  for select
  to authenticated
  using (true);

create policy "Admin ubah status editorial_pitches"
  on public.editorial_pitches
  for update
  to authenticated
  using (true)
  with check (true);

create policy "Admin hapus editorial_pitches"
  on public.editorial_pitches
  for delete
  to authenticated
  using (true);

-- 2. Kolom lokasi liputan Bandung pada tabel articles (untuk pin peta otomatis)
alter table public.articles
  add column if not exists coverage_location text;
