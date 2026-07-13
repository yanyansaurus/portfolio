"use client";

import { Monitor, Server, Cloud, BrainCircuit, Wrench, LucideIcon } from "lucide-react";
import { skills, Skill } from "@/lib/skills";
import FadeIn from "@/components/ui/FadeIn";

/* ── Icon map ─────────────────────────────────────────── */
const iconMap: Record<string, LucideIcon> = {
  Monitor,
  Server,
  Cloud,
  BrainCircuit,
  Wrench,
};

/* ── Tech tag ─────────────────────────────────────────── */
function TechTag({ name, color }: { name: string; color: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${color}`}
    >
      {name}
    </span>
  );
}

/* ── Skill card ───────────────────────────────────────── */
function SkillCard({ skill, index }: { skill: Skill; index: number }) {
  const Icon = iconMap[skill.icon] ?? Monitor;

  return (
    <FadeIn delay={index * 0.1} direction="up">
      <div
        className={`group relative flex flex-col gap-5 rounded-2xl border border-black/10 dark:border-white/10 dark:border-white/5 bg-[var(--card)] p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-black/20 dark:hover:border-white/20 overflow-hidden`}
      >
        {/* Gradient background glow */}
        <div
          className={`pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br ${skill.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
        />

        {/* Icon + Title */}
        <div className="flex items-center gap-4">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${skill.gradient} border border-black/10 dark:border-white/10 shadow-inner`}
          >
            <Icon size={24} className={skill.color} />
          </div>
          <h3 className="text-lg font-bold text-[var(--foreground)]">
            {skill.category}
          </h3>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-black/10 dark:via-white/10 to-transparent" />

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2">
          {skill.technologies.map((tech) => (
            <TechTag key={tech.name} name={tech.name} color={tech.color} />
          ))}
        </div>
      </div>
    </FadeIn>
  );
}

/* ── Section ──────────────────────────────────────────── */
export default function Skills() {
  return (
    <section
      id="skills"
      className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-blue-600/5 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <FadeIn direction="up">
          <div className="mb-14 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-purple-500">
              What I Know
            </p>
            <h2 className="text-4xl font-extrabold tracking-tight text-[var(--foreground)] sm:text-5xl">
              Technical{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-600">
                Skills
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-[var(--muted)]">
              A curated set of tools and technologies I use to build robust,
              scalable systems.
            </p>
          </div>
        </FadeIn>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill, i) => (
            <SkillCard key={skill.category} skill={skill} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
