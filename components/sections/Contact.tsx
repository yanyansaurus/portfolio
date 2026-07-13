"use client";

import { useState, useEffect, FormEvent } from "react";
import { Send, Mail, MapPin, GitBranch, Briefcase, CheckCircle2, Calendar } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import { PopupButton } from "react-calendly";
import { sendEmailAction } from "@/app/actions/sendEmail";

const socials = [
  {
    icon: GitBranch,
    label: "GitHub",
    href: "https://github.com/yanyansaurus",
  },
  {
    icon: Briefcase,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/adriane-nathaniel-pe%C3%B1a-aa8563331/",
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const result = await sendEmailAction(form);
      if (result.success) {
        setSent(true);
        setForm({ name: "", email: "", message: "" });
      } else {
        alert(`Failed to send message: ${result.error}`);
      }
    } catch (err) {
      alert("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-24 px-8 sm:px-12 lg:px-20 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <FadeIn direction="up">
          <div className="mb-14">
            <p className="section-label">{'// GET IN TOUCH'}</p>
            <h2 className="mt-2 text-5xl font-black tracking-tight text-[var(--foreground)] sm:text-6xl">
              LET&apos;S{" "}
              <span style={{ color: "var(--accent)" }}>WORK</span>
              <br />
              TOGETHER
            </h2>
            <p className="mt-4 max-w-xl text-base text-[var(--muted)]">
              Have a project in mind, an automation challenge to solve, or just
              want to say hello? My inbox is always open.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-5">
          {/* ── Info panel ─────────────────────────────── */}
          <FadeIn direction="right" delay={0.1} className="lg:col-span-2">
            <div className="flex flex-col gap-8">
              {/* Contact details */}
              <div className="flex flex-col gap-5">
                {[
                  { icon: Mail,   label: "Email",    value: "adrianenathanielpena@gmail.com" },
                  { icon: MapPin, label: "Location", value: "Marilao, Bulacan | Mintal, Davao City" },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center"
                      style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}
                    >
                      <Icon size={16} style={{ color: "var(--accent)" }} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--muted)]">{label}</p>
                      <p className="text-sm font-semibold text-[var(--foreground)] break-all">{value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Divider */}
              <div className="h-px" style={{ background: "var(--card-border)" }} />

              {/* Socials */}
              <div>
                <p className="mb-4 text-[10px] font-bold uppercase tracking-widest text-[var(--muted)]">
                  Find me on
                </p>
                <div className="flex gap-3">
                  {socials.map(({ icon: Icon, label, href }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      id={`contact-social-${label.toLowerCase()}`}
                      className="flex h-10 w-10 items-center justify-center border transition-all duration-200"
                      style={{
                        borderColor: "var(--card-border)",
                        background: "var(--card)",
                        color: "var(--muted)",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)";
                        (e.currentTarget as HTMLElement).style.color = "var(--accent)";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.borderColor = "var(--card-border)";
                        (e.currentTarget as HTMLElement).style.color = "var(--muted)";
                      }}
                    >
                      <Icon size={16} />
                    </a>
                  ))}
                </div>
              </div>

              {/* Availability badge */}
              <div
                className="inline-flex items-center gap-2 px-4 py-2 w-fit text-sm font-semibold border"
                style={{ borderColor: "#22c55e33", background: "#22c55e11", color: "#22c55e" }}
              >
                <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                Open to opportunities
              </div>

              {/* Calendly Integration */}
              {mounted && (
                <div className="mt-2">
                  <PopupButton
                    url="https://calendly.com/adrianenathanielpena"
                    rootElement={document.body}
                    text="Book a Meeting 🗓️"
                    className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-bold uppercase tracking-widest text-slate-900 transition-all duration-200 active:scale-95 hover:opacity-90 bg-[var(--accent)]"
                  />
                </div>
              )}
            </div>
          </FadeIn>

          {/* ── Form ───────────────────────────────────── */}
          <FadeIn direction="left" delay={0.2} className="lg:col-span-3">
            <div
              className="p-8 border"
              style={{ background: "var(--card)", borderColor: "var(--card-border)" }}
            >
              {sent ? (
                <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
                  <CheckCircle2 size={48} style={{ color: "var(--accent)" }} />
                  <h3 className="text-2xl font-black text-[var(--foreground)]">MESSAGE SENT!</h3>
                  <p className="text-[var(--muted)]">
                    Thanks for reaching out. I&apos;ll get back to you soon.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-2 border px-6 py-2.5 text-sm font-bold uppercase tracking-widest transition-all"
                    style={{ borderColor: "var(--card-border)", color: "var(--foreground)" }}
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-name" className="text-[10px] font-bold uppercase tracking-widest text-[var(--muted)]">
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="Your name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="border px-4 py-3 text-sm outline-none transition-all"
                        style={{
                          borderColor: "var(--card-border)",
                          background: "var(--background)",
                          color: "var(--foreground)",
                        }}
                        onFocus={(e) => (e.currentTarget.style.borderColor = "var(--accent)")}
                        onBlur={(e) => (e.currentTarget.style.borderColor = "var(--card-border)")}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-email" className="text-[10px] font-bold uppercase tracking-widest text-[var(--muted)]">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="your@email.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="border px-4 py-3 text-sm outline-none transition-all"
                        style={{
                          borderColor: "var(--card-border)",
                          background: "var(--background)",
                          color: "var(--foreground)",
                        }}
                        onFocus={(e) => (e.currentTarget.style.borderColor = "var(--accent)")}
                        onBlur={(e) => (e.currentTarget.style.borderColor = "var(--card-border)")}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-message" className="text-[10px] font-bold uppercase tracking-widest text-[var(--muted)]">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      placeholder="Tell me about your project or idea..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="resize-none border px-4 py-3 text-sm outline-none transition-all"
                      style={{
                        borderColor: "var(--card-border)",
                        background: "var(--background)",
                        color: "var(--foreground)",
                      }}
                      onFocus={(e) => (e.currentTarget.style.borderColor = "var(--accent)")}
                      onBlur={(e) => (e.currentTarget.style.borderColor = "var(--card-border)")}
                    />
                  </div>

                  <button
                    id="contact-submit"
                    type="submit"
                    disabled={loading}
                    className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-bold uppercase tracking-widest text-white transition-all duration-200 active:scale-95 disabled:opacity-60"
                    style={{ background: "var(--accent)" }}
                  >
                    {loading
                      ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-black/30 dark:border-white/30 border-t-black dark:border-t-white" />
                      : <Send size={15} />
                    }
                    {loading ? "Sending…" : "Send Message"}
                  </button>
                </form>
              )}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
