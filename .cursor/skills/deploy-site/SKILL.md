---
name: deploy-site
description: >-
  Builds the 98 Construction landing page locally and publishes dist/ to the
  public deploy-only GitHub Pages repo (johnvic/98construction-site). Use when
  the user asks to deploy, publish, push the site, build and deploy, or run
  npm run deploy / Build → push → deploy.
---

# Deploy 98 Construction site

## One command

From the private source repo root (`98construction`):

```bash
npm run deploy
```

That script: **build → commit dist into public repo → push → Pages serves it**.

## Repos

| Repo | Visibility | Role |
|------|------------|------|
| `johnvic/98construction` | Private | Source (Vue app) |
| `johnvic/98construction-site` | Public | Deploy-only static files for Pages |

Never edit HTML/assets in `98construction-site` by hand.

## Agent steps

1. Ensure cwd is the private source repo.
2. Run `npm run deploy` (needs network + git SSH to GitHub).
3. Report the site URL: `https://johnvic.github.io/98construction-site/`
4. If push fails on auth, tell the user to fix SSH/`gh` auth — do not force-push.

## Base path

- Vite and deploy use `base: '/'` (custom domain / site root).
- Local preview: `npm run build` / `npm run dev`.
- If hosting under a subpath only (e.g. `*.github.io/98construction-site/`), set `BASE_PATH=/98construction-site/` when deploying.

## First-time Pages setup (once)

In `98construction-site`: **Settings → Pages → Deploy from a branch → `main` / `/ (root)`**.

## Do not

- Push `dist/` to the private repo for hosting
- Commit `.docs/` or PDFs
- Force-push the public site repo unless the user explicitly asks
