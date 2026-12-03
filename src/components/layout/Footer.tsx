// src/components/layout/Footer.tsx

import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ShieldAlert,
} from "lucide-react";
import logo from "../../assets/logo.png";

const footerLinks = {
  Platform: [
    { name: "Live Terminal", href: "/live-terminal" },
    { name: "Wall of Wins", href: "/wall-of-wins" },
    { name: "Plans & Access", href: "/pricing" },
    { name: "Telegram Integration", href: "/telegram-bot" },
    { name: "Webhook & API", href: "/api-docs", badge: "PRO" },
  ],
  Scanners: [
    { name: "NIFTY 50 & NSE Stocks", href: "/scanners/nse" },
    { name: "BANKNIFTY Momentum", href: "/scanners/banknifty" },
    { name: "Crypto Breakout Engine", href: "/scanners/crypto" },
    { name: "RSI Divergence Alerts", href: "/scanners/rsi" },
    { name: "Unusual Volume Radar", href: "/scanners/volume" },
  ],
  Resources: [
    { name: "Market Intelligence", href: "/market-intelligence" },
    { name: "Documentation", href: "/docs" },
    { name: "Trading Playbooks", href: "/guides" },
    { name: "System Changelog", href: "/changelog", badge: "v2.4" },
    { name: "Help & FAQs", href: "/support" },
  ],
  Company: [
    { name: "About TradingPulse", href: "/about" },
    { name: "Careers", href: "/careers", badge: "HIRING" },
    { name: "Affiliate Program", href: "/affiliates" },
    { name: "Security & Architecture", href: "/security" },
    { name: "Contact Us", href: "/contact" },
  ],
  Legal: [
    { name: "Terms of Service", href: "/terms" },
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Risk Disclosure", href: "/risk-disclosure" },
    { name: "Refund & Cancellation", href: "/refund-policy" },
    { name: "Cookie Preferences", href: "/cookies" },
  ],
};

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="relative bg-[#040605] text-white border-t border-white/10 overflow-hidden">
      <div className="w-full h-px bg-linear-to-r from-transparent via-emerald-500/40 to-transparent" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-175 h-62.5 bg-emerald-500/6 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 pt-16 pb-12 relative z-10">
        
        {/* Top Row: Brand + Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10 items-center">
          
          <div className="lg:col-span-6 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <img
                src={logo}
                alt="TradingPulse Logo"
                className="h-25 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
              <span className="text-2xl font-bold tracking-tight text-white">
    
              </span>
            </Link>
            <p className="text-zinc-400 text-sm max-w-md leading-relaxed">
              Institutional-grade real-time market scanner and automated breakout alert engine for NSE stocks and global crypto markets.
            </p>

            {/* Social Icons (PNG based) */}
            <div className="flex items-center gap-3 pt-2">
              {[
                { 
                  src: "https://img.icons8.com/color/48/telegram-app--v1.png", 
                  href: "#telegram", 
                  label: "Telegram" 
                },
                { 
                  src: "https://img.icons8.com/color/48/twitterx--v1.png", 
                  href: "#twitter", 
                  label: "X (Twitter)" 
                },
                { 
                  src: "https://img.icons8.com/color/48/discord-logo.png", 
                  href: "#discord", 
                  label: "Discord" 
                },
                { 
                  src: "https://img.icons8.com/color/48/linkedin.png", 
                  href: "#linkedin", 
                  label: "LinkedIn" 
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg bg-white/4 border border-white/10 hover:border-emerald-500/50 hover:bg-emerald-500/10 flex items-center justify-center transition-all group"
                >
                  <img 
                    src={social.src} 
                    alt={social.label} 
                    className="w-5 h-5 object-contain opacity-70 group-hover:opacity-100 transition-opacity"
                  />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="p-6 rounded-2xl bg-[#090D0B] border border-white/10">
              <h4 className="text-sm font-semibold text-white mb-1">
                Get Weekly Breakout Setups & Market Alpha
              </h4>
              <p className="text-xs text-zinc-400 mb-4">
                Join 5,000+ traders receiving Sunday watchlist insights. No spam, ever.
              </p>

              {subscribed ? (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-emerald-400 text-sm font-medium py-2.5 px-4 rounded-xl bg-emerald-500/10 border border-emerald-500/25"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>You're on the list! Watch your inbox this Sunday.</span>
                </motion.div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address..."
                    className="flex-1 bg-[#050706] border border-white/10 focus:border-emerald-500/50 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none transition-colors"
                  />
                  <button
                    type="submit"
                    className="bg-emerald-500 hover:bg-emerald-400 text-black font-semibold text-sm px-5 py-2.5 rounded-xl transition-colors whitespace-nowrap"
                  >
                    Subscribe Free
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Middle Row: 5-Column SaaS Navigation */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 py-14 border-b border-white/10">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h5 className="text-xs font-mono font-semibold uppercase tracking-wider text-white mb-4">
                {category}
              </h5>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="group inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-emerald-400 transition-colors"
                    >
                      <span>{link.name}</span>
                      {link.badge && (
                        <span
                          className={`text-[10px] font-mono px-1.5 py-0.5 rounded font-semibold ${
                            link.badge === "HIRING"
                              ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                              : "bg-white/10 text-zinc-300"
                          }`}
                        >
                          {link.badge}
                        </span>
                      )}
                      <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-emerald-400" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Row: Status, Copyright & Legal */}
        <div className="pt-8 space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <Link
              to="/status"
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/3 border border-white/10 hover:border-emerald-500/30 transition-colors"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span className="text-xs font-mono text-zinc-300">
                All Scanners Operational •{" "}
                <span className="text-emerald-400">99.98% Uptime</span>
              </span>
            </Link>

            <p className="text-xs text-zinc-500">
              © {new Date().getFullYear()} TradingPulse Technologies. All rights reserved.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white/2 border border-white/5 flex items-start gap-3">
            <ShieldAlert className="w-4 h-4 text-zinc-500 shrink-0 mt-0.5" />
            <p className="text-[11px] text-zinc-500 leading-relaxed">
              <strong className="text-zinc-400">Risk Disclaimer:</strong>{" "}
              TradingPulse is a technical market data analytics and automated alerting software platform. We are not a SEBI-registered investment advisor, research analyst, or broker. All alerts, scanner outputs, and signals are strictly for educational and informational purposes and should not be construed as financial or investment advice. Trading in equities, derivatives, and cryptocurrencies carries high market risk.
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
}