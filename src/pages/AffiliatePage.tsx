import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import {
  IndianRupee,
  Share2,
  Banknote,

  CheckCircle2,
  TrendingUp,
  Link as LinkIcon,
  ShieldCheck,
  Zap,
  Globe,
} from "lucide-react";

export default function AffiliatePage() {
  const [lang, setLang] = useState<"en" | "hi">("en");
  const [referrals, setReferrals] = useState(50); // Default slider value
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", channel: "" });

  // 30% commission on ₹999/mo Pro plan = ~₹300 per user
  const commissionPerUser = 300;
  const estimatedIncome = referrals * commissionPerUser;

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.channel) return;
    setIsSubmitted(true);
  };

  const STEPS = [
    {
      icon: LinkIcon,
      titleEn: "01. Get Your Link",
      titleHi: "01. अपना लिंक प्राप्त करें",
      descEn: "Instantly generate your unique tracking link from the partner dashboard.",
      descHi: "पार्टनर डैशबोर्ड से तुरंत अपना अद्वितीय ट्रैकिंग लिंक जनरेट करें।",
    },
    {
      icon: Share2,
      titleEn: "02. Share Live Wins",
      titleHi: "02. लाइव जीत साझा करें",
      descEn: "Share scanner breakouts, Telegram alerts, and Wall of Wins with your community.",
      descHi: "अपने समुदाय के साथ स्कैनर ब्रेकआउट, टेलीग्राम अलर्ट और Wall of Wins साझा करें।",
    },
    {
      icon: Banknote,
      titleEn: "03. Automated Payouts",
      titleHi: "03. स्वचालित भुगतान",
      descEn: "Receive your 30% recurring commission directly to your bank via UPI every month.",
      descHi: "हर महीने UPI के माध्यम से सीधे अपने बैंक में अपना 30% आवर्ती कमीशन प्राप्त करें।",
    },
  ];

  return (
    <div className="min-h-screen bg-[#040605] text-white selection:bg-emerald-500/30 overflow-hidden">
        <Navbar/>
      {/* Ambient Background Glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-200 h-150 bg-emerald-500/10 blur-[150px] rounded-full" />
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
        <div className="max-w-4xl mx-auto text-center mb-20 mt-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-emerald-400 mb-8"
          >
            <TrendingUp className="w-3.5 h-3.5" />
            {lang === "en" ? "Partner Program • 30% Recurring Commission" : "पार्टनर प्रोग्राम • 30% आवर्ती कमीशन"}
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.15] mb-6"
          >
            {lang === "en" ? (
              <>
                Monetize Your Community <br className="hidden md:block" />
                With <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-300">Zero Risk.</span>
              </>
            ) : (
              <>
                अपने समुदाय का मुद्रीकरण करें <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-300">शून्य जोखिम के साथ।</span>
              </>
            )}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-zinc-400 leading-relaxed max-w-2xl mx-auto"
          >
            {lang === "en" 
              ? "Whether you run a Telegram channel, YouTube vlog, or trading Discord—recommend TradingPulse and earn a 30% recurring commission on every Pro subscription."
              : "चाहे आप टेलीग्राम चैनल, YouTube व्लॉग या ट्रेडिंग डिस्कॉर्ड चलाते हों—TradingPulse की सिफारिश करें और हर प्रो सदस्यता पर 30% आवर्ती कमीशन कमाएं।"}
          </motion.p>
        </div>

        {/* Interactive Earnings Calculator */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="max-w-3xl mx-auto mb-24 rounded-3xl border border-white/10 bg-[#090D0B] p-8 md:p-12 relative overflow-hidden shadow-2xl"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-emerald-500/50 to-teal-500/50" />
          
          <div className="text-center mb-10">
            <h2 className="text-2xl font-semibold mb-2">
              {lang === "en" ? "Calculate Your Earnings" : "अपनी कमाई की गणना करें"}
            </h2>
            <p className="text-sm text-zinc-400">
              {lang === "en" ? "Based on a 30% commission on the Pro Trader (₹999/mo) plan." : "प्रो ट्रेडर (₹999/माह) प्लान पर 30% कमीशन के आधार पर।"}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10 items-center">
            {/* Slider Input */}
            <div>
              <div className="flex justify-between items-center mb-6">
                <span className="text-sm font-medium text-zinc-300">
                  {lang === "en" ? "Active Referrals" : "सक्रिय रेफरल"}
                </span>
                <span className="text-2xl font-mono font-bold text-emerald-400 bg-emerald-500/10 px-4 py-1 rounded-lg border border-emerald-500/20">
                  {referrals}
                </span>
              </div>
              
              <input
                type="range"
                min="10"
                max="500"
                step="10"
                value={referrals}
                onChange={(e) => setReferrals(Number(e.target.value))}
                className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <div className="flex justify-between text-xs text-zinc-500 mt-3 font-mono">
                <span>10</span>
                <span>250</span>
                <span>500</span>
              </div>
            </div>

            {/* Calculated Output */}
            <div className="bg-[#040605] rounded-2xl p-6 border border-white/5 text-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-linear-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <p className="text-sm text-zinc-400 mb-2 relative z-10">
                {lang === "en" ? "Estimated Monthly Income" : "अनुमानित मासिक आय"}
              </p>
              <div className="flex items-center justify-center gap-1 text-4xl md:text-5xl font-bold text-white relative z-10">
                <IndianRupee className="w-8 h-8 text-emerald-400" />
                {estimatedIncome.toLocaleString("en-IN")}
              </div>
              <p className="text-xs text-emerald-400/80 mt-3 font-mono relative z-10">
                {lang === "en" ? "Recurring monthly payout" : "आवर्ती मासिक भुगतान"}
              </p>
            </div>
          </div>
        </motion.div>

        {/* 3-Step Flow */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-semibold mb-4">{lang === "en" ? "How the Partner Flow Works" : "पार्टनर प्रवाह कैसे काम करता है"}</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 relative">
            {/* Connector Line (Desktop) */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-linear-to-r from-emerald-500/0 via-emerald-500/30 to-emerald-500/0 -translate-y-1/2 z-0" />
            
            {STEPS.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative z-10 p-6 rounded-2xl bg-[#090D0B] border border-white/10 text-center hover:border-emerald-500/30 transition-colors"
              >
                <div className="w-14 h-14 mx-auto rounded-2xl bg-[#040605] border border-white/10 flex items-center justify-center mb-4 shadow-lg">
                  <step.icon className="w-6 h-6 text-emerald-400" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{lang === "en" ? step.titleEn : step.titleHi}</h3>
                <p className="text-sm text-zinc-400">{lang === "en" ? step.descEn : step.descHi}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Perks & Form Layout */}
        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto items-start">
          
          {/* Left: Perks List */}
          <div className="space-y-8">
            <h2 className="text-3xl font-semibold mb-6">{lang === "en" ? "Why Partner With Us?" : "हमारे साथ क्यों जुड़ें?"}</h2>
            {[
              { icon: ShieldCheck, titleEn: "60-Day Cookie Window", titleHi: "60-दिन की कुकी विंडो", descEn: "Longest cookie window in the fintech SaaS space. Get credited even if they buy 2 months later.", descHi: "फिनटेक SaaS स्पेस में सबसे लंबी कुकी विंडो। क्रेडिट मिलेगा भले ही वे 2 महीने बाद खरीदें।" },
              { icon: Zap, titleEn: "Real-Time Analytics", titleHi: "रियल-टाइम एनालिटिक्स", descEn: "Track clicks, sign-ups, trials, and conversions on a live dashboard.", descHi: "लाइव डैशबोर्ड पर क्लिक, साइन-अप, परीक्षण और रूपांतरणों को ट्रैक करें।" },
              { icon: Globe, titleEn: "Global Crypto & NSE Reach", titleHi: "वैश्विक क्रिप्टो और NSE पहुंच", descEn: "Promote a product that works 24/7 for both Indian F&O traders and global crypto degens.", descHi: "ऐसे उत्पाद को बढ़ावा दें जो भारतीय F&O व्यापारियों और वैश्विक क्रिप्टो के लिए 24/7 काम करता है।" },
            ].map((perk, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <perk.icon className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">{lang === "en" ? perk.titleEn : perk.titleHi}</h4>
                  <p className="text-sm text-zinc-400">{lang === "en" ? perk.descEn : perk.descHi}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Quick Application Form */}
          <div className="p-8 rounded-3xl bg-[#090D0B] border border-white/10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-[50px] rounded-full" />
            
            {!isSubmitted ? (
              <>
                <h3 className="text-xl font-semibold mb-2">{lang === "en" ? "Apply for Partner Access" : "पार्टनर एक्सेस के लिए आवेदन करें"}</h3>
                <p className="text-xs text-zinc-400 mb-6">{lang === "en" ? "Instant approval for creators with active communities." : "सक्रिय समुदायों वाले रचनाकारों के लिए तत्काल स्वीकृति।"}</p>
                
                <form onSubmit={handleApply} className="space-y-4 relative z-10">
                  <div>
                    <label className="block text-xs font-mono text-zinc-400 mb-1.5 uppercase tracking-wide">Name</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-[#040605] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500/50"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-zinc-400 mb-1.5 uppercase tracking-wide">Email</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-[#040605] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500/50"
                      placeholder="you@domain.com"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-zinc-400 mb-1.5 uppercase tracking-wide">Community Link (YouTube/Telegram/X)</label>
                    <input
                      type="url"
                      required
                      value={form.channel}
                      onChange={(e) => setForm({ ...form, channel: e.target.value })}
                      className="w-full bg-[#040605] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500/50"
                      placeholder="https://t.me/yourchannel"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 rounded-lg bg-linear-to-r from-emerald-400 to-teal-300 text-[#040605] font-bold text-sm hover:opacity-90 transition-opacity mt-2"
                  >
                    {lang === "en" ? "Submit Application" : "आवेदन सबमिट करें"}
                  </button>
                </form>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10 relative z-10"
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{lang === "en" ? "Application Received!" : "आवेदन प्राप्त हुआ!"}</h3>
                <p className="text-sm text-zinc-400">
                  {lang === "en" ? "Our partnership team will review your channel and email your unique link within 24 hours." : "हमारी साझेदारी टीम आपके चैनल की समीक्षा करेगी और 24 घंटे के भीतर आपका अनूठा लिंक ईमेल करेगी।"}
                </p>
              </motion.div>
            )}
          </div>
        </div>

      </div>
   <Footer/>
    </div>
  );
}