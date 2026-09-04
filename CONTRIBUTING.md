# Contributing to ADRIANE.BUILD Portfolio

Thank you for your interest in contributing! This document outlines how to get started.

---

## Table of Contents

- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Code Style](#code-style)
- [Commit Messages](#commit-messages)
- [Pull Requests](#pull-requests)
- [Adding a New Section](#adding-a-new-section)
- [Adding a New Project](#adding-a-new-project)
- [Reporting Bugs](#reporting-bugs)

---

## Getting Started

1. **Fork** the repository
2. **Clone** your fork:
   ```bash
   git clone https://github.com/<your-username>/portfolio.git
   cd portfolio
   ```
3. **Install** dependencies:
   ```bash
   npm install
   ```
4. **Create** your environment file:
   ```bash
   cp .env.example .env.local
   ```
5. **Start** the dev server:
   ```bash
   npm run dev
   ```

---

## Development Workflow

1. Create a feature branch from `main`:
   ```bash
   git checkout -b feat/your-feature-name
   ```
2. Make your changes
3. Run the linter:
   ```bash
   npm run lint
   ```
4. Build to ensure no TypeScript or build errors:
   ```bash
   npm run build
   ```
5. Commit your changes (see [Commit Messages](#commit-messages))
6. Push and open a Pull Request

---

## Code Style

- **Language:** TypeScript (strict mode enabled)
- **Styling:** Tailwind CSS utility classes. Use CSS custom properties from `globals.css` for theming tokens (`var(--background)`, `var(--accent)`, etc.)
- **Components:** Place section components in `components/sections/`, shared/layout components in `components/shared/`, and reusable UI primitives in `components/ui/`
- **Data:** Keep static data in `lib/` as typed arrays/objects
- **Imports:** Use the `@/*` path alias (maps to project root)
- **Linting:** Run `npm run lint` before committing. The project uses `next/core-web-vitals` and `next/typescript` ESLint presets

---

## Commit Messages

Use [Conventional Commits](https://www.conventionalcommits.org/) format:

```
<type>(<scope>): <short description>
```

**Types:**

| Type | Purpose |
|------|---------|
| `feat` | A new feature |
| `fix` | A bug fix |
| `docs` | Documentation changes |
| `style` | Code style (formatting, no logic change) |
| `refactor` | Code restructuring (no feature/fix) |
| `perf` | Performance improvements |
| `chore` | Build, tooling, or dependency updates |

**Examples:**
```
feat(contact): add Calendly booking integration
fix(navbar): correct mobile drawer z-index stacking
docs(readme): add environment variable documentation
chore(deps): bump next from 14.2.30 to 14.2.35
```

---

## Pull Requests

- Target the `main` branch
- Provide a clear description of **what** and **why**
- Include screenshots or screen recordings for visual changes
- Ensure `npm run lint` and `npm run build` pass
- Keep PRs focused — one feature or fix per PR

---

## Adding a New Section

1. Create the component in `components/sections/YourSection.tsx`
2. If it needs static data, add the data file to `lib/your-data.ts` with TypeScript interfaces
3. Import and place the section in `app/page.tsx` (follow the existing pattern with `<FadeIn>` wrappers and `<Divider />` separators)
4. Add the section to the navigation arrays in:
   - `components/shared/Navbar.tsx` → `navLinks`
   - `components/shared/SectionIndicator.tsx` → `SECTIONS`
5. Optionally create a standalone route at `app/your-section/page.tsx`
6. Update `app/sitemap.ts` to include the new section

---

## Adding a New Project

1. Open `lib/projects.ts`
2. Add a new entry to the `projectsData` array:
   ```typescript
   {
     id: 5, // unique, incrementing
     title: "Your Project Title",
     description: "A brief description of the project.",
     image: "/images/your-project.png",
     techStack: ["Next.js", "TypeScript", "..."],
     githubLink: "https://github.com/...",
     liveLink: "https://your-project.vercel.app",
     featured: true, // optional — shows a "Featured" badge
   }
   ```
3. Add the project screenshot to `public/images/`
4. The `Projects` component will automatically render the new card

---

## Reporting Bugs

Open an [issue](https://github.com/yanyansaurus/portfolio/issues) with:

- **Title:** Clear, concise summary
- **Description:** Steps to reproduce, expected vs. actual behavior
- **Environment:** Browser, OS, device
- **Screenshots:** If applicable

---

## Questions?

Reach out at **adrianenathanielpena@gmail.com** or open a discussion on GitHub.
