/**
 * ============================================
 * Forgot Password Page — src/app/forgot-password/page.tsx
 * ============================================
 * Allows users to request a password reset email.
 *
 * Flow:
 *   1. User enters their email address
 *   2. We call supabase.auth.resetPasswordForEmail()
 *   3. Supabase sends a reset link to their email
 *   4. User clicks the link → redirected to /auth/callback
 *   5. Callback redirects to /reset-password page
 *   6. User sets a new password
 *
 * States:
 *   - Default: email input form
 *   - Loading: spinner on submit button
 *   - Success: "Check your email" confirmation
 *   - Error: error message display
 */

"use client";

import { useState } from "react";
import Link from "next/link";
import { Zap, Loader2, Mail, ArrowRight, CheckCircle2, ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  /**
   * Sends a password reset email via Supabase.
   * The redirectTo URL tells Supabase where to send the user
   * after they click the reset link in their email.
   */
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const supabase = createClient();

      const { error: resetError } = await supabase.auth.resetPasswordForEmail(
        email,
        {
          // After clicking the email link, Supabase will redirect here.
          // The auth/callback route will then forward to /reset-password.
          redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
        }
      );

      if (resetError) {
        setError(resetError.message);
        return;
      }

      // Show success message regardless of whether the email exists.
      // This prevents email enumeration attacks (attacker can't tell
      // if an email is registered or not).
      setSuccess(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  // ── Success state ─────────────────────────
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
              If an account exists for{" "}
              <span className="font-medium text-slate-700">{email}</span>,
              we&apos;ve sent a password reset link. Click the link in the
              email to set a new password.
            </p>
            <p className="text-xs text-slate-400 mt-4">
              Didn&apos;t receive an email? Check your spam folder or try again.
            </p>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 mt-6 text-sm font-semibold text-brand-600 hover:text-brand-700 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to login
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ── Main form ─────────────────────────────
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 hero-grid px-4">
      {/* Decorative background */}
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
            Reset your password
          </h1>
          <p className="text-slate-500 mt-1">
            Enter your email and we&apos;ll send you a reset link
          </p>
        </div>

        {/* Form card */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50 p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Error alert */}
            {error && (
              <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}

            {/* Email field */}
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

            {/* Submit button */}
            <button
              type="submit"
              disabled={loading}
              className="group w-full inline-flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-700 focus:ring-2 focus:ring-brand-500/20 focus:outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending reset link…
                </>
              ) : (
                <>
                  Send Reset Link
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Back to login */}
        <p className="text-center text-sm text-slate-500 mt-6">
          <Link
            href="/login"
            className="inline-flex items-center gap-1 font-semibold text-brand-600 hover:text-brand-700 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to login
          </Link>
        </p>
      </div>
    </div>
  );
}
