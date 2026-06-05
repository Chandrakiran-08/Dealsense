/**
 * ============================================
 * Dashboard Overview Page — src/app/dashboard/page.tsx
 * ============================================
 * The main dashboard view that users see after logging in.
 *
 * This page assembles all the dashboard widgets in a grid:
 *   Row 1: Stats cards (4 KPI metrics)
 *   Row 2: Win Rate Chart (left, 2/3 width) + Coaching Tips (right, 1/3)
 *   Row 3: Recent Lost Deals (full width)
 *
 * This is a SERVER component — no "use client" needed.
 * Child widgets that need interactivity (like the chart)
 * mark themselves as "use client" individually.
 *
 * The layout.tsx wrapper handles auth protection,
 * so we don't need to check auth again here.
 */

import StatsCards from "@/components/dashboard/StatsCards";
import WinRateChart from "@/components/dashboard/WinRateChart";
import RecentLostDeals from "@/components/dashboard/RecentLostDeals";
import CoachingTips from "@/components/dashboard/CoachingTips";

export default function DashboardOverviewPage() {
  return (
    <div className="space-y-6">
      {/* ── Row 1: KPI Stat Cards ──────────── */}
      {/* 4 cards showing Win Rate, Deals Won, Deals Lost, Avg Deal Size */}
      <StatsCards />

      {/* ── Row 2: Chart + Coaching Tips ───── */}
      {/* On desktop: chart takes 2/3 width, tips take 1/3.
          On mobile: they stack vertically. */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <WinRateChart />
        </div>
        <div className="lg:col-span-1">
          <CoachingTips />
        </div>
      </div>

      {/* ── Row 3: Recent Lost Deals ───────── */}
      <RecentLostDeals />
    </div>
  );
}
