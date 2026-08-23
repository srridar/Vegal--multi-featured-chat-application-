import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, Sparkles } from "lucide-react";

export default function ProfileLoader() {
  const [textIndex, setTextIndex] = useState(0);
  const loadingTexts = [
    "Fetching your profile...",
    "Curating your persona...",
    "Polishing the details...",
    "Almost there..."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % loadingTexts.length);
    }, 1500);
    return () => clearInterval(interval);
  }, [loadingTexts.length]);

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute w-72 h-72 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative flex flex-col items-center gap-6 z-10">
        {/* Animated Avatar Container */}
        <div className="relative flex items-center justify-center">
          {/* Outer Pulsing Ring */}
          <motion.div
            className="absolute inset-0 rounded-full border border-teal-500/40"
            animate={{ scale: [1, 1.35, 1], opacity: [0.6, 0, 0.6] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          />
          
          {/* Rotating Gradient Border */}
          <motion.div
            className="w-24 h-24 rounded-full p-[2px] bg-gradient-to-tr from-teal-500 via-emerald-400 to-amber-200"
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          >
            {/* Inner Avatar Bubble */}
            <div className="w-full h-full bg-[#0a0a0a] rounded-full flex items-center justify-center relative overflow-hidden">
              <User className="w-10 h-10 text-teal-400/80" />
              
              {/* Shimmer Effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-teal-400/20 to-transparent"
                animate={{ x: ["-100%", "100%"] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </motion.div>

          {/* Sparkle Badge */}
          <motion.div 
            className="absolute -top-1 -right-1 p-1.5 bg-zinc-900 border border-teal-500/30 rounded-full text-teal-400 shadow-lg"
            animate={{ y: [-2, 2, -2], rotate: [0, 10, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <Sparkles className="w-4 h-4" />
          </motion.div>
        </div>

        {/* Animated Text Sequence */}
        <div className="h-6 flex items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.span
              key={textIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="text-amber-50/90 text-sm font-medium tracking-wide"
            >
              {loadingTexts[textIndex]}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* Minimal Progress Line */}
        <div className="w-36 h-1 bg-zinc-800/80 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-teal-500 to-amber-200"
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </div>
    </div>
  );
}