import Skills from "@/components/sections/Skills";
import FadeIn from "@/components/ui/FadeIn";

export const metadata = {
  title: "Adriane | Full-Stack Developer & AI Automation Expert",
  description: "Explore the portfolio of Adriane. Specializing in React, Node.js, n8n, and AI-driven automation. Building scalable web apps with modern tech."
};

export default function SkillsPage() {
  return (
    <main className="min-h-screen pt-20" style={{ background: "var(--background)" }}>
      <FadeIn direction="up">
        <Skills />
      </FadeIn>
    </main>
  );
}
