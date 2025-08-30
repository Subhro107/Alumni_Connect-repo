import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Profile = {
  id: string;
  user_id: string;
  email: string;
  first_name: string;
  last_name: string;
  role: 'alumni' | 'student' | 'admin';
  graduation_year?: number;
  department?: string;
  degree?: string;
  location?: string;
  profession?: string;
  company?: string;
  bio?: string;
  linkedin_url?: string;
  phone?: string;
  avatar_url?: string;
  is_mentor_available: boolean;
  created_at: string;
  updated_at: string;
};

export type Event = {
  id: string;
  title: string;
  description?: string;
  event_type: 'reunion' | 'webinar' | 'networking' | 'fundraising' | 'career_fair';
  start_date: string;
  end_date?: string;
  location?: string;
  is_virtual: boolean;
  virtual_link?: string;
  max_attendees?: number;
  registration_fee: number;
  image_url?: string;
  created_by: string;
  created_at: string;
  updated_at: string;
};

export type MentorshipRequest = {
  id: string;
  student_id: string;
  mentor_id: string;
  status: 'pending' | 'matched' | 'active' | 'completed' | 'cancelled';
  message?: string;
  created_at: string;
  updated_at: string;
};