import "server-only";
import { createClient } from "@supabase/supabase-js";

/** Service-role client. Server-only: the import above makes a client-side import a build error. */
export function getServiceClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}
