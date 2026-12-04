import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import {
  Send,
  Mail,
  Building2,
  Activity,
  MessageSquare,
  CheckCircle2,
  Loader2,
  ChevronRight,
  ShieldCheck,
  Bug,
  CreditCard,
  Globe,
  ArrowRight,
} from "lucide-react";

// TypeScript Interface for Topic
type TopicType = "general" | "billing" | "api" | "bug";

export default function ContactPage() {
  const [lang, setLang] = useState<"en" | "hi">("en");
  const [topic, setTopic] = useState<TopicType>("general");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const TOPICS: { id: TopicType; labelEn: string; labelHi: string; icon: React.ElementType }[] = [
    { id: "general", labelEn: "General Question", labelHi: "सामान्य प्रश्न", icon: MessageSquare },
    { id: "billing", labelEn: "Billing & Trial", labelHi: "बिलिंग और परीक्षण", icon: CreditCard },
    { id: "api", labelEn: "Webhook / API", labelHi: "वेबहुक / API", icon: Globe },
    { id: "bug", labelEn: "Bug Report", labelHi: "बग रिपोर्ट", icon: Bug },
  ];

  return (
    <div className="min-h-screen bg-[#040605] text-white selection:bg-emerald-500/30 overflow-hidden">
        <Navbar/>
      {/* Ambient Background Glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute top-[-10%] left-1/4 w-150 h-125 bg-emerald-500/10 blur-[150px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-125 h-125 bg-teal-500/5 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-32 pb-24 relative z-10">
        
        {/* Language Toggle (Top Right) */}
        <div className="absolute top-28 right-6 lg:right-12 z-50">
          <div className="flex bg-[#090D0B]/80 backdrop-blur-md border border-white/10 rounded-lg p-1 w-max shadow-xl">
            <button
              onClick={() => setLang("en")}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                lang === "en" ? "bg-white/10 text-white" : "text-white/40 hover:text-white"
              }`}
            >
              English
            </button>
            <button
              onClick={() => setLang("hi")}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                lang === "hi" ? "bg-white/10 text-white" : "text-white/40 hover:text-white"
              }`}
            >
              हिंदी
            </button>
          </div>
        </div>

        {/* Hero Section */}
        <div className="max-w-3xl mx-auto text-center mb-20 mt-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-emerald-400 mb-8"
          >
            <Activity className="w-3.5 h-3.5" />
            {lang === "en" ? "24/7 Support & Inquiry" : "24/7 सहायता और पूछताछ"}
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-6"
          >
            {lang === "en" ? (
              <>How can we <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-300">help you?</span></>
            ) : (
              <>हम आपकी क्या <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-300">सहायता कर सकते हैं?</span></>
            )}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-zinc-400"
          >
            {lang === "en" 
              ? "Whether you need help with scanner parameters, Telegram setup, or enterprise API access—our team is here."
              : "चाहे आपको स्कैनर पैरामीटर, टेलीग्राम सेटअप या एंटरप्राइज़ API एक्सेस में मदद चाहिए—हमारी टीम यहाँ है।"}
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
          
          {/* LEFT: Direct Channels */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Priority Telegram */}
            <a
              href="https://t.me/TradingPulseSupport"
              target="_blank"
              rel="noreferrer"
              className="group block p-6 rounded-2xl bg-linear-to-br from-[#090D0B] to-[#040605] border border-white/10 hover:border-emerald-500/40 transition-all shadow-xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-2xl rounded-full group-hover:bg-emerald-500/20 transition-all" />
              <div className="flex items-center justify-between relative z-10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                    <Send className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{lang === "en" ? "Priority Telegram Support" : "प्राथमिकता टेलीग्राम सहायता"}</h3>
                    <p className="text-xs font-mono text-emerald-400 mt-0.5">@TradingPulseSupport</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-zinc-600 group-hover:text-emerald-400 transition-colors" />
              </div>
              <div className="mt-4 flex items-center gap-2 text-xs text-zinc-400 bg-white/5 w-max px-3 py-1.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                {lang === "en" ? "Avg. response < 15 mins" : "औसत प्रतिक्रिया < 15 मिनट"}
              </div>
            </a>

            {/* Email Desks */}
            <div className="grid gap-4">
              <a
                href="mailto:support@tradingpulse.in"
                className="group flex items-center justify-between p-5 rounded-2xl bg-[#090D0B] border border-white/10 hover:border-white/20 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                    <Mail className="w-4 h-4 text-zinc-400 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-white">{lang === "en" ? "General & Billing Desk" : "सामान्य और बिलिंग डेस्क"}</h4>
                    <p className="text-xs text-zinc-500 font-mono mt-0.5">support@tradingpulse.in</p>
                  </div>
                </div>
              </a>

              <a
                href="mailto:enterprise@tradingpulse.in"
                className="group flex items-center justify-between p-5 rounded-2xl bg-[#090D0B] border border-white/10 hover:border-white/20 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                    <Building2 className="w-4 h-4 text-zinc-400 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-white">{lang === "en" ? "Prop Desk & Institutional API" : "प्रोप डेस्क और संस्थागत API"}</h4>
                    <p className="text-xs text-zinc-500 font-mono mt-0.5">enterprise@tradingpulse.in</p>
                  </div>
                </div>
              </a>
            </div>

            {/* System Status Card */}
            <div className="p-6 rounded-2xl bg-[#040605] border border-white/10 relative overflow-hidden">
              <div className="flex items-center gap-3 mb-4">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <h4 className="text-sm font-medium text-white">{lang === "en" ? "Live System Status" : "लाइव सिस्टम स्थिति"}</h4>
              </div>
              <div className="space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-zinc-500">API Gateway</span>
                  <span className="text-emerald-400 flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Operational</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-500">Telegram Dispatcher</span>
                  <span className="text-emerald-400 flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Operational</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-500">Scanner Workers</span>
                  <span className="text-emerald-400 flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Operational</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Smart Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-7"
          >
            <div className="p-8 md:p-10 rounded-3xl bg-[#090D0B] border border-white/10 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 blur-[80px] rounded-full pointer-events-none" />
              
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h2 className="text-2xl font-semibold text-white mb-2">{lang === "en" ? "Send us a message" : "हमें एक संदेश भेजें"}</h2>
                    <p className="text-sm text-zinc-400 mb-8">{lang === "en" ? "Fill out the form below and we'll get back to you within 24 hours." : "नीचे दिया गया फॉर्म भरें और हम 24 घंटे के भीतर आपसे संपर्क करेंगे।"}</p>

                    {/* Topic Selector Pills */}
                    <div className="mb-8">
                      <label className="block text-xs font-mono text-zinc-500 mb-3 uppercase tracking-wider">
                        {lang === "en" ? "Select Topic" : "विषय चुनें"}
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {TOPICS.map((t) => (
                          <button
                            key={t.id}
                            onClick={() => setTopic(t.id)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-all border ${
                              topic === t.id
                                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                                : "bg-white/5 border-transparent text-zinc-400 hover:bg-white/10 hover:text-white"
                            }`}
                          >
                            <t.icon className="w-3.5 h-3.5" />
                            {lang === "en" ? t.labelEn : t.labelHi}
                          </button>
                        ))}
                      </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid md:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs font-mono text-zinc-500 mb-1.5 uppercase">Name</label>
                          <input
                            type="text"
                            required
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            className="w-full bg-[#040605] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all"
                            placeholder="Your name"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-mono text-zinc-500 mb-1.5 uppercase">Email</label>
                          <input
                            type="email"
                            required
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            className="w-full bg-[#040605] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all"
                            placeholder="you@domain.com"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-mono text-zinc-500 mb-1.5 uppercase">Message</label>
                        <textarea
                          required
                          rows={5}
                          value={form.message}
                          onChange={(e) => setForm({ ...form, message: e.target.value })}
                          className="w-full bg-[#040605] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all resize-none"
                          placeholder={lang === "en" ? "Describe your issue or question in detail..." : "अपनी समस्या या प्रश्न का विस्तार से वर्णन करें..."}
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-emerald-400 to-teal-300 py-3.5 text-sm font-bold text-[#040605] transition hover:opacity-90 disabled:opacity-70 shadow-[0_0_20px_rgba(16,185,129,0.2)] mt-2"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            {lang === "en" ? "Dispatching..." : "भेज रहा है..."}
                          </>
                        ) : (
                          <>
                            {lang === "en" ? "Send Message" : "संदेश भेजें"}
                            <ArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-16"
                  >
                    <div className="w-20 h-20 mx-auto rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-6">
                      <CheckCircle2 className="w-10 h-10 text-emerald-400" />
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-3">
                      {lang === "en" ? "Message Dispatched!" : "संदेश भेज दिया गया!"}
                    </h2>
                    <p className="text-sm text-zinc-400 max-w-sm mx-auto leading-relaxed">
                      {lang === "en" 
                        ? "Thank you for reaching out. Our support team has received your inquiry and will reply to your email shortly."
                        : "संपर्क करने के लिए धन्यवाद। हमारी सहायता टीम को आपकी पूछताछ मिल गई है और वे जल्द ही आपके ईमेल का जवाब देंगे।"}
                    </p>
                    <button
                      onClick={() => {
                        setIsSuccess(false);
                        setForm({ name: "", email: "", message: "" });
                      }}
                      className="mt-8 text-xs font-mono text-emerald-400 hover:text-emerald-300 transition-colors"
                    >
                      {lang === "en" ? "Send another message" : "एक और संदेश भेजें"}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

        </div>
      </div>
      <Footer/>
    </div>
  );
}