# Eka Gunawan — Portfolio

Personal portfolio for **Eka Gunawan**, Embedded Linux & Firmware Engineer.

Built with **Next.js 14 · TypeScript · Tailwind CSS · Radix UI · Framer Motion**.

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── globals.css        # Design tokens, fonts, utilities
│   ├── layout.tsx         # Root layout + SEO metadata
│   └── page.tsx           # Main page (assembles all sections)
├── components/
│   ├── Navbar.tsx         # Sticky nav + mobile drawer
│   ├── Footer.tsx         # Footer
│   └── sections/
│       ├── HeroSection.tsx
│       ├── AboutSection.tsx
│       ├── SkillsSection.tsx
│       ├── ExperienceSection.tsx
│       ├── ProjectsSection.tsx
│       ├── ComparisonSection.tsx    # Me vs Typical Engineer
│       ├── TestimonialsSection.tsx
│       ├── FAQSection.tsx
│       └── ContactSection.tsx
├── hooks/
│   └── useFadeInView.ts   # Scroll-triggered animation hook
├── lib/
│   ├── data.ts            # ← All your content lives here
│   └── utils.ts           # cn() helper
├── tailwind.config.ts     # Amber/dark theme tokens
├── next.config.js
└── vercel.json
```

---

## ✏️ Updating Content

All site content is centralized in **`lib/data.ts`**. Edit that file to update:

- Personal info, email, social links
- Summary paragraph
- Skills & tech stack
- Work experience & highlights
- Projects
- Testimonials
- FAQ
- Me vs Others comparison rows

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Background | `hsl(220, 13%, 7%)` — deep dark navy |
| Accent | Amber `#f59e0b` + Orange `#f97316` |
| Display font | **Bebas Neue** |
| Mono font | **IBM Plex Mono** |
| Body font | **DM Sans** |

---

## ▲ Deploy to Vercel

### Option 1 — Vercel CLI
```bash
npm i -g vercel
vercel
```

### Option 2 — GitHub Integration
1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your repo
4. Framework: **Next.js** (auto-detected)
5. Click **Deploy** — done!

No environment variables needed for the base portfolio.

---

## 📦 Dependencies

| Package | Purpose |
|---------|---------|
| `next` | Framework |
| `framer-motion` | Page & scroll animations |
| `@radix-ui/react-accordion` | FAQ accordion (accessible) |
| `@radix-ui/react-*` | Headless UI primitives |
| `lucide-react` | Icons |
| `clsx` + `tailwind-merge` | Class utilities |
