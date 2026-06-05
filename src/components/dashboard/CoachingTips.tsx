/**
 * ============================================
 * AI Coaching Tips Component
 * ============================================
 * Displays AI-generated coaching suggestions for the sales team.
 *
 * In production, these would come from the Claude API
 * analyzing CRM data and call transcripts. For now,
 * we show realistic mock tips.
 *
 * Each tip has:
 *   - A priority indicator (High, Medium, Low)
 *   - Title and description
 *   - A "related deal" tag showing what deal it applies to
 *
 * Design: Uses a card list with subtle left-border accents
 * color-coded by priority level.
 */

import { Sparkles, ArrowRight } from "lucide-react";

/* ── Mock coaching tips ────────────────────── */
const COACHING_TIPS = [
  {
    id: 1,
    priority: "High" as const,
    title: "Address pricing earlier in discovery calls",
    description:
      "3 of your last 5 lost deals cited pricing as the main objection. Consider introducing pricing tiers during the first demo to set expectations early.",
    relatedDeal: "Acme Corp",
    priorityColor: "border-l-red-500 bg-red-50/30",
    badgeColor: "bg-red-100 text-red-700",
  },
  {
    id: 2,
    priority: "Medium" as const,
    title: "Prepare competitive battle cards for Competitor X",
    description:
      "Competitor X was mentioned in 4 calls this week. Create a comparison sheet highlighting your unique advantages in AI analytics and integration speed.",
    relatedDeal: "TechFlow Inc",
    priorityColor: "border-l-amber-500 bg-amber-50/30",
    badgeColor: "bg-amber-100 text-amber-700",
  },
  {
    id: 3,
    priority: "Low" as const,
    title: "Follow up on stalled demo-stage deals",
    description:
      "You have 6 deals that haven't progressed past the demo stage in 14+ days. Schedule follow-up calls with personalized value recaps.",
    relatedDeal: "Multiple deals",
    priorityColor: "border-l-blue-500 bg-blue-50/30",
    badgeColor: "bg-blue-100 text-blue-700",
  },
] as const;

export default function CoachingTips() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white">
      {/* ── Card header ────────────────────── */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-brand-500" />
          <h3 className="text-sm font-semibold text-slate-900">
            AI Coaching Tips
          </h3>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 border border-brand-200 px-2 py-0.5 text-xs font-medium text-brand-600">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-500" />
          </span>
          Powered by AI
        </span>
      </div>

      {/* ── Tips list ──────────────────────── */}
      <div className="divide-y divide-slate-100">
        {COACHING_TIPS.map((tip) => (
          <div
            key={tip.id}
            className={`px-5 py-4 border-l-4 ${tip.priorityColor} hover:bg-slate-50/50 transition-colors`}
          >
            {/* Priority badge + Related deal */}
            <div className="flex items-center gap-2 mb-2">
              <span
                className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold ${tip.badgeColor}`}
              >
                {tip.priority}
              </span>
              <span className="text-xs text-slate-400">
                Related: {tip.relatedDeal}
              </span>
            </div>

            {/* Title */}
            <h4 className="text-sm font-semibold text-slate-900 mb-1">
              {tip.title}
            </h4>

            {/* Description */}
            <p className="text-xs text-slate-500 leading-relaxed">
              {tip.description}
            </p>
          </div>
        ))}
      </div>

      {/* ── Footer link ────────────────────── */}
      <div className="px-5 py-3 border-t border-slate-100">
        <button className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:text-brand-700 transition-colors">
          View all insights
          <ArrowRight className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
}
