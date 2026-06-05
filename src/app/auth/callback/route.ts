/**
 * ============================================
 * Auth Callback Route — src/app/auth/callback/route.ts
 * ============================================
 * Handles callbacks from Supabase for:
 *   1. Email confirmation after signup
 *   2. Password reset link from forgot-password flow
 *
 * How it works:
 *   - Supabase redirects here with: /auth/callback?code=<auth-code>
 *   - We exchange the auth code for a session
 *   - The session is stored in cookies
 *   - We redirect to the `next` param (if provided) or /dashboard
 *
 * The `next` query parameter allows different flows to redirect
 * to different pages after auth:
 *   - Signup confirmation → /dashboard (default)
 *   - Password reset → /reset-password (via ?next=/reset-password)
 */

import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");

  // The `next` param tells us where to redirect after auth.
  // Default to /dashboard if not specified.
  const next = searchParams.get("next") || "/dashboard";

  if (code) {
    const supabase = await createClient();

    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      // Success! Redirect to the specified destination.
      return NextResponse.redirect(`${origin}${next}`);
    }
  }

  // If something went wrong, redirect to login.
  return NextResponse.redirect(`${origin}/login`);
}
