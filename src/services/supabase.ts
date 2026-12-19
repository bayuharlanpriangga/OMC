import { createClient } from '@supabase/supabase-js';

const DEFAULT_SUPABASE_URL = 'https://pjajbgqxywwyxncekqfj.supabase.co';
const DEFAULT_SUPABASE_ANON_KEY = 'sb_publishable_CYeCB6mQXY1Vix_8n5Gasg_y03-u7r_';

function resolveValidHttpUrl(candidate: string | undefined, fallback: string): string {
  const trimmed = candidate?.trim();
  if (!trimmed) return fallback;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return trimmed;
    }
  } catch {
    // Ignore invalid URL env values and fall back to default
  }
  return fallback;
}

export const SUPABASE_URL = resolveValidHttpUrl(
  import.meta.env.VITE_SUPABASE_URL,
  DEFAULT_SUPABASE_URL
);

export const SUPABASE_ANON_KEY =
  import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() || DEFAULT_SUPABASE_ANON_KEY;

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});
