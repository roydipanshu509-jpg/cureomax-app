import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "@/types/database";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export function createClient() {
  if (!supabaseUrl || !supabaseKey || supabaseUrl === "your_supabase_url") {
    // Return a mock client during build / dev without credentials
    return null as any;
  }
  return createBrowserClient<Database>(supabaseUrl, supabaseKey);
}

export function isConfigured() {
  return !!supabaseUrl && supabaseUrl !== "your_supabase_url";
}
