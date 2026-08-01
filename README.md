# 🗂️ Ashish Kumar — Personal Portfolio

A personal portfolio site built as a living product rather than a template.

**Live site:** [your-vercel-url-here](#) <!-- update once deployed -->

## Tech stack

- **React 19** + **TypeScript**
- **Vite 7** — build tooling
- **Tailwind CSS 4** + **shadcn/ui** — styling and components
- **Framer Motion** — animation, with `prefers-reduced-motion` support throughout
- **Formspree** — contact form handling

## Preview
<img width="1889" height="901" alt="image" src="https://github.com/user-attachments/assets/3e0f8b99-7133-4393-9d68-fa18f3a40834" />
<img width="1897" height="896" alt="image" src="https://github.com/user-attachments/assets/f4b0becd-00a1-4499-b2e4-777a75abddf0" />

## Getting started

```bash
# clone the repo
git clone https://github.com/Ashish-Galaxy07/galaxy-portfolio.git
cd galaxy-portfolio

# install dependencies
npm install

# run the dev server
npm run dev
```

The site will be running at `http://localhost:5173`.

### Other scripts

```bash
npm run build     # type-check and build for production
npm run preview   # preview the production build locally
npm run lint       # run eslint
npm run format     # auto-format with prettier
```

## Project structure

```
src/
  components/       # UI components (custom + shadcn/ui primitives)
  content/
    portfolio.ts    # all site copy and project data — edit this to update content
  assets/           # project screenshots (webp)
  styles.css        # global styles
  App.tsx           # page composition
public/
  Ashish_Kumar_Resume.pdf
```

Content (projects, skills, journey, socials) lives entirely in `src/content/portfolio.ts`, separate from the presentational components — update that file to change what's on the site.

## Deployment

Deployable to any static host (Vercel, Netlify, GitHub Pages) — `npm run build` outputs a static `dist/` folder with no server-side requirements.

## Connect

- [GitHub](https://github.com/Ashish-Galaxy07)
- [LinkedIn](https://www.linkedin.com/in/ashish-galaxy/)
