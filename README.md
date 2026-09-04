<p align="center">
  <strong>ADRIANE.BUILD</strong><br />
  <em>AI Automation Systems — Portfolio</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-14.2.35-000?logo=nextdotjs" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5.9.3-3178C6?logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4.19-06B6D4?logo=tailwindcss" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Framer_Motion-12.42.2-0055FF?logo=framer" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/Deployed_on-Vercel-000?logo=vercel" alt="Vercel" />
</p>

---

## Table of Contents

- [About](#about)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Architecture & Design Decisions](#architecture--design-decisions)
- [SEO & Performance](#seo--performance)
- [Server Actions (API)](#server-actions-api)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

---

## About

A personal portfolio website for **Adriane Nathaniel L. Peña** — Computer Science student at the University of the Philippines Mindanao. The site showcases skills in AI automation, full-stack development, and scalable business workflows.

**Key Features:**

- 🎬 Cinematic preloader with hacker-style text decode effect
- 🌗 Dark / light theme toggle with system preference support
- 📧 Working contact form powered by [Resend](https://resend.com)
- 📅 Calendly integration for scheduling meetings
- 🧭 Animated section indicator sidebar (desktop)
- ⚡ Framer Motion scroll-triggered animations and parallax
- 📄 Downloadable CV (PDF)
- 🔍 SEO-optimized (Open Graph, Twitter Cards, sitemap, robots.txt)

---

## Tech Stack

### Runtime Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| [next](https://nextjs.org) | 14.2.35 | React framework (App Router) |
| [react](https://react.dev) | 18.3.1 | UI library |
| [react-dom](https://react.dev) | 18.3.1 | React DOM renderer |
| [framer-motion](https://motion.dev) | 12.42.2 | Animations & transitions |
| [lucide-react](https://lucide.dev) | 1.24.0 | Icon library |
| [next-themes](https://github.com/pacocoursey/next-themes) | 0.4.6 | Theme management (dark/light) |
| [react-calendly](https://github.com/tcampb/react-calendly) | 4.4.0 | Calendly popup widget |
| [resend](https://resend.com) | 6.17.2 | Transactional email API |
| [@tailwindcss/typography](https://tailwindcss.com/docs/typography-plugin) | 0.5.20 | Prose styling plugin |

### Dev Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| [typescript](https://typescriptlang.org) | 5.9.3 | Type checking |
| [tailwindcss](https://tailwindcss.com) | 3.4.19 | Utility-first CSS |
| [postcss](https://postcss.org) | 8.5.18 | CSS processing |
| [eslint](https://eslint.org) | 8.57.1 | Linting |
| [eslint-config-next](https://nextjs.org/docs/app/api-reference/config/eslint) | 14.2.35 | Next.js lint rules |
| @types/node | 20.19.43 | Node.js type definitions |
| @types/react | 18.3.31 | React type definitions |
| @types/react-dom | 18.3.7 | React DOM type definitions |

---

## Prerequisites

- **Node.js** ≥ 18.17 (tested with v25.9.0)
- **npm** ≥ 9 (tested with 11.19.0)
- A [Resend](https://resend.com) account and API key (for the contact form)

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/yanyansaurus/portfolio.git
cd portfolio
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local` and fill in the required values (see [Environment Variables](#environment-variables)).

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

---

## Environment Variables

Create a `.env.local` file in the project root. See [`.env.example`](.env.example) for the template.

| Variable | Required | Description |
|----------|----------|-------------|
| `RESEND_API_KEY` | ✅ Yes | API key from [Resend](https://resend.com/api-keys). Required for the contact form to send emails. |

> **Note:** The contact form will fail silently in development if `RESEND_API_KEY` is not set. You can still browse all other sections of the site without it.

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the development server on `http://localhost:3000` |
| `npm run build` | Create an optimized production build |
| `npm start` | Serve the production build locally |
| `npm run lint` | Run ESLint (next/core-web-vitals + next/typescript rules) |

---

## Project Structure

```
portfolio/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout (metadata, fonts, providers)
│   ├── page.tsx                  # Home page — single-page app with all sections
│   ├── globals.css               # Design tokens (CSS variables) + utilities
│   ├── favicon.ico               # Site favicon
│   ├── robots.ts                 # Dynamic robots.txt generation
│   ├── sitemap.ts                # Dynamic sitemap.xml generation
│   ├── about/page.tsx            # /about standalone page
│   ├── contact/page.tsx          # /contact standalone page
│   ├── projects/page.tsx         # /projects standalone page
│   ├── skills/page.tsx           # /skills standalone page
│   ├── actions/
│   │   └── sendEmail.ts          # Server Action — sends email via Resend API
│   └── fonts/
│       ├── GeistVF.woff          # Geist variable font
│       └── GeistMonoVF.woff      # Geist Mono variable font
│
├── components/
│   ├── sections/                 # Page section components
│   │   ├── Hero.tsx              # Landing hero with CTA buttons
│   │   ├── About.tsx             # Bio, stats, tech stack, CV download
│   │   ├── Experience.tsx        # Timeline of experience & education
│   │   ├── Projects.tsx          # Project cards with live/GitHub links
│   │   ├── Skills.tsx            # Skill category cards
│   │   └── Contact.tsx           # Contact form + social links + Calendly
│   ├── shared/                   # Layout-level components
│   │   ├── Navbar.tsx            # Fixed navigation bar with mobile drawer
│   │   ├── Providers.tsx         # Theme provider wrapper
│   │   ├── SectionIndicator.tsx  # Animated sidebar nav dots (desktop)
│   │   └── ThemeToggle.tsx       # Dark/light mode toggle button
│   └── ui/                       # Reusable UI primitives
│       ├── FadeIn.tsx            # Scroll-triggered fade-in animation wrapper
│       ├── Parallax.tsx          # Scroll-based parallax wrapper
│       └── Preloader.tsx         # Boot-sequence preloader with text decode
│
├── lib/                          # Data & type definitions
│   ├── experience.ts             # Experience/education entries
│   ├── projects.ts               # Project data (title, links, tech stack)
│   ├── skills.ts                 # Skill categories and technologies
│   └── types.ts                  # Shared TypeScript interfaces
│
├── public/
│   ├── cv/CV.pdf                 # Downloadable resume
│   └── images/                   # Static images (avatar, project screenshots)
│
├── .eslintrc.json                # ESLint configuration
├── .gitignore                    # Git ignore rules
├── .env.example                  # Environment variable template
├── next.config.mjs               # Next.js configuration
├── package.json                  # Dependencies & scripts
├── package-lock.json             # Locked dependency versions
├── postcss.config.mjs            # PostCSS configuration
├── tailwind.config.ts            # Tailwind CSS configuration
├── tsconfig.json                 # TypeScript configuration
├── vercel.json                   # Vercel deployment configuration
├── CONTRIBUTING.md               # Contribution guidelines
└── CHANGELOG.md                  # Version history
```

---

## Architecture & Design Decisions

### App Router (Next.js 14)

The project uses Next.js App Router with the `app/` directory. The home page (`/`) is a **client-side single-page application** with all sections rendered in sequence (Hero → About → Experience → Projects → Skills → Contact). Standalone routes (`/about`, `/contact`, etc.) also exist for direct linking and SEO.

### Standalone Output

`next.config.mjs` sets `output: "standalone"` to produce a self-contained build suitable for Docker or non-Vercel deployments. When deploying exclusively to Vercel, this is optional (Vercel handles it automatically).

### Theming

Theme management is handled by `next-themes` with class-based toggling (`darkMode: "class"` in Tailwind). CSS custom properties (design tokens) in `globals.css` define the full color palette for both light and dark modes. The default theme is **dark**.

### Animations

Framer Motion powers all animations:
- **Preloader** — Hacker-style text decode + boot sequence messages
- **FadeIn** — Scroll-triggered entrance animations with blur and directional offset
- **Parallax** — Scroll-based vertical parallax displacement
- **SectionIndicator** — `layoutId` shared-layout animations for smooth dot transitions

### Contact Form

The contact form uses a Next.js Server Action (`app/actions/sendEmail.ts`) to send email via the Resend API. This keeps the API key server-side and requires no separate API route.

### Styling Convention

All styling uses Tailwind CSS utility classes with CSS custom properties for theming. Custom utilities (`.section-label`, `.nav-link`, `.skill-category`) are defined in `globals.css` using `@apply`.

---

## SEO & Performance

- **Metadata API** — Title templates, Open Graph, Twitter Cards configured in `layout.tsx`
- **Dynamic Sitemap** — Generated from `app/sitemap.ts`
- **Dynamic Robots.txt** — Generated from `app/robots.ts`
- **Security Headers** — X-Frame-Options, CSP nosniff, XSS Protection, Referrer Policy, Permissions Policy
- **Font Optimization** — Inter loaded via `next/font/google` with `display: "swap"`
- **Image Optimization** — AVIF + WebP formats via `next/image`
- **Asset Caching** — Vercel caching headers for fonts (1 year immutable) and images (1 day + stale-while-revalidate)

---

## Server Actions (API)

### `sendEmailAction`

**File:** [`app/actions/sendEmail.ts`](app/actions/sendEmail.ts)

Sends an email via the Resend API when a visitor submits the contact form.

**Input:**

```typescript
{
  name: string;     // Sender's name
  email: string;    // Sender's email address
  message: string;  // Message body
}
```

**Response:**

```typescript
// Success
{ success: true }

// Failure
{ success: false, error: string }
```

**Requirements:**
- `RESEND_API_KEY` environment variable must be set
- Uses Resend's testing sender address (`onboarding@resend.dev`) by default

---

## Deployment

### Vercel (Recommended)

The project is configured for [Vercel](https://vercel.com) deployment:

1. Push to your GitHub repository
2. Import the project in the [Vercel Dashboard](https://vercel.com/new)
3. Add `RESEND_API_KEY` in **Settings → Environment Variables**
4. Deploy

Configuration is defined in [`vercel.json`](vercel.json) (region: `sfo1`, caching headers).

### Self-Hosted / Docker

The `output: "standalone"` setting in `next.config.mjs` generates a minimal server bundle:

```bash
npm run build
node .next/standalone/server.js
```

Set the `RESEND_API_KEY` environment variable in your hosting environment.

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

---

## License

This project is currently **unlicensed** (all rights reserved). If you'd like to use this as a template, please contact the author for permission.

> **Suggested license for open-source release:** [MIT License](https://choosealicense.com/licenses/mit/)
