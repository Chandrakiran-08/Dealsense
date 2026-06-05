/**
 * ============================================
 * Dashboard Shell Component
 * ============================================
 * Client-side wrapper that manages the sidebar toggle state.
 *
 * Why do we need this?
 * - The dashboard layout (layout.tsx) is a SERVER component
 *   so it can fetch the user securely
 * - But the sidebar open/close toggle needs useState → CLIENT
 * - So we extract the interactive shell into this client component
 *
 * This is a standard Next.js App Router pattern:
 *   Server layout → fetches data
 *     └── Client shell → manages UI state
 *           ├── Sidebar (client)
 *           ├── TopBar (client)
 *           └── {children} (page content, can be server or client)
 */

"use client";

import { useState } from "react";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";

interface DashboardShellProps {
  children: React.ReactNode;
  userName: string | null;
  userEmail: string | null;
}

export default function DashboardShell({
  children,
  userName,
  userEmail,
}: DashboardShellProps) {
  // Controls whether the mobile sidebar drawer is open
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* ── Sidebar (fixed on desktop, drawer on mobile) ── */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* ── Main content area ──────────────── */}
      <div className="flex flex-1 flex-col min-w-0 overflow-hidden">
        {/* Top bar with hamburger toggle */}
        <TopBar
          onMenuClick={() => setSidebarOpen(true)}
          userName={userName ?? undefined}
          userEmail={userEmail ?? undefined}
        />

        {/* Page content — scrollable */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
