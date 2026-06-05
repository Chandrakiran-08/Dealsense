/**
 * ============================================
 * Supabase Server Client — src/lib/supabase/server.ts
 * ============================================
 * Creates a Supabase client for use in SERVER components,
 * Server Actions, and Route Handlers.
 *
 * Why a separate server client?
 * - Server components can't access browser cookies directly
 * - We need to use Next.js `cookies()` API to read/write cookies
 * - `createServerClient` from @supabase/ssr handles this for us
 *
 * Usage:
 *   import { createClient } from "@/lib/supabase/server";
 *   const supabase = await createClient();
 *   const { data } = await supabase.auth.getUser();
 *
 * Note: This function is async because `cookies()` is async in Next.js 15+.
 */

import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

/**
 * Creates and returns a Supabase client configured for server use.
 * Integrates with Next.js cookie store for session management.
 */
export async function createClient() {
  // ── Guard: Ensure Supabase is configured ──
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (
    !supabaseUrl ||
    !supabaseKey ||
    supabaseUrl === "your-supabase-url-here" ||
    supabaseKey === "your-supabase-anon-key-here"
  ) {
    // Return a mock client that returns null for auth operations.
    // This allows the app to render without a real Supabase project.
    return {
      auth: {
        getUser: async () => ({ data: { user: null }, error: null }),
        signOut: async () => ({ error: null }),
        exchangeCodeForSession: async () => ({ data: { session: null }, error: null }),
      },
    } as unknown as ReturnType<typeof createServerClient>;
  }

  // Get the cookie store from Next.js (async in App Router)
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        /**
         * getAll: Reads all cookies from the request.
         * Supabase uses this to find the auth session token.
         */
        getAll() {
          return cookieStore.getAll();
        },

        /**
         * setAll: Writes cookies back to the response.
         * Supabase uses this to refresh expired tokens.
         *
         * The try/catch is needed because `setAll` can be called
         * from Server Components where you can't set cookies
         * (only Route Handlers and Server Actions can set cookies).
         * When called from a Server Component, we silently ignore
         * the error — the middleware will handle the refresh instead.
         */
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Silently ignore — this happens in Server Components.
            // The middleware will refresh the session instead.
          }
        },
      },
    }
  );
}
