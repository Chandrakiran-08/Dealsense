/**
 * ============================================
 * Landing Components — Barrel Export
 * ============================================
 * A barrel file re-exports all landing page components
 * from a single entry point. This keeps imports clean:
 *
 *   import { Navbar, Hero, Features } from "@/components/landing";
 *
 * Instead of importing each file individually.
 */

export { default as Navbar } from "./Navbar";
export { default as Hero } from "./Hero";
export { default as Features } from "./Features";
export { default as Pricing } from "./Pricing";
export { default as CTA } from "./CTA";
export { default as Footer } from "./Footer";
