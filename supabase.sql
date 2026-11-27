-- Supabase SQL Editor-да орындаңыз
create table if not exists books (
  id bigint generated always as identity primary key,
  title text not null,
  author text not null,
  category text not null,
  price integer not null default 0,
  year integer,
  pages integer,
  publisher text,
  lang text default 'Қазақша',
  description text,
  hue integer default 210,
  image_url text,
  rating integer default 5,
  created_at timestamptz default now()
);

alter table books enable row level security;
-- Барлығы оқи алады
create policy "books_read" on books for select using (true);
-- Демо: anon кілтімен қосу/өшіру (өндірісте тек аутентификацияланған әкімшіге шектеңіз)
create policy "books_write" on books for insert with check (true);
create policy "books_delete" on books for delete using (true);

-- Storage: "covers" деп аталатын public bucket жасаңыз (Storage → New bucket → Public)
