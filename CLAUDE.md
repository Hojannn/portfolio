# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install
npm run dev       # Vite dev server at http://localhost:5173
npm run build     # production build to dist/
npm run preview   # serve the built dist/
```

There is no test runner, linter, or formatter configured.

## Stack

React 18 + Vite 6 + Tailwind CSS v4 (via `@tailwindcss/vite`, no `tailwind.config.js` — all config lives in `src/index.css`). Plain JSX, no TypeScript, no router library.

## Architecture

**Hash-based page routing, not scroll sections.** `src/hooks/useRoute.js` reads `window.location.hash` and returns one of the names in its `routes` array (anything else → `'home'`). `src/App.jsx` maps each route to a component in its `pages` object and renders only that one page; `<main key={route}>` remounts on route change to replay the `animate-page` entrance animation. Adding a page means updating three places: `routes` in `useRoute.js`, `pages` in `App.jsx`, and `links` in `src/components/Navbar.jsx`. The footer is rendered only inside `Contact.jsx`, not globally.

**Content is data-driven.** Personal details, facts, marquee items, about text, stats and contact links live in `src/data/site.js`; projects in `src/data/projects.js`; certificates in `src/data/certificates.js`; learning-log notes in `src/data/log.js` (`{ date: 'YYYY-MM-DD', title, body }`, sorted newest-first in `Log.jsx`; the newest also shows on the home page via `LatestNote.jsx`). Pages backed by a data list (`log`, `projects`, `certificates`) are dropped from `routes` in `useRoute.js` — and therefore from the navbar — while their list is empty. Contact links and the résumé button are hidden when their `site.js` value is `''`. Components import these directly — edit the data files rather than hardcoding text in components. Exceptions: the tech stack is `skillGroups` inside `src/components/Skills.jsx`, and the hero photo is configured via the comment at the top of `src/components/Hero.jsx`. Project screenshots go in `src/assets/images/` and are imported into `projects.js` as the `image` field (`null` renders a placeholder). Resume is served from `public/resume.pdf`.

**Styling and design tokens.** `src/index.css` defines color tokens as CSS variables on `:root` (light) and `.dark`, exposed to Tailwind through `@theme inline` as `fg`, `muted`, `subtle`, `line`, `bg`, `bg-alt`, `ph`, `ph-shape`, plus font families `sans` (Inter), `display` (Space Grotesk), `serif` (Instrument Serif, italic), `mono` (JetBrains Mono). Token names match the Figma variables from the design file "Portfolio — Monochrome (Dark / Light)". Use these token classes (`text-fg`, `border-line`, `bg-ph`…) rather than raw colors. Fonts are loaded from Google Fonts in `index.html`.

Shared layout utilities in `index.css`: `page-container` (max width + fluid gutter) and `section-y` (section vertical padding), driven by `--page-max`, `--page-gutter`, `--section-y`. Animation helpers: `animate-page`, `animate-menu`, `animate-marquee`, `link-anim` (hover underline; also stays on for `aria-current="page"`), `press`. Any new animation should also be disabled in the `prefers-reduced-motion` block at the bottom of the file.

**Dark mode.** Tailwind's `dark:` variant is redefined to key off a `.dark` class on `<html>`. An inline script in `index.html` applies the saved/system theme before paint to avoid a flash; `src/hooks/useTheme.js` (used by `ThemeToggle`) then owns the class and persists it to `localStorage` under `theme`. Keep both in sync if the storage key or logic changes.

**Responsive conventions.** Components use explicit pixel sizes with a mobile value and an `lg:` desktop value (e.g. `text-[26px] lg:text-[34px]`), mirroring the Figma frames. Some data entries have a `short` field shown on small screens instead of the full value.
