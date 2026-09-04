# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [0.1.0] — 2026-09-05

### Added

- **Core Portfolio Site**
  - Next.js 14 App Router setup with TypeScript
  - Six main sections: Hero, About, Experience, Projects, Skills, Contact
  - Dark/light theme toggle via `next-themes`
  - Responsive design with Tailwind CSS
  - Mobile navigation drawer

- **Animations**
  - Cinematic preloader with hacker-style text decode effect
  - Scroll-triggered fade-in animations (`FadeIn` component)
  - Parallax scroll effect on hero image
  - Animated section indicator sidebar (desktop)

- **Contact Form**
  - Server Action-based email sending via Resend API
  - Client-side form validation
  - Success/error state handling

- **Integrations**
  - Calendly popup widget for meeting booking
  - Downloadable CV (PDF) from About section
  - Social links (GitHub, LinkedIn)

- **SEO & Performance**
  - Open Graph and Twitter Card metadata
  - Dynamic sitemap.xml and robots.txt generation
  - Security headers (X-Frame-Options, CSP, XSS Protection)
  - Optimized fonts via `next/font` (Inter)
  - Image optimization with AVIF/WebP formats

- **Deployment**
  - Vercel configuration with caching headers
  - Standalone output for Docker-compatible deployments

- **Documentation**
  - Comprehensive README.md
  - CONTRIBUTING.md with development guidelines
  - .env.example with annotated variables
  - This CHANGELOG.md
