/**
 * ============================================
 * Integrations Page — src/app/dashboard/integrations/page.tsx
 * ============================================
 * Shows integration cards for CRM and call recording tools.
 *
 * Supported integrations:
 *   - HubSpot (CRM)
 *   - Salesforce (CRM)
 *   - Zoom (Call recording)
 *   - Gong (Call recording)
 *
 * Each card has a "Connect" button that toggles to a
 * "Connected" state when clicked. No actual OAuth flow
 * is implemented yet — this is purely UI.
 *
 * "use client" is required for useState (connection status toggle).
 */

"use client";

import { useState } from "react";
import {
  Plug,
  Check,
  Loader2,
  ExternalLink,
  Database,
  Headphones,
} from "lucide-react";

/* ── Integration data ──────────────────────── */
// Each integration defines its visual appearance and category.
// The `connected` state is managed in component state.
interface Integration {
  id: string;
  name: string;
  description: string;
  category: "CRM" | "Call Recording";
  icon: string;        // Emoji icon (simple & universally supported)
  color: string;       // Background color for the icon container
  features: string[];  // What this integration enables
}

const INTEGRATIONS: Integration[] = [
  {
    id: "hubspot",
    name: "HubSpot",
    description:
      "Sync your HubSpot deals, contacts, and pipeline stages automatically.",
    category: "CRM",
    icon: "🟠",
    color: "bg-orange-100",
    features: ["Deal sync", "Contact import", "Pipeline stages", "Activity logs"],
  },
  {
    id: "salesforce",
    name: "Salesforce",
    description:
      "Connect Salesforce to import opportunities, accounts, and win/loss data.",
    category: "CRM",
    icon: "☁️",
    color: "bg-blue-100",
    features: ["Opportunity sync", "Account data", "Reports", "Custom fields"],
  },
  {
    id: "zoom",
    name: "Zoom",
    description:
      "Analyze your Zoom call recordings to extract key moments and objections.",
    category: "Call Recording",
    icon: "📹",
    color: "bg-sky-100",
    features: ["Call recording", "Transcript analysis", "Sentiment detection", "Key moments"],
  },
  {
    id: "gong",
    name: "Gong",
    description:
      "Import Gong call data for AI-powered coaching and conversation intelligence.",
    category: "Call Recording",
    icon: "🔔",
    color: "bg-purple-100",
    features: ["Conversation data", "Talk ratios", "Topic tracking", "Deal warnings"],
  },
];

export default function IntegrationsPage() {
  // Track which integrations are "connected" (UI state only)
  const [connectedIds, setConnectedIds] = useState<Set<string>>(new Set());
  // Track which integration is currently "connecting" (loading state)
  const [connectingId, setConnectingId] = useState<string | null>(null);

  /**
   * Simulates connecting an integration.
   * In production, this would kick off an OAuth flow.
   * For now, it just shows a loading spinner for 1.5 seconds
   * and then marks the integration as connected.
   */
  async function handleConnect(integrationId: string) {
    setConnectingId(integrationId);

    // Simulate a network request delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Mark as connected
    setConnectedIds((prev) => {
      const next = new Set(prev);
      next.add(integrationId);
      return next;
    });

    setConnectingId(null);
  }

  /**
   * Simulates disconnecting an integration.
   */
  function handleDisconnect(integrationId: string) {
    setConnectedIds((prev) => {
      const next = new Set(prev);
      next.delete(integrationId);
      return next;
    });
  }

  // Split integrations by category for organized display
  const crmIntegrations = INTEGRATIONS.filter((i) => i.category === "CRM");
  const callIntegrations = INTEGRATIONS.filter((i) => i.category === "Call Recording");

  return (
    <div className="space-y-8">
      {/* ── Page description ───────────────── */}
      <div>
        <p className="text-sm text-slate-500 max-w-2xl">
          Connect your existing sales tools to let DealSense analyze your
          pipeline and call data. All integrations sync automatically once
          connected.
        </p>
      </div>

      {/* ── CRM Integrations Section ───────── */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <Database className="h-4 w-4 text-slate-400" />
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
            CRM Integrations
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {crmIntegrations.map((integration) => (
            <IntegrationCard
              key={integration.id}
              integration={integration}
              isConnected={connectedIds.has(integration.id)}
              isConnecting={connectingId === integration.id}
              onConnect={() => handleConnect(integration.id)}
              onDisconnect={() => handleDisconnect(integration.id)}
            />
          ))}
        </div>
      </section>

      {/* ── Call Recording Integrations Section ── */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <Headphones className="h-4 w-4 text-slate-400" />
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
            Call Recording
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {callIntegrations.map((integration) => (
            <IntegrationCard
              key={integration.id}
              integration={integration}
              isConnected={connectedIds.has(integration.id)}
              isConnecting={connectingId === integration.id}
              onConnect={() => handleConnect(integration.id)}
              onDisconnect={() => handleDisconnect(integration.id)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

/* ── Integration Card Sub-Component ────────── */
// Extracted as a separate component for readability.
// Defined in the same file since it's only used here.

interface IntegrationCardProps {
  integration: Integration;
  isConnected: boolean;
  isConnecting: boolean;
  onConnect: () => void;
  onDisconnect: () => void;
}

function IntegrationCard({
  integration,
  isConnected,
  isConnecting,
  onConnect,
  onDisconnect,
}: IntegrationCardProps) {
  return (
    <div
      className={`rounded-xl border p-5 transition-all duration-300 ${
        isConnected
          ? "border-emerald-300 bg-emerald-50/30 shadow-sm"
          : "border-slate-200 bg-white hover:border-brand-200 hover:shadow-md"
      }`}
    >
      {/* ── Top row: Icon + Name + Status ── */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          {/* Integration icon */}
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-xl text-2xl ${integration.color}`}
          >
            {integration.icon}
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              {integration.name}
            </h3>
            <span className="text-xs text-slate-400 uppercase tracking-wider">
              {integration.category}
            </span>
          </div>
        </div>

        {/* Connected badge */}
        {isConnected && (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700">
            <Check className="h-3 w-3" />
            Connected
          </span>
        )}
      </div>

      {/* ── Description ──────────────────── */}
      <p className="text-sm text-slate-500 mb-4 leading-relaxed">
        {integration.description}
      </p>

      {/* ── Feature tags ─────────────────── */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {integration.features.map((feature) => (
          <span
            key={feature}
            className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-600"
          >
            {feature}
          </span>
        ))}
      </div>

      {/* ── Action buttons ───────────────── */}
      <div className="flex items-center gap-2">
        {isConnected ? (
          <>
            {/* Disconnect button */}
            <button
              onClick={onDisconnect}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:border-red-300 hover:text-red-600 transition-all"
            >
              Disconnect
            </button>
            {/* View settings link */}
            <button className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium text-brand-600 hover:bg-brand-50 transition-all">
              <ExternalLink className="h-3.5 w-3.5" />
              Settings
            </button>
          </>
        ) : (
          /* Connect button */
          <button
            onClick={onConnect}
            disabled={isConnecting}
            className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand-700 transition-all disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.97]"
          >
            {isConnecting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Connecting…
              </>
            ) : (
              <>
                <Plug className="h-4 w-4" />
                Connect
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
