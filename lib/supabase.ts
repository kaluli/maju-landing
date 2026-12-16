import { createClient, SupabaseClient } from "@supabase/supabase-js";

let client: SupabaseClient | null = null;

// La integración de Supabase en Vercel crea las variables con el prefijo FERIA_.
function credentials() {
  return {
    url: process.env.SUPABASE_URL || process.env.FERIA_SUPABASE_URL,
    key:
      process.env.SUPABASE_SERVICE_ROLE_KEY ||
      process.env.FERIA_SUPABASE_SERVICE_ROLE_KEY,
  };
}

export function isSupabaseConfigured() {
  const { url, key } = credentials();
  return Boolean(url && key);
}

export function getSupabase(): SupabaseClient {
  if (client) return client;
  if (!isSupabaseConfigured()) {
    throw new Error(
      "Supabase no está configurado. Faltan SUPABASE_URL y SUPABASE_SERVICE_ROLE_KEY.",
    );
  }
  const { url, key } = credentials();
  client = createClient(url!, key!, { auth: { persistSession: false } });
  return client;
}
