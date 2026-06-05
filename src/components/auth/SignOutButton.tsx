/**
 * ============================================
 * Sign Out Button Component
 * ============================================
 * A client component that handles signing out.
 *
 * Why is this a separate component?
 * - The dashboard page is a SERVER component (for security)
 * - Sign out needs onClick handler → requires "use client"
 * - So we extract just the button into a client component
 *
 * This is a common Next.js pattern: keep pages as server
 * components for security, and extract interactive bits
 * into small client components.
 */

"use client";

import { useRouter } from "next/navigation";
import { LogOut, Loader2 } from "lucide-react";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function SignOutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSignOut() {
    setLoading(true);

    const supabase = createClient();

    // Sign out clears the session from Supabase and removes cookies
    await supabase.auth.signOut();

    // Refresh the page to clear any cached server component data,
    // then redirect to the landing page
    router.refresh();
    router.push("/");
  }

  return (
    <button
      onClick={handleSignOut}
      disabled={loading}
      className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <LogOut className="h-4 w-4" />
      )}
      Sign Out
    </button>
  );
}
