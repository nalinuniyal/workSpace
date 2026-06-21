import { createClient as createSupabaseClient } from "@supabase/supabase-js";

/**
 * Admin Supabase client using the SERVICE ROLE key.
 * NEVER import this into client components — server-only.
 * Used for privileged operations like reading all leads in the admin dashboard
 * and inserting leads from the public lead form API route, bypassing RLS safely
 * because all access here is gated by our own admin-password / API checks.
 */
export function createAdminClient() {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
}
