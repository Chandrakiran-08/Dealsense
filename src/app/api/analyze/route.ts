/**
 * ============================================
 * AI Analyze API Route — src/app/api/analyze/route.ts
 * ============================================
 * Accepts a sales call transcript and returns structured
 * AI analysis using the Groq API (LLaMA 3.1 8B Instant).
 *
 * Endpoint: POST /api/analyze
 * Body:     { "transcript": "..." }
 * Returns:  { "dealStatus": "...", "primaryObjection": "...", "coachingTip": "..." }
 *
 * How it works:
 *   1. Receives transcript text from the frontend
 *   2. Sends it to Groq's OpenAI-compatible API
 *   3. Uses response_format: { type: "json_object" } to force strict JSON
 *   4. Parses the response and returns the structured analysis
 *
 * Auth: Uses GROQ_API_KEY from environment variables (server-only,
 *       never exposed to the browser since there's no NEXT_PUBLIC_ prefix).
 */

import { NextResponse } from "next/server";

/* ── Groq API configuration ───────────────── */
const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";
const GROQ_MODEL = "llama-3.1-8b-instant";

/* ── System prompt ─────────────────────────── */
// Instructs the AI to analyze a sales call transcript
// and return ONLY a JSON object with three specific fields.
const SYSTEM_PROMPT = `You are an expert B2B sales analyst. Your job is to analyze sales call transcripts and provide actionable insights.

When given a sales call transcript, analyze it carefully and return ONLY a valid JSON object with exactly these three fields:

1. "dealStatus" — One of: "Likely Win", "At Risk", "Likely Loss", or "Needs Follow-up". Base this on the overall tone, objections raised, and buyer signals in the conversation.

2. "primaryObjection" — The single biggest objection or concern raised by the prospect. Be specific and concise (1-2 sentences max).

3. "coachingTip" — One actionable coaching tip for the sales rep based on how they handled the call. Focus on what they could do better next time. Be specific and practical (2-3 sentences max).

Return ONLY the JSON object. Do not include any markdown, code fences, explanations, or extra text.`;

export async function POST(request: Request) {
  try {
    // ── Validate API key exists ─────────────
    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey || apiKey === "your-groq-api-key-here") {
      return NextResponse.json(
        { error: "Groq API key is not configured. Add GROQ_API_KEY to .env.local" },
        { status: 500 }
      );
    }

    // ── Parse request body ──────────────────
    const body = await request.json();
    const { transcript } = body;

    if (!transcript || typeof transcript !== "string" || transcript.trim().length === 0) {
      return NextResponse.json(
        { error: "Please provide a non-empty transcript to analyze." },
        { status: 400 }
      );
    }

    // Limit transcript length to prevent abuse (roughly ~8000 words)
    if (transcript.length > 50000) {
      return NextResponse.json(
        { error: "Transcript is too long. Please keep it under 50,000 characters." },
        { status: 400 }
      );
    }

    // ── Call Groq API ───────────────────────
    const groqResponse = await fetch(GROQ_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        messages: [
          {
            role: "system",
            content: SYSTEM_PROMPT,
          },
          {
            role: "user",
            content: `Analyze this sales call transcript:\n\n${transcript}`,
          },
        ],
        // Force the model to return valid JSON
        response_format: { type: "json_object" },
        // Keep temperature low for consistent, factual analysis
        temperature: 0.3,
        // Limit output tokens (JSON response should be small)
        max_tokens: 500,
      }),
    });

    // ── Handle Groq API errors ──────────────
    if (!groqResponse.ok) {
      const errorData = await groqResponse.json().catch(() => ({}));
      console.error("Groq API error:", groqResponse.status, errorData);

      return NextResponse.json(
        {
          error: `AI analysis failed (${groqResponse.status}). ${
            errorData?.error?.message || "Please try again."
          }`,
        },
        { status: groqResponse.status }
      );
    }

    // ── Parse Groq response ─────────────────
    const groqData = await groqResponse.json();

    // The AI's response text is in choices[0].message.content
    const aiContent = groqData.choices?.[0]?.message?.content;

    if (!aiContent) {
      return NextResponse.json(
        { error: "AI returned an empty response. Please try again." },
        { status: 500 }
      );
    }

    // Parse the JSON string from the AI
    const analysis = JSON.parse(aiContent);

    // ── Return structured response ──────────
    return NextResponse.json({
      dealStatus: analysis.dealStatus || "Unknown",
      primaryObjection: analysis.primaryObjection || "No objection detected",
      coachingTip: analysis.coachingTip || "No specific coaching tip",
      // Include metadata about the analysis
      meta: {
        model: GROQ_MODEL,
        tokensUsed: groqData.usage?.total_tokens || 0,
        analyzedAt: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error("Analysis route error:", error);

    // Check if it's a JSON parse error from the AI response
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { error: "AI returned invalid JSON. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}
