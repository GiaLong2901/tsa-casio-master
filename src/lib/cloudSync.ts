import { supabase } from './supabaseClient';

/**
 * Cloud progress sync (Supabase table `user_progress`: user_id uuid pk, data jsonb, updated_at timestamptz).
 * See supabase/schema.sql. All calls are no-ops (return null/false) when Supabase is not configured.
 */
export async function pushProgress(userId: string, data: unknown): Promise<boolean> {
  if (!supabase) return false;
  const { error } = await supabase
    .from('user_progress')
    .upsert({ user_id: userId, data, updated_at: new Date().toISOString() });
  return !error;
}

export async function pullProgress(userId: string): Promise<Record<string, unknown> | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('user_progress')
    .select('data')
    .eq('user_id', userId)
    .maybeSingle();
  if (error || !data) return null;
  return (data.data as Record<string, unknown>) ?? null;
}
