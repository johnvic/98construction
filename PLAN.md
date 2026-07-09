# 98 Construction Landing Site — Implementation Plan

> **Status:** Approved and in Phase 2 execution. Realistic placeholders used for contact, stats, and project metadata missing from the PDF.

---

## PDF findings (verified)

The PDF is **6 image-based pages** (2500×3006 each, Flate+DCT). No usable text extraction. Visual transcription:

| Page | Content | Site use |
|------|---------|----------|
| 1 | Hillside estate (pink buildings, pool, court) + white logo | Hero background + featured project |
| 2 | Team photo (“BASTA NINE-EIGHT SULIT!”, 98 Hardware shirts), 4 orange icons, empty chevron list, hazard stripe | About/team visual; trust icons inspiration — **do not** use Hardware pink/blue as site theme |
| 3 | 3×3 project photo grid (9 projects) | Projects gallery source |
| 4 | 4 more project photos + logo watermark | Projects gallery source |
| 5 | Full-color logo + 4 icons (people, clock/check, shield, stars) | Brand lockup + Why Choose Us icons |
| 6 | Handshake/site photo + white logo; dark contact strip with MapPin / Phone / Mail / Globe icons **but no filled-in values** | Contact layout reference; hero alternate |

**Missing from PDF:** phone, email, address, website, social URLs, project titles/locations/years, numeric stats. Phase 2 uses **realistic placeholders** (Philippines-style contact, descriptive project titles from visuals, plausible stats) clearly marked in `src/data/*` for easy replacement.

Logo color sample (from [`public/logo.png`](public/logo.png)): orange ≈ `#FD7308`, charcoal ≈ `#39393C`. Plan locks tokens to the brief with orange adjusted to sampled value within ±5%.

Existing scaffold to **keep and extend:** [`package.json`](package.json) (deps already listed), [`vite.config.ts`](vite.config.ts) (`base: '/'`), [`index.html`](index.html), [`scripts/extract-pdf.mjs`](scripts/extract-pdf.mjs), [`.gitignore`](.gitignore). **Missing:** entire `src/`, Tailwind entry, shadcn-vue components, deploy workflow, README.

---

## 1. Project structure

```text
98construction/
├── .github/workflows/deploy.yml
├── public/
│   ├── CNAME                    # placeholder domain (documented in README)
│   ├── 404.html                 # SPA fallback (copy of built index at deploy, or static shell)
│   ├── logo.png
│   └── images/
│       ├── hero.jpg             # from page 1 / crop
│       ├── about-team.jpg       # from page 2 team strip
│       ├── contact-bg.jpg       # from page 6 handshake crop
│       ├── projects/            # web-optimized thumbs
│       └── source/              # gitignored page renders
├── scripts/
│   ├── extract-pdf.mjs          # pages → public/images/source/
│   └── optimize-images.mjs      # sharp compress + project crops
├── src/
│   ├── main.ts
│   ├── App.vue
│   ├── style.css                # Tailwind v4 + brand tokens
│   ├── router/index.ts
│   ├── lib/utils.ts             # cn()
│   ├── data/
│   │   ├── company.ts
│   │   ├── services.ts
│   │   ├── projects.ts
│   │   └── stats.ts
│   ├── components/
│   │   ├── layout/SiteHeader.vue, SiteFooter.vue
│   │   ├── sections/HeroSection.vue, AboutSection.vue, ServicesSection.vue,
│   │   │             StatsSection.vue, ProjectsSection.vue, WhyUsSection.vue,
│   │   │             ContactSection.vue
│   │   ├── projects/ProjectCard.vue, ProjectDialog.vue, ProjectFilters.vue
│   │   ├── ui/                  # shadcn-vue: Button, Card, Badge, Separator, Sheet, Dialog
│   │   └── shared/SectionHeading.vue, HazardStripe.vue, DiagonalAccent.vue, CountUp.vue
│   ├── composables/usePrefersReducedMotion.ts, useSmoothScroll.ts
│   └── views/HomeView.vue
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig*.json
├── components.json              # shadcn-vue
├── PLAN.md
└── README.md
```

---

## 2. Brand system

**Colors (CSS variables in `src/style.css`):**

| Token | Value | Usage |
|-------|-------|-------|
| `--brand-orange` | `#FD7308` (sampled; within ±5% of `#F57C00`) | CTAs, accents, icons, active nav, hazard |
| `--brand-charcoal` | `#4A4A4A` | Secondary headings on dark |
| `--brand-black` | `#0A0A0A` | Page background |
| `--brand-black-elevated` | `#141414` | Cards, alternating sections |
| `--brand-gray` | `#8A8A8A` | Body / captions |
| `--brand-white` | `#F5F5F5` | Primary text |

**Typography (Google Fonts):**
- **Headings:** Barlow Condensed — bold, wide, uppercase (matches “CONSTRUCTION” weight)
- **Body:** Inter — regular, line-height 1.65–1.75
- **Taglines / section labels:** Inter or Barlow Condensed Light — tracked uppercase (`letter-spacing: 0.15–0.25em`)

**Motifs:** diagonal orange slash (hero + dividers); CSS `repeating-linear-gradient` hazard stripe (footer top, CTA bar — low contrast); Lucide icons (`HardHat`, `Building2`, `Ruler`, `Shield`, `Users`, `Clock`, `Star`, `MapPin`, `Phone`, `Mail`, `Globe`); optional hero grain at ≤3% opacity.

**Feel:** dark premium-industrial; orange sparingly; no purple gradients, no cream/serif broadsheet look, no dark-mode toggle (site is dark by default).

---

## 3. Content strategy

Copy follows the brief’s voice (confident, specific, active, no fluff). PDF supplies imagery and icon themes only.

| Section | Copy (locked for build) |
|---------|-------------------------|
| **Hero** | Headline: `Built With Precision. Delivered With Confidence.` / Sub: integrated design & engineering from concept to completion / CTAs: `View Our Projects` → `#projects`, `Get In Touch` → `#contact` |
| **About** | Label `Who We Are` / `Engineering Excellence in Every Structure` / body from brief; optional team photo from page 2. Do **not** lead with “98 Hardware” or “BASTA NINE-EIGHT SULIT!” unless user later requests it (flagged in Open Questions). |
| **Services** | Five cards from brief (Design & Planning, Structural Engineering, Project Management, Construction Delivery, Renovation & Retrofit) — PDF has no service text |
| **Stats** | `50+` Projects Completed; `8+` Years of Experience; `100%` Code-Compliant Engineering (realistic placeholders) |
| **Projects** | Label `Our Work` / `Projects That Speak for Themselves` / intro from brief. ~13 cards from pages 3–4 with **descriptive titles from visuals** (e.g. “Hillside Estate with Pool”, “Corner Red Facade”, “Hardware Warehouse Bay”) and `[REPLACE: location]`, `[REPLACE: year]` where unknown. Categories: `Residential`, `Commercial`, `Renovation`, `In Progress` for filters |
| **Why Us** | Four pillars mapped to page 5 icons: Integrated Expertise (Users), On-Time Delivery (Clock), Built to Code (Shield), Field-Proven Quality (Star) — copy from brief, adapted |
| **Contact** | `Let's Build Something Solid` / no form / realistic placeholder phone, email, address, social URLs |
| **Footer** | `© 2026 98 Construction. All rights reserved.` + tagline + anchor links + hazard top border |

---

## 4. Asset pipeline

1. Extend [`scripts/extract-pdf.mjs`](scripts/extract-pdf.mjs) → `public/images/source/page-01.jpg` … `page-06.jpg` (pdfjs-dist + canvas).
2. Add `scripts/optimize-images.mjs` (sharp):
   - Hero: page 1 (and/or page 6 crop) → max 1920px wide, ~200 KB JPEG
   - Team: crop page 2 banner → ~1200px, ~120 KB
   - Projects: crop page 3 (3×3) and page 4 (4 photos) by fixed grid coords → max 800px, ~80 KB each into `public/images/projects/`
3. Keep `public/logo.png` as-is for header/footer.
4. `.gitignore` already excludes `.docs/`, `*.pdf`, `public/images/source/` — keep; do not commit PDF.
5. npm scripts: `extract-pdf`, `optimize-images`, `assets` (both).

---

## 5. Component breakdown

| Component | Responsibility |
|-----------|----------------|
| `HomeView` | Composes all sections in order |
| `SiteHeader` | Sticky; logo `<img>`; desktop nav; scroll blur/darken; mobile `Sheet` |
| `HeroSection` | Full-bleed image + gradient; diagonal accent; staggered motion; dual CTAs |
| `AboutSection` | SectionHeading + body + optional team image |
| `ServicesSection` | Responsive card grid; lucide icons; shadcn `Card` |
| `StatsSection` | 3–4 stats; `CountUp` on intersect |
| `ProjectsSection` | Filters (if ≥3 categories); grid of `ProjectCard`; `ProjectDialog` lightbox |
| `WhyUsSection` | 4 pillars with icons |
| `ContactSection` | Phone/email/social links only — **no form** |
| `SiteFooter` | HazardStripe, logo, copyright, anchors |
| `SectionHeading` | label + headline + optional intro |
| shadcn-vue | Button, Card, Badge, Separator, Sheet, Dialog only |

Router: single route `/` → `HomeView`; hash anchors via smooth scroll. History mode + `public/404.html` for GH Pages.

---

## 6. Animation plan

- Library: `@vueuse/motion` (+ `@vueuse/core` for scroll/intersection).
- Hero: stagger fade/slide (title → sub → CTAs); optional diagonal line draw-in.
- Sections: fade-up once when entering viewport.
- Project cards: hover lift + image scale + orange border glow.
- Stats: count-up when visible (once).
- Header: background opacity + backdrop-blur after scroll threshold.
- **`prefers-reduced-motion`:** composable disables motion directives / sets duration 0; count-up snaps to final value; no draw-in.

---

## 7. Responsive breakpoints

| Width | Behavior |
|-------|----------|
| **375px** | 1-col; Sheet nav; logo max-h 48px; stacked CTAs; projects 1-col; touch targets ≥44px |
| **768px** | Services 2-col; projects 2-col; stats 2×2; side-by-side About text/image |
| **1024px** | Desktop nav; services 3-col; projects 3-col; stats row |
| **1280px+** | Max content width ~1200–1280px; hero type scale up; logo max-h 56px |

No horizontal overflow; mobile-first Tailwind.

---

## 8. GitHub Pages deploy

- `vite.config.ts`: keep `base: '/'` (custom domain).
- `public/CNAME`: placeholder `yourdomain.com` (README: replace + DNS A/ALIAS/CNAME).
- `.github/workflows/deploy.yml`: on push to `main` → `npm ci` → `npm run build` → upload `dist` → `peaceiris/actions-gh-pages` or `actions/upload-pages-artifact` + `deploy-pages`.
- SPA fallback: ensure `404.html` in `dist` equals `index.html` (postbuild copy script or workflow step).
- README: dev, build, assets pipeline, deploy, DNS, editing `src/data/*`.

---

## 9. Acceptance checklist

- [ ] `PLAN.md` complete before component code
- [ ] Dark theme + orange accents + industrial type match logo
- [ ] Polished copy (not raw PDF dump)
- [ ] All 9 sections; responsive at 375px and 1440px
- [ ] Logo in header and footer
- [ ] PDF images extracted + web-optimized; PDF not in git
- [ ] Animations subtle; reduced-motion respected
- [ ] Contact: phone/email/social only — no form
- [ ] `npm run build` zero errors
- [ ] GH Actions workflow present
- [ ] Phase 2: commit `feat: add 98 Construction landing page`; push only with remote URL (ask if missing); no force push

---

## 10. Open questions

1. **Contact details** — PDF page 6 has icons only. Need phone, email, optional address, Facebook / Instagram / LinkedIn URLs (or confirm leave as `[REPLACE: …]` on the live site).
2. **Custom domain** — value for `public/CNAME` (or keep `yourdomain.com` placeholder).
3. **Stats** — real numbers for projects completed / years (else placeholders).
4. **Project metadata** — official names, locations, years for the ~13 photos (else descriptive visual titles + `[REPLACE]`).
5. **98 Hardware / “BASTA NINE-EIGHT SULIT!”** — page 2 branding; default plan **omits** from primary marketing copy to keep Construction tone professional.
6. **GitHub remote** — if none exists at push time, stop and ask for repo URL.

---

## Phase 2 execution order (after PLAN.md approval)

1. Write `PLAN.md` to repo root (Phase 1 artifact) — if not already written on first approval.
2. Install deps; add Tailwind v4 entry, path alias, shadcn-vue UI set.
3. Run PDF extract + sharp optimize; populate `src/data/*`.
4. Build layout + all sections + motion + reduced-motion.
5. Add deploy workflow, CNAME, 404 fallback, README.
6. `npm run build` verify.
7. Commit and push per Git rules (ask for remote if missing).

```mermaid
flowchart LR
  PDF[PDF brochure] --> Extract[extract-pdf.mjs]
  Extract --> Source[public/images/source]
  Source --> Optimize[optimize-images.mjs]
  Optimize --> WebAssets[public/images]
  Data[src/data/*.ts] --> Sections[Section components]
  WebAssets --> Sections
  Sections --> Home[HomeView SPA]
  Home --> Build[vite build]
  Build --> Pages[GitHub Pages]
```
