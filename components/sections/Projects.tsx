"use client";

import Image from "next/image";
import { ArrowUpRight, GitBranch } from "lucide-react";
import { projectsData } from "@/lib/projects";
import type { Project } from "@/lib/types";

/* ── Tech tag ─────────────────────────────────────────── */
function TechTag({ name }: { name: string }) {
  return (
    <span className="inline-flex items-center rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 px-2.5 py-0.5 text-xs font-medium text-slate-700 dark:text-slate-300 ring-1 ring-inset ring-black/10 dark:ring-white/10">
      {name}
    </span>
  );
}

/* ── Project card ─────────────────────────────────────── */
function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex flex-col rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 bg-[var(--card)] shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/10">
      {/* ── Image ──────────────────────────────── */}
      <div className="relative h-52 w-full overflow-hidden bg-slate-800">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Featured badge */}
        {project.featured && (
          <span className="absolute top-3 left-3 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-3 py-1 text-xs font-semibold text-white shadow-lg">
            Featured
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-3 p-6">
        <h3 className="text-xl font-bold text-[var(--foreground)] group-hover:bg-clip-text group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 transition-all duration-300">
          {project.title}
        </h3>

        <p className="flex-1 text-sm leading-relaxed text-[var(--muted)]">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.techStack.map((tech) => (
            <TechTag key={tech} name={tech} />
          ))}
        </div>

        {/* ── Actions ────────────────────────────── */}
      <div className="p-6 pt-0 mt-auto">
        <div className="flex items-center gap-3 pt-2 border-t border-black/5 dark:border-white/5">
          <a
            href={project.liveLink}
            target="_blank"
            rel="noopener noreferrer"
            id={`live-demo-${project.id}`}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md hover:from-blue-500 hover:to-purple-500 hover:shadow-blue-500/25 transition-all duration-200 active:scale-95"
          >
            Live Demo
            <ArrowUpRight size={15} />
          </a>

          <a
            href={project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center rounded-xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 p-2.5 text-slate-600 dark:text-slate-400 hover:bg-black/10 dark:hover:bg-white/10 hover:text-black dark:hover:text-white hover:border-black/20 dark:hover:border-white/20 transition-all duration-200 active:scale-95"
          >
            <GitBranch size={17} />
          </a>
        </div>
      </div>
      </div>
    </article>
  );
}

/* ── Section ──────────────────────────────────────────── */
export default function Projects() {
  return (
    <section
      id="projects"
      className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-purple-600/5 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-500">
            My Work
          </p>
          <h2 className="text-4xl font-extrabold tracking-tight text-[var(--foreground)] sm:text-5xl">
            Featured{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-600">
              Projects
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-[var(--muted)]">
            A selection of projects I&apos;ve built — from AI-powered tools to
            production-grade full-stack applications.
          </p>
        </div>

        {/* Responsive grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projectsData.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* View all CTA */}
        <div className="mt-14 flex justify-center">
          <a
            href="https://github.com/adrianenath"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 px-8 py-3 text-sm font-semibold text-[var(--foreground)] hover:bg-black/10 dark:hover:bg-white/10 hover:border-black/20 dark:hover:border-white/20 transition-all duration-200"
          >
            <GitBranch size={16} />
            View All on GitHub
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
