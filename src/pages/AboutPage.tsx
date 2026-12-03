import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import {
  Zap,
  ShieldCheck,
  Globe,
  ArrowRight,
  Target,
  Cpu,
} from "lucide-react";

// TypeScript Interface for Bilingual Content
interface PrincipleType {
  num: string;
  icon: React.ElementType;
  titleEn: string;
  titleHi: string;
  descEn: string;
  descHi: string;
}

const PRINCIPLES: PrincipleType[] = [
  {
    num: "01",
    icon: Zap,
    titleEn: "Speed Over Noise",
    titleHi: "शोर पर गति",
    descEn: "We strip away 100 lagging indicators and focus purely on real-time RSI and Volume velocity. Our engines calculate and dispatch data in sub-50ms, ensuring you never miss a breakout.",
    descHi: "हम 100 पिछड़े संकेतकों को हटा देते हैं और पूरी तरह से रीयल-टाइम RSI और वॉल्यूम वेलोसिटी पर ध्यान केंद्रित करते हैं। हमारे इंजन 50ms से कम समय में डेटा की गणना और प्रेषण करते हैं, यह सुनिश्चित करते हुए कि आप कोई ब्रेकआउट न चूकें।",
  },
  {
    num: "02",
    icon: ShieldCheck,
    titleEn: "Zero-Custody Trust",
    titleHi: "जीरो-कस्टडी ट्रस्ट",
    descEn: "We never touch user funds or broker APIs. No Demat PINs, no trade execution keys. TradingPulse is purely a read-only market intelligence engine designed to keep your capital 100% secure.",
    descHi: "हम उपयोगकर्ता के फंड या ब्रोकर API को कभी नहीं छूते हैं। कोई डीमैट पिन नहीं, कोई ट्रेड निष्पादन कुंजी नहीं। TradingPulse विशुद्ध रूप से एक रीड-ओनली मार्केट इंटेलिजेंस इंजन है जिसे आपकी पूंजी को 100% सुरक्षित रखने के लिए डिज़ाइन किया गया है।",
  },
  {
    num: "03",
    icon: Globe,
    titleEn: "Built in India, Global Vision",
    titleHi: "भारत में निर्मित, वैश्विक दृष्टि",
    descEn: "Optimized heavily for the high volatility of NSE and BANKNIFTY open, while simultaneously handling 24/7 global crypto market movements without breaking a sweat.",
    descHi: "NSE और BANKNIFTY ओपन की उच्च अस्थिरता के लिए भारी रूप से अनुकूलित, साथ ही 24/7 वैश्विक क्रिप्टो बाजार आंदोलनों को बिना पसीना बहाए संभालना।",
  },
];

const TELEMETRY = [
  { labelEn: "Assets Tracked", labelHi: "संपत्तियां ट्रैक", value: "500+" },
  { labelEn: "Alert Dispatch", labelHi: "अलर्ट प्रेषण", value: "<50ms" },
  { labelEn: "Cloud Uptime", labelHi: "क्लाउड अपटाइम", value: "99.98%" },
  { labelEn: "Automated Engine", labelHi: "स्वचालित इंजन", value: "24/7" },
];

export default function AboutPage() {
  const [lang, setLang] = useState<"en" | "hi">("en");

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
        <div className="max-w-4xl mx-auto text-center mb-24 mt-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-emerald-400 mb-8"
          >
            <Target className="w-3.5 h-3.5" />
            {lang === "en" ? "Our Mission & Story" : "हमारा मिशन और कहानी"}
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.15] mb-6"
          >
            {lang === "en" ? (
              <>
                Leveling the Playing Field <br className="hidden md:block" />
                Between <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-300">Retail & Institutional Desks.</span>
              </>
            ) : (
              <>
                रिटेल और संस्थागत डेस्क के बीच <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-300">खाई को पाटना।</span>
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
              ? "We built TradingPulse to eliminate screen fatigue and emotional chart-staring. By replacing human hesitation with pure sub-50ms math, we give everyday traders the same velocity and edge as high-frequency prop desks."
              : "हमने TradingPulse को स्क्रीन फटीग और भावनात्मक चार्ट-देखने को खत्म करने के लिए बनाया है। मानवीय झिझक को शुद्ध 50ms से कम गणित से बदलकर, हम रोजमर्रा के व्यापारियों को उच्च-आवृत्ति प्रोप डेस्क के समान गति और बढ़त देते हैं।"}
          </motion.p>
        </div>

        {/* 3 Core Engineering Principles */}
        <div className="grid md:grid-cols-3 gap-6 mb-24">
          {PRINCIPLES.map((p, i) => (
            <motion.div
              key={p.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative p-8 rounded-3xl bg-[#090D0B] border border-white/10 hover:border-emerald-500/30 transition-colors group overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                <p.icon className="w-24 h-24 text-emerald-400" />
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                    <p.icon className="w-6 h-6 text-emerald-400" />
                  </div>
                  <span className="font-mono text-2xl text-emerald-500/30 font-bold">{p.num}</span>
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  {lang === "en" ? p.titleEn : p.titleHi}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {lang === "en" ? p.descEn : p.descHi}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Live Platform Telemetry Strip */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mb-24 p-1 rounded-3xl bg-linear-to-r from-emerald-500/20 via-teal-500/10 to-transparent"
        >
          <div className="rounded-[22px] bg-[#090D0B] p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 backdrop-blur-xl">
            {TELEMETRY.map((t, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="text-3xl md:text-4xl font-bold font-mono text-white mb-2 flex items-center gap-2">
                  {i === 2 && <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />}
                  {t.value}
                </div>
                <div className="text-xs font-mono uppercase tracking-widest text-zinc-500">
                  {lang === "en" ? t.labelEn : t.labelHi}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-semibold mb-6">
            {lang === "en" ? "Ready to experience the pulse?" : "क्या आप पल्स का अनुभव करने के लिए तैयार हैं?"}
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/live-terminal"
              className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-lg bg-linear-to-r from-emerald-400 to-teal-300 px-8 py-3.5 text-sm font-semibold text-[#040605] transition hover:opacity-90 shadow-[0_0_20px_rgba(16,185,129,0.3)]"
            >
              <Cpu className="w-4 h-4" />
              {lang === "en" ? "Explore Live Terminal" : "लाइव टर्मिनल देखें"}
            </Link>
            <Link
              to="/careers"
              className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              {lang === "en" ? "View Open Roles" : "खुली भूमिकाएं देखें"}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>

      </div>
      <Footer/>
    </div>
  );
}