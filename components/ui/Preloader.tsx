"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const BOOT_MESSAGES = [
  "INITIALIZING KERNEL...",
  "LOADING AI MODULES...",
  "ESTABLISHING NEURAL LINK...",
  "COMPILING PORTFOLIO ASSETS...",
  "SYSTEM READY."
];

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [messageIndex, setMessageIndex] = useState(0);
  const [decoded, setDecoded] = useState("");
  const targetText = "ADRIANE.BUILD";
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()";

  useEffect(() => {
    // Boot sequence messages
    const msgInterval = setInterval(() => {
      setMessageIndex((prev) => {
        if (prev < BOOT_MESSAGES.length - 1) return prev + 1;
        clearInterval(msgInterval);
        return prev;
      });
    }, 450);

    // Hacker-style text decode effect
    let iteration = 0;
    const decodeInterval = setInterval(() => {
      setDecoded(
        targetText
          .split("")
          .map((char, index) => {
            if (index < iteration) return char;
            return letters[Math.floor(Math.random() * letters.length)];
          })
          .join("")
      );

      if (iteration >= targetText.length) {
        clearInterval(decodeInterval);
        setTimeout(onComplete, 800); // Pause on final text before unmounting
      }

      iteration += 1 / 3; // Controls decode speed
    }, 40);

    return () => {
      clearInterval(msgInterval);
      clearInterval(decodeInterval);
    };
  }, [onComplete]);

  return (
    <motion.div
      key="preloader"
      initial={{ opacity: 1 }}
      exit={{ y: "-100%", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
      className="fixed inset-0 z-[999] flex flex-col items-center justify-center overflow-hidden select-none"
      style={{ background: "#0d0d12" }}
    >
      {/* Tech Grid Background */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{ 
          backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "40px 40px"
        }} 
      />

      <div className="relative z-10 flex flex-col items-center gap-10 text-center w-full px-8">
        
        {/* Animated Scanning Line */}
        <motion.div 
          className="absolute top-1/2 left-0 w-full h-[2px] pointer-events-none"
          style={{ background: "linear-gradient(90deg, transparent, var(--accent), transparent)", filter: "blur(2px)", opacity: 0.5 }}
          animate={{ y: [-150, 150, -150] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />

        {/* Decoded Title */}
        <h1 
          className="text-4xl sm:text-6xl md:text-7xl font-black tracking-[0.2em] text-white leading-none tabular-nums relative"
        >
          {decoded}
          <motion.span 
            className="absolute -right-6 top-0 bottom-0 w-[4px] bg-[var(--accent)]"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
          />
        </h1>

        {/* Boot Status */}
        <div className="flex items-center gap-3">
          <motion.div 
            animate={{ rotate: 360 }} 
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            className="w-4 h-4 border-2 border-[var(--accent)] border-t-transparent rounded-full"
          />
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.3em]" style={{ color: "var(--accent)" }}>
            {BOOT_MESSAGES[messageIndex]}
          </p>
        </div>

      </div>
    </motion.div>
  );
}
