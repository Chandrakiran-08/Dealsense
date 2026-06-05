/**
 * ============================================
 * CTA (Call-to-Action) Section Component
 * ============================================
 * A full-width banner section placed just before the footer
 * to give visitors one final push to sign up.
 *
 * Design: Uses a gradient background with floating orbs
 * to create visual energy and urgency.
 */

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section
      id="cta"
      className="relative overflow-hidden bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 py-24 sm:py-32"
    >
      {/* ── Decorative floating orbs ───────── */}
      <div className="pointer-events-none absolute top-10 right-10 h-64 w-64 rounded-full bg-brand-400/20 blur-3xl animate-float" />
      <div className="pointer-events-none absolute -bottom-16 -left-16 h-80 w-80 rounded-full bg-violet-500/15 blur-3xl animate-float delay-300" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
          Stop Guessing. Start Winning.
        </h2>
        <p className="mt-6 text-lg text-brand-100 max-w-2xl mx-auto leading-relaxed">
          Join 200+ sales teams that use DealSense to turn their CRM data into
          actionable insights. Your first 14 days are completely free.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/signup"
            id="cta-primary"
            className="group inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-base font-semibold text-brand-700 shadow-xl hover:bg-brand-50 transition-all active:scale-[0.97]"
          >
            Start Free Trial
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <a
            href="#pricing"
            className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-8 py-4 text-base font-semibold text-white hover:bg-white/10 transition-all"
          >
            View Pricing
          </a>
        </div>
      </div>
    </section>
  );
}
