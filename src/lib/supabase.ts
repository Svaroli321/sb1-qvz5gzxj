import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Draw {
  id: string;
  contest_number: number;
  draw_date: string;
  numbers: number[];
  winners: number;
  winners_quina: number;
  winners_quadra: number;
  prize_amount: number;
  created_at: string;
}
