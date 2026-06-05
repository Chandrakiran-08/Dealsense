/**
 * ============================================
 * Deal Insights Page (Placeholder)
 * ============================================
 * Placeholder for the /dashboard/insights route.
 * This will be built out in a future phase with:
 *   - AI-powered deal analysis
 *   - Win/loss pattern detection
 *   - Rep performance breakdowns
 *
 * For now, shows a "coming soon" state so the
 * sidebar link has a valid destination.
 */

import { Lightbulb } from "lucide-react";

export default function InsightsPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <div className="rounded-2xl border border-slate-200 bg-white p-12 shadow-sm max-w-md">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 mb-6">
          <Lightbulb className="h-8 w-8 text-amber-600" />
        </div>
        <h2 className="text-xl font-bold text-slate-900 mb-2">
          Deal Insights
        </h2>
        <p className="text-sm text-slate-500 leading-relaxed">
          AI-powered deal analysis is coming soon. This page will show
          win/loss patterns, competitor intelligence, and personalized
          coaching for every rep on your team.
        </p>
        <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-50 border border-brand-200 px-4 py-2 text-xs font-medium text-brand-600">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" />
          </span>
          Coming in Phase 5
        </div>
      </div>
    </div>
  );
}
