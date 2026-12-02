// src/components/landing/Features.tsx

import { Zap, Send, ShieldCheck, Activity } from "lucide-react";
import { ScanVisual, TelegramVisual, FilterVisual, TickerVisual } from "./FeatureVisuals";

export function Features() {
  return (
    <section id="features" className="py-24 border-t border-border bg-background relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-125 h-125 bg-accent/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        
        {/* Header */}
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 max-w-2xl">
            An Engine Built for <span className="text-accent">High-Frequency</span> Markets.
          </h2>
          <p className="text-muted max-w-xl text-sm md:text-base">
            We don't just scan prices. We analyze volume, momentum, and market structure.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(280px,auto)]">
          
          {/* Card 1: Real-time Scanning */}
          <div className="md:col-span-2 bg-[#090B10] border border-white/10 rounded-3xl p-8 flex flex-col md:flex-row items-center gap-8 group hover:border-accent/30 transition-colors duration-500 relative overflow-hidden">
            <div className="flex-1 relative z-10">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-6">
                <Zap className="text-accent" size={24} />
              </div>
              <h3 className="text-2xl font-bold mb-3">Real-Time Scanning</h3>
              <p className="text-muted text-sm leading-relaxed">
                Our engine checks 500+ assets every 60 seconds. It never sleeps.
              </p>
            </div>
            <div className="w-full md:w-[50%] h-55 relative z-10">
              <ScanVisual />
            </div>
          </div>

          {/* Card 2: Telegram */}
          <div className="bg-[#090B10] border border-white/10 rounded-3xl p-8 flex flex-col group hover:border-accent/30 transition-colors duration-500 relative overflow-hidden">
            <div className="relative z-10">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-6">
                <Send className="text-accent" size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">Instant Telegram Alerts</h3>
              <p className="text-muted text-sm mb-6">
                Clean, formatted messages directly to your phone.
              </p>
            </div>
            <div className="w-full h-55 relative z-10 mt-auto">
              <TelegramVisual />
            </div>
          </div>

          {/* Card 3: Smart Filters */}
          <div className="bg-[#090B10] border border-white/10 rounded-3xl p-8 flex flex-col group hover:border-accent/30 transition-colors duration-500 relative overflow-hidden">
            <div className="relative z-10">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-6">
                <ShieldCheck className="text-accent" size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">Smart Filters</h3>
              <p className="text-muted text-sm mb-6">
                Customize RSI levels and volume multipliers.
              </p>
            </div>
            <div className="w-full h-55 relative z-10 mt-auto">
              <FilterVisual />
            </div>
          </div>

          {/* Card 4: Multi-Asset */}
          <div className="md:col-span-2 bg-[#090B10] border border-white/10 rounded-3xl p-8 flex flex-col md:flex-row-reverse items-center gap-8 group hover:border-accent/30 transition-colors duration-500 relative overflow-hidden">
            <div className="flex-1 relative z-10">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-6">
                <Activity className="text-accent" size={24} />
              </div>
              <h3 className="text-2xl font-bold mb-3">Multi-Asset Support</h3>
              <p className="text-muted text-sm leading-relaxed">
                From NIFTY50 to BTC/USDT. Both markets from one dashboard.
              </p>
            </div>
            <div className="w-full md:w-[50%] h-55 relative z-10">
              <TickerVisual />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}