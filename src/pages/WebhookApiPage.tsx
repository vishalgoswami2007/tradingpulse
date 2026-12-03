import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import {
  Webhook,
  Terminal,
  ShieldCheck,
  Zap,
  Key,
  Cpu,
  Copy,
  Check,
  ArrowRight,
  Server,
  Activity,
  Lock,
} from "lucide-react";


const CODE_SNIPPETS = {
  json: `{
  "event": "signal.breakout.triggered",
  "timestamp": "2026-12-03T14:38:12.042Z",
  "latency_ms": 14,
  "asset": {
    "symbol": "BANKNIFTY",
    "exchange": "NSE",
    "segment": "INDEX"
  },
  "metrics": {
    "price": 52640.00,
    "rsi_14": 72.4,
    "volume_multiplier": 3.4,
    "timeframe": "15m"
  },
  "signature": "sha256=9f86d081884c7d659a2feaa0c55ad015"
}`,
  python: `import requests

url = "https://api.tradingpulse.in/v1/webhook"
headers = {
    "Authorization": "Bearer tp_live_...",
    "Content-Type": "application/json"
}

# Validate HMAC-SHA256 signature before processing
def handle_signal(payload):
    if payload["asset"]["symbol"] == "BANKNIFTY":
        execute_trade(payload["metrics"]["price"])`,
  node: `const express = require('express');
const crypto = require('crypto');
const app = express();

app.post('/webhook', express.json(), (req, res) => {
  const signature = req.headers['x-tp-signature'];
  const expected = crypto.createHmac('sha256', process.env.TP_SECRET)
    .update(JSON.stringify(req.body)).digest('hex');

  if (signature !== expected) {
    return res.status(401).send('Unauthorized');
  }
  
  executeTrade(req.body.asset.symbol);
  res.status(200).send('OK');
});`,
  curl: `curl -X POST https://api.tradingpulse.in/v1/webhook \\
  -H "Authorization: Bearer tp_live_..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "event": "signal.breakout.triggered",
    "asset": { "symbol": "BANKNIFTY" }
  }'`,
};

type TabType = keyof typeof CODE_SNIPPETS;

export default function WebhookApiPage() {
  const [activeTab, setActiveTab] = useState<TabType>("json");
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(CODE_SNIPPETS[activeTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const specs = [
    {
      icon: ShieldCheck,
      title: "HMAC-SHA256 Payload Signing",
      desc: "Verify every single request using your unique secret key to prevent spoofing.",
    },
    {
      icon: Zap,
      title: "Sub-15ms Edge Dispatch",
      desc: "Dedicated server nodes in Mumbai & Singapore ensure near-zero latency.",
    },
    {
      icon: Webhook,
      title: "Custom Endpoints",
      desc: "Route signals to your Discord, Slack, TradingView, or custom Python/Node servers.",
    },
    {
      icon: Activity,
      title: "99.99% Uptime SLA",
      desc: "Automatic retry logic with 3x exponential backoff if your endpoint goes down.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#040605] text-white pt-24 pb-20">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <Navbar/>
        <div className="absolute top-0 right-1/4 w-150 h-125 bg-emerald-500/5 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-emerald-300 mb-6">
            <Server className="w-3.5 h-3.5" />
            Pro & Institutional Access • Sub-15ms Webhooks
          </div>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight leading-[1.1] mb-6">
            Pipe Real-Time Scanner Signals <br />
            <span className="bg-linear-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
              Into Any Stack.
            </span>
          </h1>
          <p className="text-white/50 text-lg mb-8 max-w-xl mx-auto leading-relaxed">
            Connect TradingPulse directly to your Python algo, Discord community, or custom execution engine via our enterprise-grade webhook API.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              to="/pricing"
              className="flex items-center gap-2 rounded-lg bg-linear-to-r from-emerald-400 to-teal-300 px-6 py-3 text-sm font-semibold text-[#040605] transition hover:opacity-90"
            >
              <Key className="w-4 h-4" />
              Generate API Key
            </Link>
            <a
              href="#docs"
              className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#090D0B] px-6 py-3 text-sm font-semibold text-white transition hover:border-white/20"
            >
              Explore Payload Docs
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Interactive Code Terminal */}
        <div className="max-w-4xl mx-auto mb-24 rounded-2xl border border-white/10 bg-[#090D0B] overflow-hidden shadow-2xl">
          {/* Terminal Header/Tabs */}
          <div className="flex items-center justify-between px-4 py-2 border-b border-white/5 bg-[#050706]">
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5 mr-4">
                <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
              </div>
              {(Object.keys(CODE_SNIPPETS) as TabType[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 py-1.5 rounded-md text-xs font-mono transition-colors ${
                    activeTab === tab
                      ? "bg-white/10 text-white"
                      : "text-white/40 hover:text-white/80 hover:bg-white/5"
                  }`}
                >
                  {tab === "json" ? "Webhook JSON" : tab === "curl" ? "cURL" : tab}
                </button>
              ))}
            </div>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 text-xs text-white/40 hover:text-white transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
          {/* Code Body */}
          <div className="p-6 overflow-x-auto bg-[#070A09]">
            <pre className="font-mono text-sm leading-relaxed text-emerald-100/90">
              <code>{CODE_SNIPPETS[activeTab]}</code>
            </pre>
          </div>
        </div>

        {/* End-to-End Flow Architecture */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-semibold mb-3">End-to-End Architecture</h2>
            <p className="text-white/50 text-sm">How your algo receives the breakout signal in real-time.</p>
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 max-w-4xl mx-auto">
            <div className="flex flex-col items-center gap-3 p-6 rounded-xl border border-white/10 bg-[#090D0B] w-full md:w-1/3 text-center">
              <Cpu className="w-6 h-6 text-emerald-400" />
              <div className="font-semibold text-sm">1. Scanner Trigger</div>
              <div className="text-[11px] text-white/40 font-mono">RSI / Vol Spike Detected</div>
            </div>
            
            <div className="hidden md:block text-white/20">
              <ArrowRight className="w-5 h-5" />
            </div>
            
            <div className="flex flex-col items-center gap-3 p-6 rounded-xl border border-emerald-500/30 bg-emerald-500/5 w-full md:w-1/3 text-center shadow-[0_0_20px_-5px_rgba(16,185,129,0.2)]">
              <Lock className="w-6 h-6 text-emerald-400" />
              <div className="font-semibold text-sm text-emerald-100">2. HMAC Signed POST</div>
              <div className="text-[11px] text-emerald-400/60 font-mono">sha256 Verification</div>
            </div>

            <div className="hidden md:block text-white/20">
              <ArrowRight className="w-5 h-5" />
            </div>
            
            <div className="flex flex-col items-center gap-3 p-6 rounded-xl border border-white/10 bg-[#090D0B] w-full md:w-1/3 text-center">
              <Terminal className="w-6 h-6 text-white/60" />
              <div className="font-semibold text-sm">3. Your Endpoint</div>
              <div className="text-[11px] text-white/40 font-mono">Python / Node / Discord</div>
            </div>
          </div>
          
          <div className="text-center mt-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-white/40 bg-white/5 px-3 py-1.5 rounded-full">
              <Activity className="w-3.5 h-3.5 text-emerald-400" />
              Auto-retry: 3x Exponential Backoff on failure
            </span>
          </div>
        </div>

        {/* API Specs Grid */}
        <div className="mb-20">
          <div className="grid md:grid-cols-2 gap-6">
            {specs.map((s, i) => (
              <div key={i} className="p-6 rounded-2xl border border-white/10 bg-[#090D0B] flex gap-4 hover:border-emerald-500/30 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <s.icon className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-1">{s.title}</h3>
                  <p className="text-sm text-white/50 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Pro Banner */}
        <div className="rounded-2xl border border-emerald-500/20 bg-linear-to-r from-[#090D0B] to-[#0A1A12] p-8 md:p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-[80px] rounded-full pointer-events-none" />
          <h2 className="text-2xl md:text-3xl font-semibold mb-3 relative z-10">Ready to automate your edge?</h2>
          <p className="text-white/50 mb-6 max-w-xl mx-auto relative z-10">
            Webhook & API access is included in the <strong className="text-emerald-400">Pro Trader</strong> and <strong className="text-emerald-400">Prop & API</strong> tiers.
          </p>
          <Link
            to="/pricing"
            className="inline-flex items-center gap-2 rounded-lg bg-white text-black px-6 py-3 text-sm font-semibold transition hover:bg-gray-200 relative z-10"
          >
            View Plans & Access
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
      <Footer/>
    </div>
  );
}