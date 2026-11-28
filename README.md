# Portfolio

Personal portfolio built with React, Vite, and Tailwind CSS v4.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Customizing

- **Name, tagline, quick facts, about text, stats, email and links:** `src/data/site.js`
- **Your photo:** see the comment at the top of `src/components/Hero.jsx`
- **Tech stack:** `skillGroups` in `src/components/Skills.jsx`
- **Projects:** add an entry to `src/data/projects.js`. Put screenshots in `src/assets/images/` and import them.
- **Certificates:** add an entry to `src/data/certificates.js`
- **Resume:** put your file at `public/resume.pdf`
- **Colors and fonts:** design tokens in `src/index.css` (names match the Figma variables)
- **Theme:** the dark/light toggle in the navbar is saved in `localStorage` (`src/hooks/useTheme.js`)

Design: Figma file "Portfolio — Monochrome (Dark / Light)".
