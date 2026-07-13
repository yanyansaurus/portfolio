"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Preloader        from "@/components/ui/Preloader";
import FadeIn           from "@/components/ui/FadeIn";
import SectionIndicator from "@/components/shared/SectionIndicator";
import Hero             from "@/components/sections/Hero";
import About            from "@/components/sections/About";
import Experience       from "@/components/sections/Experience";
import Skills           from "@/components/sections/Skills";
import Projects         from "@/components/sections/Projects";
import Contact          from "@/components/sections/Contact";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <AnimatePresence mode="wait">
      {loading ? (
        /* ── Preloader ──────────────────────────────── */
        <Preloader key="preloader" onComplete={() => setLoading(false)} />
      ) : (
        /* ── Site (sections exist in DOM here) ─────── */
        <motion.div
          key="site"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          style={{ background: "var(--background)" }}
        >
          {/*
           * SectionIndicator lives here — AFTER the sections are mounted.
           * This ensures IntersectionObserver finds #hero, #about, etc.
           */}
          <SectionIndicator />

          {/* Main content wrapper to prevent overlap with the fixed sidebar */}
          <div className="lg:pl-24 xl:pl-32">
            {/* 01 — HOME */}
            <Hero />

            <Divider />

            {/* 02 — ABOUT */}
            <FadeIn direction="up">
              <About />
            </FadeIn>

            <Divider />

            {/* 03 — EXPERIENCE */}
            <FadeIn direction="up">
              <Experience />
            </FadeIn>

            <Divider />

            {/* 04 — PROJECTS */}
            <FadeIn direction="up">
              <Projects />
            </FadeIn>

            <Divider />

            {/* 05 — SKILLS */}
            <FadeIn direction="up">
              <Skills />
            </FadeIn>

            <Divider />

            {/* 06 — CONTACT */}
            <FadeIn direction="up">
              <Contact />
            </FadeIn>
          </div>

          {/* Footer */}
          <footer
            className="border-t py-6 text-center"
            style={{ borderColor: "var(--card-border)", background: "var(--background)" }}
          >
            <p className="text-xs" style={{ color: "var(--muted)" }}>
              © {new Date().getFullYear()}{" "}
              <span className="font-bold" style={{ color: "var(--foreground)" }}>ADRIANE</span>
              <span style={{ color: "var(--accent)" }}>.BUILD</span>
              {" "}— Code with Passion / Create with Purpose
            </p>
          </footer>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Divider() {
  return (
    <div className="mx-auto max-w-7xl px-8 sm:px-12 lg:px-20">
      <div className="h-px" style={{ background: "var(--card-border)" }} />
    </div>
  );
}
