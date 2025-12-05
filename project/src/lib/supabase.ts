import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Student {
  id: string;
  name: string;
  academic_id: string;
  year: string;
  created_at: string;
}

export interface Course {
  id: string;
  name: string;
  year: string;
  description: string;
  image_url: string;
  created_at: string;
}

export interface Lecture {
  id: string;
  course_id: string;
  title: string;
  lecture_number: number;
  content: string;
  created_at: string;
}
