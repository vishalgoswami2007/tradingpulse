// src/components/landing/Pricing.tsx

import { CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

const plans = [
  {
    name: "Starter",
    price: "₹0",
    period: "/month",
    desc: "Perfect for testing the waters.",
    features: [
      "5 Alerts per day",
      "Stocks Only (NIFTY 50)",
      "Basic Volume Scanner",
      "Telegram Integration",
    ],
    cta: "Start Free",
    highlight: false,
  },
  {
    name: "Pro",
    price: "₹999",
    period: "/month",
    desc: "For serious active traders.",
    features: [
      "Unlimited Alerts",
      "Stocks + Crypto",
      "Advanced RSI & Volume Filters",
      "Custom Watchlists",
      "Priority Support",
    ],
    cta: "Start 7-Day Trial",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    desc: "For prop desks and funds.",
    features: [
      "API Access",
      "Dedicated Server Instance",
      "Custom Indicator Integration",
      "White-label Dashboard",
      "Account Manager",
    ],
    cta: "Contact Sales",
    highlight: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 border-t border-border relative">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Plans & <span className="text-accent">Access.</span>
          </h2>
          <p className="text-muted max-w-xl mx-auto">Choose the plan that fits your trading style.</p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <div 
              key={i} 
              className={`relative bg-card border rounded-3xl p-8 flex flex-col ${
                plan.highlight 
                  ? "border-accent shadow-[0_0_30px_rgba(0,230,118,0.1)] scale-105 z-10" 
                  : "border-border"
              }`}
            >
              {plan.highlight && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent text-background px-4 py-1 text-xs font-bold rounded-full">
                  MOST POPULAR
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-bold text-foreground mb-1">{plan.name}</h3>
                <p className="text-xs text-muted">{plan.desc}</p>
              </div>

              <div className="mb-8 flex items-baseline gap-1">
                <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                <span className="text-sm text-muted">{plan.period}</span>
              </div>

              <ul className="space-y-4 mb-8 grow">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-foreground/80">
                    <CheckCircle2 size={18} className={plan.highlight ? "text-accent" : "text-muted"} />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link 
                to={plan.name === "Enterprise" ? "/contact" : "/signup"}
                className={`w-full py-3 rounded-xl font-bold text-sm text-center transition-colors ${
                  plan.highlight 
                    ? "bg-accent text-background hover:bg-foreground" 
                    : "bg-background border border-border text-foreground hover:border-accent"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}