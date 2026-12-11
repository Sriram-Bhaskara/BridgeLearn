create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  name text not null default '',
  role text not null default 'student' check (role in ('student', 'teacher')),
  board text not null default 'CBSE' check (board in ('CBSE', 'ICSE')),
  cls int not null default 11 check (cls between 1 and 12),
  school text default '',
  class_code text default '',
  avatar text default '🧑‍🎓',
  created_at timestamptz not null default now()
);

create table if not exists public.attempts (
  id text primary key,
  student_id uuid not null references public.profiles(id) on delete cascade,
  journey_id text,
  chapter_id text,
  stage text not null default 'q',
  answer text default '',
  working text default '',
  cause text,
  source text default 'rules',
  correct boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.bridge_progress (
  student_id uuid not null references public.profiles(id) on delete cascade,
  chapter_id text not null,
  status text not null,
  updated_at timestamptz not null default now(),
  unique (student_id, chapter_id)
);

create table if not exists public.teacher_notes (
  id text primary key,
  class_code text not null default '',
  student_id uuid references public.profiles(id) on delete cascade,
  student_name text,
  chapter_id text,
  text text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.teacher_keys (
  key text primary key,
  school text default '',
  uses_left int not null default 10 check (uses_left >= 0),
  created_at timestamptz not null default now()
);

create table if not exists public.classes (
  code text primary key check (code ~ '^[A-Z0-9-]{3,16}$'),
  teacher_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now()
);

create index if not exists profiles_class_code_idx on public.profiles (upper(class_code));
create index if not exists attempts_student_idx on public.attempts (student_id);
create index if not exists notes_class_idx on public.teacher_notes (upper(class_code));

create or replace function public.my_teacher_class()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select c.code from public.classes c
  join public.profiles p on p.id = c.teacher_id and p.role = 'teacher'
  where c.teacher_id = auth.uid()
  limit 1
$$;

create or replace function public.is_my_student(sid uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles s
    where s.id = sid
      and s.role = 'student'
      and upper(s.class_code) = public.my_teacher_class()
      and coalesce(s.class_code, '') <> ''
  )
$$;

alter table public.profiles enable row level security;
alter table public.attempts enable row level security;
alter table public.bridge_progress enable row level security;
alter table public.teacher_notes enable row level security;
alter table public.teacher_keys enable row level security;
alter table public.classes enable row level security;

drop policy if exists classes_teacher_read on public.classes;
create policy classes_teacher_read on public.classes
  for select using (teacher_id = auth.uid());

create or replace function public.protect_profile()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if coalesce(auth.jwt() ->> 'role', '') <> 'authenticated' then
    return new;
  end if;
  if tg_op = 'INSERT' then
    new.role := 'student';
  else
    new.role := old.role;
    new.id := old.id;
    if old.role = 'teacher' then
      new.class_code := old.class_code;
    end if;
  end if;
  new.class_code := upper(coalesce(new.class_code, ''));
  return new;
end;
$$;

drop trigger if exists protect_profile on public.profiles;
create trigger protect_profile
  before insert or update on public.profiles
  for each row execute function public.protect_profile();

drop policy if exists profiles_self on public.profiles;
create policy profiles_self on public.profiles
  for all using (id = auth.uid()) with check (id = auth.uid());

drop policy if exists profiles_teacher_read on public.profiles;
create policy profiles_teacher_read on public.profiles
  for select using (public.is_my_student(id));

drop policy if exists attempts_self on public.attempts;
create policy attempts_self on public.attempts
  for all using (student_id = auth.uid()) with check (student_id = auth.uid());

drop policy if exists attempts_teacher_read on public.attempts;
create policy attempts_teacher_read on public.attempts
  for select using (public.is_my_student(student_id));

drop policy if exists progress_self on public.bridge_progress;
create policy progress_self on public.bridge_progress
  for all using (student_id = auth.uid()) with check (student_id = auth.uid());

drop policy if exists progress_teacher_read on public.bridge_progress;
create policy progress_teacher_read on public.bridge_progress
  for select using (public.is_my_student(student_id));

drop policy if exists notes_student_write on public.teacher_notes;
create policy notes_student_write on public.teacher_notes
  for insert with check (
    student_id = auth.uid()
    and upper(class_code) = (select upper(p.class_code) from public.profiles p where p.id = auth.uid())
  );

drop policy if exists notes_student_read on public.teacher_notes;
create policy notes_student_read on public.teacher_notes
  for select using (student_id = auth.uid());

drop policy if exists notes_teacher_read on public.teacher_notes;
create policy notes_teacher_read on public.teacher_notes
  for select using (upper(class_code) = public.my_teacher_class());

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  m jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb);
  wants_teacher boolean := m->>'role' = 'teacher';
  v_code text := upper(coalesce(m->>'class_code', ''));
  key_ok boolean := false;
begin
  if wants_teacher then
    update public.teacher_keys set uses_left = uses_left - 1
      where key = m->>'teacher_key' and uses_left > 0
      returning true into key_ok;
    if not coalesce(key_ok, false) then
      raise exception 'That teacher key is not valid. Ask your school admin.';
    end if;
    if v_code !~ '^[A-Z0-9-]{3,16}$' then
      raise exception 'Choose a class code of 3 to 16 letters, numbers or dashes.';
    end if;
    if exists (select 1 from public.classes where classes.code = v_code) then
      raise exception 'Another teacher already uses that class code.';
    end if;
  end if;

  insert into public.profiles (id, email, name, role, board, cls, school, class_code, avatar)
  values (
    new.id,
    new.email,
    coalesce(m->>'name', ''),
    case when wants_teacher then 'teacher' else 'student' end,
    case when m->>'board' = 'ICSE' then 'ICSE' else 'CBSE' end,
    least(12, greatest(1, coalesce(nullif(m->>'cls', '')::int, 11))),
    coalesce(m->>'school', ''),
    v_code,
    coalesce(m->>'avatar', '😎')
  )
  on conflict (id) do nothing;

  if wants_teacher then
    insert into public.classes (code, teacher_id) values (v_code, new.id);
  end if;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

insert into public.teacher_keys (key, school, uses_left)
values ('CHANGE-ME-TEACHER-KEY', 'Demo school', 5)
on conflict (key) do nothing;
