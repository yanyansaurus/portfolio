export interface Skill {
  category: string;
  icon: string;
  color: string;
  gradient: string;
  technologies: {
    name: string;
    color: string;
  }[];
}

export const skills: Skill[] = [
  {
    category: "Frontend",
    icon: "Monitor",
    color: "text-teal-500",
    gradient: "from-teal-500/10 to-teal-600/5",
    technologies: [
      { name: "Next.js",    color: "bg-black/10    text-gray-900  ring-black/20 dark:bg-white/10 dark:text-white dark:ring-white/20" },
      { name: "React",      color: "bg-teal-500/10 text-teal-600  ring-teal-500/20" },
      { name: "TypeScript", color: "bg-blue-500/10 text-blue-600  ring-blue-500/20" },
      { name: "Tailwind CSS", color: "bg-sky-500/10 text-sky-600 ring-sky-500/20" },
    ],
  },
  {
    category: "Backend",
    icon: "Server",
    color: "text-blue-600",
    gradient: "from-blue-500/10 to-blue-600/5",
    technologies: [
      { name: "Node.js",    color: "bg-green-500/10  text-green-700  ring-green-500/20" },
      { name: "Python",     color: "bg-blue-500/10   text-blue-700   ring-blue-500/20" },
      { name: "PostgreSQL", color: "bg-indigo-500/10 text-indigo-700 ring-indigo-500/20" },
      { name: "Prisma",     color: "bg-slate-500/10  text-slate-700  ring-slate-500/20 dark:bg-white/10 dark:text-white" },
    ],
  },
  {
    category: "AI & Automation",
    icon: "BrainCircuit",
    color: "text-purple-600",
    gradient: "from-purple-500/10 to-purple-600/5",
    technologies: [
      { name: "LangChain",    color: "bg-green-600/10  text-green-700  ring-green-600/20" },
      { name: "OpenAI / LLMs", color: "bg-emerald-500/10 text-emerald-700 ring-emerald-500/20" },
      { name: "n8n",          color: "bg-red-500/10    text-red-700    ring-red-500/20" },
      { name: "GoHighLevel",  color: "bg-purple-500/10 text-purple-700 ring-purple-500/20" },
    ],
  },
  {
    category: "Tools & DevOps",
    icon: "Wrench",
    color: "text-slate-600",
    gradient: "from-slate-500/10 to-slate-600/5",
    technologies: [
      { name: "Docker",       color: "bg-blue-600/10  text-blue-700  ring-blue-600/20" },
      { name: "AWS",          color: "bg-orange-500/10 text-orange-600 ring-orange-500/20" },
      { name: "Git / GitHub", color: "bg-slate-500/10 text-slate-700 ring-slate-500/20" },
      { name: "Vercel",       color: "bg-gray-500/10  text-gray-700  ring-gray-500/20" },
    ],
  },
];
