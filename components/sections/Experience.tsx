"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { experienceData, Experience as ExperienceType } from "@/lib/experience";
import FadeIn from "@/components/ui/FadeIn";

function TechTag({ name }: { name: string }) {
  return (
    <span className="inline-flex items-center rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 px-2.5 py-0.5 text-xs font-medium text-slate-700 dark:text-slate-300 ring-1 ring-inset ring-black/10 dark:ring-white/10">
      {name}
    </span>
  );
}

function TimelineItem({ item, index }: { item: ExperienceType; index: number }) {
  const isEven = index % 2 === 0;

  return (
    <div className="relative flex flex-col md:flex-row justify-between items-center w-full mb-16 last:mb-0">
      {/* Mobile only timeline line & dot */}
      <div className="md:hidden absolute left-0 top-0 h-full w-0.5 bg-black/10 dark:bg-white/10 ml-[15px]" />
      <div className="md:hidden absolute left-0 top-6 h-4 w-4 rounded-full bg-[var(--accent)] shadow-[0_0_15px_var(--accent)] ml-[8px] z-10" />

      {/* Desktop Dummy Spacer for Balancing */}
      <div className="hidden md:block w-[45%]" />

      {/* Content */}
      <div className={`w-full md:w-[45%] pl-12 md:pl-0 ${isEven ? "md:-order-1 md:text-right" : "md:order-1 md:text-left"}`}>
        <FadeIn direction={isEven ? "right" : "left"} delay={0.1}>
          <div className="flex flex-col gap-2 rounded-2xl border border-black/10 dark:border-white/10 bg-[var(--card)] p-6 shadow-lg transition-all duration-300 hover:shadow-2xl hover:border-black/20 dark:hover:border-white/20">
            <h3 className="text-xl font-bold text-[var(--foreground)]">{item.title}</h3>
            <div className="text-sm font-semibold text-[var(--accent)]">{item.organization}</div>
            <div className="text-xs tracking-widest text-[var(--muted)] mb-2 uppercase">{item.date}</div>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-4">{item.description}</p>
            {item.techStack && (
              <div className={`flex flex-wrap gap-1.5 ${isEven ? "md:justify-end" : "md:justify-start"}`}>
                {item.techStack.map((tech) => (
                  <TechTag key={tech} name={tech} />
                ))}
              </div>
            )}
          </div>
        </FadeIn>
      </div>

    </div>
  );
}

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  // Animates the line down from 0 to 1 based on scroll position
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const ballTop = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <FadeIn direction="up">
          <div className="mb-20 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-500">
              My Journey
            </p>
            <h2 className="text-4xl font-extrabold tracking-tight text-[var(--foreground)] sm:text-5xl">
              Experience &{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-600">
                Education
              </span>
            </h2>
          </div>
        </FadeIn>

        {/* Timeline Container */}
        <div ref={containerRef} className="relative w-full">
          {/* Animated center line (Desktop) */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 -translate-x-1/2 bg-black/5 dark:bg-white/5 rounded-full">
            <motion.div
              className="w-full bg-gradient-to-b from-blue-500 to-purple-600 origin-top"
              style={{ scaleY, height: "100%" }}
            />
            {/* The single dropping ball */}
            <motion.div
              className="absolute left-1/2 -translate-x-1/2 w-5 h-5 rounded-full border-4 border-[var(--background)] bg-[var(--accent)] shadow-[0_0_15px_var(--accent)]"
              style={{ top: ballTop, marginTop: "-10px" }}
            />
          </div>

          {/* Timeline Items */}
          <div className="flex flex-col w-full relative z-10">
            {experienceData.map((item, index) => (
              <TimelineItem key={item.id} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
