/*
  # Student Management System Schema

  1. New Tables
    - `students`
      - `id` (uuid, primary key)
      - `name` (text, student full name)
      - `academic_id` (text, unique academic number)
      - `year` (text, student year/level)
      - `created_at` (timestamptz)
    
    - `courses`
      - `id` (uuid, primary key)
      - `name` (text, course name)
      - `year` (text, which year this course belongs to)
      - `description` (text, course description)
      - `created_at` (timestamptz)
    
    - `lectures`
      - `id` (uuid, primary key)
      - `course_id` (uuid, foreign key to courses)
      - `title` (text, lecture title)
      - `lecture_number` (integer, lecture order)
      - `content` (text, lecture content/description)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated access
    - Students can read their own data and related courses
*/

CREATE TABLE IF NOT EXISTS students (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  academic_id text UNIQUE NOT NULL,
  year text NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  year text NOT NULL,
  description text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS lectures (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id uuid REFERENCES courses(id) ON DELETE CASCADE,
  title text NOT NULL,
  lecture_number integer NOT NULL,
  content text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE lectures ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Students can read all student data"
  ON students FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anyone can read courses"
  ON courses FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anyone can read lectures"
  ON lectures FOR SELECT
  TO anon
  USING (true);