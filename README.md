# rickwijaya.github.io

Personal portfolio of Ricky Wijaya, built with Next.js (App Router), TypeScript and Tailwind CSS v4,
exported as a static site for GitHub Pages.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
```

## Edit content

All copy (profile, projects, experience, skills, about) lives in `content/site.ts`.
Images go in `public/images/` (WebP, ~1600px wide for screenshots).
To show a "Download CV" button, put the PDF in `public/` and set `profile.cvUrl`.

Design tokens (colors, fonts) are in `app/globals.css`.

## Deploy

```bash
npm run deploy     # builds to out/ and pushes it to the gh-pages branch
```

GitHub Pages must be set to serve from the `gh-pages` branch (Settings → Pages).
