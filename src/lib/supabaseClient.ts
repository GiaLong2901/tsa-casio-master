import { createClient, type SupabaseClient } from '@supabase/supabase-js';

/**
 * Optional Supabase cloud backend.
 * Reads NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY (exposed by vite.config.ts `envPrefix`)
 * and also accepts the Vite-style VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY.
 * When they are missing, `supabase` is null and the app runs on Local Auth only.
 */
const env = import.meta.env as Record<string, string | undefined>;

const url = (env.NEXT_PUBLIC_SUPABASE_URL ?? env.VITE_SUPABASE_URL ?? '').trim();
const anonKey = (env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? env.VITE_SUPABASE_ANON_KEY ?? '').trim();

export const isSupabaseConfigured: boolean = url.length > 0 && anonKey.length > 0;

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(url, anonKey, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
    })
  : null;
