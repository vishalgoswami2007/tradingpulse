// src/pages/LandingPage.tsx

import Navbar from "../components/layout/Navbar";
import { Hero } from "../components/landing/Hero";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-accent selection:text-background">
      <Navbar />
      <main>
        <Hero />
        {/* <Features /> */}
        {/* <Pricing /> */}
      </main>
    </div>
  );
}