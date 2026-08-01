create table if not exists profiles (
  id uuid primary key,
  full_name text not null,
  email text unique not null,
  avatar_url text
);

create table if not exists roles (
  user_id uuid primary key references profiles(id) on delete cascade,
  role text not null check (role in ('teacher', 'student'))
);

create table if not exists classrooms (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references profiles(id),
  classroom_name text not null,
  subject text not null,
  description text,
  academic_year text,
  join_code text unique not null
);

create table if not exists classroom_members (
  id uuid primary key default gen_random_uuid(),
  classroom_id uuid not null references classrooms(id) on delete cascade,
  student_id uuid not null references profiles(id)
);

create table if not exists tasks (
  id uuid primary key default gen_random_uuid(),
  classroom_id uuid not null references classrooms(id) on delete cascade,
  teacher_id uuid not null references profiles(id),
  title text not null,
  description text,
  category text,
  estimated_hours numeric not null,
  daily_hours numeric not null,
  start_date date,
  deadline date,
  max_marks numeric,
  completion_threshold numeric,
  created_at timestamptz default now()
);

create table if not exists task_progress (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references profiles(id),
  task_id uuid not null references tasks(id) on delete cascade,
  progress_percentage numeric default 0,
  status text not null check (status in ('Not Started', 'In Progress', 'Submitted', 'Evaluated', 'Completed', 'Needs Improvement'))
);

create table if not exists student_schedule (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references profiles(id),
  activity_name text not null,
  activity_type text not null,
  day text not null,
  start_time time not null,
  end_time time not null
);

create table if not exists submissions (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references profiles(id),
  task_id uuid not null references tasks(id) on delete cascade,
  github_link text,
  uploaded_file text,
  submitted_at timestamptz default now(),
  marks numeric,
  feedback text,
  evaluated_at timestamptz
);

create table if not exists announcements (
  id uuid primary key default gen_random_uuid(),
  classroom_id uuid not null references classrooms(id) on delete cascade,
  teacher_id uuid not null references profiles(id),
  message text not null,
  created_at timestamptz default now()
);
