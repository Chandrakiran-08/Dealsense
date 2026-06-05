/**
 * ============================================
 * Navbar Component
 * ============================================
 * Sticky navigation bar at the top of the landing page.
 *
 * Features:
 *   - Brand logo on the left
 *   - Navigation links in the center (hidden on mobile, shown on desktop)
 *   - CTA button on the right
 *   - Mobile hamburger menu with slide-down panel
 *   - Glass-morphism background effect on scroll
 *
 * "use client" is required because we use React hooks
 * (useState) for the mobile menu toggle.
 */

"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Zap } from "lucide-react";

/* ── Navigation link data ──────────────────── */
const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "How It Works", href: "#how-it-works" },
];

export default function Navbar() {
  // Controls whether the mobile menu drawer is visible
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav
      id="navbar"
      className="sticky top-0 z-50 glass border-b border-slate-200/60"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">

          {/* ── Brand Logo ─────────────────────── */}
          <Link href="/" className="flex items-center gap-2 group">
            {/* Zap icon represents AI / lightning analysis */}
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white transition-transform group-hover:scale-110">
              <Zap className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">
              Deal<span className="text-brand-600">Sense</span>
            </span>
          </Link>

          {/* ── Desktop Links (hidden below md) ── */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* ── Desktop CTA ────────────────────── */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/login"
              className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors"
            >
              Log In
            </Link>
            <Link
              href="/signup"
              id="navbar-cta"
              className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand-700 transition-all hover:shadow-md active:scale-[0.97]"
            >
              Start Free Trial
            </Link>
          </div>

          {/* ── Mobile Hamburger Toggle ────────── */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100 transition-colors"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* ── Mobile Menu Drawer ─────────────── */}
      {/* Uses max-height animation for a smooth slide-down effect */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          mobileOpen ? "max-h-80 border-t border-slate-200/60" : "max-h-0"
        }`}
      >
        <div className="space-y-1 px-4 py-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-600 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <hr className="my-2 border-slate-200" />
          <Link
            href="/login"
            className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-600 transition-colors"
          >
            Log In
          </Link>
          <Link
            href="/signup"
            className="block rounded-lg bg-brand-600 px-3 py-2.5 text-center text-sm font-semibold text-white hover:bg-brand-700 transition-colors"
          >
            Start Free Trial
          </Link>
        </div>
      </div>
    </nav>
  );
}
