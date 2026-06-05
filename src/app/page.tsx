/**
 * ============================================
 * Landing Page — src/app/page.tsx
 * ============================================
 * This is the root page of the application (route: "/").
 * It assembles all the landing page sections in order:
 *
 *   1. Navbar    — Sticky top navigation
 *   2. Hero      — Above-the-fold headline + CTA
 *   3. Features  — Three core value propositions
 *   4. Pricing   — Three pricing tiers
 *   5. CTA       — Final call-to-action banner
 *   6. Footer    — Links + brand identity
 *
 * This is a SERVER component — no "use client" directive.
 * Next.js renders it on the server for fast initial load
 * and better SEO. Child components that need interactivity
 * (like Navbar with its mobile menu) mark themselves
 * as "use client" individually.
 */

import { Navbar, Hero, Features, Pricing, CTA, Footer } from "@/components/landing";

export default function LandingPage() {
  return (
    <>
      {/* Sticky navigation */}
      <Navbar />

      {/* Main content — uses <main> for semantic HTML and accessibility */}
      <main className="flex-1">
        <Hero />
        <Features />
        <Pricing />
        <CTA />
      </main>

      {/* Site footer */}
      <Footer />
    </>
  );
}
