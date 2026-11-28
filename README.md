# Portfolio

Personal portfolio built with React, Vite, and Tailwind CSS v4.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Customizing

- **Name, intro, about text:** `src/components/Hero.jsx`, `About.jsx`, `Footer.jsx`
- **Skills:** `skillGroups` in `src/components/Skills.jsx`
- **Projects:** add an entry to `src/data/projects.js`. Put screenshots in `src/assets/images/` and import them.
- **Contact links:** `contacts` in `src/components/Contact.jsx`
- **Resume:** put your file at `public/resume.pdf`
- **Theme:** the dark/light toggle in the navbar is saved in `localStorage` (`src/hooks/useTheme.js`)
