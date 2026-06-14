# 🛣️ Engineering Highway Portfolio

> **Shashank Gonuguntla** — Software Engineer building Digital Banking Platforms, Cloud Applications, and AI Agent Systems.

A premium engineering portfolio built with **React + Vite + TypeScript + Tailwind CSS + Framer Motion**, themed as an **Engineering Highway** journey.

[![Live Site](https://img.shields.io/badge/Live%20Site-SHA1999.github.io-6366F1?style=flat-square)](https://SHA1999.github.io/shashank.github.io)
[![Built with React](https://img.shields.io/badge/React-19-22D3EE?style=flat-square&logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3B82F6?style=flat-square&logo=typescript)](https://typescriptlang.org)

---

## 🏗️ Tech Stack

| Technology | Purpose |
|---|---|
| **React 19** | UI Framework |
| **Vite 8** | Build Tool |
| **TypeScript 5** | Type Safety |
| **Tailwind CSS 3** | Styling |
| **Framer Motion** | Animations |
| **Lucide React** | Icons |
| **gh-pages** | Deployment |

---

## 📂 Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          # Fixed nav with scroll effect
│   │   └── Footer.tsx          # Footer with social links
│   └── ui/
│       ├── SectionTitle.tsx    # Reusable section headings
│       ├── GlowButton.tsx      # CTA buttons with glow
│       └── RoadDivider.tsx     # Animated highway divider
├── data/
│   ├── journey.ts              # Career milestone data
│   ├── cities.ts               # Technology city data
│   ├── projects.ts             # Featured project data
│   └── skills.ts               # Skills by category
├── sections/
│   ├── Hero.tsx                # Landing hero with particles
│   ├── EngineeringJourney.tsx  # Timeline roadmap
│   ├── TechCities.tsx          # Skill cities grid
│   ├── CloudDistrict.tsx       # AWS services section
│   ├── AILab.tsx               # AI tools section
│   ├── FeaturedProjects.tsx    # Project cards
│   ├── Skills.tsx              # Filterable skills grid
│   ├── FutureDestination.tsx   # Goals section
│   └── Contact.tsx             # Contact links
├── App.tsx                     # Main app composition
├── main.tsx                    # React entry point
└── index.css                   # Global styles
```

---

## 🚀 Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

---

## 📦 Deploying to GitHub Pages

This portfolio is configured for GitHub Pages deployment. The `base: './'` in `vite.config.ts` ensures all assets use relative paths.

### Step 1 — Set up your repository

Make sure your remote is set to your GitHub repo:

```bash
git remote set-url origin https://github.com/SHA1999/shashank.github.io.git
```

### Step 2 — Deploy with one command

```bash
npm run deploy
```

This will:
1. Run `npm run build` (compiles TypeScript + bundles with Vite)
2. Push the `dist/` folder to the `gh-pages` branch
3. GitHub Pages serves from the `gh-pages` branch automatically

### Step 3 — Enable GitHub Pages (first time only)

1. Go to your repository on GitHub
2. Navigate to **Settings → Pages**
3. Set **Source** to `Deploy from a branch`
4. Set **Branch** to `gh-pages` and folder to `/ (root)`
5. Save — your site will be live at `https://SHA1999.github.io/shashank.github.io`

---

## ✏️ Customisation

### Update Personal Content

All content lives in the `src/data/` directory — no code changes needed:

| File | What to update |
|---|---|
| `src/data/journey.ts` | Career milestones, dates, highlights |
| `src/data/cities.ts` | Technology cities and skill levels |
| `src/data/projects.ts` | Featured projects and architecture |
| `src/data/skills.ts` | Skills list and proficiency levels |

### Update Contact Links

Search for these in the source files and update:

```
Email:    shashank.gonuguntla@example.com  (Contact.tsx + Footer.tsx)
GitHub:   https://github.com/SHA1999       (Navbar.tsx, Contact.tsx, Footer.tsx, Hero.tsx)
LinkedIn: https://linkedin.com/in/shashank-gonuguntla  (multiple files)
```

---

## 🎨 Design System

| Token | Value |
|---|---|
| Background | `#080B14` |
| Surface | `#0D1117` |
| Primary | `#6366F1` (Indigo) |
| Accent | `#22D3EE` (Cyan) |
| Highlight | `#F59E0B` (Amber) |
| AI | `#A855F7` (Purple) |
| Font (headings) | Space Grotesk |
| Font (body) | Inter |
| Font (code) | JetBrains Mono |

---

## 📄 License

MIT — feel free to fork and customise for your own portfolio.
