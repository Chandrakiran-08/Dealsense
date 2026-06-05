/**
 * ============================================
 * Signup Page — src/app/signup/page.tsx
 * ============================================
 * Registration form for new users with:
 *   - Full name, email, and password fields
 *   - Password confirmation
 *   - Error message display
 *   - Loading state on the submit button
 *   - Success state after email confirmation sent
 *   - Link to login page for existing users
 *
 * Auth flow:
 *   1. User fills in name, email, password, confirm password
 *   2. Client-side validation (passwords match, min length)
 *   3. We call supabase.auth.signUp() with email + password
 *   4. Supabase sends a confirmation email (configurable)
 *   5. We show a "check your email" success message
 *   6. User clicks the link → /auth/callback handles it → /dashboard
 *
 * Note: Supabase can be configured to NOT require email
 * confirmation, in which case the user is logged in immediately.
 */

"use client";

import { useState } from "react";
import Link from "next/link";
import { Zap, Loader2, Mail, Lock, User, ArrowRight, CheckCircle2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  // ── Form state ──────────────────────────────
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const router = useRouter();

  /**
   * Handles form submission.
   * Validates inputs, then creates a new Supabase user.
   */
  async function handleSignup(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    // ── Client-side validation ────────────
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      setLoading(false);
      return;
    }

    try {
      const supabase = createClient();

      // Create the user with Supabase Auth.
      // The `data.user_metadata` field stores extra info (like name)
      // alongside the user's auth record.
      const { data, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
          },
          // Where to redirect after email confirmation
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (authError) {
        setError(authError.message);
        return;
      }

      // Check if email confirmation is required.
      // If the user object exists but has no confirmed session,
      // Supabase is waiting for email confirmation.
      if (data.user && !data.session) {
        // Email confirmation required — show success message
        setSuccess(true);
      } else {
        // No confirmation required (Supabase setting) — redirect
        router.refresh();
        router.push("/dashboard");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  // ── Success state: Email confirmation sent ──
  if (success) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 hero-grid px-4">
        <div className="pointer-events-none fixed -top-32 -right-32 h-96 w-96 rounded-full bg-brand-200/20 blur-3xl" />
        <div className="pointer-events-none fixed -bottom-32 -left-32 h-96 w-96 rounded-full bg-brand-100/30 blur-3xl" />

        <div className="relative w-full max-w-md text-center">
          <div className="rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50 p-8">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 mb-6">
              <CheckCircle2 className="h-8 w-8 text-emerald-600" />
            </div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">
              Check your email
            </h2>
            <p className="text-slate-500 text-sm leading-relaxed">
              We&apos;ve sent a confirmation link to{" "}
              <span className="font-medium text-slate-700">{email}</span>.
              Click the link to activate your account and start using DealSense.
            </p>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 mt-6 text-sm font-semibold text-brand-600 hover:text-brand-700 transition-colors"
            >
              Go to login
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ── Main signup form ────────────────────────
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 hero-grid px-4">
      {/* Decorative background orbs */}
      <div className="pointer-events-none fixed -top-32 -right-32 h-96 w-96 rounded-full bg-brand-200/20 blur-3xl" />
      <div className="pointer-events-none fixed -bottom-32 -left-32 h-96 w-96 rounded-full bg-brand-100/30 blur-3xl" />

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
            Start your free trial
          </h1>
          <p className="text-slate-500 mt-1">
            14 days free. No credit card required.
          </p>
        </div>

        {/* Form card */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50 p-8">
          <form onSubmit={handleSignup} className="space-y-5">

            {/* ── Error Alert ──────────────── */}
            {error && (
              <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}

            {/* ── Full Name Field ─────────── */}
            <div>
              <label
                htmlFor="fullName"
                className="block text-sm font-medium text-slate-700 mb-1.5"
              >
                Full name
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  id="fullName"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Jane Smith"
                  required
                  disabled={loading}
                  className="w-full rounded-lg border border-slate-300 bg-white pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 focus:outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>
            </div>

            {/* ── Email Field ─────────────── */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-700 mb-1.5"
              >
                Work email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jane@company.com"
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
                  placeholder="Min. 6 characters"
                  required
                  minLength={6}
                  disabled={loading}
                  className="w-full rounded-lg border border-slate-300 bg-white pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 focus:outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>
            </div>

            {/* ── Confirm Password Field ──── */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-medium text-slate-700 mb-1.5"
              >
                Confirm password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  id="confirmPassword"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter your password"
                  required
                  minLength={6}
                  disabled={loading}
                  className="w-full rounded-lg border border-slate-300 bg-white pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 focus:outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>
            </div>

            {/* ── Submit Button ───────────── */}
            <button
              type="submit"
              disabled={loading}
              id="signup-submit"
              className="group w-full inline-flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-700 focus:ring-2 focus:ring-brand-500/20 focus:outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Creating account…
                </>
              ) : (
                <>
                  Create Account
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </>
              )}
            </button>

            {/* ── Terms notice ────────────── */}
            <p className="text-xs text-slate-400 text-center leading-relaxed">
              By signing up, you agree to our{" "}
              <a href="#" className="underline hover:text-slate-600">
                Terms of Service
              </a>{" "}
              and{" "}
              <a href="#" className="underline hover:text-slate-600">
                Privacy Policy
              </a>
              .
            </p>
          </form>
        </div>

        {/* ── Login link ──────────────────── */}
        <p className="text-center text-sm text-slate-500 mt-6">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-brand-600 hover:text-brand-700 transition-colors"
          >
            Sign in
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
