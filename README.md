# Harsh Chaklasiya - Portfolio

Personal portfolio site for **Harsh Chaklasiya**, Senior Software Engineer · Mobile & AI Automation with 5+ years of experience building mobile apps (Android/Kotlin) and AI-driven automation solutions.

Built with **Next.js**, **React**, **TypeScript**, and **Tailwind CSS**.

## Live site

Deploy your latest build to GitHub Pages or Netlify. Live URL:

`https://harshchaklaseeya.github.io/portfolio/`

## Features

- **Hero**: portrait, role, availability and links
- **About**: background and philosophy
- **Experience**: work history with bullet points
- **Products**: products and apps worked on at Optimumbrew
- **Projects**: diploma and degree final-year projects
- **Stack / Skills & Education**: tech stack and academic highlights
- **Contact**: email and phone, with printable resume
- **Mobile first**, light and dark themes from OS setting, no sticky chrome

## Tech stack

| Layer | Tools |
|-------|--------|
| Framework | [Next.js 16](https://nextjs.org) (App Router) |
| Language | [TypeScript](https://www.typescriptlang.org/) |
| UI | [React 19](https://react.dev) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com), custom CSS |
| Fonts | Schibsted Grotesk via `next/font` |
| Deploy | [GitHub Pages](https://pages.github.com) / [Vercel](https://vercel.com) |

## Project structure

```
src/
├── app/
│   ├── layout.tsx      # Root layout, metadata, font
│   ├── page.tsx        # The page (server component)
│   └── globals.css     # Tokens and styles, mobile first
├── components/
│   ├── ContactSection.tsx   # Email / phone / print resume
│   ├── GardenFooter.tsx     # Animated SVG garden footer
│   ├── LocalTime.tsx        # IST clock in the footer
│   ├── PrintableResume.tsx  # Print-only resume layout
│   ├── PrintResumeButton.tsx
│   └── ThemeToggle.tsx      # Light / dark toggle
├── data/
│   └── portfolio.ts    # All content: experience, projects, stack, education
└── types/
    └── portfolio.ts    # Shared types
```

## Getting started

### Prerequisites

- **Node.js** 18.18+ (20+ recommended)
- **npm** (or yarn / pnpm / bun)

### Install

```bash
git clone https://github.com/harshchaklaseeya/portfolio.git
cd portfolio
npm install
```

### Development

```bash
# PowerShell (Windows)
npm.cmd run dev

# macOS / Linux / CMD
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm.cmd run build   # generates ./out/
npm.cmd start
```

### Lint

```bash
npm.cmd run lint
```

## Customization

| What to change | Where |
|----------------|--------|
| Name, role, email, phone, location | `src/data/portfolio.ts` (top constants) |
| About paragraphs, stats | `src/data/portfolio.ts` |
| Experience, products, projects, education | `src/data/portfolio.ts` |
| Tech stack list | `src/data/portfolio.ts` → `stack` |
| Site metadata (title, description, OG image) | `src/app/layout.tsx` |
| Colors, typography, layout | tokens at the top of `src/app/globals.css` |
| Portrait photo | `public/about.webp` |

Shared types live in `src/types/portfolio.ts`; update when adding new data shapes.

## Deploy

### GitHub Pages (automated)

1. Push the repo to GitHub (branch: `main`).
2. In **Settings → Pages → Build and deployment**, select **GitHub Actions**.
3. The workflow at `.github/workflows/deploy.yml` builds `./out/` and deploys automatically on every push.

The workflow auto-detects whether the repo is a user root repo (`harshchaklaseeya.github.io`) or a project repo (sets `NEXT_PUBLIC_BASE_PATH=/portfolio` automatically).

### Vercel (alternative)

1. Push to GitHub and import on [Vercel](https://vercel.com/new).
2. Build command: `npm run build`; Output: Next.js default.

## License

Private portfolio project. All rights reserved.

## Contact

- **GitHub:** [@harshcd](https://github.com/harshcd)
- **Email:** ghanshyam.chaklasiya@gmail.com
- **Phone:** +91 9033066890
