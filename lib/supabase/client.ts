import { createBrowserClient } from "@supabase/ssr";

// Used in Client Components (anything with "use client" at the top).
// Reads the public URL and public anon key — safe to expose to the browser.
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
