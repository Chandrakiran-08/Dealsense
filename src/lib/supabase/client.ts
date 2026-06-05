/**
 * ============================================
 * Supabase Browser Client — src/lib/supabase/client.ts
 * ============================================
 * Creates a Supabase client for use in CLIENT components
 * (components with "use client" directive).
 *
 * Why a separate browser client?
 * - Browser clients use cookies to manage auth sessions
 * - They're created using `createBrowserClient` from @supabase/ssr
 * - This ensures auth state stays in sync across tabs
 *
 * Usage:
 *   import { createClient } from "@/lib/supabase/client";
 *   const supabase = createClient();
 *   const { data } = await supabase.auth.getUser();
 */

import { createBrowserClient } from "@supabase/ssr";

/**
 * Creates and returns a Supabase client configured for browser use.
 * Reads the Supabase URL and anon key from environment variables.
 *
 * Environment variables prefixed with NEXT_PUBLIC_ are automatically
 * exposed to the browser by Next.js (they're embedded at build time).
 */
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
