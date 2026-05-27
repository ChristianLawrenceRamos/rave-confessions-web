import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface Profile {
  id: string;
  created_at: string;
  alias?: string;
  avatar_url?: string;
  preferred_scope: 'inside' | 'outside';
  show_daily_streak: boolean;
  show_poop_streak: boolean;
  poop_badge_public: boolean;
}

export interface Confession {
  id: string;
  user_id?: string;
  created_at: string;
  text: string;
  category: string;
  is_daily: boolean;
  daily_date?: string;
  is_demon: boolean;
  demon_date?: string;
  scope: 'inside' | 'outside';
  event_tag?: string;
  location_tag?: string;
  audio_url?: string;
  audio_effect?: 'none' | 'reverb' | 'pitch_up' | 'echo';
  auto_confession: boolean;
  reports_count: number;
  profiles?: Profile;
  votes?: Vote[];
  user_vote?: 'up' | 'down';
}

export interface Vote {
  confession_id: string;
  user_id: string;
  dir: 'up' | 'down';
  created_at: string;
}

export interface Report {
  id: number;
  confession_id: string;
  reporter_id: string;
  reason?: string;
  created_at: string;
}

export interface Streak {
  user_id: string;
  daily_streak: number;
  last_daily?: string;
  poop_streak: number;
  last_poop?: string;
}

export interface Event {
  id: string;
  name: string;
  venue?: string;
  city?: string;
  start_date: string;
  end_date?: string;
  created_at: string;
}

// Helper functions
export async function signInAnonymously() {
  const { data, error } = await supabase.auth.signInAnonymously();
  if (error) throw error;
  return data;
}

export async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

export async function getCurrentUser() {
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error) throw error;
  return user;
}
