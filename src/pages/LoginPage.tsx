import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  Loader2,
  ShieldCheck,
  Activity,
  BellRing,
  TrendingUp,
} from "lucide-react";
import logo from "../assets/logo.png";

// Proper 4-color Google Logo
function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

export default function LoginPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"login" | "forgot">("login");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  
  // Form state is empty by default
  const [form, setForm] = useState({ email: "", password: "" });

  const canLogin = /\S+@\S+\.\S+/.test(form.email) && form.password.length >= 1;
  const canReset = /\S+@\S+\.\S+/.test(form.email);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canLogin) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    
   
    localStorage.setItem("token", "dummy-jwt-token-for-testing");
    localStorage.setItem("user", JSON.stringify({ name: "Vishal Goswami", Mail }));
    
    setLoading(false);
    navigate("/dashboard"); // <-- Dashboard pe redirect
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canReset) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-[#040605] text-white flex">
      {/* Ambient glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-130 w-130 rounded-full bg-emerald-500/10 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-105 w-105 rounded-full bg-teal-400/10 blur-[120px]" />
      </div>

      {/* LEFT — Brand / Stats */}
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
          <img src={logo} alt="TradingPulse" className="h-15 w-44" />
        </Link>
        </div>

        <div className="relative z-10 max-w-md space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-emerald-300">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            Welcome back, Trader
          </div>

          <h2 className="text-3xl font-semibold leading-tight tracking-tight">
            The market never sleeps.
            <br />
            <span className="bg-linear-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
              Neither does your edge.
            </span>
          </h2>

          <div className="grid grid-cols-3 gap-3 pt-2">
            {[
              { k: "12,480+", v: "Active traders" },
              { k: "99.98%", v: "Uptime" },
              { k: "50ms", v: "Latency" },
            ].map((s) => (
              <div
                key={s.v}
                className="rounded-lg border border-white/10 bg-[#090D0B]/70 p-3 backdrop-blur"
              >
                <div className="font-mono text-lg text-emerald-400">{s.k}</div>
                <div className="mt-0.5 text-[11px] text-white/40">{s.v}</div>
              </div>
            ))}
          </div>

          <div className="space-y-2.5 pt-2">
            {[
              { icon: ShieldCheck, text: "100% read-only, no broker login" },
              { icon: Activity, text: "Real-time RSI & volume scanner" },
              { icon: BellRing, text: "Instant Telegram breakout alerts" },
              { icon: TrendingUp, text: "NSE + Crypto, 500+ assets" },
            ].map((b) => (
              <div key={b.text} className="flex items-center gap-2.5 text-sm text-white/50">
                <b.icon className="h-4 w-4 text-emerald-400" />
                {b.text}
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 font-mono text-xs text-white/30">
          © {new Date().getFullYear()} TradingPulse · Built for serious traders
        </div>
      </div>

      {/* RIGHT — Form */}
      <div className="relative flex w-full lg:w-1/2 items-center justify-center px-5 py-10 sm:px-10">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center gap-2.5 lg:hidden">
            <img src={logo} alt="TradingPulse" className="h-17 w-34" />
            <span className="text-lg font-semibold">
              Trading<span className="text-emerald-400">Pulse</span>
            </span>
          </div>

          <AnimatePresence mode="wait">
            {mode === "login" && (
              <motion.div
                key="login"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.3 }}
              >
                <h1 className="text-2xl font-semibold tracking-tight">Log in to TradingPulse</h1>
                <p className="mt-1.5 text-sm text-white/50">
                  Access your live scanner and signal feed.
                </p>

                {/* Google OAuth */}
                <button
                  type="button"
                  className="mt-7 flex w-full items-center justify-center gap-2.5 rounded-lg border border-white/10 bg-[#0A0E0C] py-2.5 text-sm font-medium text-white transition hover:border-white/20 hover:bg-[#0D1210]"
                >
                  <GoogleIcon className="h-4 w-4" />
                  Continue with Google
                </button>

                <div className="my-5 flex items-center gap-3">
                  <div className="h-px flex-1 bg-white/10" />
                  <span className="font-mono text-[10px] uppercase tracking-wider text-white/30">
                    or
                  </span>
                  <div className="h-px flex-1 bg-white/10" />
                </div>

                <form onSubmit={handleLogin} className="space-y-4" autoComplete="off">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-white/60">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
                      <input
                        type="email"
                        autoComplete="off"
                        placeholder="you@domain.com"
                        value={form.email}
                        onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                        className="w-full rounded-lg border border-white/10 bg-[#0A0E0C] py-2.5 pl-9 pr-3 text-sm text-white placeholder:text-white/25 outline-none transition focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/20"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="mb-1.5 flex items-center justify-between">
                      <label className="text-xs font-medium text-white/60">Password</label>
                      
                    
                    <Link
                    to="/forgotPassword"
                    className="text-[11px] text-emerald-400 hover:text-emerald-300"
                    >
                    Forgot password?
                    </Link>
                     
                    </div>
                    <div className="relative">
                      <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
                      <input
                        type={showPassword ? "text" : "password"}
                        autoComplete="new-password"
                        placeholder="Enter your password"
                        value={form.password}
                        onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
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
                    disabled={!canLogin || loading}
                    className="group flex w-full items-center justify-center gap-2 rounded-lg bg-linear-to-r from-emerald-400 to-teal-300 py-2.5 text-sm font-semibold text-[#040605] transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Signing in…
                      </>
                    ) : (
                      <>
                        Log In
                        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                      </>
                    )}
                  </button>
                </form>

                <p className="mt-6 text-center text-sm text-white/40">
                  New to TradingPulse?{" "}
                  <Link to="/signup" className="text-emerald-400 hover:text-emerald-300">
                    Create free account
                  </Link>
                </p>
              </motion.div>
            )}

            {mode === "forgot" && (
              <motion.div
                key="forgot"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.3 }}
              >
                {!sent ? (
                  <>
                    <button
                      onClick={() => setMode("login")}
                      className="mb-5 inline-flex items-center gap-1.5 text-xs text-white/40 hover:text-white/70"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" /> Back to login
                    </button>
                    <h1 className="text-2xl font-semibold tracking-tight">Reset your password</h1>
                    <p className="mt-1.5 text-sm text-white/50">
                      Enter your email and we'll send a secure reset link.
                    </p>

                    <form onSubmit={handleReset} className="mt-7 space-y-4" autoComplete="off">
                      <div>
                        <label className="mb-1.5 block text-xs font-medium text-white/60">
                          Email Address
                        </label>
                        <div className="relative">
                          <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
                          <input
                            type="email"
                            autoComplete="off"
                            placeholder="you@domain.com"
                            value={form.email}
                            onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                            className="w-full rounded-lg border border-white/10 bg-[#0A0E0C] py-2.5 pl-9 pr-3 text-sm text-white placeholder:text-white/25 outline-none transition focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/20"
                          />
                        </div>
                      </div>
                      <button
                        type="submit"
                        disabled={!canReset || loading}
                        className="flex w-full items-center justify-center gap-2 rounded-lg bg-linear-to-r from-emerald-400 to-teal-300 py-2.5 text-sm font-semibold text-[#040605] transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        {loading ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Sending link…
                          </>
                        ) : (
                          <>
                            Send Reset Link
                            <ArrowRight className="h-4 w-4" />
                          </>
                        )}
                      </button>
                    </form>
                  </>
                ) : (
                  <div className="text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10">
                      <Mail className="h-6 w-6 text-emerald-400" />
                    </div>
                    <h1 className="mt-5 text-2xl font-semibold tracking-tight">Check your inbox</h1>
                    <p className="mt-2 text-sm text-white/50">
                      We've sent a reset link to{" "}
                      <span className="font-mono text-emerald-300">{form.email}</span>. The link
                      expires in 15 minutes.
                    </p>
                    <button
                      onClick={() => {
                        setMode("login");
                        setSent(false);
                      }}
                      className="mt-6 inline-flex items-center gap-1.5 text-sm text-emerald-400 hover:text-emerald-300"
                    >
                      <ArrowLeft className="h-4 w-4" /> Back to login
                    </button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}