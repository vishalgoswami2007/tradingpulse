// src/components/landing/HowItWorks.tsx

import { UserPlus, Settings, BellRing } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    step: "01",
    title: "Create Your Account",
    desc: "Sign up in 30 seconds. No credit card required for the 7-day trial.",
  },
  {
    icon: Settings,
    step: "02",
    title: "Configure Your Scanner",
    desc: "Select your watchlist (Stocks or Crypto) and set your RSI/Volume thresholds.",
  },
  {
    icon: BellRing,
    step: "03",
    title: "Get Instant Alerts",
    desc: "Connect your Telegram. Sit back and receive real-time breakout alerts 24/7.",
  },
];

export function HowItWorks() {
  return (
    <section className="py-24 border-t border-border relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#F8FAFC_1px,transparent_1px),linear-gradient(to_bottom,#F8FAFC_1px,transparent_1px)] bg-size[4rem_4rem]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            From Setup to <span className="text-accent">Signal</span> in Minutes.
          </h2>
          <p className="text-muted max-w-2xl mx-auto">No coding required. Just pure automation.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connecting Line (Desktop only) */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-px bg-border z-0" />

          {steps.map((step, i) => (
            <div key={i} className="relative z-10 flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-card border-2 border-border rounded-full flex items-center justify-center mb-6 relative group hover:border-accent transition-colors duration-300">
                <step.icon size={32} className="text-foreground group-hover:text-accent transition-colors" />
                <span className="absolute -top-2 -right-2 bg-accent text-background text-xs font-bold w-8 h-8 flex items-center justify-center rounded-full border-4 border-background">
                  {step.step}
                </span>
              </div>
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-muted text-sm max-w-xs">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}