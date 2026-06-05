/**
 * ============================================
 * Dashboard Top Bar Component
 * ============================================
 * A horizontal bar at the top of the dashboard content area.
 *
 * Features:
 *   - Mobile hamburger button to open the sidebar
 *   - Page title (dynamic based on current route)
 *   - User avatar/initials badge
 *   - Notification bell (placeholder)
 *
 * Props:
 *   - onMenuClick: () => void — triggers the sidebar open on mobile
 *   - userEmail: string — used to generate initials for the avatar
 *   - userName: string — displayed as greeting
 */

"use client";

import { Menu, Bell } from "lucide-react";
import { usePathname } from "next/navigation";

/* ── Map routes to page titles ─────────────── */
const PAGE_TITLES: Record<string, string> = {
  "/dashboard": "Overview",
  "/dashboard/integrations": "Integrations",
  "/dashboard/insights": "Deal Insights",
  "/dashboard/test": "AI Call Analyzer",
  "/dashboard/settings": "Settings",
};

interface TopBarProps {
  onMenuClick: () => void;  // Opens sidebar on mobile
  userEmail?: string;       // For avatar initials
  userName?: string;        // For greeting
}

export default function TopBar({ onMenuClick, userEmail, userName }: TopBarProps) {
  const pathname = usePathname();

  // Get the page title from the route, fallback to "Dashboard"
  const pageTitle = PAGE_TITLES[pathname] || "Dashboard";

  // Generate initials from user name or email for the avatar
  const initials = userName
    ? userName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : userEmail
    ? userEmail[0].toUpperCase()
    : "U";

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-4 sm:px-6 bg-white/80 backdrop-blur-sm border-b border-slate-200">

      {/* ── Left side: Hamburger + Page title ── */}
      <div className="flex items-center gap-3">
        {/* Mobile hamburger — hidden on desktop (sidebar is always visible) */}
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5 text-slate-600" />
        </button>

        <div>
          <h1 className="text-lg font-semibold text-slate-900">{pageTitle}</h1>
          {userName && (
            <p className="text-xs text-slate-500 hidden sm:block">
              Welcome back, {userName.split(" ")[0]}
            </p>
          )}
        </div>
      </div>

      {/* ── Right side: Notifications + Avatar ── */}
      <div className="flex items-center gap-3">
        {/* Notification bell (placeholder — no real notifications yet) */}
        <button
          className="relative p-2 rounded-lg hover:bg-slate-100 transition-colors"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5 text-slate-500" />
          {/* Red dot indicator for unread notifications */}
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500" />
        </button>

        {/* User avatar with initials */}
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-brand-700 text-xs font-bold">
            {initials}
          </div>
          <span className="hidden sm:block text-sm font-medium text-slate-700 max-w-[120px] truncate">
            {userName || userEmail || "User"}
          </span>
        </div>
      </div>
    </header>
  );
}
