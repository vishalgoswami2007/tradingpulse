// src/components/landing/Hero.tsx

import { Link } from "react-router-dom";
import { ArrowRight, PlayCircle, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";

export function Hero() {
  const [logs, setLogs] = useState<string[]>([]);
  const stocks = ["NIFTY50", "BTC/USDT", "ETH/USDT", "BANKNIFTY", "SOL/USDT", "RELIANCE"];

  useEffect(() => {
    const interval = setInterval(() => {
      const stock = stocks[Math.floor(Math.random() * stocks.length)];
      const isBreakout = Math.random() > 0.7;
      setLogs((prev) => [
        isBreakout 
          ? `🚨 BREAKOUT: ${stock} | Vol: 3.2x | RSI: 68` 
          : `Scanning ${stock}... Normal`,
        ...prev.slice(0, 4)
      ]);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-4 md:px-6 overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-150 md:w-200 h-100 bg-accent/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
        
        {/* Left Side: Text & CTAs */}
        <div className="text-center lg:text-left">
          {/* Trust Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-card border border-border text-xs md:text-sm text-muted mb-6">
            <ShieldCheck size={16} className="text-accent" />
            <span>Trusted by 500+ Active Traders</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6">
            Never Miss a <br className="hidden md:block" />
            <span className="text-accent">Breakout</span> Again.
          </h1>

          <p className="text-base md:text-lg text-muted mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            TradingPulse scans 500+ stocks and crypto assets every 60 seconds. Get instant, rule-based Telegram alerts on volume spikes and RSI crossovers—24/7.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10">
            <Link 
              to="/signup" 
              className="w-full sm:w-auto bg-accent text-background px-8 py-4 rounded-xl font-bold text-sm md:text-base hover:bg-foreground transition-colors duration-300 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,230,118,0.2)]"
            >
              Start Free Trial <ArrowRight size={18} />
            </Link>
            <Link 
              to="/live-terminal" 
              className="w-full sm:w-auto border border-border bg-card hover:bg-border/50 text-foreground px-8 py-4 rounded-xl font-bold text-sm md:text-base transition-colors duration-300 flex items-center justify-center gap-2"
            >
              <PlayCircle size={18} /> Watch Live Demo
            </Link>
          </div>

          {/* Micro-Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3 text-xs md:text-sm text-muted">
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-accent rounded-full" /> No Credit Card Required</span>
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-accent rounded-full" /> 7-Day Free Access</span>
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-accent rounded-full" /> Cancel Anytime</span>
          </div>
        </div>

        {/* Right Side: Scanner Visual (Mobile pe neeche dikhega) */}
        <div className="flex justify-center lg:justify-end w-full">
          <div className="w-full max-w-md bg-card border border-border rounded-2xl p-4 md:p-6 shadow-2xl relative overflow-hidden">
            {/* Terminal Header */}
            <div className="flex items-center justify-between mb-4 pb-4 border-b border-border">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-danger/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-accent/80" />
              </div>
              <span className="text-[10px] font-mono text-muted uppercase tracking-widest">Pulse_Engine_v1.0</span>
            </div>

            {/* Live Feed Logs */}
            <div className="font-mono text-xs md:text-sm space-y-3 h-55 flex flex-col justify-end overflow-hidden">
              <div className="text-muted flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                System initialized. Scanning top 500 assets...
              </div>
              {logs.map((log, i) => (
                <div 
                  key={i} 
                  className={`${log.includes("BREAKOUT") ? "text-accent font-bold" : "text-muted"} transition-all duration-300`}
                  style={{ opacity: 1 - (i * 0.15) }}
                >
                  {log}
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}