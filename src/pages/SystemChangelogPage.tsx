import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import {
  GitCommit,
  Rocket,
  Wrench,
  Bug,
  Bell,
  ArrowRight,
  CheckCircle2,
  Calendar,
  Send,
  Loader2,
} from "lucide-react";

// Types
type UpdateType = "feature" | "improvement" | "fix";

interface ChangelogEntry {
  id: string;
  version: string;
  date: string;
  type: UpdateType;
  titleEn: string;
  titleHi: string;
  descEn: string;
  descHi: string;
  changesEn: string[];
  changesHi: string[];
}

const CHANGELOGS: ChangelogEntry[] = [
  {
    id: "v2.4.0",
    version: "v2.4.0",
    date: "Dec 04, 2026",
    type: "feature",
    titleEn: "Ultra-Low Latency Webhooks & Crypto Scanners",
    titleHi: "अल्ट्रा-लो लेटेंसी वेबहुक्स और क्रिप्टो स्कैनर",
    descEn: "We've overhauled our backend to support sub-15ms webhook dispatches. Plus, new dedicated scanners for the Crypto market.",
    descHi: "हमने 15ms से कम वेबहुक डिस्पैच का समर्थन करने के लिए अपने बैकएंड को फिर से तैयार किया है। साथ ही, क्रिप्टो बाजार के लिए नए समर्पित स्कैनर।",
    changesEn: [
      "Added dedicated Crypto Breakout Engine for BTC/ETH pairs.",
      "Webhook payloads now include HMAC-SHA256 signatures for security.",
      "New 'Volume Multiplier' filter added to the Live Terminal.",
    ],
    changesHi: [
      "BTC/ETH जोड़े के लिए समर्पित क्रिप्टो ब्रेकआउट इंजन जोड़ा गया।",
      "वेबहुक पेलोड में अब सुरक्षा के लिए HMAC-SHA256 हस्ताक्षर शामिल हैं।",
      "लाइव टर्मिनल में नया 'वॉल्यूम मल्टीप्लायर' फ़िल्टर जोड़ा गया।",
    ],
  },
  {
    id: "v2.3.2",
    version: "v2.3.2",
    date: "Nov 28, 2026",
    type: "improvement",
    titleEn: "Telegram Bot Pairing & UI Optimizations",
    titleHi: "टेलीग्राम बॉट पेयरिंग और UI अनुकूलन",
    descEn: "Connecting your Telegram is now faster with our new 6-digit pairing code system. We also optimized dashboard loading times.",
    descHi: "हमारे नए 6-अंकीय पेयरिंग कोड सिस्टम के साथ आपका टेलीग्राम कनेक्ट करना अब तेज़ है। हमने डैशबोर्ड लोडिंग समय को भी अनुकूलित किया है।",
    changesEn: [
      "Introduced 1-click Telegram account linking via pairing code.",
      "Live Terminal charts render 40% faster on mobile devices.",
      "Updated notification sounds for breakout alerts.",
    ],
    changesHi: [
      "पेयरिंग कोड के माध्यम से 1-क्लिक टेलीग्राम खाता लिंकिंग शुरू की गई।",
      "लाइव टर्मिनल चार्ट मोबाइल उपकरणों पर 40% तेज़ी से रेंडर होते हैं।",
      "ब्रेकआउट अलर्ट के लिए अधिसूचना ध्वनियाँ अपडेट की गईं।",
    ],
  },
  {
    id: "v2.3.1",
    version: "v2.3.1",
    date: "Nov 15, 2026",
    type: "fix",
    titleEn: "RSI Calculation Patch & System Stability",
    titleHi: "RSI गणना पैच और सिस्टम स्थिरता",
    descEn: "A minor patch addressing edge cases in RSI calculation during low-volume after-hours sessions.",
    descHi: "कम-वॉल्यूम आफ्टर-आवर्स सत्रों के दौरान RSI गणना में एज केस को संबोधित करने वाला एक छोटा पैच।",
    changesEn: [
      "Fixed a bug where RSI would occasionally display 'NaN' on illiquid assets.",
      "Resolved memory leak in the backend scanner worker.",
      "Fixed responsive layout issues on iPad Pro.",
    ],
    changesHi: [
      "एक बग को ठीक किया गया जहां RSI कभी-कभी कम तरल संपत्तियों पर 'NaN' प्रदर्शित करता था।",
      "बैकएंड स्कैनर वर्कर में मेमोरी लीक को हल किया गया।",
      "iPad Pro पर रेस्पॉन्सिव लेआउट समस्याओं को ठीक किया गया।",
    ],
  },
];

export default function SystemChangelogPage() {
  const [lang, setLang] = useState<"en" | "hi">("en");
  const [filter, setFilter] = useState<"all" | UpdateType>("all");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1000));
    setIsSubmitting(false);
    setIsSubscribed(true);
  };

  // Filter Logic
  const filteredLogs = CHANGELOGS.filter(
    (log) => filter === "all" || log.type === filter
  );

  // Helpers for Badges
  const getBadgeStyle = (type: UpdateType) => {
    switch (type) {
      case "feature":
        return { icon: Rocket, labelEn: "New Feature", labelHi: "नई सुविधा", color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" };
      case "improvement":
        return { icon: Wrench, labelEn: "Improvement", labelHi: "सुधार", color: "text-blue-400 bg-blue-500/10 border-blue-500/20" };
      case "fix":
        return { icon: Bug, labelEn: "Bug Fix", labelHi: "बग फिक्स", color: "text-amber-400 bg-amber-500/10 border-amber-500/20" };
    }
  };

  return (
    <div className="min-h-screen bg-[#040605] text-white selection:bg-emerald-500/30 overflow-hidden">
        <Navbar/>
      {/* Background Glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-200 h-150 bg-emerald-500/10 blur-[150px] rounded-full" />
      </div>

      <div className="max-w-5xl mx-auto px-6 pt-32 pb-24 relative z-10">
        
        {/* Language Toggle */}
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

        {/* Hero */}
        <div className="text-center mb-16 mt-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#090D0B] px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-zinc-400 mb-6"
          >
            <GitCommit className="w-3.5 h-3.5 text-emerald-400" />
            {lang === "en" ? "Product Updates" : "उत्पाद अपडेट"}
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
          >
            {lang === "en" ? (
              <>System <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-300">Changelog</span></>
            ) : (
              <>सिस्टम <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-300">चेंजलॉग</span></>
            )}
          </motion.h1>
          <p className="text-lg text-zinc-400">
            {lang === "en" 
              ? "New updates and improvements to TradingPulse, shipped weekly." 
              : "TradingPulse में नए अपडेट और सुधार, हर हफ्ते भेजे जाते हैं।"}
          </p>
        </div>

        {/* Subscribe Box */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-xl mx-auto mb-16 p-6 rounded-2xl bg-[#090D0B] border border-white/10 flex flex-col sm:flex-row items-center gap-4 shadow-xl"
        >
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0">
              <Bell className="w-5 h-5 text-emerald-400" />
            </div>
            <div className="text-sm font-medium text-white">
              {lang === "en" ? "Get notified on new updates" : "नए अपडेट पर सूचित रहें"}
            </div>
          </div>
          
          {!isSubscribed ? (
            <form onSubmit={handleSubscribe} className="flex w-full sm:w-auto flex-1 gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                className="flex-1 bg-[#040605] border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500/50"
              />
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex items-center gap-1.5 rounded-lg bg-white/10 px-4 py-2 text-sm font-medium text-white hover:bg-white/20 transition-colors disabled:opacity-50"
              >
                {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                {lang === "en" ? "Subscribe" : "सदस्यता लें"}
              </button>
            </form>
          ) : (
            <div className="flex items-center gap-2 text-sm text-emerald-400 font-medium">
              <CheckCircle2 className="w-4 h-4" />
              {lang === "en" ? "Subscribed successfully!" : "सफलतापूर्वक सदस्यता ली गई!"}
            </div>
          )}
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {[
            { id: "all", labelEn: "All Updates", labelHi: "सभी अपडेट" },
            { id: "feature", labelEn: "New Features", labelHi: "नई सुविधाएं" },
            { id: "improvement", labelEn: "Improvements", labelHi: "सुधार" },
            { id: "fix", labelEn: "Bug Fixes", labelHi: "बग फिक्स" },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id as any)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                filter === f.id
                  ? "bg-emerald-500 text-[#040605] shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                  : "bg-[#090D0B] text-zinc-400 border border-white/10 hover:border-white/20 hover:text-white"
              }`}
            >
              {lang === "en" ? f.labelEn : f.labelHi}
            </button>
          ))}
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-linear-to-b from-emerald-500/50 via-white/10 to-transparent" />

          <div className="space-y-12">
            {filteredLogs.map((log, i) => {
              const badge = getBadgeStyle(log.type);
              const BadgeIcon = badge.icon;

              return (
                <motion.div
                  key={log.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: i * 0.1 }}
                  className="relative pl-16 md:pl-24"
                >
                  {/* Timeline Node */}
                  <div className="absolute left-6 md:left-8 top-1 -translate-x-1/2 w-4 h-4 rounded-full bg-[#040605] border-2 border-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)] z-10" />

                  {/* Date & Version */}
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-sm font-mono font-bold text-white bg-[#090D0B] border border-white/10 px-3 py-1 rounded-md">
                      {log.version}
                    </span>
                    <span className="text-xs text-zinc-500 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {log.date}
                    </span>
                    <span className={`text-[10px] font-mono uppercase tracking-wider px-2 py-1 rounded-md border flex items-center gap-1.5 ${badge.color}`}>
                      <BadgeIcon className="w-3 h-3" />
                      {lang === "en" ? badge.labelEn : badge.labelHi}
                    </span>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 md:p-8 rounded-2xl bg-[#090D0B] border border-white/10 hover:border-white/20 transition-colors relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-[50px] rounded-full group-hover:bg-emerald-500/5 transition-all pointer-events-none" />
                    
                    <h3 className="text-xl font-semibold text-white mb-2">
                      {lang === "en" ? log.titleEn : log.titleHi}
                    </h3>
                    <p className="text-sm text-zinc-400 mb-6">
                      {lang === "en" ? log.descEn : log.descHi}
                    </p>

                    <div className="space-y-2">
                      {(lang === "en" ? log.changesEn : log.changesHi).map((change, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-sm text-zinc-300">
                          <ArrowRight className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{change}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
      <Footer/>
    </div>
  );
}