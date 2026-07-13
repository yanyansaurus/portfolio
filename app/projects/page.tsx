import Projects from "@/components/sections/Projects";
import FadeIn from "@/components/ui/FadeIn";

export const metadata = {
  title: "Projects",
  description: "Projects built by Adriane — Executive VAi, CalenAi, Bulacan Commuter App.",
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen pt-20" style={{ background: "var(--background)" }}>
      <FadeIn direction="up">
        <Projects />
      </FadeIn>
    </main>
  );
}
