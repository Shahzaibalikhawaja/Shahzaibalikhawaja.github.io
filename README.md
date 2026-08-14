# Portfolio Website — Shahzaib Ali Khawaja

A modern, single-page portfolio for **Shahzaib Ali Khawaja** — Full-stack, Backend, AI, and DevOps engineer.

Built with **React 19 + Vite + Tailwind CSS v4**, deployed to **GitHub Pages** via GitHub Actions.

## Sections

- **Hero** — name, roles, tagline, photo, social links
- **Skills** — grouped tech stack (languages, backend, databases, frontend, AI/ML, DevOps)
- **Projects** — filterable card grid of client work + personal projects (flagship cards get extra detail)
- **Experience** — Markcoders full-stack/backend role with key shipped work
- **About** — background, education (Mechatronics Engineering)
- **Contact** — email + socials

## Local development

```bash
npm install --include=dev
npm run dev       # start dev server
npm run build     # production build → dist/
npm run preview   # preview the production build
```

> Note: this machine has `npm config omit=dev` set, so use `--include=dev` on installs here.
> In CI the workflow uses `npm ci --include=dev` to be safe.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds and deploys to GitHub Pages automatically.

- Set the repo's **Pages** source to **GitHub Actions** (Settings → Pages → Build and deployment → Source → GitHub Actions).
- The site uses a relative base (`base: './'`), so it works from any Pages sub-path.

## Customization

All content lives in `src/data/profile.js` — edit that file to update projects, skills, experience, education, and contact links.
