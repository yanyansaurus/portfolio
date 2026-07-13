"use client";

import { useState } from "react";
import Image from "next/image";
import { Download, GraduationCap, FolderGit2, MapPin } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import { AnimatePresence, motion } from "framer-motion";

const stats = [
  { icon: FolderGit2,    value: "8+",     label: "Projects Shipped"     },
  { icon: GraduationCap, value: "B.S.CS", label: "Computer Science"      },
  { icon: MapPin,        value: "UP",     label: "Mindanao · 2024–2028"  },
];

const techCategories = [
  { label: "Frontend",     items: "Next.js, React, TypeScript, Tailwind CSS" },
  { label: "Backend",      items: "Node.js, Python, PostgreSQL, Prisma"       },
  { label: "AI / Auto",    items: "LangChain, LLMs, n8n, GoHighLevel, Make"  },
  { label: "DevOps",       items: "Docker, AWS, Git, Vercel, VS Code"         },
];

export default function About() {
  const [kyriePop, setKyriePop] = useState(false);

  return (
    <section
      id="about"
      className="relative py-24 px-8 sm:px-12 lg:px-20 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">

          {/* ── Left: Photo ─────────────────────────── */}
          <FadeIn direction="right">
            <div className="relative mx-auto w-fit">
              {/* Offset shadow block — reference style */}
              <div
                className="absolute bottom-0 right-0 h-4/5 w-4/5 translate-x-4 translate-y-4 -z-10"
                style={{ background: "var(--accent-dark)" }}
              />
              <div 
                className="relative overflow-hidden cursor-pointer group" 
                style={{ width: 340, height: 420 }}
                onClick={() => {
                  setKyriePop(true);
                  setTimeout(() => setKyriePop(false), 3000);
                }}
              >
                <Image
                  src="/images/avatar.jpeg"
                  alt="Adriane Nathaniel L. Peña"
                  fill
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Kyrie Easter Egg */}
                <AnimatePresence>
                  {kyriePop && (
                    <motion.div
                      initial={{ y: 200, opacity: 0, scale: 0.5, rotate: -20 }}
                      animate={{ y: 0, opacity: 1, scale: 1, rotate: 0 }}
                      exit={{ y: 200, opacity: 0, scale: 0.5, rotate: 20 }}
                      transition={{ type: "spring", bounce: 0.6 }}
                      className="absolute bottom-0 left-0 right-0 flex justify-center pointer-events-none z-20"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img 
                        src="https://cdn.nba.com/headshots/nba/latest/1040x760/202681.png" 
                        alt="Kyrie Irving" 
                        className="w-64 h-auto drop-shadow-[0_20px_20px_rgba(0,0,0,0.8)]"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </FadeIn>

          {/* ── Right: Text ──────────────────────────── */}
          <div className="flex flex-col gap-6">
            <FadeIn direction="left" delay={0.1}>
              <p className="section-label">{'// ABOUT ME'}</p>
              <h2 className="mt-2 text-5xl font-black tracking-tight text-[var(--foreground)] sm:text-6xl">
                WHO I AM
              </h2>
            </FadeIn>

            <FadeIn direction="left" delay={0.2}>
              <p className="text-base leading-8 text-[var(--muted)]">
                I&apos;m a 21-year-old Computer Science student at the{" "}
                <span className="font-semibold text-[var(--foreground)]">
                  University of the Philippines Mindanao
                </span>{" "}
                with a strong foundation in software development, debugging, and
                problem-solving.
              </p>
              <p className="mt-4 text-base leading-8 text-[var(--muted)]">
                Highly engaged in{" "}
                <span className="font-semibold text-[var(--foreground)]">
                  AI automation and systems engineering
                </span>
                , specifically utilizing platforms like n8n and GoHighLevel to
                architect scalable business workflows. Passionate about software
                quality and eager to build practical experience in QA and scalable
                web applications.
              </p>
            </FadeIn>

            {/* Stat cards */}
            <FadeIn direction="left" delay={0.3}>
              <div className="grid grid-cols-3 gap-3 mt-2">
                {stats.map(({ icon: Icon, value, label }) => (
                  <div
                    key={label}
                    className="flex flex-col items-center gap-2 p-4 text-center border"
                    style={{ borderColor: "var(--card-border)", background: "var(--card)" }}
                  >
                    <Icon size={18} style={{ color: "var(--accent)" }} />
                    <span className="text-lg font-black text-[var(--foreground)]">{value}</span>
                    <span className="text-[10px] uppercase tracking-wider text-[var(--muted)]">{label}</span>
                  </div>
                ))}
              </div>
            </FadeIn>

            {/* Tech categories — reference style with left accent border */}
            <FadeIn direction="left" delay={0.35}>
              <div className="grid grid-cols-2 gap-3 mt-2">
                {techCategories.map(({ label, items }) => (
                  <div key={label} className="skill-category">
                    <p className="text-sm font-black text-[var(--foreground)]">{label}</p>
                    <p className="mt-0.5 text-xs text-[var(--muted)]">{items}</p>
                  </div>
                ))}
              </div>
            </FadeIn>

            {/* Location + CV */}
            <FadeIn direction="left" delay={0.4}>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center mt-2">
                <a
                  href="/cv/CV.pdf"
                  id="download-resume"
                  download
                  className="inline-flex w-fit items-center gap-2 px-6 py-3 text-sm font-bold uppercase tracking-widest text-white transition-all duration-200 active:scale-95"
                  style={{ background: "var(--accent)" }}
                >
                  <Download size={15} />
                  Download CV
                </a>
                <div className="flex items-center gap-1.5 text-xs text-[var(--muted)]">
                  <MapPin size={13} style={{ color: "var(--accent)" }} />
                  <span>Marilao, Bulacan &nbsp;|&nbsp; Mintal, Davao City</span>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
