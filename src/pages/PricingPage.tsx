// src/pages/PricingPage.tsx

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  X,
  Sparkles,
  ShieldCheck,
  Zap,
  ChevronDown,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const plans = [
  {
    name: "Starter",
    tagline: "Perfect for testing the waters.",
    monthlyPrice: 0,
    annualPrice: 0,
    popular: false,
    cta: "Start Free Forever",
    features: [
      "5 Real-Time Alerts per day",
      "NIFTY 50 Stocks Only",
      "60-Second Scan Interval",
      "Basic RSI & Volume Presets",
      "Web Terminal Access",
    ],
  },
  {
    name: "Pro Trader",
    tagline: "For serious active intraday & swing traders.",
    monthlyPrice: 999,
    annualPrice: 749,
    popular: true,
    cta: "Start 7-Day Free Trial",
    features: [
      "Unlimited 24/7 Breakout Alerts",
      "All NSE Stocks, F&O + 200+ Crypto",
      "Sub-50ms Real-Time Tick Scanning",
      "Instant Telegram Bot + Mobile Push",
      "Custom Multi-Indicator Logic Builder",
      "Priority Cloud Execution",
    ],
  },
  {
    name: "Prop & API",
    tagline: "For prop desks, funds & algo builders.",
    monthlyPrice: null,
    annualPrice: null,
    popular: false,
    cta: "Contact Institutional Desk",
    features: [
      "Dedicated Isolated Scanner Node",
      "Raw Low-Latency JSON Webhook API",
      "White-Label Telegram Channel Bot",
      "Custom PineScript / Formula Engine",
      "99.99% Uptime SLA & Account Manager",
    ],
  },
];

const comparisonRows = [
  { feature: "Scan Latency", starter: "60 Seconds", pro: "< 50ms Real-Time", enterprise: "< 10ms Dedicated" },
  { feature: "Daily Alert Limit", starter: "5 Alerts / day", pro: "Unlimited", enterprise: "Unlimited" },
  { feature: "NSE Stocks & F&O", starter: "NIFTY 50 Only", pro: "All NSE + F&O", enterprise: "All NSE + Custom" },
  { feature: "Crypto Markets", starter: false, pro: "200+ USDT Pairs", enterprise: "All Spot & Perps" },
  { feature: "Telegram Instant Bot", starter: false, pro: true, enterprise: "White-Label Bot" },
  { feature: "Webhook / JSON API", starter: false, pro: false, enterprise: true },
];

const faqs = [
  {
    q: "Do I need a credit card or UPI autopay for the 7-day Pro trial?",
    a: "No. You get full access to Pro features for 7 days without entering any payment details. You only pay if you decide to upgrade after the trial.",
  },
  {
    q: "Does TradingPulse execute trades automatically in my broker account?",
    a: "No. TradingPulse is a pure real-time market scanner and alert engine. We never ask for your broker login or API keys—your capital remains 100% under your control.",
  },
  {
    q: "Can I cancel or switch between Monthly and Annual plans anytime?",
    a: "Yes, you can upgrade, downgrade, or cancel your subscription in 1 click directly from your account settings with zero lock-in.",
  },
];

export default function PricingPage() {
  const [isAnnual, setIsAnnual] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-[#050706] text-white">
      <Navbar />

      <main className="pt-28 pb-24 px-4 md:px-6 relative overflow-hidden">
        {/* Ambient Emerald Glow */}
        <div className="absolute top-24 left-1/2 -translate-x-1/2 w-162.5 h-75 bg-emerald-500/10 blur-[140px] rounded-full pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block py-1 px-3 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono uppercase tracking-wider mb-4">
              Transparent Plans & Access
            </span>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
              Institutional Speed.{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-300">
                Retail Simplicity.
              </span>
            </h1>
            <p className="text-zinc-400 text-base">
              Start scanning for free or unlock sub-50ms real-time Telegram alerts with a risk-free 7-day Pro trial.
            </p>

            {/* Billing Toggle */}
            <div className="mt-8 inline-flex items-center gap-3 p-1.5 rounded-2xl bg-[#0B0F0D] border border-white/10">
              <button
                onClick={() => setIsAnnual(false)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  !isAnnual ? "bg-white/10 text-white shadow" : "text-zinc-400 hover:text-white"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setIsAnnual(true)}
                className={`px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 transition-all ${
                  isAnnual
                    ? "bg-emerald-500 text-black font-semibold shadow-lg shadow-emerald-500/20"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                <span>Annual</span>
                <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${isAnnual ? "bg-black/20 text-black" : "bg-emerald-500/15 text-emerald-400"}`}>
                  SAVE 25%
                </span>
              </button>
            </div>
          </div>

          {/* 3 Pricing Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-center mb-24">
            {plans.map((plan, idx) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className={`relative rounded-3xl p-8 transition-all ${
                  plan.popular
                    ? "bg-[#0B120E] border-2 border-emerald-500/50 shadow-[0_0_50px_rgba(16,185,129,0.15)] lg:scale-[1.03] z-10"
                    : "bg-[#0A0E0C] border border-white/10 hover:border-white/20"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-emerald-500 text-black font-mono font-bold text-[11px] tracking-wider uppercase flex items-center gap-1 shadow-lg">
                    <Sparkles className="w-3 h-3" />
                    Most Popular
                  </div>
                )}

                <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                <p className="text-xs text-zinc-400 mt-1 mb-6">{plan.tagline}</p>

                {/* Price Display */}
                <div className="mb-6 pb-6 border-b border-white/10">
                  {plan.monthlyPrice !== null ? (
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-4xl font-bold font-mono text-white">
                        ₹{isAnnual ? plan.annualPrice : plan.monthlyPrice}
                      </span>
                      <span className="text-sm text-zinc-400">/ month</span>
                    </div>
                  ) : (
                    <div className="text-4xl font-bold text-white">Custom</div>
                  )}
                  <p className="text-[11px] text-zinc-500 font-mono mt-1.5">
                    {plan.monthlyPrice === 0
                      ? "Free forever • No card needed"
                      : plan.monthlyPrice !== null
                      ? isAnnual
                        ? "Billed ₹8,988 annually (Save ₹3,000)"
                        : "Billed monthly • Cancel anytime"
                      : "Tailored volume & dedicated nodes"}
                  </p>
                </div>

                {/* Feature List */}
                <ul className="space-y-3.5 mb-8">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3 text-sm text-zinc-300">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Action Button */}
                <Link to={plan.name === "Prop & API" ? "/contact" : "/signup"}>
                  <button
                    className={`w-full py-3.5 px-5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all ${
                      plan.popular
                        ? "bg-emerald-500 hover:bg-emerald-400 text-black shadow-lg shadow-emerald-500/25"
                        : "bg-white/5 hover:bg-white/1 border border-white/10 text-white"
                    }`}
                  >
                    <span>{plan.cta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Trust Micro-Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 rounded-2xl bg-white/2 border border-white/10 mb-24">
            <div className="flex items-center justify-center sm:justify-start gap-3">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
              <span className="text-xs text-zinc-300">
                <strong>Zero Broker Risk:</strong> Read-only market signals
              </span>
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-3">
              <Zap className="w-5 h-5 text-emerald-400 shrink-0" />
              <span className="text-xs text-zinc-300">
                <strong>Instant Activation:</strong> UPI, Cards & NetBanking
              </span>
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-3">
              <Sparkles className="w-5 h-5 text-emerald-400 shrink-0" />
              <span className="text-xs text-zinc-300">
                <strong>7-Day Free Trial:</strong> Full Pro access upfront
              </span>
            </div>
          </div>

          {/* Technical Spec Comparison Matrix */}
          <section className="mb-24">
            <div className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-bold">Compare Engine Specifications</h2>
              <p className="text-zinc-400 text-sm mt-2">Choose the scanning power that matches your trading volume.</p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0A0E0C]">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 bg-[#0B0F0D]">
                    <th className="p-5 text-sm font-semibold text-zinc-400 font-mono uppercase">Capability</th>
                    <th className="p-5 text-sm font-semibold text-zinc-400 font-mono uppercase">Starter</th>
                    <th className="p-5 text-sm font-semibold text-emerald-400 font-mono uppercase">Pro Trader</th>
                    <th className="p-5 text-sm font-semibold text-zinc-400 font-mono uppercase">Prop & API</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row, i) => (
                    <tr key={i} className="border-b border-white/5 last:border-b-0 hover:bg-white/2 transition-colors">
                      <td className="p-5 text-sm text-white font-medium">{row.feature}</td>
                      {[row.starter, row.pro, row.enterprise].map((val, j) => (
                        <td key={j} className="p-5 text-sm text-zinc-300">
                          {typeof val === "boolean" ? (
                            val ? (
                              <Check className="w-4 h-4 text-emerald-400" />
                            ) : (
                              <X className="w-4 h-4 text-zinc-600" />
                            )
                          ) : (
                            val
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* FAQ Accordion */}
          <section className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-bold">Billing & Access FAQs</h2>
              <p className="text-zinc-400 text-sm mt-2">Everything you need to know before upgrading.</p>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx} className="rounded-xl bg-[#0A0E0C] border border-white/10 overflow-hidden">
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between p-5 text-left font-medium text-sm text-white hover:text-emerald-300 transition-colors"
                    >
                      {faq.q}
                      <ChevronDown
                        className={`w-4 h-4 text-zinc-400 transition-transform ${isOpen ? "rotate-180 text-emerald-400" : ""}`}
                      />
                    </button>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="px-5 pb-5 text-sm text-zinc-400 leading-relaxed border-t border-white/5 pt-4"
                      >
                        {faq.a}
                      </motion.div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}