// src/pages/Dashboard/Billing.tsx

import { useState } from "react";
import { motion } from "framer-motion";
import {
  CreditCard,
  Check,
  Zap,
  Download,
  ShieldCheck,
  Calendar,
  Sparkles,
  X,
  AlertCircle,
} from "lucide-react";

interface Invoice {
  id: string;
  date: string;
  amount: string;
  plan: string;
  status: "PAID" | "PENDING" | "FAILED";
}

const invoices: Invoice[] = [
  { id: "INV-2026-012", date: "Dec 01, 2026", amount: "₹999.00", plan: "Pro Trader (Monthly)", status: "PAID" },
  { id: "INV-2026-011", date: "Nov 01, 2026", amount: "₹999.00", plan: "Pro Trader (Monthly)", status: "PAID" },
  { id: "INV-2026-010", date: "Oct 01, 2026", amount: "₹999.00", plan: "Pro Trader (Monthly)", status: "PAID" },
  { id: "INV-2026-009", date: "Sep 01, 2026", amount: "₹999.00", plan: "Pro Trader (Monthly)", status: "PAID" },
  { id: "INV-2026-008", date: "Aug 01, 2026", amount: "₹0.00", plan: "Starter (Free Trial)", status: "PAID" },
];

const plans = [
  {
    id: "starter",
    name: "Starter",
    price: "₹0",
    period: "/month",
    desc: "For testing the waters.",
    features: ["5 Alerts per day", "NIFTY 50 Only", "60s Scan Interval", "Web Terminal"],
    current: false,
  },
  {
    id: "pro",
    name: "Pro Trader",
    price: "₹999",
    period: "/month",
    desc: "For serious active traders.",
    features: ["Unlimited 24/7 Alerts", "All NSE + Crypto", "Sub-50ms Scanning", "Telegram + Webhook", "Custom Logic Builder"],
    current: true,
    popular: true,
  },
  {
    id: "prop",
    name: "Prop & API",
    price: "Custom",
    period: "",
    desc: "For funds and algo builders.",
    features: ["Dedicated Node", "Raw JSON API", "White-Label Bot", "99.99% SLA", "Account Manager"],
    current: false,
  },
];

export default function Billing() {
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const getStatusBadge = (status: Invoice["status"]) => {
    switch (status) {
      case "PAID":
        return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono font-bold"><Check className="w-3 h-3" /> PAID</span>;
      case "PENDING":
        return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/30 text-amber-400 text-[10px] font-mono font-bold"><AlertCircle className="w-3 h-3" /> PENDING</span>;
      case "FAILED":
        return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-500/15 border border-rose-500/30 text-rose-400 text-[10px] font-mono font-bold"><X className="w-3 h-3" /> FAILED</span>;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-bold text-white">Billing & Subscription</h2>
        <p className="text-sm text-zinc-400 mt-1">Manage your plan, payment method, and invoices.</p>
      </div>

      {/* Current Plan Card */}
      <div className="p-6 rounded-2xl bg-linear-to-br from-[#0B120E] to-[#0A0E0C] border border-emerald-500/30 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-[80px] rounded-full pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono font-bold uppercase mb-3">
              <Sparkles className="w-3 h-3" /> Current Plan
            </div>
            <h3 className="text-2xl font-bold text-white mb-1">Pro Trader</h3>
            <p className="text-sm text-zinc-400">₹999 / month • Billed monthly • Next charge on Jan 01, 2027</p>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setShowUpgradeModal(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-semibold text-sm transition-colors shadow-lg shadow-emerald-500/20"
            >
              <Zap className="w-4 h-4" /> Upgrade Plan
            </button>
            <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-semibold text-white transition-colors">
              Cancel Subscription
            </button>
          </div>
        </div>

        {/* Usage Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-white/10 relative z-10">
          {[
            { label: "Alerts Today", value: "24 / ∞" },
            { label: "Watchlist Assets", value: "15 / ∞" },
            { label: "Telegram Connections", value: "1 / 3" },
            { label: "API Calls", value: "0 / 10K" },
          ].map((stat, i) => (
            <div key={i}>
              <p className="text-[10px] font-mono text-zinc-500 uppercase mb-1">{stat.label}</p>
              <p className="text-sm font-bold font-mono text-white">{stat.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Payment Method & Next Charge */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Payment Method */}
        <div className="p-6 rounded-2xl bg-[#0A0E0C] border border-white/10">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-emerald-400" /> Payment Method
            </h3>
            <button className="text-xs font-semibold text-emerald-400 hover:text-emerald-300">Edit</button>
          </div>
          
          <div className="p-4 rounded-xl bg-linear-to-br from-[#0F1613] to-[#0A0E0C] border border-white/10 flex items-center gap-4">
            <div className="w-12 h-8 rounded-md bg-linear-to-br from-blue-600 to-blue-800 flex items-center justify-center text-white text-[8px] font-bold">
              VISA
            </div>
            <div>
              <p className="text-sm font-mono font-semibold text-white">•••• •••• •••• 4242</p>
              <p className="text-[11px] text-zinc-500">Expires 09/2028</p>
            </div>
          </div>
          
          <div className="mt-4 flex items-center gap-2 text-xs text-zinc-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Payments secured by 256-bit SSL encryption</span>
          </div>
        </div>

        {/* Next Charge */}
        <div className="p-6 rounded-2xl bg-[#0A0E0C] border border-white/10">
          <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-emerald-400" /> Upcoming Charge
          </h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-zinc-400">Next billing date</span>
              <span className="text-sm font-semibold text-white font-mono">Jan 01, 2027</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-zinc-400">Amount</span>
              <span className="text-lg font-bold text-emerald-400 font-mono">₹999.00</span>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-white/10">
              <span className="text-sm text-zinc-400">Billing cycle</span>
              <span className="text-sm font-semibold text-white">Monthly</span>
            </div>
          </div>
        </div>
      </div>

      {/* Invoice History */}
      <div className="rounded-2xl bg-[#0A0E0C] border border-white/10 overflow-hidden">
        <div className="p-5 border-b border-white/10 flex items-center justify-between">
          <h3 className="text-base font-bold text-white">Invoice History</h3>
          <button className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-1">
            <Download className="w-3.5 h-3.5" /> Download All
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#0B0F0D] border-b border-white/10">
                <th className="p-3 text-[10px] font-mono text-zinc-400 uppercase">Invoice ID</th>
                <th className="p-3 text-[10px] font-mono text-zinc-400 uppercase">Date</th>
                <th className="p-3 text-[10px] font-mono text-zinc-400 uppercase">Plan</th>
                <th className="p-3 text-[10px] font-mono text-zinc-400 uppercase text-right">Amount</th>
                <th className="p-3 text-[10px] font-mono text-zinc-400 uppercase text-center">Status</th>
                <th className="p-3 text-[10px] font-mono text-zinc-400 uppercase text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((invoice) => (
                <tr key={invoice.id} className="border-b border-white/5 hover:bg-white/2 transition-colors">
                  <td className="p-3 text-xs font-mono font-semibold text-white">{invoice.id}</td>
                  <td className="p-3 text-xs font-mono text-zinc-400">{invoice.date}</td>
                  <td className="p-3 text-xs text-zinc-300">{invoice.plan}</td>
                  <td className="p-3 text-xs font-mono font-semibold text-white text-right">{invoice.amount}</td>
                  <td className="p-3 text-center">{getStatusBadge(invoice.status)}</td>
                  <td className="p-3 text-right">
                    <button className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400 hover:text-emerald-300">
                      <Download className="w-3 h-3" /> PDF
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Upgrade Plan Modal */}
      {showUpgradeModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-100 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowUpgradeModal(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl bg-[#0A0E0C] border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-white">Choose Your Plan</h3>
                <p className="text-sm text-zinc-400 mt-1">Upgrade or downgrade anytime. No lock-in.</p>
              </div>
              <button onClick={() => setShowUpgradeModal(false)} className="text-zinc-400 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {plans.map((plan) => (
                <div
                  key={plan.id}
                  className={`p-5 rounded-2xl border transition-all ${
                    plan.current
                      ? "bg-emerald-500/5 border-emerald-500/40"
                      : "bg-[#050706] border-white/10 hover:border-white/20"
                  }`}
                >
                  {plan.popular && (
                    <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500 text-black text-[9px] font-mono font-bold uppercase mb-2">
                      <Sparkles className="w-2.5 h-2.5" /> Popular
                    </div>
                  )}
                  <h4 className="text-lg font-bold text-white">{plan.name}</h4>
                  <p className="text-[11px] text-zinc-400 mb-4">{plan.desc}</p>
                  
                  <div className="mb-4">
                    <span className="text-2xl font-bold font-mono text-white">{plan.price}</span>
                    <span className="text-xs text-zinc-500">{plan.period}</span>
                  </div>

                  <ul className="space-y-2 mb-6">
                    {plan.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2 text-[11px] text-zinc-300">
                        <Check className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => {
                      setSelectedPlan(plan.id);
                      setShowUpgradeModal(false);
                    }}
                    className={`w-full py-2.5 rounded-xl text-xs font-bold transition-colors ${
                      plan.current
                        ? "bg-white/5 text-zinc-400 border border-white/10 cursor-not-allowed"
                        : "bg-emerald-500 hover:bg-emerald-400 text-black"
                    }`}
                    disabled={plan.current}
                  >
                    {plan.current ? "Current Plan" : plan.price === "Custom" ? "Contact Sales" : "Switch Plan"}
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}