# 98 Construction

Single-page landing site for **98 Construction** — Design & Engineering Services.

Built with Vue 3, Vite, TypeScript, Tailwind CSS v4, and shadcn-vue primitives.

## Local development

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

`npm run build` type-checks, bundles to `dist/`, and copies `index.html` → `404.html` for GitHub Pages SPA fallback.

## Brochure assets

Source PDF lives in `.docs/` (gitignored). To regenerate web images:

```bash
npm run assets
# or separately:
npm run extract-pdf
npm run optimize-images
```

Outputs:

- `public/images/hero.jpg`, `about-team.jpg`, `contact-bg.jpg`
- `public/images/projects/*.jpg`
- `public/images/source/` (gitignored page renders)

## Editing content

Update structured copy in:

| File | Contents |
|------|----------|
| `src/data/company.ts` | Name, about, hero, contact, social, why-us |
| `src/data/services.ts` | Service cards |
| `src/data/projects.ts` | Portfolio items |
| `src/data/stats.ts` | Stats bar numbers |

Contact, stats, and project metadata currently use **realistic placeholders** — replace with verified company details before launch.

## GitHub Pages + custom domain

1. Push to `main` — `.github/workflows/deploy.yml` builds and deploys.
2. In the repo: **Settings → Pages → Source: GitHub Actions**.
3. Edit `public/CNAME` to your domain (currently `yourdomain.com`).
4. DNS:
   - Apex: `A` records to GitHub Pages IPs, or
   - Subdomain: `CNAME` → `YOUR_USER.github.io`
5. Wait for DNS + certificate provisioning.

SPA history mode is supported via `dist/404.html` (same as `index.html`).

## Brand

- Background: `#0A0A0A`
- Accent orange: `#FD7308` (from logo)
- Headings: Barlow Condensed
- Body: Inter

## License

Private — © 2026 98 Construction.
