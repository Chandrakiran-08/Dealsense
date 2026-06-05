/**
 * ============================================
 * Hero Section Component
 * ============================================
 * The first thing visitors see — this section must
 * immediately communicate:
 *   1. WHAT the product does (headline)
 *   2. WHO it's for (subheadline)
 *   3. A clear next step (CTA button)
 *
 * Design choices:
 *   - Dot-grid background for depth without distraction
 *   - Gradient accent orbs for a modern SaaS feel
 *   - Staggered fade-in animations for visual flow
 *   - Mock dashboard preview to build credibility
 */

import Link from "next/link";
import { ArrowRight, TrendingUp, Shield, BarChart3 } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-slate-50 hero-grid"
    >
      {/* ── Decorative gradient orbs ───────── */}
      {/* These floating blobs add visual depth. They're positioned
          absolutely so they don't affect layout flow. */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-brand-200/30 blur-3xl animate-float" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-[500px] w-[500px] rounded-full bg-brand-100/40 blur-3xl animate-float delay-300" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
        <div className="text-center max-w-4xl mx-auto">

          {/* ── Badge / Social Proof ──────────── */}
          <div className="animate-fade-in inline-flex items-center gap-2 rounded-full bg-brand-50 border border-brand-200 px-4 py-1.5 text-sm font-medium text-brand-700 mb-8">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" />
            </span>
            Trusted by 200+ B2B sales teams
          </div>

          {/* ── Main Headline ────────────────── */}
          <h1 className="animate-fade-in-up text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
            Know Exactly Why You{" "}
            <span className="text-gradient">Lose Deals</span>
          </h1>

          {/* ── Subheadline ──────────────────── */}
          <p className="animate-fade-in-up delay-100 mt-6 text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            DealSense analyzes your CRM data and call transcripts using AI to
            reveal hidden patterns in your wins and losses — so your team can
            close more and guess less.
          </p>

          {/* ── CTA Buttons ──────────────────── */}
          <div className="animate-fade-in-up delay-200 mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/signup"
              id="hero-cta-primary"
              className="group inline-flex items-center gap-2 rounded-xl bg-brand-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-600/25 hover:bg-brand-700 hover:shadow-brand-700/30 transition-all active:scale-[0.97]"
            >
              Start Free Trial
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="#how-it-works"
              id="hero-cta-secondary"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-8 py-3.5 text-base font-semibold text-slate-700 hover:border-brand-300 hover:text-brand-600 transition-all"
            >
              See How It Works
            </a>
          </div>

          {/* ── Trust Metrics Row ────────────── */}
          <div className="animate-fade-in-up delay-300 mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
            {[
              { icon: TrendingUp, stat: "34%", label: "Avg. win-rate lift" },
              { icon: Shield, stat: "10 min", label: "Setup time" },
              { icon: BarChart3, stat: "1,200+", label: "Deals analyzed daily" },
            ].map(({ icon: Icon, stat, label }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-1 rounded-xl bg-white/70 backdrop-blur border border-slate-200/60 p-4"
              >
                <Icon className="h-5 w-5 text-brand-500 mb-1" />
                <span className="text-2xl font-bold text-slate-900">{stat}</span>
                <span className="text-sm text-slate-500">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Dashboard Preview ──────────────── */}
        {/* A mock UI preview to show what the product looks like.
            Uses glass-morphism and subtle shadows for depth. */}
        <div className="animate-fade-in-up delay-400 mt-20 mx-auto max-w-5xl">
          <div className="relative rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-200/50 overflow-hidden animate-pulse-glow">
            {/* Top browser chrome bar */}
            <div className="flex items-center gap-2 border-b border-slate-100 px-4 py-3 bg-slate-50/80">
              <div className="h-3 w-3 rounded-full bg-red-400" />
              <div className="h-3 w-3 rounded-full bg-amber-400" />
              <div className="h-3 w-3 rounded-full bg-green-400" />
              <div className="ml-4 h-5 flex-1 max-w-sm rounded-md bg-slate-100" />
            </div>

            {/* Mock dashboard content */}
            <div className="p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Win Rate card */}
              <div className="rounded-xl bg-gradient-to-br from-brand-50 to-brand-100 p-5 border border-brand-200/50">
                <p className="text-xs font-medium text-brand-600 uppercase tracking-wider">Win Rate</p>
                <p className="mt-1 text-3xl font-bold text-brand-700">62%</p>
                <p className="text-xs text-brand-500 mt-1">↑ 8% vs last month</p>
              </div>
              {/* Deals Analyzed card */}
              <div className="rounded-xl bg-gradient-to-br from-emerald-50 to-emerald-100 p-5 border border-emerald-200/50">
                <p className="text-xs font-medium text-emerald-600 uppercase tracking-wider">Deals Analyzed</p>
                <p className="mt-1 text-3xl font-bold text-emerald-700">847</p>
                <p className="text-xs text-emerald-500 mt-1">This quarter</p>
              </div>
              {/* AI Insights card */}
              <div className="rounded-xl bg-gradient-to-br from-amber-50 to-amber-100 p-5 border border-amber-200/50">
                <p className="text-xs font-medium text-amber-600 uppercase tracking-wider">AI Insights</p>
                <p className="mt-1 text-3xl font-bold text-amber-700">23</p>
                <p className="text-xs text-amber-500 mt-1">New this week</p>
              </div>
              {/* Chart placeholder */}
              <div className="sm:col-span-2 rounded-xl bg-slate-50 border border-slate-200 p-5 flex flex-col gap-2">
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Weekly Win Rate Trend</p>
                <div className="flex items-end gap-1.5 h-24 mt-2">
                  {[40, 55, 48, 62, 58, 70, 65, 72, 68, 75, 80, 78].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t bg-brand-400/70 transition-all hover:bg-brand-500"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
              {/* Recent loss reasons */}
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-5">
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-3">Top Loss Reasons</p>
                {["Pricing objection", "Missing feature", "Competitor chosen"].map((reason, i) => (
                  <div key={reason} className="flex items-center gap-2 mb-2 last:mb-0">
                    <div className="h-2 w-2 rounded-full bg-red-400" />
                    <span className="text-xs text-slate-600">{reason}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
