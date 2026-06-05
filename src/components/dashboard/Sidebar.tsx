/**
 * ============================================
 * Dashboard Sidebar Component
 * ============================================
 * A responsive sidebar navigation for the dashboard.
 *
 * Features:
 *   - Fixed position on desktop (always visible)
 *   - Overlay drawer on mobile (toggle with hamburger)
 *   - Active link highlighting based on current route
 *   - Smooth open/close animation on mobile
 *   - Sign out button at the bottom
 *   - Brand logo at the top
 *
 * Props:
 *   - isOpen: boolean — controls mobile drawer visibility
 *   - onClose: () => void — callback to close the mobile drawer
 *
 * "use client" is required for:
 *   - usePathname() to detect the active route
 *   - onClick handlers for mobile close and sign out
 */

"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Plug,
  Lightbulb,
  Settings,
  Sparkles,
  Zap,
  LogOut,
  X,
  Loader2,
} from "lucide-react";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

/* ── Sidebar navigation items ──────────────── */
// Each item defines a route in the dashboard.
// The icon, label, and href are all you need to add a new page.
const NAV_ITEMS = [
  {
    label: "Overview",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Integrations",
    href: "/dashboard/integrations",
    icon: Plug,
  },
  {
    label: "Deal Insights",
    href: "/dashboard/insights",
    icon: Lightbulb,
  },
  {
    label: "Test AI",
    href: "/dashboard/test",
    icon: Sparkles,
  },
  {
    label: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
] as const;

/* ── Props interface ───────────────────────── */
interface SidebarProps {
  isOpen: boolean;       // Mobile drawer open state
  onClose: () => void;   // Callback to close mobile drawer
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  // Get the current path to highlight the active link
  const pathname = usePathname();
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);

  /**
   * Checks if a nav item is currently active.
   * For "/dashboard" (overview), we do an exact match.
   * For sub-routes like "/dashboard/integrations", we use startsWith.
   */
  function isActive(href: string): boolean {
    if (href === "/dashboard") {
      return pathname === "/dashboard";
    }
    return pathname.startsWith(href);
  }

  /** Sign out handler */
  async function handleSignOut() {
    setSigningOut(true);
    const supabase = createClient();
    await supabase.auth.signOut();
    router.refresh();
    router.push("/");
  }

  return (
    <>
      {/* ── Mobile backdrop overlay ─────────── */}
      {/* Dark semi-transparent overlay behind the drawer on mobile.
          Clicking it closes the sidebar. */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* ── Sidebar panel ──────────────────── */}
      <aside
        className={`
          fixed top-0 left-0 z-50 h-full w-64 flex flex-col
          bg-slate-900 text-slate-300 border-r border-slate-800
          transition-transform duration-300 ease-in-out
          lg:translate-x-0 lg:static lg:z-auto
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* ── Header: Brand + Close button ─── */}
        <div className="flex items-center justify-between px-5 h-16 border-b border-slate-800">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white">
              <Zap className="h-4 w-4" />
            </div>
            <span className="text-lg font-bold text-white">
              Deal<span className="text-brand-400">Sense</span>
            </span>
          </Link>

          {/* Close button — only visible on mobile */}
          <button
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-lg hover:bg-slate-800 transition-colors"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* ── Navigation links ─────────────── */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose} // Close mobile drawer on navigation
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                  transition-all duration-200
                  ${
                    active
                      ? "bg-brand-600/20 text-brand-400 border-l-2 border-brand-400"
                      : "text-slate-400 hover:bg-slate-800 hover:text-white"
                  }
                `}
              >
                <Icon className={`h-5 w-5 flex-shrink-0 ${active ? "text-brand-400" : ""}`} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* ── Footer: Sign out button ──────── */}
        <div className="px-3 py-4 border-t border-slate-800">
          <button
            onClick={handleSignOut}
            disabled={signingOut}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:bg-slate-800 hover:text-white transition-all disabled:opacity-50"
          >
            {signingOut ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <LogOut className="h-5 w-5" />
            )}
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}
