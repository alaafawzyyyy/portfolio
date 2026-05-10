# Developer Portfolio

A modern, production-ready developer portfolio built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and **Contentful CMS**. All content is CMS-driven — zero hardcoded text.

## ✨ Features

- **Next.js 14 App Router** with ISR (Incremental Static Regeneration)
- **Contentful Headless CMS** — all text, images, and data from CMS
- **Framer Motion** animations — scroll-triggered reveals, parallax, micro-interactions
- **Dark / Light mode** with system preference detection and localStorage persistence
- **EmailJS** contact form with validation via React Hook Form + Zod
- **TypeScript** throughout with strict typing
- **Tailwind CSS** with custom design system (CSS variables, custom utilities)
- **Fully responsive** — mobile-first

## 🚀 Getting Started

### 1. Clone and install

```bash
git clone <repo-url>
cd portfolio
npm install
```

### 2. Configure environment

```bash
cp .env.local.example .env.local
# Edit .env.local with your Contentful and EmailJS credentials
```

### 3. Set up Contentful

Follow the detailed guide in [CONTENTFUL_SETUP.md](./CONTENTFUL_SETUP.md) to create your content models and populate data.

### 4. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout (fonts, metadata)
│   ├── page.tsx            # Home page (data fetching)
│   └── globals.css         # CSS variables, base styles
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      # Navigation with active section tracking
│   │   ├── Footer.tsx      # Footer with social links
│   │   └── ThemeProvider.tsx
│   ├── sections/
│   │   ├── HeroSection.tsx     # Landing with parallax
│   │   ├── AboutSection.tsx    # Bio + skills grid
│   │   ├── ProjectsSection.tsx # Project cards with hover overlays
│   │   ├── ExperienceSection.tsx # Animated timeline
│   │   └── ContactSection.tsx  # EmailJS contact form
│   └── ui/
│       ├── SectionHeader.tsx   # Reusable animated section header
│       └── CMSFallback.tsx     # Shown when CMS is not configured
├── hooks/
│   └── index.ts            # useScrollReveal, useTheme, useActiveSection
├── lib/
│   ├── contentful.ts       # Contentful client + data fetchers
│   └── utils.ts            # cn(), date utils, Framer Motion variants
└── types/
    └── index.ts            # All TypeScript interfaces
```

## 🎨 Design System

The palette uses CSS custom properties for seamless dark/light switching:

| Variable | Purpose |
|---|---|
| `--bg` | Page background |
| `--bg-elevated` | Card/surface background |
| `--text-primary` | Main text |
| `--text-secondary` | Subdued text |
| `--accent` | Brand accent (yellow-green / dark-green) |
| `--border` | Subtle borders |

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| CMS | Contentful |
| Form | React Hook Form + Zod |
| Email | EmailJS |
| Fonts | DM Serif Display + DM Sans + DM Mono |
| Deployment | Vercel (recommended) |

## 🚀 Deployment

### Vercel

1. Push to GitHub
2. Import repo at [vercel.com/new](https://vercel.com/new)
3. Add environment variables in Vercel dashboard
4. Deploy

```bash
# Or via CLI
npx vercel
```

## 📝 License

MIT
