# Ashish Kumar — Portfolio

A personal portfolio site built as a living product rather than a template — content, motion, and interface craft combined to make projects and progress easy to explore.

**Live site:** [your-vercel-url-here](#) <!-- update once deployed -->

## Tech stack

- **React 19** + **TypeScript**
- **Vite 7** — build tooling
- **Tailwind CSS 4** + **shadcn/ui** — styling and components
- **Framer Motion** — animation, with `prefers-reduced-motion` support throughout
- **Formspree** — contact form handling

## Sections

- **Hero** — intro and role
- **Work** — four featured projects, including a hybrid movie recommendation engine (SVD collaborative filtering + TF-IDF content-based filtering) and a Chrome extension
- **About** — background and current focus
- **Skills** — languages, frontend, workflow, and CS foundations
- **Journey** — education and ongoing work, including open-source contributions via GirlScript Summer of Code
- **Contact** — direct message form

## Getting started

```bash
# clone the repo
git clone https://github.com/Ashish-Galaxy07/ashish-kumar-portfolio.git
cd ashish-kumar-portfolio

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
