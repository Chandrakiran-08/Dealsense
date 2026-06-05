/**
 * ============================================
 * Features Section Component
 * ============================================
 * Showcases the three core value propositions of DealSense:
 *   1. Connect your CRM
 *   2. Analyze Call Recordings
 *   3. Get Actionable Coaching
 *
 * Each feature is displayed as a card with:
 *   - An icon in a branded circle
 *   - A headline and description
 *   - A subtle hover effect for interactivity
 *
 * Design notes:
 *   - Cards use a consistent grid layout
 *   - Icons from Lucide for clean, scalable SVGs
 *   - Section has a "How It Works" anchor for the navbar link
 */

import { Database, Headphones, Target } from "lucide-react";

/* ── Feature data ──────────────────────────── */
// Keeping data separate from JSX makes it easy to
// add/remove features without touching layout code.
const FEATURES = [
  {
    icon: Database,
    title: "Connect Your CRM",
    description:
      "Plug in HubSpot or Salesforce in one click. DealSense automatically ingests your pipeline data — every deal, every stage, every outcome — with zero manual entry.",
    gradient: "from-blue-500 to-brand-600",
    bgLight: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    icon: Headphones,
    title: "Analyze Call Recordings",
    description:
      "Connect Zoom or Gong to let our AI listen to your sales calls. It extracts objections, competitor mentions, sentiment shifts, and key moments automatically.",
    gradient: "from-brand-500 to-violet-600",
    bgLight: "bg-violet-50",
    iconColor: "text-violet-600",
  },
  {
    icon: Target,
    title: "Get Actionable Coaching",
    description:
      "Receive AI-generated coaching tips personalized to each rep and deal. Know exactly what to say, what to avoid, and which deals need attention right now.",
    gradient: "from-emerald-500 to-teal-600",
    bgLight: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },
] as const;

export default function Features() {
  return (
    <section
      id="features"
      className="relative py-24 sm:py-32 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ── Section Header ──────────────── */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-600 mb-3">
            How It Works
          </p>
          <h2
            id="how-it-works"
            className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight"
          >
            Three Steps to{" "}
            <span className="text-gradient">Close More Deals</span>
          </h2>
          <p className="mt-4 text-lg text-slate-500 leading-relaxed">
            DealSense turns your existing CRM and call data into a
            revenue-boosting engine. Here&apos;s how.
          </p>
        </div>

        {/* ── Feature Cards Grid ─────────── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group relative rounded-2xl border border-slate-200 bg-white p-8 hover:border-brand-300 hover:shadow-xl hover:shadow-brand-100/50 transition-all duration-300"
              >
                {/* Step number badge */}
                <div className="absolute -top-3 -left-3 flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white shadow-md">
                  {index + 1}
                </div>

                {/* Icon */}
                <div
                  className={`mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl ${feature.bgLight} group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className={`h-7 w-7 ${feature.iconColor}`} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-500 leading-relaxed">
                  {feature.description}
                </p>

                {/* Bottom gradient accent line (appears on hover) */}
                <div
                  className={`absolute bottom-0 left-0 h-1 w-0 rounded-b-2xl bg-gradient-to-r ${feature.gradient} transition-all duration-500 group-hover:w-full`}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
