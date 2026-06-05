/**
 * ============================================
 * Auth Middleware — src/middleware.ts
 * ============================================
 * Next.js middleware runs BEFORE every request.
 * We use it for two critical auth tasks:
 *
 *   1. SESSION REFRESH: Supabase auth tokens expire.
 *      The middleware silently refreshes them on every
 *      request so users don't get logged out unexpectedly.
 *
 *   2. ROUTE PROTECTION: Redirect unauthenticated users
 *      away from protected routes (like /dashboard).
 *
 * How it works:
 *   - For EVERY matched request, it creates a Supabase
 *     server client and calls `getUser()` to validate the session.
 *   - If the user is NOT logged in and tries to access /dashboard,
 *     they get redirected to /login.
 *   - If the user IS logged in and visits /login or /signup,
 *     they get redirected to /dashboard.
 *
 * The `config.matcher` at the bottom tells Next.js which
 * routes this middleware should run on.
 */

import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  // Start with the default response (pass-through)
  let supabaseResponse = NextResponse.next({
    request,
  });

  // ── Guard: Skip auth if Supabase is not configured ──
  // This allows the app to run locally without a real Supabase project.
  // When env vars are placeholders, we just pass through all requests.
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (
    !supabaseUrl ||
    !supabaseKey ||
    supabaseUrl === "your-supabase-url-here" ||
    supabaseKey === "your-supabase-anon-key-here"
  ) {
    // Supabase not configured — allow all routes without auth
    return supabaseResponse;
  }

  // ── Create a Supabase client wired to request/response cookies ──
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        /**
         * Read cookies from the incoming request.
         */
        getAll() {
          return request.cookies.getAll();
        },

        /**
         * Write cookies to BOTH the request (for downstream
         * Server Components) and the response (for the browser).
         */
        setAll(cookiesToSet) {
          // Set on request so Server Components see fresh tokens
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );

          // Create a new response that carries the updated request
          supabaseResponse = NextResponse.next({
            request,
          });

          // Set on response so cookies are sent back to the browser
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // ── Refresh the session (this is the critical part) ──
  // IMPORTANT: Always use getUser() instead of getSession() for
  // server-side auth checks. getUser() hits the Supabase auth server
  // to verify the token, while getSession() only reads the local JWT
  // (which could be tampered with).
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname } = request.nextUrl;

  // ── Route protection logic ──

  // If user is NOT logged in and tries to access a protected route,
  // redirect them to the login page.
  if (!user && pathname.startsWith("/dashboard")) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  // If user IS logged in and visits login/signup pages,
  // redirect them to the dashboard (no need to log in again).
  if (user && (pathname === "/login" || pathname === "/signup")) {
    const url = request.nextUrl.clone();
    url.pathname = "/dashboard";
    return NextResponse.redirect(url);
  }

  // Return the response (with refreshed cookies if applicable)
  return supabaseResponse;
}

/**
 * Matcher configuration — tells Next.js which routes
 * this middleware should run on.
 *
 * This pattern matches ALL routes EXCEPT:
 *   - _next/static (static file serving)
 *   - _next/image (image optimization)
 *   - favicon.ico
 *   - SVG/PNG/JPG/other static assets
 *
 * We want middleware on all page routes so auth tokens
 * are always refreshed, regardless of which page the user visits.
 */
export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
