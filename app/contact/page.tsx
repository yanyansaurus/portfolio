import Contact from "@/components/sections/Contact";
import FadeIn from "@/components/ui/FadeIn";

export const metadata = {
  title: "Contact",
  description: "Get in touch with Adriane — adrianenathanielpena@gmail.com",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen pt-20" style={{ background: "var(--background)" }}>
      <FadeIn direction="up">
        <Contact />
      </FadeIn>
    </main>
  );
}
