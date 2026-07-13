import About from "@/components/sections/About";
import FadeIn from "@/components/ui/FadeIn";

export const metadata = {
  title: "About",
  description: "About Adriane Nathaniel Peña — ComputerScience student at University of the Philippines Mindanao, AI automation engineer.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-20" style={{ background: "var(--background)" }}>
      <FadeIn direction="up">
        <About />
      </FadeIn>
    </main>
  );
}
