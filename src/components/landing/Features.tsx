// src/components/landing/Features.tsx

import { Zap, ShieldCheck, Send, Activity } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Real-Time Scanning",
    desc: "Our engine scans 500+ stocks and crypto assets every 60 seconds for volume spikes and price breakouts.",
  },
  {
    icon: Send,
    title: "Instant Telegram Alerts",
    desc: "Receive clean, formatted messages directly on your phone. No noise, just actionable signals.",
  },
  {
    icon: ShieldCheck,
    title: "Smart Filters",
    desc: "Customize RSI levels, volume multipliers, and market caps to match your specific trading style.",
  },
  {
    icon: Activity,
    title: "Multi-Asset Support",
    desc: "From NIFTY50 and BANKNIFTY to BTC/USDT and ETH. Trade both markets from one dashboard.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 border-t border-border bg-card relative">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Built for Speed. <span className="text-accent">Built for Edge.</span>
          </h2>
          <p className="text-muted max-w-2xl mx-auto text-sm md:text-base">
            Everything you need to automate your market scanning and never miss a trade setup again.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <div 
              key={i} 
              className="bg-background border border-border p-6 rounded-2xl hover:border-accent/50 transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <feature.icon className="text-accent" size={24} />
              </div>
              <h3 className="text-lg font-bold mb-3">{feature.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}