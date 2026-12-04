import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import {
  HelpCircle,
  Search,
  ChevronDown,
  MessageSquare,
  CreditCard,
  Send,
  Code2,
  AlertCircle,
  ArrowRight,
  LifeBuoy,
} from "lucide-react";

// Types
type CategoryType = "all" | "getting-started" | "billing" | "telegram" | "api" | "troubleshooting";

interface FAQType {
  id: string;
  category: CategoryType;
  categoryNameEn: string;
  categoryNameHi: string;
  questionEn: string;
  questionHi: string;
  answerEn: string;
  answerHi: string;
}

const FAQS: FAQType[] = [
  {
    id: "what-is-tp",
    category: "getting-started",
    categoryNameEn: "Getting Started",
    categoryNameHi: "शुरुआत करना",
    questionEn: "What exactly is TradingPulse?",
    questionHi: "TradingPulse वास्तव में क्या है?",
    answerEn: "TradingPulse is an automated market scanner and real-time breakout alert engine. It scans 500+ NSE and Crypto assets 24/7 using technical indicators like RSI and Volume, and sends you alerts via Telegram or Webhooks when a high-probability setup triggers. It is NOT a broker or an investment advisor.",
    answerHi: "TradingPulse एक स्वचालित मार्केट स्कैनर और रीयल-टाइम ब्रेकआउट अलर्ट इंजन है। यह RSI और वॉल्यूम जैसे तकनीकी संकेतकों का उपयोग करके 24/7 500+ NSE और क्रिप्टो संपत्तियों को स्कैन करता है, और जब उच्च-संभावना वाला सेटअप ट्रिगर होता है तो आपको Telegram या Webhooks के माध्यम से अलर्ट भेजता है। यह ब्रोकर या निवेश सलाहकार नहीं है।",
  },
  {
    id: "broker-connect",
    category: "getting-started",
    categoryNameEn: "Getting Started",
    categoryNameHi: "शुरुआत करना",
    questionEn: "Do I need to link my Zerodha or Binance account?",
    questionHi: "क्या मुझे अपना Zerodha या Binance खाता लिंक करना होगा?",
    answerEn: "Absolutely not. TradingPulse operates on a 100% read-only, zero-custody model. We never ask for your broker passwords, Demat PINs, or trading API keys. Your capital stays completely safe in your own broker account.",
    answerHi: "बिल्कुल नहीं। TradingPulse 100% रीड-ओनली, जीरो-कस्टडी मॉडल पर काम करता है। हम कभी भी आपका ब्रोकर पासवर्ड, डीमैट पिन या ट्रेडिंग API की नहीं मांगते। आपकी पूंजी आपके अपने ब्रोकर खाते में पूरी तरह सुरक्षित रहती है।",
  },
  {
    id: "telegram-connect",
    category: "telegram",
    categoryNameEn: "Telegram Alerts",
    categoryNameHi: "टेलीग्राम अलर्ट",
    questionEn: "How do I connect my Telegram to receive alerts?",
    questionHi: "अलर्ट प्राप्त करने के लिए मैं अपना टेलीग्राम कैसे कनेक्ट करूं?",
    answerEn: "Go to your account settings and click on 'Connect Telegram'. You will get a 6-digit pairing code. Open Telegram, search for @TradingPulseBot, hit Start, and paste the code. You're done!",
    answerHi: "अपने खाता सेटिंग्स में जाएं और 'Connect Telegram' पर क्लिक करें। आपको 6-अंकीय पेयरिंग कोड मिलेगा। Telegram खोलें, @TradingPulseBot खोजें, Start दबाएं, और कोड पेस्ट करें। आपका काम हो गया!",
  },
  {
    id: "no-alerts",
    category: "troubleshooting",
    categoryNameEn: "Troubleshooting",
    categoryNameHi: "समस्या निवारण",
    questionEn: "Why am I not receiving any alerts on Telegram?",
    questionHi: "मुझे टेलीग्राम पर कोई अलर्ट क्यों नहीं मिल रहा है?",
    answerEn: "First, check if your Telegram account is properly linked in the dashboard. Second, ensure your scanner filters aren't too strict (e.g., RSI > 80 AND Volume > 5x). Third, check your 'Mute Hours' settings to ensure you haven't silenced notifications.",
    answerHi: "पहले, डैशबोर्ड में जांचें कि आपका टेलीग्राम खाता ठीक से लिंक है या नहीं। दूसरा, सुनिश्चित करें कि आपके स्कैनर फ़िल्टर बहुत सख्त नहीं हैं (जैसे, RSI > 80 AND Volume > 5x)। तीसरा, अपनी 'Mute Hours' सेटिंग्स जांचें ताकि यह सुनिश्चित हो सके कि आपने सूचनाएं बंद नहीं की हैं।",
  },
  {
    id: "billing-trial",
    category: "billing",
    categoryNameEn: "Billing & Plans",
    categoryNameHi: "बिलिंग और प्लान",
    questionEn: "How does the 7-day free trial work?",
    questionHi: "7-दिन का नि:शुल्क परीक्षण कैसे काम करता है?",
    answerEn: "You get full Pro access for 7 days without entering any credit card details. You can cancel or upgrade anytime. We don't auto-charge you unless you explicitly enter your payment details after the trial.",
    answerHi: "आपको बिना कोई क्रेडिट कार्ड विवरण दर्ज किए 7 दिनों के लिए पूर्ण प्रो एक्सेस मिलता है। आप कभी भी रद्द या अपग्रेड कर सकते हैं। जब तक आप परीक्षण के बाद स्पष्ट रूप से अपना भुगतान विवरण दर्ज नहीं करते, हम आपसे स्वचालित रूप से शुल्क नहीं लेते हैं।",
  },
  {
    id: "cancel-sub",
    category: "billing",
    categoryNameEn: "Billing & Plans",
    categoryNameHi: "बिलिंग और प्लान",
    questionEn: "Can I cancel my subscription anytime?",
    questionHi: "क्या मैं कभी भी अपनी सदस्यता रद्द कर सकता हूं?",
    answerEn: "Yes, you can cancel with 1-click from your billing dashboard. You will not be charged for the next cycle, and you will retain access until the end of your current billing period.",
    answerHi: "हां, आप अपने बिलिंग डैशबोर्ड से 1-क्लिक में रद्द कर सकते हैं। अगले चक्र के लिए आपसे शुल्क नहीं लिया जाएगा, और आप अपनी वर्तमान बिलिंग अवधि के अंत तक एक्सेस बनाए रखेंगे।",
  },
  {
    id: "api-access",
    category: "api",
    categoryNameEn: "API & Webhooks",
    categoryNameHi: "API और वेबहुक",
    questionEn: "How do I get API access for my algo bot?",
    questionHi: "मैं अपने अल्गो बॉट के लिए API एक्सेस कैसे प्राप्त करूं?",
    answerEn: "API and Webhook access is included in the Pro Trader and Prop/API plans. Once subscribed, go to your profile settings -> API Keys and generate a secure Bearer token.",
    answerHi: "API और वेबहुक एक्सेस प्रो ट्रेडर और प्रोप/API प्लान में शामिल है। सदस्यता लेने के बाद, अपनी प्रोफ़ाइल सेटिंग्स -> API Keys पर जाएं और एक सुरक्षित बियरर टोकन जनरेट करें।",
  },
  {
    id: "api-security",
    category: "api",
    categoryNameEn: "API & Webhooks",
    categoryNameHi: "API और वेबहुक",
    questionEn: "How do I verify that a webhook is genuinely from TradingPulse?",
    questionHi: "मैं कैसे सत्यापित करूं कि वेबहुक वास्तव में TradingPulse से है?",
    answerEn: "Every webhook request includes an X-TP-Signature header. This is an HMAC-SHA256 hash of the payload generated using your unique secret key. You can verify it in your backend to prevent spoofing.",
    answerHi: "प्रत्येक वेबहुक अनुरोध में X-TP-Signature हेडर शामिल होता है। यह आपकी अद्वितीय गुप्त कुंजी का उपयोग करके उत्पन्न पेलोड का HMAC-SHA256 हैश है। स्पूफिंग को रोकने के लिए आप इसे अपने बैकएंड में सत्यापित कर सकते हैं।",
  },
];

export default function HelpFaqsPage() {
  const [lang, setLang] = useState<"en" | "hi">("en");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<CategoryType>("all");
  const [openId, setOpenId] = useState<string | null>(null);

  // Filter Logic
  const filteredFaqs = FAQS.filter((faq) => {
    const matchesCategory = activeCategory === "all" || faq.category === activeCategory;
    const matchesSearch =
      faq.questionEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.questionHi.includes(searchQuery) ||
      faq.answerEn.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  const categories = [
    { id: "all", labelEn: "All Topics", labelHi: "सभी विषय", icon: HelpCircle },
    { id: "getting-started", labelEn: "Getting Started", labelHi: "शुरुआत करना", icon: LifeBuoy },
    { id: "billing", labelEn: "Billing & Plans", labelHi: "बिलिंग और प्लान", icon: CreditCard },
    { id: "telegram", labelEn: "Telegram Alerts", labelHi: "टेलीग्राम अलर्ट", icon: Send },
    { id: "api", labelEn: "API & Webhooks", labelHi: "API और वेबहुक", icon: Code2 },
    { id: "troubleshooting", labelEn: "Troubleshooting", labelHi: "समस्या निवारण", icon: AlertCircle },
  ];

  return (
    <div className="min-h-screen bg-[#040605] text-white selection:bg-emerald-500/30 overflow-hidden">
        <Navbar/>
      {/* Background Glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-200 h-150 bg-emerald-500/10 blur-[150px] rounded-full" />
      </div>

      <div className="max-w-6xl mx-auto px-6 pt-32 pb-24 relative z-10">
        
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

        {/* Hero Section */}
        <div className="text-center mb-16 mt-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-emerald-400 mb-6"
          >
            <LifeBuoy className="w-3.5 h-3.5" />
            {lang === "en" ? "Support Center" : "सहायता केंद्र"}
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

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-xl mx-auto relative group"
          >
            <div className="absolute -inset-0.5 bg-linear-to-r from-emerald-500/20 to-teal-500/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500" />
            <div className="relative flex items-center bg-[#090D0B] border border-white/10 rounded-2xl p-2 shadow-2xl">
              <Search className="w-5 h-5 text-zinc-500 ml-3" />
              <input
                type="text"
                placeholder={lang === "en" ? "Search for answers..." : "उत्तर खोजें..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent border-none text-white px-4 py-2 focus:outline-none placeholder:text-zinc-600"
              />
            </div>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          
          {/* Sidebar Categories */}
          <div className="lg:col-span-4">
            <div className="sticky top-32 space-y-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveCategory(cat.id as CategoryType);
                    setSearchQuery("");
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    activeCategory === cat.id
                      ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                      : "text-zinc-400 hover:bg-white/5 hover:text-white border border-transparent"
                  }`}
                >
                  <cat.icon className="w-4 h-4" />
                  {lang === "en" ? cat.labelEn : cat.labelHi}
                </button>
              ))}
            </div>
          </div>

          {/* FAQ Accordion List */}
          <div className="lg:col-span-8">
            <div className="space-y-4">
              {filteredFaqs.length > 0 ? (
                filteredFaqs.map((faq, idx) => {
                  const isOpen = openId === faq.id;
                  return (
                    <motion.div
                      key={faq.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className={`rounded-2xl border transition-colors ${
                        isOpen ? "bg-[#090D0B] border-emerald-500/30" : "bg-[#090D0B] border-white/10 hover:border-white/20"
                      }`}
                    >
                      <button
                        onClick={() => toggleAccordion(faq.id)}
                        className="w-full flex items-center justify-between p-6 text-left"
                      >
                        <div>
                          <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-2 block">
                            {lang === "en" ? faq.categoryNameEn : faq.categoryNameHi}
                          </span>
                          <h3 className={`text-base font-semibold transition-colors ${isOpen ? "text-emerald-400" : "text-white"}`}>
                            {lang === "en" ? faq.questionEn : faq.questionHi}
                          </h3>
                        </div>
                        <ChevronDown
                          className={`w-5 h-5 shrink-0 transition-transform duration-300 ${
                            isOpen ? "rotate-180 text-emerald-400" : "text-zinc-500"
                          }`}
                        />
                      </button>
                      
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="overflow-hidden"
                          >
                            <div className="px-6 pb-6 pt-2">
                              <p className="text-sm text-zinc-400 leading-relaxed">
                                {lang === "en" ? faq.answerEn : faq.answerHi}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })
              ) : (
                <div className="text-center py-20 bg-[#090D0B] border border-white/10 rounded-2xl">
                  <Search className="w-10 h-10 text-zinc-600 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-white mb-2">
                    {lang === "en" ? "No results found" : "कोई परिणाम नहीं मिला"}
                  </h3>
                  <p className="text-sm text-zinc-500">
                    {lang === "en" ? "Try different keywords or browse categories." : "विभिन्न कीवर्ड आज़माएं या श्रेणियां ब्राउज़ करें।"}
                  </p>
                </div>
              )}
            </div>

            {/* Still Need Help CTA */}
            <div className="mt-12 p-8 rounded-3xl bg-linear-to-br from-[#090D0B] to-[#040605] border border-white/10 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 blur-[80px] rounded-full pointer-events-none" />
              
              <div className="relative z-10 flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-1">
                    {lang === "en" ? "Still need help?" : "अभी भी मदद चाहिए?"}
                  </h3>
                  <p className="text-sm text-zinc-400">
                    {lang === "en" ? "Can't find the answer you're looking for? Our support team is here." : "जो उत्तर आप खोज रहे हैं वह नहीं मिल रहा? हमारी सहायता टीम यहाँ है।"}
                  </p>
                </div>
              </div>

              <Link
                to="/contact"
                className="relative z-10 w-full md:w-auto flex items-center justify-center gap-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors shrink-0 group"
              >
                {lang === "en" ? "Contact Support" : "सहायता से संपर्क करें"}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

          </div>
        </div>
      </div>
      <Footer/>
    </div>
  );
}