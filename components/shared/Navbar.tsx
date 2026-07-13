"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "@/components/shared/ThemeToggle";

const navLinks = [
  { label: "Home",       id: "hero"       },
  { label: "About",      id: "about"      },
  { label: "Experience", id: "experience" },
  { label: "Projects",   id: "projects"   },
  { label: "Skills",     id: "skills"     },
  { label: "Contact",  id: "contact"  },
];

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled]     = useState(false);
  const [activeId, setActiveId]     = useState("hero");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);

      // Determine active section by which one is most in view
      const offsets = navLinks
        .map(({ id }) => {
          const el = document.getElementById(id);
          if (!el) return null;
          return { id, top: el.getBoundingClientRect().top };
        })
        .filter(Boolean) as { id: string; top: number }[];

      const visible = offsets.filter((o) => o.top <= 120);
      if (visible.length) setActiveId(visible[visible.length - 1].id);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled 
          ? "bg-[#eceae6]/90 dark:bg-[#0d0d12]/90 backdrop-blur-md border-b border-[var(--card-border)]" 
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5 sm:px-12 lg:px-20">
        {/* ── Logo ────────────────────────────────── */}
        <button
          id="nav-logo"
          onClick={() => scrollTo("hero")}
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <div
            className="flex h-8 w-8 items-center justify-center text-sm font-black text-white"
            style={{ background: "var(--accent-dark)" }}
          >
            A
          </div>
          <span className="text-base font-black tracking-tight" style={{ color: "var(--foreground)" }}>
            ADRIANE<span style={{ color: "var(--accent)" }}>.BUILD</span>
          </span>
        </button>

        {/* ── Desktop links ────────────────────────── */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map(({ label, id }) => (
            <li key={id}>
              <button
                id={`nav-${id}`}
                onClick={() => scrollTo(id)}
                className={`nav-link ${activeId === id ? "active" : ""}`}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>

        {/* ── Actions ──────────────────────────────── */}
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            id="nav-hire-me"
            onClick={() => scrollTo("contact")}
            className="hidden sm:inline-flex items-center px-5 py-2 text-sm font-bold uppercase tracking-widest text-slate-900 transition-all duration-200 active:scale-95"
            style={{ background: "var(--accent)" }}
          >
            Hire Me
          </button>
          <button
            id="nav-mobile-toggle"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-8 w-8 items-center justify-center md:hidden transition-colors"
            style={{ color: "var(--muted)" }}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* ── Mobile drawer ───────────────────────────── */}
      {mobileOpen && (
        <div
          className="md:hidden border-t px-8 py-6"
          style={{ background: "var(--background)", borderColor: "var(--card-border)" }}
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map(({ label, id }) => (
              <li key={id}>
                <button
                  id={`nav-mobile-${id}`}
                  onClick={() => { scrollTo(id); setMobileOpen(false); }}
                  className="w-full py-3 text-left text-xs font-bold uppercase tracking-[0.25em] transition-colors"
                  style={{ color: activeId === id ? "var(--accent)" : "var(--muted)" }}
                >
                  {activeId === id ? `// ${label}` : label}
                </button>
              </li>
            ))}
          </ul>
          <button
            onClick={() => { scrollTo("contact"); setMobileOpen(false); }}
            className="mt-4 block w-full py-3 text-center text-sm font-bold uppercase tracking-widest text-slate-900"
            style={{ background: "var(--accent)" }}
          >
            Hire Me
          </button>
        </div>
      )}
    </header>
  );
}
