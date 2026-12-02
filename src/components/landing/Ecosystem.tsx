// src/components/landing/Ecosystem.tsx

import { motion } from "framer-motion";
import {
  Send,
  Smartphone,
  Webhook,
  BellRing,
  ShieldCheck,
  Zap,
  Server,
  Cpu,
} from "lucide-react";

const channels = [
  { name: "Telegram Bot", latency: "Instant • 35ms", icon: Send, status: "Primary" },
  { name: "Mobile Push", latency: "iOS & Android", icon: Smartphone, status: "Active" },
  { name: "Webhook API", latency: "JSON Payload", icon: Webhook, status: "Pro" },
  { name: "Browser Audio", latency: "Desktop Alert", icon: BellRing, status: "Active" },
];

const trustPillars = [
  {
    icon: ShieldCheck,
    title: "Zero Fund & API Risk",
    desc: "We never ask for broker login or exchange trade keys. Pure market intelligence with zero execution risk.",
  },
  {
    icon: Zap,
    title: "24/7 Cloud Execution",
    desc: "Your scanners run on dedicated cloud nodes—even when your laptop is shut down or offline.",
  },
  {
    icon: Server,
    title: "99.98% Uptime SLA",
    desc: "Engineered for high-volatility market opens across NSE, NIFTY, and global crypto pairs.",
  },
];

export function Ecosystem() {
  return (
    <section className="relative bg-[#050706] py-24 px-4 md:px-6 text-white overflow-hidden border-t border-border">
      
      {/* Ambient Background Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-137.5 h-70 bg-emerald-500/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono uppercase tracking-wider mb-4">
            Omnichannel Infrastructure
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            One Engine.{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-300">
              Everywhere You Trade.
            </span>
          </h2>
          <p className="text-zinc-400 text-base">
            Never miss a breakout because you stepped away from your charts. Signals route straight to your preferred devices in milliseconds.
          </p>
        </motion.div>

        {/* Central Hub -> Channels Visual Flow */}
        <div className="relative mb-20">
          
          {/* Top Central Core Node */}
          <div className="flex justify-center mb-12 relative">
            <motion.div
              animate={{
                boxShadow: [
                  "0 0 20px rgba(16,185,129,0.15)",
                  "0 0 45px rgba(16,185,129,0.35)",
                  "0 0 20px rgba(16,185,129,0.15)",
                ],
              }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="relative z-10 flex items-center gap-3 px-6 py-4 rounded-2xl bg-[#0C120F] border border-emerald-500/40"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                <Cpu className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-white tracking-wide">TradingPulse Signal Core</p>
                <p className="text-xs font-mono text-emerald-400">● Routing Active Streams</p>
              </div>
            </motion.div>

            {/* Vertical Pulse Line from Core */}
            <div className="hidden md:block absolute top-full left-1/2 -translate-x-1/2 w-0.5 h-12 bg-zinc-800 overflow-hidden">
              <motion.div
                className="w-full h-1/2 bg-emerald-400"
                animate={{ y: ["-100%", "200%"] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              />
            </div>
          </div>

          {/* Horizontal Distribution Line (Desktop) */}
          <div className="hidden md:block max-w-4xl mx-auto h-0.5 bg-zinc-800 relative mb-8 overflow-hidden">
            <motion.div
              className="w-1/3 h-full bg-linear-to-r from-transparent via-emerald-400 to-transparent"
              animate={{ x: ["-100%", "350%"] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
            />
          </div>

          {/* 4 Delivery Channel Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {channels.map((ch, idx) => {
              const Icon = ch.icon;
              return (
                <motion.div
                  key={ch.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="bg-[#0B0F0D] border border-white/10 hover:border-emerald-500/40 rounded-2xl p-5 flex items-center justify-between transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-white/4 border border-white/10 flex items-center justify-center text-emerald-400">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-white">{ch.name}</h4>
                      <p className="text-xs font-mono text-zinc-500 mt-0.5">{ch.latency}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {ch.status}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom 3 Institutional Security & Reliability Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-white/10">
          {trustPillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white/2 border border-white/5 hover:border-white/10 transition-colors"
              >
                <Icon className="w-6 h-6 text-emerald-400 mb-4" />
                <h3 className="text-base font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}