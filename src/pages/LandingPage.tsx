import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Activity, Zap, Send, ShieldCheck } from "lucide-react";
import { useState, useEffect } from "react";

function ScannerVisual() {
  const [logs, setLogs] = useState<string[]>([]);
  const stocks = ["NIFTY50", "BTC/USDT", "ETH/USDT", "BANKNIFTY", "SOL/USDT", "RELIANCE"];

  useEffect(() => {
    const interval = setInterval(() => {
      const stock = stocks[Math.floor(Math.random() * stocks.length)];
      const isBreakout = Math.random() > 0.7;
      setLogs((prev) => [
        isBreakout ? `🚨 BREAKOUT: ${stock} | Vol: 3.2x` : `Scanning ${stock}...`,
        ...prev.slice(0, 4)
      ]);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-card border border-border rounded-2xl p-6 w-full max-w-md h-[300px] font-mono text-sm overflow-hidden flex flex-col justify-end relative">
      <div className="absolute top-4 left-4 flex items-center gap-2 text-accent">
        <Activity size={16} className="animate-pulse" />
        <span className="text-xs font-bold tracking-widest uppercase">Live Scanner Active</span>
      </div>
      <div className="space-y-3 mb-4">
        {logs.map((log, i) => (
          <div key={i} className={`${log.includes("BREAKOUT") ? "text-accent font-bold" : "text-muted"}`} style={{ opacity: 1 - i * 0.2 }}>
            {log}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold mb-6">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" /> 24/7 MARKET SCANNER
            </div>
            <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] mb-6">
              Never Miss a <br /><span className="text-accent">Breakout</span> Again.
            </h1>
            <p className="text-lg text-muted mb-10 max-w-lg">
              TradingPulse scans 500+ stocks and crypto coins every minute. Get instant Telegram alerts when volume spikes and RSI hits the sweet spot.
            </p>
            <div className="flex gap-4">
              <button className="bg-accent text-background px-8 py-4 rounded-lg font-bold hover:bg-white transition-colors flex items-center gap-2">
                <Send size={18} /> Start Free Trial
              </button>
              <button className="border border-border px-8 py-4 rounded-lg font-bold hover:bg-card transition-colors">View Demo</button>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <ScannerVisual />
          </div>
        </div>
      </section>

      <section id="features" className="py-24 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Built for Speed. Built for Edge.</h2>
            <p className="text-muted max-w-xl mx-auto">Everything you need to automate your market scanning.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: "Real-time Scanning", desc: "Our engine checks 500+ assets every 60 seconds." },
              { icon: Send, title: "Instant Telegram Alerts", desc: "Receive clean, formatted messages directly on your phone." },
              { icon: ShieldCheck, title: "Smart Filters", desc: "Customize RSI levels, volume multipliers, and market caps." }
            ].map((f, i) => (
              <div key={i} className="bg-background border border-border p-8 rounded-2xl hover:border-accent/50 transition-colors">
                <f.icon className="text-accent mb-6" size={32} />
                <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}