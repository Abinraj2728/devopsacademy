# Supabase Integration Setup Guide

## Overview
This project now supports real Supabase authentication and database functionality. This guide will help you set up your Supabase instance.

## Prerequisites
1. A Supabase account (https://supabase.com)
2. A new Supabase project created

## Environment Configuration

### 1. Create .env file
Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

### 2. Get Your Supabase Credentials
**For your project at https://jmyhpmwtsctxbksprbaq.supabase.co:**

1. Navigate to **Project Settings** → **API**
2. Copy the **Anon Key** (starts with `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`)
   - ⚠️ **NEVER** copy the "service_role" key - it contains admin privileges
   - The Anon Key is a JWT token that looks like: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ...`

### 3. Configure .env
```
VITE_SUPABASE_URL=https://jmyhpmwtsctxbksprbaq.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-anon-key-here
```

**⚠️ CRITICAL:** Replace `your-anon-key-here` with the actual key from Step 2.
The key must start with `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9` (valid JWT base64 format).

## Database Schema

Run the following SQL in your Supabase SQL editor to create the required tables:

```sql
-- Profiles table (user metadata)
create table profiles (
  id uuid primary key references auth.users not null,
  email varchar not null,
  username varchar unique,
  xp integer default 0,
  progress jsonb default '{}',
  avatar_url varchar,
  created_at timestamp default now(),
  updated_at timestamp default now()
);

-- Courses table
create table courses (
  id uuid primary key default gen_random_uuid(),
  title varchar not null,
  description text,
  language varchar,
  difficulty varchar check (difficulty in ('beginner', 'intermediate', 'advanced')),
  duration_minutes integer,
  icon varchar,
  color varchar,
  created_at timestamp default now(),
  updated_at timestamp default now()
);

-- Enrollments table
create table enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) not null,
  course_id uuid references courses(id) not null,
  enrolled_at timestamp default now(),
  completed boolean default false,
  completion_date timestamp
);

-- Lessons table
create table lessons (
  id uuid primary key default gen_random_uuid(),
  course_id uuid references courses(id) not null,
  title varchar not null,
  description text,
  content text,
  duration_minutes integer,
  order_index integer,
  created_at timestamp default now()
);

-- Lesson progress table
create table lesson_progress (
  user_id uuid references profiles(id) not null,
  lesson_id uuid references lessons(id) not null,
  completed boolean default false,
  completed_at timestamp,
  primary key (user_id, lesson_id)
);

-- Quiz attempts table
create table quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) not null,
  lesson_id uuid references lessons(id) not null,
  score integer check (score >= 0 and score <= 100),
  passed boolean default false,
  attempt_number integer,
  started_at timestamp default now(),
  completed_at timestamp
);

-- Projects table
create table projects (
  id uuid primary key default gen_random_uuid(),
  course_id uuid references courses(id),
  title varchar not null,
  description text,
  github_url varchar,
  demo_url varchar,
  completed boolean default false,
  created_at timestamp default now()
);

-- Project submissions (student projects)
create table project_submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) not null,
  project_id uuid references projects(id) not null,
  github_url varchar,
  submitted_at timestamp default now(),
  grade varchar,
  feedback text
);

-- Certificates table
create table certificates (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) not null,
  course_id uuid references courses(id),
  issued_at timestamp default now(),
  expires_at timestamp,
  credential_id uuid unique
);

-- Achievements table
create table achievements (
  id uuid primary key default gen_random_uuid(),
  title varchar not null,
  description text,
  icon varchar,
  xp_reward integer default 0,
  type varchar check (type in ('milestone', 'track', 'project', 'badge'))
);

-- User achievements
create table user_achievements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) not null,
  achievement_id uuid references achievements(id) not null,
  earned_at timestamp default now(),
  unique(user_id, achievement_id)
);
```

## Row Level Security (RLS)

Enable RLS on all tables and add these policies:

```sql
-- Enable RLS
alter table profiles enable row level security;
alter table courses enable row level security;
alter table enrollments enable row level security;
alter table lessons enable row level security;
alter table lesson_progress enable row level security;
alter table quiz_attempts enable row level security;
alter table projects enable row level security;
alter table project_submissions enable row level security;
alter table certificates enable row level security;
alter table achievements enable row level security;
alter table user_achievements enable row level security;

-- Profiles policies
create policy "Users can view own profile" on profiles
  for select using (auth.uid() = id);

create policy "Users can update own profile" on profiles
  for update using (auth.uid() = id);

-- Enrollments policies
create policy "Users can view own enrollments" on enrollments
  for select using (auth.uid() = user_id);

create policy "Users can create enrollments" on enrollments
  for insert with check (auth.uid() = user_id);

-- Lesson progress policies
create policy "Users can view own lesson progress" on lesson_progress
  for select using (auth.uid() = user_id);

create policy "Users can update own lesson progress" on lesson_progress
  for all using (auth.uid() = user_id);

-- Quiz attempts policies
create policy "Users can view own quiz attempts" on quiz_attempts
  for select using (auth.uid() = user_id);

create policy "Users can create quiz attempts" on quiz_attempts
  for insert with check (auth.uid() = user_id);

-- Certificates policies
create policy "Users can view own certificates" on certificates
  for select using (auth.uid() = user_id);
```

## Testing the Integration

1. Start the dev server:
```bash
npm run dev
```

2. Create an account at `/register`

3. Test login at `/login`

4. Check that progress is saved to the database

## Local Development Notes

- The authentication falls back to localStorage when Supabase credentials are not configured
- This allows the app to work without a Supabase instance for development/testing
- In production, always set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY