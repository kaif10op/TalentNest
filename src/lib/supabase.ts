import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://dummy.supabase.co';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'dummy';

export const supabase = createClient(supabaseUrl, supabaseKey);

// Job type reflecting our Supabase schema
export type Job = {
  id: string;
  title: string;
  company: string;
  location: string | null;
  salary: string | null;
  description: string;
  url: string;
  skills: string[];
  created_at: string;
};
