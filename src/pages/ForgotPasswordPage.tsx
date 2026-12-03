import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Lock,
  ArrowRight,
  ArrowLeft,
  Eye,
  EyeOff,
  CheckCircle2,
  ShieldCheck,
  KeyRound,
  Fingerprint,
  Loader2,
} from "lucide-react";
import logo from "../assets/logo.png";

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  
  // Loading & Timer states
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(30);

  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  // 30-second countdown timer for Step 2
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (step === 2 && timer > 0) {
      interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [step, timer]);

  // Handle 6-digit OTP typing & auto-focus
  const handleOtpChange = (index: number, value: string) => {
    if (!/^[0-9]?$/.test(value)) return;
    const updated = [...otp];
    updated[index] = value;
    setOtp(updated);

    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleSendCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800)); // Simulate API
    setLoading(false);
    setStep(2);
    setTimer(30);
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.join("").length < 6) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800)); // Simulate API
    setLoading(false);
    setStep(3);
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 6 || newPassword !== confirmPassword) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000)); // Simulate API
    setLoading(false);
    setStep(4);
  };

  const handleResend = () => {
    if (timer > 0) return;
    setTimer(30);
    setOtp(["", "", "", "", "", ""]);
    otpRefs.current[0]?.focus();
    // Add API call here for resend
  };

  return (
    <div className="h-screen w-full bg-[#040605] text-white grid grid-cols-1 lg:grid-cols-12 overflow-hidden select-none">
      {/* Chrome Autofill Dark Override */}
      <style>{`
        input:-webkit-autofill,
        input:-webkit-autofill:hover, 
        input:-webkit-autofill:focus {
          -webkit-box-shadow: 0 0 0 40px #070A09 inset !important;
          -webkit-text-fill-color: #ffffff !important;
          transition: background-color 5000s ease-in-out 0s;
        }
      `}</style>

      {/* LEFT PANEL: Minimalist Security Vault Architecture (No Charts) */}
      <div className="hidden lg:flex lg:col-span-5 relative bg-[#070B09] border-r border-white/8 p-8 xl:p-10 flex-col justify-between overflow-hidden">
        {/* Ambient Radial Spotlight */}
        <div className="absolute -top-24 -left-24 w-105 h-105 bg-emerald-500/10 blur-[130px] rounded-full pointer-events-none" />

        {/* Single Brand Logo */}
        <div className="relative z-10">
          <Link to="/" className="inline-block">
            <img src={logo} alt="TradingPulse" className="h-20 w-auto object-contain" />
          </Link>
        </div>

        {/* Center Security Protocol Card */}
        <div className="relative z-10 space-y-6 my-auto max-w-sm">
          <div className="space-y-2.5">
            <p className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-semibold">
              Account Security Protocol
            </p>
            <h2 className="text-2xl xl:text-3xl font-semibold tracking-tight leading-snug text-white">
              Encrypted credential recovery.
            </h2>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Your scanner rules, watchlists, and Telegram webhook bindings stay
              locked and intact throughout password recovery.
            </p>
          </div>

          {/* Sleek Security Verification Status Box */}
          <div className="p-5 rounded-2xl bg-[#0B100E]/90 border border-white/10 space-y-4 shadow-xl">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <KeyRound className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-medium text-white">One-Time Verification</p>
                  <p className="text-[10px] font-mono text-zinc-500">
                    6-Digit Time-Bound Token
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded">TLS 1.3</span>
            </div>

            <div className="h-px w-full bg-white/6" />

            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-white/4 border border-white/10 flex items-center justify-center text-zinc-300">
                  <Fingerprint className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <p className="font-medium text-white">Session Isolation</p>
                  <p className="text-[10px] font-mono text-zinc-500">
                    Old tokens revoked on reset
                  </p>
                </div>
              </div>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>
          </div>
        </div>

        {/* Bottom Trust Footer */}
        <div className="relative z-10 pt-4 border-t border-white/8 flex items-center justify-between text-[11px] text-zinc-500 font-mono">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            256-Bit Argon2 Hashing
          </span>
          <span>Zero Data Loss</span>
        </div>
      </div>

      {/* RIGHT PANEL: Fixed-Height Recovery Flow (Zero Scroll) */}
      <div className="lg:col-span-7 h-full flex flex-col justify-between px-6 sm:px-12 py-6 relative">
        {/* Top Navigation Bar */}
        <div className="w-full max-w-md mx-auto flex items-center justify-between">
          <Link to="/" className="lg:hidden">
            <img src={logo} alt="TradingPulse" className="h-7 w-auto" />
          </Link>

          <Link
            to="/login"
            className="ml-auto inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to sign in</span>
          </Link>
        </div>

        {/* Center Recovery Card */}
        <div className="w-full max-w-md mx-auto my-auto">
          {/* Progress Indicator */}
          {step < 4 && (
            <div className="flex items-center gap-2 mb-5">
              {[1, 2, 3].map((s) => (
                <div
                  key={s}
                  className={`flex-1 h-1 rounded-full transition-colors duration-300 ${
                    step >= s ? "bg-emerald-500" : "bg-zinc-800"
                  }`}
                />
              ))}
              <span className="text-[10px] font-mono text-zinc-500 ml-1 tracking-wider">
                0{step} / 03
              </span>
            </div>
          )}

          <AnimatePresence mode="wait">
            {/* STEP 1: Enter Email */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="p-6 sm:p-7 rounded-2xl bg-[#090D0B] border border-white/10 shadow-2xl"
              >
                <h1 className="text-xl font-bold text-white">Reset your password</h1>
                <p className="text-xs text-zinc-400 mt-1.5 mb-6 leading-relaxed">
                  Enter the email associated with your TradingPulse account and we&apos;ll send a 6-digit verification code.
                </p>

                <form onSubmit={handleSendCode} className="space-y-4">
                  <div>
                    <label className="block text-[11px] font-mono text-zinc-400 mb-1.5 uppercase tracking-wide">
                      Registered Email
                    </label>
                    <div className="relative">
                      <Mail className="w-3.5 h-3.5 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="w-full bg-[#070A09] border border-white/10 focus:border-emerald-500/60 rounded-xl pl-9 pr-3.5 py-2.5 text-xs sm:text-sm text-white placeholder:text-zinc-600 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading || !email.trim()}
                    className="w-full py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-black font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-500/20"
                  >
                    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <span>Send Verification Code</span>}
                    {!loading && <ArrowRight className="w-4 h-4" />}
                  </button>
                </form>
              </motion.div>
            )}

            {/* STEP 2: 6-Digit OTP Verification */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="p-6 sm:p-7 rounded-2xl bg-[#090D0B] border border-white/10 shadow-2xl"
              >
                <h1 className="text-xl font-bold text-white">Check your inbox</h1>
                <p className="text-xs text-zinc-400 mt-1.5 mb-6 leading-relaxed">
                  We sent a 6-digit security code to <span className="text-white font-medium">{email}</span>.
                </p>

                <form onSubmit={handleVerifyOtp} className="space-y-6">
                  <div className="flex gap-2 justify-between">
                    {otp.map((digit, idx) => (
                      <input
                        key={idx}
                        ref={(el) => { otpRefs.current[idx] = el; }}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpChange(idx, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                        className="w-10 sm:w-12 h-11 text-center font-mono font-bold text-base bg-[#070A09] border border-white/10 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl text-white focus:outline-none transition-all"
                      />
                    ))}
                  </div>

                  <button
                    type="submit"
                    disabled={otp.join("").length < 6 || loading}
                    className="w-full py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 disabled:cursor-not-allowed text-black font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all"
                  >
                    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Verify Code"}
                  </button>
                </form>

                <div className="flex items-center justify-between mt-5 text-[11px] text-zinc-500 font-mono">
                  <button type="button" onClick={() => setStep(1)} className="hover:text-zinc-300 transition-colors">
                    Change email
                  </button>
                  <button 
                    type="button" 
                    onClick={handleResend}
                    disabled={timer > 0}
                    className={`transition-colors ${timer > 0 ? "text-zinc-600 cursor-not-allowed" : "text-emerald-400 hover:text-emerald-300"}`}
                  >
                    {timer > 0 ? `Resend in 0:${timer.toString().padStart(2, '0')}` : "Resend code"}
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 3: Create New Password */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="p-6 sm:p-7 rounded-2xl bg-[#090D0B] border border-white/10 shadow-2xl"
              >
                <h1 className="text-xl font-bold text-white">Set new password</h1>
                <p className="text-xs text-zinc-400 mt-1.5 mb-6">
                  Choose a strong password with at least 6 characters.
                </p>

                <form onSubmit={handleResetPassword} className="space-y-4">
                  <div>
                    <label className="block text-[11px] font-mono text-zinc-400 mb-1.5 uppercase tracking-wide">
                      New Password
                    </label>
                    <div className="relative">
                      <Lock className="w-3.5 h-3.5 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type={showPassword ? "text" : "password"}
                        required
                        minLength={6}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="Enter new password"
                        className="w-full bg-[#070A09] border border-white/10 focus:border-emerald-500/60 rounded-xl pl-9 pr-10 py-2.5 text-xs sm:text-sm text-white placeholder:text-zinc-600 focus:outline-none transition-colors"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono text-zinc-400 mb-1.5 uppercase tracking-wide">
                      Confirm Password
                    </label>
                    <div className="relative">
                      <Lock className="w-3.5 h-3.5 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type={showPassword ? "text" : "password"}
                        required
                        minLength={6}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Re-enter new password"
                        className="w-full bg-[#070A09] border border-white/10 focus:border-emerald-500/60 rounded-xl pl-9 pr-3.5 py-2.5 text-xs sm:text-sm text-white placeholder:text-zinc-600 focus:outline-none transition-colors"
                      />
                    </div>
                    {confirmPassword && newPassword !== confirmPassword && (
                      <p className="text-[10px] text-rose-400 mt-1.5 font-mono">Passwords do not match.</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={newPassword.length < 6 || newPassword !== confirmPassword || loading}
                    className="w-full py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 disabled:cursor-not-allowed text-black font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all mt-2"
                  >
                    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Update Password"}
                  </button>
                </form>
              </motion.div>
            )}

            {/* STEP 4: Password Updated Success */}
            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                className="p-7 sm:p-8 rounded-2xl bg-[#090D0B] border border-emerald-500/30 shadow-[0_0_40px_-10px_rgba(16,185,129,0.2)] text-center space-y-5"
              >
                <div className="mx-auto w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mb-2">
                  <CheckCircle2 className="w-7 h-7 text-emerald-400" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-white">Password updated</h1>
                  <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                    Your credentials have been securely reset. You can now sign in to your terminal.
                  </p>
                </div>
                <button
                  onClick={() => navigate("/login")}
                  className="w-full py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all mt-4"
                >
                  Return to Login
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Support Note */}
        <div className="w-full max-w-md mx-auto text-center pb-2">
          <p className="text-[11px] text-zinc-500 font-mono">
            Need help recovering your account?{" "}
            <a href="mailto:support@tradingpulse.com" className="text-emerald-400 hover:text-emerald-300 transition-colors">
              Contact Security Desk
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}