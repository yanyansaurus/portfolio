"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SECTIONS = [
  { id: "hero",       label: "HOME"       },
  { id: "about",      label: "ABOUT"      },
  { id: "experience", label: "EXPERIENCE" },
  { id: "projects",   label: "PROJECTS"   },
  { id: "skills",     label: "SKILLS"     },
  { id: "contact",    label: "CONTACT"    },
];

export default function SectionIndicator() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTIONS.forEach((section, i) => {
      const el = document.getElementById(section.id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveIndex(i);
        },
        // fires when ≥ 30% of the section is visible
        { threshold: 0.3 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div
      className="fixed left-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-start"
      aria-label="Section navigation"
    >
      {/* Counter */}
      <div className="mb-8 flex items-baseline gap-1 overflow-hidden h-8">
        <AnimatePresence mode="popLayout">
          <motion.span
            key={activeIndex}
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="text-2xl font-black tabular-nums leading-none block"
            style={{ color: "var(--accent)" }}
          >
            {String(activeIndex + 1).padStart(2, "0")}
          </motion.span>
        </AnimatePresence>
        <span className="text-sm font-semibold" style={{ color: "var(--muted)" }}>
          / {String(SECTIONS.length).padStart(2, "0")}
        </span>
      </div>

      {/* Track + dots */}
      <div className="relative flex flex-col">
        {/* Vertical track */}
        <div
          className="absolute left-[5px] top-0 w-px h-full"
          style={{ background: "var(--card-border)" }}
        />

        {SECTIONS.map((section, i) => {
          const isActive = i === activeIndex;
          return (
            <button
              key={section.id}
              onClick={() => scrollTo(section.id)}
              className="relative flex items-center gap-4 py-3 group"
              aria-label={`Scroll to ${section.label}`}
            >
              {/* Dot Container */}
              <div className="relative flex items-center justify-center w-3 h-3 shrink-0">
                {/* Background dot (inactive) */}
                <div 
                  className="w-1.5 h-1.5 rounded-full transition-colors duration-300"
                  style={{ background: isActive ? "transparent" : "var(--card-border)" }}
                />
                
                {/* Active animated indicator (glides between positions) */}
                {isActive && (
                  <motion.div
                    layoutId="activeSectionDot"
                    className="absolute inset-0 rounded-full"
                    style={{ background: "var(--accent)" }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}

                {/* Pulse ring for active dot */}
                {isActive && (
                  <motion.div
                    layoutId="activeSectionPulse"
                    className="absolute inset-0 rounded-full"
                    style={{ border: "1px solid var(--accent)" }}
                    animate={{ scale: [1, 2.5], opacity: [0.8, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
                  />
                )}
              </div>
              
              {/* Label */}
              <motion.span
                initial={false}
                animate={{ 
                  x: isActive ? 0 : -10,
                  opacity: isActive ? 1 : 0,
                  color: isActive ? "var(--foreground)" : "transparent"
                }}
                transition={{ duration: 0.3 }}
                className="text-[10px] font-bold uppercase tracking-[0.2em] whitespace-nowrap"
              >
                {section.label}
              </motion.span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
