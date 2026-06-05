/**
 * ============================================
 * Recent Lost Deals Component
 * ============================================
 * Shows a table of the 3 most recently lost deals.
 *
 * Each deal shows:
 *   - Deal name (company)
 *   - Deal value
 *   - Loss reason
 *   - Date lost
 *   - Stage where it was lost
 *
 * All data is MOCK for now. In production, this would
 * pull from Supabase or a CRM integration.
 *
 * The loss reason is color-coded by category to help
 * sales managers quickly spot patterns.
 */

import { AlertTriangle, Calendar, Building2 } from "lucide-react";

/* ── Mock lost deal data ───────────────────── */
const LOST_DEALS = [
  {
    id: 1,
    company: "Acme Corp",
    dealValue: "$45,000",
    lossReason: "Pricing objection",
    reasonColor: "bg-amber-100 text-amber-700",
    dateLost: "May 28, 2026",
    stage: "Negotiation",
    contact: "Sarah Chen",
  },
  {
    id: 2,
    company: "TechFlow Inc",
    dealValue: "$28,000",
    lossReason: "Chose competitor",
    reasonColor: "bg-red-100 text-red-700",
    dateLost: "May 25, 2026",
    stage: "Demo",
    contact: "Mark Johnson",
  },
  {
    id: 3,
    company: "GlobalEdge Ltd",
    dealValue: "$62,000",
    lossReason: "Missing feature",
    reasonColor: "bg-violet-100 text-violet-700",
    dateLost: "May 22, 2026",
    stage: "Proposal",
    contact: "Lisa Park",
  },
] as const;

export default function RecentLostDeals() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white">
      {/* ── Card header ────────────────────── */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-red-500" />
          <h3 className="text-sm font-semibold text-slate-900">
            Recent Lost Deals
          </h3>
        </div>
        <span className="text-xs text-slate-400">Last 30 days</span>
      </div>

      {/* ── Deal list ──────────────────────── */}
      <div className="divide-y divide-slate-100">
        {LOST_DEALS.map((deal) => (
          <div
            key={deal.id}
            className="px-5 py-4 hover:bg-slate-50/50 transition-colors"
          >
            {/* Top row: Company + Value */}
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Building2 className="h-4 w-4 text-slate-400" />
                <span className="text-sm font-semibold text-slate-900">
                  {deal.company}
                </span>
              </div>
              <span className="text-sm font-bold text-slate-900">
                {deal.dealValue}
              </span>
            </div>

            {/* Bottom row: Reason badge + Date + Stage */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {/* Color-coded loss reason badge */}
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${deal.reasonColor}`}
                >
                  {deal.lossReason}
                </span>
                <span className="text-xs text-slate-400">
                  Stage: {deal.stage}
                </span>
              </div>
              <div className="flex items-center gap-1 text-xs text-slate-400">
                <Calendar className="h-3 w-3" />
                {deal.dateLost}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── Footer link ────────────────────── */}
      <div className="px-5 py-3 border-t border-slate-100">
        <button className="text-xs font-semibold text-brand-600 hover:text-brand-700 transition-colors">
          View all lost deals →
        </button>
      </div>
    </div>
  );
}
