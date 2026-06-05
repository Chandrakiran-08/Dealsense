/**
 * ============================================
 * Pricing Section Component
 * ============================================
 * Displays three pricing tiers side by side.
 *
 * Design principles:
 *   - The middle tier ("Growth") is visually highlighted
 *     as the "recommended" plan using a brand gradient
 *     border and a "Most Popular" badge
 *   - Each tier shows: name, price, description, features, CTA
 *   - All CTA buttons link to the signup page
 *   - Fully responsive: stacks on mobile, horizontal on desktop
 *
 * Pricing data is kept in a constant array so it's easy
 * to update without touching JSX.
 */

import Link from "next/link";
import { Check } from "lucide-react";

/* ── Plan data ─────────────────────────────── */
const PLANS = [
  {
    name: "Starter",
    price: "$99",
    period: "/mo",
    description: "For small sales teams getting started with deal analysis.",
    features: [
      "Up to 5 users",
      "1 CRM integration",
      "100 deal analyses / month",
      "Basic AI coaching",
      "Email support",
    ],
    cta: "Start Free Trial",
    highlighted: false,
  },
  {
    name: "Growth",
    price: "$299",
    period: "/mo",
    description: "For scaling teams that want deep insights and call analysis.",
    features: [
      "Up to 25 users",
      "Unlimited CRM integrations",
      "Unlimited deal analyses",
      "Call recording analysis",
      "Advanced AI coaching",
      "Weekly trend reports",
      "Priority support",
    ],
    cta: "Start Free Trial",
    highlighted: true,       // This plan gets the visual emphasis
  },
  {
    name: "Enterprise",
    price: "$999",
    period: "/mo",
    description: "For large organizations needing custom solutions and SLA.",
    features: [
      "Unlimited users",
      "Unlimited everything",
      "Custom AI models",
      "SSO & SAML auth",
      "Dedicated CSM",
      "Custom integrations",
      "99.9% uptime SLA",
      "On-prem deployment option",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
] as const;

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="relative py-24 sm:py-32 bg-slate-50"
    >
      {/* Subtle top gradient decoration */}
      <div className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-300 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ── Section Header ──────────────── */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-600 mb-3">
            Pricing
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-4 text-lg text-slate-500 leading-relaxed">
            Start free for 14 days. No credit card required.
            Upgrade or cancel anytime.
          </p>
        </div>

        {/* ── Pricing Cards Grid ─────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 transition-all duration-300 hover:shadow-xl ${
                plan.highlighted
                  ? /* Highlighted (Growth) plan styling */
                    "bg-white border-2 border-brand-500 shadow-xl shadow-brand-100/50 scale-100 lg:scale-105"
                  : /* Default plan styling */
                    "bg-white border border-slate-200 hover:border-brand-200 hover:shadow-brand-50/50"
              }`}
            >
              {/* "Most Popular" badge — only for highlighted plan */}
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center rounded-full bg-brand-600 px-4 py-1 text-xs font-semibold text-white shadow-lg shadow-brand-600/25">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Plan name */}
              <h3 className="text-lg font-semibold text-slate-900">
                {plan.name}
              </h3>

              {/* Price */}
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-slate-900">
                  {plan.price}
                </span>
                <span className="text-base text-slate-500">{plan.period}</span>
              </div>

              {/* Description */}
              <p className="mt-3 text-sm text-slate-500 leading-relaxed">
                {plan.description}
              </p>

              {/* CTA Button */}
              <Link
                href="/signup"
                className={`mt-8 block w-full rounded-xl py-3 text-center text-sm font-semibold transition-all active:scale-[0.97] ${
                  plan.highlighted
                    ? "bg-brand-600 text-white shadow-lg shadow-brand-600/25 hover:bg-brand-700"
                    : "bg-slate-900 text-white hover:bg-slate-800"
                }`}
              >
                {plan.cta}
              </Link>

              {/* Feature list with checkmarks */}
              <ul className="mt-8 space-y-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm text-slate-600"
                  >
                    <Check
                      className={`h-4 w-4 mt-0.5 flex-shrink-0 ${
                        plan.highlighted ? "text-brand-500" : "text-emerald-500"
                      }`}
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
