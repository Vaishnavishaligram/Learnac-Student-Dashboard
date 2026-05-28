-- Run this SQL in your Supabase SQL Editor
-- Project: https://app.supabase.com → SQL Editor → New Query

-- 1. Create the courses table
CREATE TABLE IF NOT EXISTS public.courses (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title       TEXT NOT NULL,
  progress    INTEGER NOT NULL CHECK (progress >= 0 AND progress <= 100),
  icon_name   TEXT NOT NULL DEFAULT 'BookOpen',
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Enable Row Level Security (good practice)
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;

-- 3. Allow anonymous reads (for the dashboard)
CREATE POLICY "Allow anon reads" ON public.courses
  FOR SELECT USING (true);

-- 4. Seed with mock data
INSERT INTO public.courses (title, progress, icon_name) VALUES
  ('Advanced React Patterns',     75,  'Code2'),
  ('System Design & Architecture', 42, 'Layers'),
  ('TypeScript Deep Dive',         90, 'FileCode'),
  ('Database Engineering',         28, 'Database');

-- 5. Verify
SELECT * FROM public.courses ORDER BY created_at;
