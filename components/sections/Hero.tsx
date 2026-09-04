"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight, BrainCircuit, Zap } from "lucide-react";
import ScrollExpand from "@/components/ui/ScrollExpand";

/* Load Ferrofluid only on the client (WebGL requires a browser) */
const Ferrofluid = dynamic(() => import("@/components/ui/Ferrofluid"), {
  ssr: false,
});

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function Hero() {
  return (
    <section id="hero" className="relative">
      {/* ── Animated wave background ─────────────────────── */}
      <div
        className="pointer-events-none"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          height: "100vh",
        }}
      >
        <Ferrofluid
          colors={["#16c5d0", "#0b1a32", "#ffffff"]}
          speed={0.5}
          scale={1}
          turbulence={1}
          fluidity={0.1}
          rimWidth={0.2}
          sharpness={3}
          shimmer={1}
          glow={2}
          flowDirection="down"
          opacity={1}
          mouseInteraction={true}
          mouseStrength={1}
          mouseRadius={0.3}
        />
      </div>

      {/* ── ScrollExpand cinematic hero ───────────────────── */}
      <div style={{ position: "relative", zIndex: 1 }}>
      <ScrollExpand
        mediaType="none"
        titles={["AI AUTOMATION", "AGENTIC DEVELOPMENT", "AI IS THE FUTURE"]}
        scrollHint="Scroll to explore"
        useWindowScroll
        startWidth={42}
        startHeight={58}
        startRadius={24}
        endRadius={0}
        mediaZoom={1.35}
        scrollDistance={1.2}
        holdDistance={0.35}
        smoothing={0.1}
        overlayScrim={0.5}
      >
        {/* ── Overlay content (fades in as frame reaches full bleed) ── */}
        <div className="flex flex-col items-center gap-6 max-w-3xl">
          <motion.p
            className="text-xs font-bold uppercase tracking-[0.25em] text-[var(--accent)]"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {"// WELCOME"}
          </motion.p>

          <motion.div
            className="flex flex-col items-center gap-1"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="text-6xl font-black leading-none tracking-tight text-white sm:text-7xl lg:text-8xl">
              HI, I&apos;M
            </h1>
            <h1
              className="text-6xl font-black leading-none tracking-tight sm:text-7xl lg:text-8xl"
              style={{ color: "var(--accent)" }}
            >
              ADRIANE
            </h1>
          </motion.div>

          <motion.div
            className="flex flex-col items-center gap-1"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            <p className="text-xl font-bold uppercase tracking-widest text-[var(--accent)]">
              Software Engineer
            </p>
            <p className="max-w-md text-base leading-relaxed text-white/70 text-center">
              CS student at UP Mindanao building AI automation systems, scalable
              business workflows, and quality web applications.
            </p>
          </motion.div>

          {/* Tech pills */}
          <motion.div
            className="flex flex-wrap justify-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.45 }}
          >
            {["Next.js", "TypeScript", "LangChain", "n8n", "GoHighLevel"].map((tag) => (
              <span
                key={tag}
                className="rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wider"
                style={{
                  borderColor: "var(--accent)",
                  color: "var(--accent)",
                  background: "rgba(22,197,208,0.15)",
                }}
              >
                {tag}
              </span>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            className="flex flex-col gap-3 sm:flex-row sm:items-center"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55 }}
          >
            <button
              id="hero-view-projects"
              onClick={() => scrollTo("projects")}
              className="group inline-flex items-center gap-2 px-7 py-3.5 text-sm font-bold uppercase tracking-widest text-white transition-all duration-200 active:scale-95"
              style={{ background: "var(--accent)" }}
            >
              View Projects
              <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
            </button>
            <button
              id="hero-contact-me"
              onClick={() => scrollTo("contact")}
              className="inline-flex items-center gap-2 border px-7 py-3.5 text-sm font-bold uppercase tracking-widest text-white transition-all duration-200 hover:bg-white hover:text-black active:scale-95"
              style={{ borderColor: "rgba(255,255,255,0.5)" }}
            >
              Contact Me
            </button>
          </motion.div>

          {/* Status */}
          <motion.div
            className="flex items-center gap-6 pt-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            {[
              { icon: BrainCircuit, label: "AI Automation" },
              { icon: Zap,          label: "n8n / GHL"    },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-1.5 text-xs text-white/60">
                <Icon size={13} style={{ color: "var(--accent)" }} />
                <span className="font-semibold uppercase tracking-wider">{label}</span>
              </div>
            ))}
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full animate-pulse" style={{ background: "#22c55e" }} />
              <span className="text-xs font-semibold uppercase tracking-wider text-white/60">
                Open to Work
              </span>
            </div>
          </motion.div>
        </div>
      </ScrollExpand>
      </div>
    </section>
  );
}
