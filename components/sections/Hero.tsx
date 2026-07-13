"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, BrainCircuit, Zap } from "lucide-react";
import Parallax from "@/components/ui/Parallax";

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden px-8 sm:px-12 lg:px-20"
    >
      {/* Left accent bar */}
      <div
        className="pointer-events-none absolute left-0 top-0 h-full w-[3px]"
        style={{ background: "var(--accent)" }}
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
        {/* ── Left: Text ──────────────────────────────── */}
        <div className="flex flex-col gap-6">
          <motion.p
            className="section-label"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {'// WELCOME'}
          </motion.p>

          <motion.div
            className="flex flex-col gap-1"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="text-6xl font-black leading-none tracking-tight text-[var(--foreground)] sm:text-7xl lg:text-8xl">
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
            className="flex flex-col gap-1"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            <p className="text-lg font-semibold uppercase tracking-widest text-[var(--foreground)]">
              Software Engineer
            </p>
            <p className="max-w-md text-base leading-relaxed text-[var(--muted)]">
              CS student at UP Mindanao building AI automation systems, scalable
              business workflows, and quality web applications.
            </p>
          </motion.div>

          {/* Tech pills */}
          <motion.div
            className="flex flex-wrap gap-2"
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
                  background: "rgba(22,197,208,0.08)",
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
              className="inline-flex items-center gap-2 border px-7 py-3.5 text-sm font-bold uppercase tracking-widest transition-all duration-200 hover:bg-[var(--foreground)] hover:text-[var(--background)] active:scale-95"
              style={{ borderColor: "var(--foreground)", color: "var(--foreground)" }}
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
              <div key={label} className="flex items-center gap-1.5 text-xs text-[var(--muted)]">
                <Icon size={13} style={{ color: "var(--accent)" }} />
                <span className="font-semibold uppercase tracking-wider">{label}</span>
              </div>
            ))}
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full animate-pulse" style={{ background: "#22c55e" }} />
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                Open to Work
              </span>
            </div>
          </motion.div>
        </div>

        {/* ── Right: Illustration ──────────────────────── */}
        <motion.div
          className="relative flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute inset-0 -z-10 rounded-full blur-3xl opacity-20"
            style={{ background: "var(--accent)" }} />
          <Parallax offset={80} className="relative w-full max-w-lg">
            <Image
              src="/images/hero-ai.jpg"
              alt="AI Automation Systems illustration"
              width={600}
              height={600}
              className="w-full object-contain rounded-2xl"
              priority
            />
          </Parallax>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="h-10 w-px"
          style={{ background: "linear-gradient(to bottom, var(--accent), transparent)" }}
        />
        <span className="text-[10px] font-semibold uppercase tracking-[0.3em]" style={{ color: "var(--muted)" }}>
          Scroll
        </span>
      </motion.div>
    </section>
  );
}
