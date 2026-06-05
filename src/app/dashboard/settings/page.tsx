/**
 * ============================================
 * Settings Page (Placeholder)
 * ============================================
 * Placeholder for the /dashboard/settings route.
 * Future features:
 *   - Account profile management
 *   - Team member invitations
 *   - Billing / Stripe subscription management
 *   - Notification preferences
 *   - API key management
 */

import { Settings } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <div className="rounded-2xl border border-slate-200 bg-white p-12 shadow-sm max-w-md">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 mb-6">
          <Settings className="h-8 w-8 text-slate-600" />
        </div>
        <h2 className="text-xl font-bold text-slate-900 mb-2">
          Settings
        </h2>
        <p className="text-sm text-slate-500 leading-relaxed">
          Account settings, team management, billing, and notification
          preferences will be available here soon.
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
