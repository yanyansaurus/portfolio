"use client";

import { useEffect, useState } from "react";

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
      <div className="mb-6 flex items-baseline gap-1">
        <span
          className="text-2xl font-black tabular-nums leading-none"
          style={{ color: "var(--accent)" }}
        >
          {String(activeIndex + 1).padStart(2, "0")}
        </span>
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
              className="relative flex items-center gap-3 py-2.5"
              aria-label={`Scroll to ${section.label}`}
            >
              {/* Dot */}
              <div
                className="relative z-10 h-2.5 w-2.5 rounded-full border-2 shrink-0 transition-all duration-300"
                style={{
                  borderColor: isActive ? "var(--accent)" : "var(--card-border)",
                  background:  isActive ? "var(--accent)" : "transparent",
                  transform:   isActive ? "scale(1.3)"  : "scale(1)",
                }}
              />
              {/* Label */}
              <span
                className="text-[10px] font-bold uppercase tracking-[0.2em] whitespace-nowrap transition-all duration-300"
                style={{
                  color:   isActive ? "var(--foreground)" : "transparent",
                  opacity: isActive ? 1 : 0,
                }}
              >
                {section.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
