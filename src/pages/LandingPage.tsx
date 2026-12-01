// src/pages/LandingPage.tsx

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer"; // Niche hai
import { Hero } from "../components/landing/Hero";
import { Features } from "../components/landing/Features";
import { HowItWorks } from "../components/landing/HowItWorks";
import { LivePreview } from "../components/landing/LivePreview";
import { Pricing } from "../components/landing/Pricing";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-accent selection:text-background font-sans">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <LivePreview />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
}