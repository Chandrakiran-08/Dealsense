/**
 * ============================================
 * AI Test Page — src/app/dashboard/test/page.tsx
 * ============================================
 * A testing UI for the /api/analyze endpoint.
 *
 * Features:
 *   - Large textarea for pasting a sales call transcript
 *   - Sample transcript button (pre-fills with example data)
 *   - Submit button with loading state
 *   - Result cards displaying: Deal Status, Primary Objection, Coaching Tip
 *   - Error handling with user-friendly messages
 *   - Metadata display (model, tokens, timestamp)
 *
 * "use client" is required for useState, fetch, and event handlers.
 */

"use client";

import { useState } from "react";
import {
  Sparkles,
  Loader2,
  AlertTriangle,
  Target,
  ShieldAlert,
  Lightbulb,
  Clock,
  Cpu,
  Zap,
  FileText,
} from "lucide-react";

/* ── Sample transcript for easy testing ────── */
const SAMPLE_TRANSCRIPT = `Sales Rep: Hi Sarah, thanks for taking my call today. I wanted to follow up on the demo we did last week for DealSense. How are you feeling about everything?

Prospect: Hi Mark. The demo was impressive, I'll give you that. The AI analysis features are really cool. But honestly, I've been talking to our CFO and we have some concerns.

Sales Rep: Of course, I'd love to hear them. What's on your mind?

Prospect: Well, the main thing is pricing. At $299 per month for our team size, that's about $3,600 a year. We're already paying for Salesforce and Gong, so adding another tool to the stack is a tough sell internally.

Sales Rep: I totally understand budget constraints. Have you considered that DealSense could actually replace some of the analytics tools you're currently paying for separately?

Prospect: Maybe, but we're locked into annual contracts with our current vendors. And honestly, your competitor InsightIQ quoted us at $199 per month for similar features.

Sales Rep: That's good to know. I think where DealSense really differentiates is our AI coaching engine — InsightIQ doesn't have anything comparable. Our customers typically see a 34% improvement in win rates within the first quarter.

Prospect: Those numbers sound great on paper, but how do I know they'll apply to our team? We're a small team of 8 reps and our deal cycles are pretty long — usually 6 to 9 months.

Sales Rep: Great question. I can connect you with a customer in a similar industry and team size who saw significant results. Would that be helpful?

Prospect: Yeah, that would actually be great. But I need to be upfront — we're not making any decisions until Q3. Our budget is basically frozen until July.

Sales Rep: Understood. How about I set up that customer reference call and we reconnect in early July to discuss next steps?

Prospect: That works for me. Send me some times and I'll get it on the calendar.

Sales Rep: Perfect, I'll send that over today. Thanks for your time, Sarah.`;

/* ── Type for API response ─────────────────── */
interface AnalysisResult {
  dealStatus: string;
  primaryObjection: string;
  coachingTip: string;
  meta?: {
    model: string;
    tokensUsed: number;
    analyzedAt: string;
  };
}

export default function TestAIPage() {
  const [transcript, setTranscript] = useState("");
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  /**
   * Sends the transcript to /api/analyze and displays the result.
   */
  async function handleAnalyze() {
    if (!transcript.trim()) {
      setError("Please paste a sales call transcript first.");
      return;
    }

    setError(null);
    setResult(null);
    setLoading(true);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Analysis failed. Please try again.");
        return;
      }

      setResult(data);
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  /**
   * Pre-fills the textarea with a sample transcript.
   */
  function handleLoadSample() {
    setTranscript(SAMPLE_TRANSCRIPT);
    setResult(null);
    setError(null);
  }

  /**
   * Returns a color scheme based on the deal status.
   */
  function getStatusStyle(status: string) {
    const s = status.toLowerCase();
    if (s.includes("win")) return { bg: "bg-emerald-100", text: "text-emerald-700", border: "border-emerald-300" };
    if (s.includes("risk")) return { bg: "bg-amber-100", text: "text-amber-700", border: "border-amber-300" };
    if (s.includes("loss")) return { bg: "bg-red-100", text: "text-red-700", border: "border-red-300" };
    return { bg: "bg-blue-100", text: "text-blue-700", border: "border-blue-300" };
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* ── Page header ────────────────────── */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Sparkles className="h-5 w-5 text-brand-500" />
          <h2 className="text-lg font-bold text-slate-900">AI Call Analyzer</h2>
        </div>
        <p className="text-sm text-slate-500">
          Paste a sales call transcript below and let AI analyze the deal status,
          identify objections, and generate coaching tips.
        </p>
      </div>

      {/* ── Input section ──────────────────── */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex items-center justify-between mb-3">
          <label
            htmlFor="transcript"
            className="flex items-center gap-2 text-sm font-semibold text-slate-700"
          >
            <FileText className="h-4 w-4 text-slate-400" />
            Call Transcript
          </label>
          <button
            onClick={handleLoadSample}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 transition-all"
          >
            <Zap className="h-3 w-3" />
            Load Sample
          </button>
        </div>

        <textarea
          id="transcript"
          value={transcript}
          onChange={(e) => setTranscript(e.target.value)}
          placeholder="Paste your sales call transcript here..."
          rows={12}
          disabled={loading}
          className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 focus:outline-none focus:bg-white transition-all resize-y disabled:opacity-50 disabled:cursor-not-allowed"
        />

        {/* Character count */}
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs text-slate-400">
            {transcript.length.toLocaleString()} / 50,000 characters
          </span>
          <button
            onClick={handleAnalyze}
            disabled={loading || !transcript.trim()}
            className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.97]"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Analyzing…
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                Analyze Transcript
              </>
            )}
          </button>
        </div>
      </div>

      {/* ── Error display ──────────────────── */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-5 py-4 flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-semibold text-red-800">Analysis Failed</p>
            <p className="text-sm text-red-600 mt-1">{error}</p>
          </div>
        </div>
      )}

      {/* ── Results display ────────────────── */}
      {result && (
        <div className="space-y-4 animate-fade-in-up">
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">
            Analysis Results
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Deal Status card */}
            {(() => {
              const style = getStatusStyle(result.dealStatus);
              return (
                <div className={`rounded-xl border ${style.border} ${style.bg} p-5`}>
                  <div className="flex items-center gap-2 mb-3">
                    <Target className={`h-5 w-5 ${style.text}`} />
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Deal Status
                    </span>
                  </div>
                  <p className={`text-xl font-bold ${style.text}`}>
                    {result.dealStatus}
                  </p>
                </div>
              );
            })()}

            {/* Primary Objection card */}
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center gap-2 mb-3">
                <ShieldAlert className="h-5 w-5 text-red-500" />
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Primary Objection
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                {result.primaryObjection}
              </p>
            </div>

            {/* Coaching Tip card */}
            <div className="rounded-xl border border-brand-200 bg-brand-50/50 p-5">
              <div className="flex items-center gap-2 mb-3">
                <Lightbulb className="h-5 w-5 text-brand-600" />
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Coaching Tip
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                {result.coachingTip}
              </p>
            </div>
          </div>

          {/* Metadata bar */}
          {result.meta && (
            <div className="flex flex-wrap items-center gap-4 rounded-lg bg-slate-50 border border-slate-200 px-4 py-2.5">
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Cpu className="h-3.5 w-3.5" />
                Model: <span className="font-medium text-slate-700">{result.meta.model}</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Zap className="h-3.5 w-3.5" />
                Tokens: <span className="font-medium text-slate-700">{result.meta.tokensUsed}</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Clock className="h-3.5 w-3.5" />
                {new Date(result.meta.analyzedAt).toLocaleTimeString()}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
