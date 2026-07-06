# Personal Portfolio — Rainiel Dejito

A single-page developer portfolio built with React, Vite, and MUI. Dark-first with a
light-mode toggle, ambient gradient background, and scroll-reveal animations.

## Features

- **Single scrolling page** — Hero, About, Projects, Skills & Experience, Contact
- **Dark / light theme** toggle, persisted to `localStorage` (defaults to dark)
- **Ambient gradient background** with subtle motion, per theme
- **Scroll-reveal animations** that respect `prefers-reduced-motion`
- **Data-driven content** — edit plain JS files, no component changes needed
- **Contact form** via `mailto:` (no backend required)
- **Responsive** and keyboard-accessible

## Tech stack

- [React 19](https://react.dev) + [Vite](https://vite.dev)
- [MUI 9](https://mui.com) (`@mui/material`, `@mui/icons-material`) with Emotion
- Self-hosted fonts via `@fontsource` (Inter + Fira Code)

## Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build → dist/
npm run preview  # preview the production build locally
npm run lint     # run ESLint
```

## Customizing your content

All content lives in `src/data/` — edit these, not the components:

| File | What it holds |
|------|---------------|
| `src/data/profile.js` | Name, tagline, bio, email, socials, skills, experience |
| `src/data/projects.js` | Project cards (title, description, tags, repo/live links) |
| `src/data/nav-links.js` | Navigation anchor links |

**Optional assets** — drop into `public/` and reference from `profile.js`:

- Portrait → `public/portrait.jpg`, set `portraitUrl: "/portrait.jpg"` (else initials show)
- Resume → `public/resume.pdf`, set `resumeUrl: "/resume.pdf"` (else the button hides)

Empty social/link fields hide their icons/buttons automatically.

## Project structure

```
src/
├── components/     UI sections (Navbar, Hero, About, Projects, Skills, Contact, …)
│                   plus reusable Section, Reveal, SocialLinks, ProjectCard
├── data/           Editable content (profile, projects, nav-links)
├── hooks/          useInView — scroll-reveal via IntersectionObserver
├── theme/          MUI theme factory + color-mode provider
├── utils/          Small helpers (initials)
├── App.jsx         Page assembly + global styles
└── main.jsx        Entry point (fonts, providers)
```

## Deployment

Builds to static files in `dist/` — deploy to any static host (Vercel, Netlify,
GitHub Pages). Build command `npm run build`, output directory `dist`.
