/**
 * ============================================
 * Dashboard Layout — src/app/dashboard/layout.tsx
 * ============================================
 * This layout wraps ALL pages under /dashboard/*.
 * It provides the persistent sidebar + top bar shell
 * that stays visible as users navigate between
 * Overview, Integrations, Insights, and Settings.
 *
 * Architecture:
 *   ┌──────────────────────────────────────┐
 *   │ Sidebar │ TopBar                     │
 *   │         │───────────────────────────│
 *   │         │                           │
 *   │  Links  │   {children} ← page       │
 *   │         │   content goes here       │
 *   │         │                           │
 *   └──────────────────────────────────────┘
 *
 * This is a SERVER component at the top level — it fetches
 * the user on the server for security. The Sidebar and TopBar
 * are client components (they need interactivity).
 *
 * The sidebar state (open/close on mobile) is managed by a
 * small client wrapper component (DashboardShell).
 */

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import DashboardShell from "@/components/dashboard/DashboardShell";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // ── Server-side auth check ──────────────
  // Verify the user is authenticated before rendering.
  // The middleware already does this, but double-checking
  // in the layout is a best practice for defense-in-depth.
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // If no user, redirect to login (shouldn't reach here
  // because middleware catches it, but just in case)
  if (!user) {
    redirect("/login");
  }

  // Extract user info to pass to the shell
  const userName = user.user_metadata?.full_name || null;
  const userEmail = user.email || null;

  return (
    <DashboardShell userName={userName} userEmail={userEmail}>
      {children}
    </DashboardShell>
  );
}
