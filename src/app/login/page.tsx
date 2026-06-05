/**
 * ============================================
 * Login Page — src/app/login/page.tsx
 * ============================================
 * A clean, centered login form with:
 *   - Email and password fields
 *   - Error message display
 *   - Loading state on the submit button
 *   - Link to signup page for new users
 *   - Brand identity (logo + tagline)
 *
 * This is a CLIENT component because it uses:
 *   - useState (form state, errors, loading)
 *   - useRouter (for redirect after login)
 *   - Event handlers (form submission)
 *
 * Auth flow:
 *   1. User fills in email + password
 *   2. We call supabase.auth.signInWithPassword()
 *   3. On success → redirect to /dashboard
 *   4. On failure → show error message
 */

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Zap, Loader2, Mail, Lock, ArrowRight } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  // ── Form state ──────────────────────────────
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Next.js router for programmatic navigation
  const router = useRouter();

  /**
   * Handles form submission.
   * Attempts to sign in with Supabase using email + password.
   */
  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    // Prevent the default HTML form submission (page reload)
    e.preventDefault();

    // Reset error and set loading state
    setError(null);
    setLoading(true);

    try {
      // Create a Supabase client (browser-side)
      const supabase = createClient();

      // Attempt sign in with email and password
      const { error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) {
        // Show the error message from Supabase
        setError(authError.message);
        return;
      }

      // Success! Redirect to dashboard.
      // router.refresh() ensures the server re-checks auth state
      // so the middleware sees the new session.
      router.refresh();
      router.push("/dashboard");
    } catch {
      // Catch any unexpected errors (network issues, etc.)
      setError("Something went wrong. Please try again.");
    } finally {
      // Always turn off loading, whether success or failure
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 hero-grid px-4">
      {/* ── Decorative background orbs ─────── */}
      <div className="pointer-events-none fixed -top-32 -right-32 h-96 w-96 rounded-full bg-brand-200/20 blur-3xl" />
      <div className="pointer-events-none fixed -bottom-32 -left-32 h-96 w-96 rounded-full bg-brand-100/30 blur-3xl" />

      {/* ── Login Card ────────────────────── */}
      <div className="relative w-full max-w-md">
        {/* Brand header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white">
              <Zap className="h-5 w-5" />
            </div>
            <span className="text-2xl font-bold text-slate-900">
              Deal<span className="text-brand-600">Sense</span>
            </span>
          </Link>
          <h1 className="text-2xl font-bold text-slate-900 mt-4">
            Welcome back
          </h1>
          <p className="text-slate-500 mt-1">
            Sign in to your account to continue
          </p>
        </div>

        {/* Form card with glass effect */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50 p-8">
          <form onSubmit={handleLogin} className="space-y-5">

            {/* ── Error Alert ──────────────── */}
            {error && (
              <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}

            {/* ── Email Field ─────────────── */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-700 mb-1.5"
              >
                Email address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  required
                  disabled={loading}
                  className="w-full rounded-lg border border-slate-300 bg-white pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 focus:outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>
            </div>

            {/* ── Password Field ──────────── */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-slate-700 mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  minLength={6}
                  disabled={loading}
                  className="w-full rounded-lg border border-slate-300 bg-white pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 focus:outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>
            </div>

            {/* ── Forgot Password Link ───────── */}
            <div className="flex justify-end">
              <Link
                href="/forgot-password"
                className="text-xs font-medium text-brand-600 hover:text-brand-700 transition-colors"
              >
                Forgot password?
              </Link>
            </div>

            {/* ── Submit Button ───────────── */}
            <button
              type="submit"
              disabled={loading}
              id="login-submit"
              className="group w-full inline-flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-700 focus:ring-2 focus:ring-brand-500/20 focus:outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Signing in…
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* ── Signup link ─────────────────── */}
        <p className="text-center text-sm text-slate-500 mt-6">
          Don&apos;t have an account?{" "}
          <Link
            href="/signup"
            className="font-semibold text-brand-600 hover:text-brand-700 transition-colors"
          >
            Start free trial
          </Link>
        </p>

        {/* ── Back to home ────────────────── */}
        <p className="text-center text-sm text-slate-400 mt-3">
          <Link
            href="/"
            className="hover:text-slate-600 transition-colors"
          >
            ← Back to homepage
          </Link>
        </p>
      </div>
    </div>
  );
}
