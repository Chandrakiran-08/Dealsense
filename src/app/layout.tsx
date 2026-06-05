/**
 * ============================================
 * Root Layout — src/app/layout.tsx
 * ============================================
 * This is the top-level layout that wraps EVERY page in the app.
 * It sets up:
 *   1. Global fonts (Geist Sans + Geist Mono from Google Fonts)
 *   2. SEO metadata (title, description, open-graph)
 *   3. The <html> and <body> structure
 *
 * In Next.js App Router, layout.tsx files are "persistent" —
 * they don't re-render when navigating between child pages,
 * which makes them perfect for shared chrome like fonts.
 */

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

/* ── Font Configuration ────────────────────── */
// next/font automatically self-hosts fonts — no external requests at runtime.
// We create CSS variables so Tailwind can reference them.
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",          // Prevents invisible text during font load
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

/* ── SEO Metadata ──────────────────────────── */
export const metadata: Metadata = {
  title: {
    default: "DealSense — Know Exactly Why You Lose Deals",
    template: "%s | DealSense",           // Child pages can set their own title
  },
  description:
    "DealSense helps B2B sales teams understand exactly why they win and lose deals by analyzing CRM data and call transcripts with AI.",
  keywords: [
    "B2B sales",
    "deal analysis",
    "win loss analysis",
    "sales coaching",
    "CRM analytics",
    "AI sales intelligence",
  ],
  openGraph: {
    title: "DealSense — Know Exactly Why You Lose Deals",
    description:
      "AI-powered win/loss analysis for B2B sales teams. Connect your CRM, analyze calls, get actionable coaching.",
    type: "website",
    locale: "en_US",
  },
};

/* ── Layout Component ──────────────────────── */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      /* Attach font CSS variables to the root element so every
         descendant can inherit them via Tailwind's font-sans / font-mono. */
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
