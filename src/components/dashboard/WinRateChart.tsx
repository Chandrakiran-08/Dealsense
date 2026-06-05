/**
 * ============================================
 * Win Rate Chart Component
 * ============================================
 * A line chart showing weekly win rate trends over time.
 *
 * Uses the Recharts library — a composable charting library
 * built on React components and D3 under the hood.
 *
 * Chart features:
 *   - Area chart with gradient fill
 *   - Tooltip on hover showing exact values
 *   - Responsive container that scales to parent width
 *   - Custom styled axes
 *
 * "use client" is required because Recharts components
 * use browser APIs (DOM measurement, event handlers).
 *
 * All data is MOCK. In production, this would come from
 * a Supabase query or API route.
 */

"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { TrendingUp } from "lucide-react";

/* ── Mock chart data ───────────────────────── */
// Each entry represents one week's win rate percentage.
const CHART_DATA = [
  { week: "W1", winRate: 48, deals: 12 },
  { week: "W2", winRate: 52, deals: 15 },
  { week: "W3", winRate: 45, deals: 10 },
  { week: "W4", winRate: 58, deals: 18 },
  { week: "W5", winRate: 55, deals: 14 },
  { week: "W6", winRate: 62, deals: 20 },
  { week: "W7", winRate: 59, deals: 16 },
  { week: "W8", winRate: 65, deals: 22 },
  { week: "W9", winRate: 61, deals: 19 },
  { week: "W10", winRate: 68, deals: 24 },
  { week: "W11", winRate: 64, deals: 21 },
  { week: "W12", winRate: 72, deals: 26 },
];

/**
 * Custom tooltip that shows on chart hover.
 * Recharts calls this component with the hovered data point.
 */
function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ value: number; payload: { deals: number } }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 shadow-lg">
      <p className="text-xs font-semibold text-slate-900 mb-1">{label}</p>
      <p className="text-xs text-brand-600">
        Win Rate: <span className="font-bold">{payload[0].value}%</span>
      </p>
      <p className="text-xs text-slate-500">
        Deals: {payload[0].payload.deals}
      </p>
    </div>
  );
}

export default function WinRateChart() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white">
      {/* ── Card header ────────────────────── */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-emerald-500" />
          <h3 className="text-sm font-semibold text-slate-900">
            Weekly Win Rate
          </h3>
        </div>
        <span className="text-xs text-slate-400">Last 12 weeks</span>
      </div>

      {/* ── Chart ──────────────────────────── */}
      <div className="px-2 py-4 sm:px-4">
        {/*
          ResponsiveContainer makes the chart resize with its parent.
          We give it a fixed height so it doesn't collapse to 0.
        */}
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart
            data={CHART_DATA}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            {/* Grid lines — very subtle for a clean look */}
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#e2e8f0"
              vertical={false}
            />

            {/* X axis (weeks) */}
            <XAxis
              dataKey="week"
              tick={{ fontSize: 12, fill: "#94a3b8" }}
              axisLine={{ stroke: "#e2e8f0" }}
              tickLine={false}
            />

            {/* Y axis (percentage) */}
            <YAxis
              tick={{ fontSize: 12, fill: "#94a3b8" }}
              axisLine={false}
              tickLine={false}
              domain={[30, 80]}
              tickFormatter={(value: number) => `${value}%`}
            />

            {/* Custom tooltip */}
            <Tooltip content={<CustomTooltip />} />

            {/* Gradient fill definition */}
            <defs>
              <linearGradient id="winRateGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4f63f8" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#4f63f8" stopOpacity={0.02} />
              </linearGradient>
            </defs>

            {/* The actual area/line */}
            <Area
              type="monotone"
              dataKey="winRate"
              stroke="#4f63f8"
              strokeWidth={2.5}
              fill="url(#winRateGradient)"
              dot={{ r: 3, fill: "#4f63f8", strokeWidth: 0 }}
              activeDot={{
                r: 6,
                fill: "#4f63f8",
                stroke: "#fff",
                strokeWidth: 2,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
