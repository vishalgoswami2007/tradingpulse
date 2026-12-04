import { useState } from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Lock,
  FileKey2,
  Server,
  Bug,
  Terminal,
  
  Database,
 
} from "lucide-react";

// TypeScript Interface
interface SecurityCardType {
  icon: React.ElementType;
  titleEn: string;
  titleHi: string;
  descEn: string;
  descHi: string;
  tagEn: string;
  tagHi: string;
}

const SECURITY_CARDS: SecurityCardType[] = [
  {
    icon: Database,
    titleEn: "Read-Only Market Architecture",
    titleHi: "रीड-ओनली मार्केट आर्किटेक्चर",
    descEn: "We NEVER ask for your Zerodha/Upstox/Binance trade keys or Demat credentials. TradingPulse operates on a strict zero-custody model, ensuring your actual trading capital remains untouched.",
    descHi: "हम कभी भी आपके Zerodha/Upstox/Binance ट्रेड कुंजी या डीमैट क्रेडेंशियल नहीं मांगते हैं। TradingPulse एक सख्त जीरो-कस्टडी मॉडल पर काम करता है, यह सुनिश्चित करते हुए कि आपकी वास्तविक ट्रेडिंग पूंजी अछूती रहे।",
    tagEn: "Zero Broker Access",
    tagHi: "शून्य ब्रोकर एक्सेस",
  },
  {
    icon: Lock,
    titleEn: "End-to-End Encryption",
    titleHi: "एंड-टू-एंड एन्क्रिप्शन",
    descEn: "All data is encrypted in transit using TLS 1.3 and at rest using AES-256. User passwords are mathematically hashed using Argon2id, making them virtually impossible to reverse-engineer.",
    descHi: "सभी डेटा ट्रांजिट में TLS 1.3 और रेस्ट में AES-256 का उपयोग करके एन्क्रिप्ट किए जाते हैं। उपयोगकर्ता पासवर्ड Argon2id का उपयोग करके गणितीय रूप से हैश किए जाते हैं, जिससे उन्हें रिवर्स-इंजीनियर करना लगभग असंभव हो जाता है।",
    tagEn: "TLS 1.3 & AES-256",
    tagHi: "TLS 1.3 और AES-256",
  },
  {
    icon: FileKey2,
    titleEn: "HMAC-SHA256 Signed Webhooks",
    titleHi: "HMAC-SHA256 साइन्ड वेबहुक्स",
    descEn: "Every API alert dispatched to your custom endpoints is cryptographically signed. You can verify the signature on your end to ensure the payload genuinely originated from TradingPulse.",
    descHi: "आपके कस्टम एंडपॉइंट्स पर भेजे गए प्रत्येक API अलर्ट क्रिप्टोग्राफिक रूप से साइन किए गए हैं। यह सुनिश्चित करने के लिए कि पेलोड वास्तव में TradingPulse से उत्पन्न हुआ है, आप अपने अंत में हस्ताक्षर सत्यापित कर सकते हैं।",
    tagEn: "Anti-Spoofing",
    tagHi: "एंटी-स्पूफिंग",
  },
  {
    icon: Server,
    titleEn: "Isolated Cloud Worker Nodes",
    titleHi: "आइसोलेटेड क्लाउड वर्कर नोड्स",
    descEn: "Auto-scaling scanner workers run in isolated VPCs with strict security groups. We maintain a 99.98% uptime SLA, backed by enterprise DDoS mitigation and real-time intrusion detection.",
    descHi: "ऑटो-स्केलिंग स्कैनर वर्कर्स सख्त सुरक्षा समूहों के साथ पृथक VPC में चलते हैं। हम एंटरप्राइज़ DDoS शमन और रीयल-टाइम घुसपैठ का पता लगाने के द्वारा समर्थित 99.98% अपटाइम SLA बनाए रखते हैं।",
    tagEn: "99.98% Uptime SLA",
    tagHi: "99.98% अपटाइम SLA",
  },
];

export default function SecurityPage() {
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
            <ShieldCheck className="w-3.5 h-3.5" />
            {lang === "en" ? "Zero-Custody Security • SOC2-Aligned Practices" : "जीरो-कस्टडी सुरक्षा • SOC2-संरेखित प्रथाएं"}
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.15] mb-6"
          >
            {lang === "en" ? (
              <>
                Institutional Data Security. <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-300">Zero Broker Risk.</span>
              </>
            ) : (
              <>
                संस्थागत डेटा सुरक्षा। <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-300">जीरो ब्रोकर जोखिम।</span>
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
              ? "Your trading capital is your responsibility. Securing your data is ours. We engineer TradingPulse with a zero-trust architecture, ensuring you get market intelligence without ever exposing your broker accounts."
              : "आपकी ट्रेडिंग पूंजी आपकी जिम्मेदारी है। आपके डेटा को सुरक्षित करना हमारी जिम्मेदारी है। हम TradingPulse को जीरो-ट्रस्ट आर्किटेक्चर के साथ इंजीनियर करते हैं, यह सुनिश्चित करते हुए कि आप अपने ब्रोकर खातों को कभी उजागर किए बिना मार्केट इंटेलिजेंस प्राप्त करें।"}
          </motion.p>
        </div>

        {/* Architectural Trust Matrix */}
        <div className="grid md:grid-cols-2 gap-6 mb-20 max-w-5xl mx-auto">
          {SECURITY_CARDS.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative p-8 rounded-3xl bg-[#090D0B] border border-white/10 hover:border-emerald-500/30 transition-colors group overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                <card.icon className="w-24 h-24 text-emerald-400" />
              </div>
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                    <card.icon className="w-6 h-6 text-emerald-400" />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                    {lang === "en" ? card.tagEn : card.tagHi}
                  </span>
                </div>
                
                <h3 className="text-xl font-semibold text-white mb-3">
                  {lang === "en" ? card.titleEn : card.titleHi}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed grow">
                  {lang === "en" ? card.descEn : card.descHi}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Responsible Disclosure / Security Contact Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto rounded-3xl bg-linear-to-br from-[#090D0B] to-[#040605] border border-white/10 p-8 md:p-12 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 blur-[80px] rounded-full pointer-events-none" />
          
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 relative z-10">
            <div className="flex gap-5">
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                <Bug className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-white mb-2">
                  {lang === "en" ? "Responsible Disclosure" : "जिम्मेदार प्रकटीकरण"}
                </h2>
                <p className="text-sm text-zinc-400 max-w-xl leading-relaxed">
                  {lang === "en" 
                    ? "We take security seriously. If you are a security researcher and have discovered a vulnerability in our architecture, please reach out to us directly. We offer bounties for critical bugs."
                    : "हम सुरक्षा को गंभीरता से लेते हैं। यदि आप एक सुरक्षा शोधकर्ता हैं और हमारे आर्किटेक्चर में कोई भेद्यता पाई है, तो कृपया सीधे हमसे संपर्क करें। हम महत्वपूर्ण बग के लिए बाउंटी प्रदान करते हैं।"}
                </p>
              </div>
            </div>
            
            <a
              href="mailto:security@tradingpulse.in"
              className="w-full md:w-auto flex items-center justify-center gap-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors shrink-0 group"
            >
              <Terminal className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
              security@tradingpulse.in
            </a>
          </div>
        </motion.div>

        {/* Bottom System Status Note */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-zinc-500 bg-[#090D0B] border border-white/5 px-4 py-2 rounded-full">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            {lang === "en" ? "All Infrastructure & Security Protocols Operational" : "सभी बुनियादी ढांचा और सुरक्षा प्रोटोकॉल चालू हैं"}
          </div>
        </div>

      </div>
      <Footer/>
    </div>
  );
}