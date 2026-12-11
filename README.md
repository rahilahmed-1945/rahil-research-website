# Rahil Ahmed — Personal Research Website

A static personal research site built with Next.js (App Router), TypeScript, Tailwind CSS v4 and Lucide icons.
`next build` outputs plain HTML/CSS/JS to `out/`, so the site runs on any static host. It needs no server or database.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to ./out
npm run lint
```

To preview the production build: `npx serve out`.

## Where to edit content

All text lives in `src/content/`. The CV is the source of truth, so keep these files in step with it.

| File | Contents |
| --- | --- |
| `profile.ts` | Name, headline, intro, research interests, contact details, "Recent" items |
| `research.ts` | Six research areas, the JRC-AI collaboration (stages, figures), earlier work, methods |
| `publications.ts` | Publication list and status. Add real `links` (DOI/PDF/Publisher) here when they exist |
| `projects.ts` | The four project pages (sections, highlights, technologies, related papers) |
| `experience.ts` | Background page: research positions, honours, education, industry, leadership, skills |

- **CV PDF:** `public/Rahil_Ahmed_CV.pdf` is the website version of the CV. It has no applicant line or IELTS score. To update it, replace the file and keep the same name.
- **Diagrams:** `src/components/diagrams/ProjectDiagram.tsx` (hand-drawn SVG, theme-aware).
- **Design tokens** (colours for light and dark): `src/app/globals.css`.

### Adding a DOI or PDF link to a publication

```ts
// src/content/publications.ts
{
  id: 1,
  ...
  links: [{ label: "DOI", href: "https://doi.org/..." }],
}
```

## Deploy

Set `NEXT_PUBLIC_SITE_URL` to the final domain, for example `https://rahilahmed.com`. Canonical URLs, `sitemap.xml` and `robots.txt` use it.

### Vercel (recommended)
1. Push this folder to a GitHub repository.
2. On vercel.com, choose **Add New → Project** and import the repo. Vercel detects Next.js automatically.
3. Leave the build settings at their defaults (Framework Preset: **Next.js**, build command `npm run build`). Vercel detects `output: "export"` and serves the static files automatically, so you don't need to set an output directory.
4. Add the environment variable `NEXT_PUBLIC_SITE_URL`, then deploy. Add a custom domain under **Settings → Domains** if you have one.

### Netlify / Cloudflare Pages
- Build command: `npm run build`
- Publish directory: `out`
- Environment variable: `NEXT_PUBLIC_SITE_URL`

### GitHub Pages
For a `username.github.io` repository, build and publish `out/` (for example with the official "Deploy static content to Pages" action, uploading `out`).
For a project repository served under a sub-path (`username.github.io/repo`), also add `basePath: "/repo"` to `next.config.ts`.

