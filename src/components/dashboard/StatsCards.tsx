/**
 * ============================================
 * Stats Cards Component
 * ============================================
 * Displays key performance metrics at the top of the dashboard.
 *
 * Cards shown:
 *   1. Win Rate     — percentage of deals won
 *   2. Deals Won    — total number won this quarter
 *   3. Deals Lost   — total number lost this quarter
 *   4. Avg Deal Size — average revenue per closed deal
 *
 * All data is MOCK/hardcoded for now.
 * In production, this would fetch from a Supabase table
 * or an API route that queries CRM data.
 *
 * Each card shows:
 *   - Icon in a colored circle
 *   - Metric name
 *   - Large number
 *   - Change indicator (up/down % vs last period)
 */

import {
  TrendingUp,
  TrendingDown,
  Trophy,
  XCircle,
  DollarSign,
  Target,
} from "lucide-react";

/* ── Mock data ─────────────────────────────── */
const STATS = [
  {
    label: "Win Rate",
    value: "62%",
    change: "+8%",
    changeType: "positive" as const,
    icon: Target,
    iconBg: "bg-brand-100",
    iconColor: "text-brand-600",
  },
  {
    label: "Deals Won",
    value: "47",
    change: "+12",
    changeType: "positive" as const,
    icon: Trophy,
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-600",
  },
  {
    label: "Deals Lost",
    value: "29",
    change: "-5",
    changeType: "positive" as const, // Losing fewer is positive!
    icon: XCircle,
    iconBg: "bg-red-100",
    iconColor: "text-red-500",
  },
  {
    label: "Avg Deal Size",
    value: "$14.2K",
    change: "+$1.8K",
    changeType: "positive" as const,
    icon: DollarSign,
    iconBg: "bg-amber-100",
    iconColor: "text-amber-600",
  },
] as const;

export default function StatsCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {STATS.map((stat) => {
        const Icon = stat.icon;
        const isPositive = stat.changeType === "positive";

        return (
          <div
            key={stat.label}
            className="rounded-xl border border-slate-200 bg-white p-5 hover:shadow-lg hover:shadow-slate-100 transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-3">
              {/* Icon */}
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-lg ${stat.iconBg}`}
              >
                <Icon className={`h-5 w-5 ${stat.iconColor}`} />
              </div>

              {/* Change badge */}
              <div
                className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${
                  isPositive
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-red-50 text-red-700"
                }`}
              >
                {isPositive ? (
                  <TrendingUp className="h-3 w-3" />
                ) : (
                  <TrendingDown className="h-3 w-3" />
                )}
                {stat.change}
              </div>
            </div>

            {/* Label and value */}
            <p className="text-sm text-slate-500">{stat.label}</p>
            <p className="text-2xl font-bold text-slate-900 mt-0.5">
              {stat.value}
            </p>
          </div>
        );
      })}
    </div>
  );
}
