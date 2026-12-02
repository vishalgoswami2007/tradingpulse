// src/components/landing/HowItWorks.tsx

import { motion } from "framer-motion";
import { UserPlus, Settings, Bell } from "lucide-react";

const steps = [
  {
    id: "01",
    title: "Create Your Account",
    description: "Sign up in 30 seconds. No credit card required for the 7-day trial.",
    icon: UserPlus,
    animationType: "pulse",
  },
  {
    id: "02",
    title: "Configure Your Scanner",
    description: "Select your watchlist (Stocks or Crypto) and set your RSI/Volume thresholds.",
    icon: Settings,
    animationType: "spin",
  },
  {
    id: "03",
    title: "Get Instant Alerts",
    description: "Connect your Telegram. Sit back and receive real-time breakout alerts 24/7.",
    icon: Bell,
    animationType: "ring",
  },
];

export function HowItWorks() {
  return (
    <section className="relative bg-[#050706] py-24 px-4 md:px-6 overflow-hidden text-white border-t border-border">
      
      {/* Subtle Ambient Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-75 bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium tracking-wider uppercase mb-4">
            Automated Workflow
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            From Setup to Signal in{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-300">
              Minutes.
            </span>
          </h2>
          <p className="text-zinc-400 text-base md:text-lg max-w-xl mx-auto">
            No coding required. Just pure automation.
          </p>
        </motion.div>

        {/* Steps Container */}
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Desktop Animated Connecting Beam */}
          <div className="hidden md:block absolute top-17 left-[16%] right-[16%] h-0.5 bg-zinc-800/80 overflow-hidden z-0">
            <motion.div
              className="w-1/3 h-full bg-linear-to-r from-transparent via-emerald-400 to-transparent"
              animate={{ x: ["-100%", "400%"] }}
              transition={{
                repeat: Infinity,
                duration: 2.8,
                ease: "easeInOut",
              }}
            />
          </div>

          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                whileHover={{ y: -6 }}
                className="group relative bg-[#0B0F0D]/90 backdrop-blur-md border border-white/10 hover:border-emerald-500/40 rounded-2xl p-8 text-center transition-colors duration-300 shadow-lg hover:shadow-emerald-500/10"
              >
                {/* Icon Circle with Double Ring */}
                <div className="relative w-20 h-20 mx-auto mb-7 flex items-center justify-center">
                  
                  {/* Outer Glowing Ring */}
                  <div className="absolute inset-0 rounded-full border border-emerald-500/20 group-hover:border-emerald-400/60 group-hover:scale-110 transition-all duration-300" />
                  
                  {/* Inner Circle */}
                  <div className="w-16 h-16 rounded-full bg-[#111815] border border-white/10 flex items-center justify-center relative z-10 shadow-inner">
                    {step.animationType === "spin" && (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
                      >
                        <Icon className="w-7 h-7 text-emerald-400" />
                      </motion.div>
                    )}

                    {step.animationType === "ring" && (
                      <motion.div
                        animate={{ rotate: [0, -15, 15, -10, 10, 0] }}
                        transition={{ repeat: Infinity, repeatDelay: 2.5, duration: 0.6 }}
                      >
                        <Icon className="w-7 h-7 text-emerald-400" />
                      </motion.div>
                    )}

                    {step.animationType === "pulse" && (
                      <motion.div
                        animate={{ scale: [1, 1.08, 1] }}
                        transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                      >
                        <Icon className="w-7 h-7 text-emerald-400" />
                      </motion.div>
                    )}
                  </div>

                  {/* Step Number Badge */}
                  <span className="absolute -top-1 -right-1 z-20 w-7 h-7 rounded-full bg-emerald-500 text-black font-bold text-xs flex items-center justify-center shadow-md shadow-emerald-500/30">
                    {step.id}
                  </span>
                </div>

                {/* Text Content */}
                <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-emerald-300 transition-colors">
                  {step.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}