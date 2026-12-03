import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowLeft,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  Check,
  Loader2,
  ShieldCheck,
  Send,
  Activity,
  TrendingUp,
  BellRing,
} from "lucide-react";
import logo from "../assets/logo.png";

interface Signal {
  symbol: string;
  price: string;
  change: string;
  rsi: number;
  tag: string;
  up: boolean;
}

const LIVE_SIGNALS: Signal[] = [
  { symbol: "NIFTY 50", price: "24,817.60", change: "+1.24%", rsi: 68.4, tag: "BREAKOUT", up: true },
  { symbol: "BTC/USDT", price: "67,842.10", change: "+2.81%", rsi: 72.1, tag: "VOL SPIKE", up: true },
  { symbol: "BANKNIFTY", price: "52,140.25", change: "-0.42%", rsi: 41.7, tag: "RSI DIP", up: false },
  { symbol: "ETH/USDT", price: "3,542.80", change: "+3.12%", rsi: 76.3, tag: "MOMENTUM", up: true },
  { symbol: "RELIANCE", price: "2,987.45", change: "+0.89%", rsi: 62.8, tag: "BREAKOUT", up: true },
];

const MARKETS = [
  { id: "nse", label: "NSE / F&O", desc: "NIFTY, BANKNIFTY, Stocks" },
  { id: "crypto", label: "Crypto", desc: "BTC, ETH, 200+ USDT pairs" },
  { id: "both", label: "Both Markets", desc: "Full 500+ asset coverage" },
];

export default function SignupPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2>(1);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeSignal, setActiveSignal] = useState(0);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    telegram: "",
    market: "both",
  });

  useEffect(() => {
    const id = setInterval(() => {
      setActiveSignal((p) => (p + 1) % LIVE_SIGNALS.length);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  const update = (key: keyof typeof form, value: string) =>
    setForm((p) => ({ ...p, [key]: value }));

  const canStep1 =
    form.name.trim().length > 1 &&
    /\S+@\S+\.\S+/.test(form.email) &&
    form.password.length >= 8;

  const handleStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canStep1) return;
    setStep(2);
  };

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // simulate API
    await new Promise((r) => setTimeout(r, 1400));
    setLoading(false);
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-[#040605] text-white flex">
      {/* Ambient glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-130 w-130 rounded-full bg-emerald-500/10 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-105 w-105 rounded-full bg-teal-400/10 blur-[120px]" />
      </div>

      {/* LEFT — Signal Showcase */}
      <div className="relative hidden lg:flex w-1/2 flex-col justify-between border-r border-white/10 bg-linear-to-br from-[#050706] via-[#040605] to-[#020403] p-10 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(16,185,129,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(16,185,129,0.5) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
          }}
        />

        <div className="relative z-10 flex items-center gap-2.5">
          <Link to="/" className="inline-block">
          <img src={logo} alt="TradingPulse" className="h-17 w-44" />
          </Link>
        </div>

        <div className="relative z-10 space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-emerald-300">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              Live Signals · Sub-50ms
            </div>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight">
              Trade the breakouts.
              <br />
              <span className="bg-linear-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
                Not the noise.
              </span>
            </h2>
            <p className="mt-3 text-sm text-white/50 max-w-sm">
              500+ NSE & Crypto assets scanned 24/7. RSI, volume spikes, and momentum
              — dispatched to your Telegram in real time.
            </p>
          </div>

          <div className="relative h-44">
            <AnimatePresence mode="popLayout">
              {LIVE_SIGNALS.map((s, i) => {
                const offset = (i - activeSignal + LIVE_SIGNALS.length) % LIVE_SIGNALS.length;
                if (offset > 2) return null;
                return (
                  <motion.div
                    key={s.symbol}
                    initial={{ opacity: 0, y: 24, scale: 0.95 }}
                    animate={{
                      opacity: 1 - offset * 0.28,
                      y: offset * 14,
                      scale: 1 - offset * 0.04,
                      zIndex: 10 - offset,
                    }}
                    exit={{ opacity: 0, y: -30, scale: 0.9 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="absolute inset-x-0 rounded-xl border border-white/10 bg-[#090D0B]/90 p-4 backdrop-blur-md"
                  >
                    <div className="flex items-center justify-between font-mono">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-white">{s.symbol}</span>
                        <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 text-[10px] uppercase text-emerald-300">
                          {s.tag}
                        </span>
                      </div>
                      <span
                        className={`text-xs ${s.up ? "text-emerald-400" : "text-rose-400"}`}
                      >
                        {s.change}
                      </span>
                    </div>
                    <div className="mt-3 flex items-end justify-between">
                      <span className="font-mono text-2xl text-white">₹{s.price}</span>
                      <div className="text-right font-mono text-[11px] text-white/40">
                        RSI <span className="text-emerald-300">{s.rsi}</span>
                      </div>
                    </div>
                    <svg viewBox="0 0 120 30" className="mt-3 h-8 w-full">
                      <motion.path
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 1.2, ease: "easeInOut" }}
                        d={
                          s.up
                            ? "M0 24 L15 20 L30 22 L45 14 L60 16 L75 10 L90 12 L105 5 L120 8"
                            : "M0 8 L15 12 L30 10 L45 16 L60 14 L75 20 L90 18 L105 24 L120 22"
                        }
                        fill="none"
                        stroke={s.up ? "#10B981" : "#F43F5E"}
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            {[
              { icon: ShieldCheck, text: "Read-only market data" },
              { icon: Activity, text: "Sub-50ms latency" },
              { icon: BellRing, text: "Telegram + Push alerts" },
              { icon: TrendingUp, text: "500+ assets scanned" },
            ].map((b) => (
              <div key={b.text} className="flex items-center gap-2 text-xs text-white/50">
                <b.icon className="h-3.5 w-3.5 text-emerald-400" />
                {b.text}
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 flex items-center gap-6 font-mono text-xs text-white/40">
          
        </div>
      </div>

      {/* RIGHT — Form */}
      <div className="relative flex w-full lg:w-1/2 items-center justify-center px-5 py-10 sm:px-10">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center gap-2.5 lg:hidden">
            <img src={logo} alt="TradingPulse" className="h-7 w-7" />
            <span className="text-lg font-semibold">
              Trading<span className="text-emerald-400">Pulse</span>
            </span>
          </div>

          <div className="mb-6 flex items-center gap-3">
            <StepPill active={step >= 1} index={1} label="Account" />
            <div className="h-px flex-1 bg-white/10">
              <motion.div
                className="h-px bg-emerald-500"
                initial={{ width: "0%" }}
                animate={{ width: step >= 2 ? "100%" : "0%" }}
                transition={{ duration: 0.4 }}
              />
            </div>
            <StepPill active={step >= 2} index={2} label="Onboarding" />
          </div>

          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.28 }}
              >
                <h1 className="text-2xl font-semibold tracking-tight">Create your account</h1>
                <p className="mt-1.5 text-sm text-white/50">
                  Start your 7-day free trial. No card required.
                </p>

                <form onSubmit={handleStep1} className="mt-7 space-y-4" autoComplete="off">
                  <Field
                    icon={User}
                    label="Full Name"
                    type="text"
                    placeholder="Jack Dones"
                    value={form.name}
                    onChange={(v) => update("name", v)}
                  />
                  <Field
                    icon={Mail}
                    label="Email Address"
                    type="email"
                    placeholder="you@domain.com"
                    value={form.email}
                    onChange={(v) => update("email", v)}
                  />
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-white/60">
                      Password
                    </label>
                    <div className="relative">
                      <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
                      <input
                        type={showPassword ? "text" : "password"}
                        autoComplete="new-password"
                        placeholder="Min. 8 characters"
                        value={form.password}
                        onChange={(e) => update("password", e.target.value)}
                        className="w-full rounded-lg border border-white/10 bg-[#0A0E0C] py-2.5 pl-9 pr-10 text-sm text-white placeholder:text-white/25 outline-none transition focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/20"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((p) => !p)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={!canStep1}
                    className="group mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-linear-to-r from-emerald-400 to-teal-300 py-2.5 text-sm font-semibold text-[#040605] transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Continue
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  </button>
                </form>

                <p className="mt-6 text-center text-sm text-white/40">
                  Already have an account?{" "}
                  <Link to="/login" className="text-emerald-400 hover:text-emerald-300">
                    Log in
                  </Link>
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.28 }}
              >
                <h1 className="text-2xl font-semibold tracking-tight">Set up your scanner</h1>
                <p className="mt-1.5 text-sm text-white/50">
                  We'll dispatch signals directly to your Telegram.
                </p>

                <form onSubmit={handleFinalSubmit} className="mt-7 space-y-5" autoComplete="off">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-white/60">
                      Telegram Username
                    </label>
                    <div className="relative">
                      <Send className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
                      <span className="pointer-events-none absolute left-9 top-1/2 -translate-y-1/2 font-mono text-sm text-white/40">
                        @
                      </span>
                      <input
                        type="text"
                        placeholder="yourhandle"
                        value={form.telegram}
                        onChange={(e) => update("telegram", e.target.value.replace(/^@/, ""))}
                        className="w-full rounded-lg border border-white/10 bg-[#0A0E0C] py-2.5 pl-12 pr-3 text-sm text-white placeholder:text-white/25 outline-none transition focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-medium text-white/60">
                      Which markets do you trade?
                    </label>
                    <div className="space-y-2">
                      {MARKETS.map((m) => (
                        <button
                          type="button"
                          key={m.id}
                          onClick={() => update("market", m.id)}
                          className={`flex w-full items-center justify-between rounded-lg border px-3.5 py-3 text-left transition ${
                            form.market === m.id
                              ? "border-emerald-500/50 bg-emerald-500/5"
                              : "border-white/10 bg-[#0A0E0C] hover:border-white/20"
                          }`}
                        >
                          <div>
                            <div className="text-sm font-medium text-white">{m.label}</div>
                            <div className="mt-0.5 text-[11px] text-white/40">{m.desc}</div>
                          </div>
                          <div
                            className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                              form.market === m.id
                                ? "border-emerald-400 bg-emerald-400"
                                : "border-white/20"
                            }`}
                          >
                            {form.market === m.id && (
                              <Check className="h-2.5 w-2.5 text-[#040605]" strokeWidth={3} />
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="flex items-center gap-1.5 rounded-lg border border-white/10 px-3.5 py-2.5 text-sm text-white/60 transition hover:border-white/20 hover:text-white"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={loading || form.telegram.trim().length < 3}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-linear-to-r from-emerald-400 to-teal-300 py-2.5 text-sm font-semibold text-[#040605] transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Creating account…
                        </>
                      ) : (
                        <>
                          Start Free Trial
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>

                <p className="mt-5 text-center text-[11px] leading-relaxed text-white/30">
                  By continuing, you agree to our Terms & Privacy Policy. TradingPulse is
                  100% read-only market intelligence — no broker login required.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function StepPill({
  active,
  index,
  label,
}: {
  active: boolean;
  index: number;
  label: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <div
        className={`flex h-6 w-6 items-center justify-center rounded-full border font-mono text-[11px] transition ${
          active
            ? "border-emerald-400 bg-emerald-400 text-[#040605]"
            : "border-white/15 text-white/40"
        }`}
      >
        {index}
      </div>
      <span
        className={`text-xs transition ${active ? "text-white" : "text-white/40"}`}
      >
        {label}
      </span>
    </div>
  );
}

function Field({
  icon: Icon,
  label,
  type,
  placeholder,
  value,
  onChange,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-white/60">{label}</label>
      <div className="relative">
        <Icon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
        <input
          type={type}
          autoComplete="off"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-lg border border-white/10 bg-[#0A0E0C] py-2.5 pl-9 pr-3 text-sm text-white placeholder:text-white/25 outline-none transition focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/20"
        />
      </div>
    </div>
  );
}