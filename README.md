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

## Deploy (Free plan: private source + public Pages)

Source stays in this private repo. Hosting is the public deploy-only repo:
[johnvic/98construction-site](https://github.com/johnvic/98construction-site).

```bash
npm run deploy
```

One command: **build → push `dist/` to `98construction-site` → GitHub Pages**.

| Command | When |
|---------|------|
| `npm run deploy` | Build with `base: '/'` and publish to Pages |

**Custom domain:** `98construction.com` (see `public/CNAME`).

**First time only** — in `98construction-site`:
1. Settings → Pages → Deploy from branch **`main`** / **root**
2. Custom domain: **`98construction.com`** (enable HTTPS)

**DNS** (at your domain registrar):

| Type | Name | Value |
|------|------|-------|
| `A` | `@` | `185.199.108.153` |
| `A` | `@` | `185.199.109.153` |
| `A` | `@` | `185.199.110.153` |
| `A` | `@` | `185.199.111.153` |
| `CNAME` | `www` | `johnvic.github.io` |

Cursor skill: `.cursor/skills/deploy-site` (ask the agent to deploy / publish the site).

SPA history mode uses `dist/404.html` (copy of `index.html`).

## Brand

- Background: `#0A0A0A`
- Accent orange: `#FD7308` (from logo)
- Headings: Barlow Condensed
- Body: Inter

## License

Private — © 2026 98 Construction.
