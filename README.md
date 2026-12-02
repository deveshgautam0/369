# Three Sixty Nine

Pay-per-call affiliate network frontend. Domain: **threesixtynine.co.uk**. Brand: **Three Sixty Nine**.

## Stack (locked)
- Astro (static output, directory format), `@astrojs/sitemap`
- `@fontsource-variable/bricolage-grotesque` + `@fontsource-variable/dm-sans`
- `lucide-static` icons (copied into `src/assets/icons/`)
- Plain CSS (`src/styles/`), vanilla JS (`src/scripts/ui.js`)
- **Forbidden:** React, Tailwind, shadcn, Radix, MDX, content collections, path aliases, custom vite config, dynamic routes, SSR.

## Commands (use Node 24)
```sh
export PATH="$HOME/.nvm/versions/node/v24.16.0/bin:$PATH"
export PATH="$HOME/.nvm/versions/node/v24.16.0/bin:$PATH" && npm install
export PATH="$HOME/.nvm/versions/node/v24.16.0/bin:$PATH" && npm run dev        # astro dev (background recommended: astro dev --background)
export PATH="$HOME/.nvm/versions/node/v24.16.0/bin:$PATH" && npm run build     # astro build
export PATH="$HOME/.nvm/versions/node/v24.16.0/bin:$PATH" && npm run check     # astro build + scripts/check.mjs
export PATH="$HOME/.nvm/versions/node/v24.16.0/bin:$PATH" && npm run preview
```

## Folder map
```
src/
  pages/          index.astro, merchants.astro, affiliates.astro, tools.astro,
                  fraud-prevention.astro, automatization.astro, payouts.astro,
                  lead-generation.astro, insurance.astro, finance.astro,
                  home-services.astro, real-estate.astro, travel.astro, rehab.astro,
                  about.astro, contact.astro, careers.astro, blog.astro,
                  terms.astro, policy.astro, help.astro, support.astro, 404.astro
  layouts/        BaseLayout.astro
  components/     Header, Footer, TrustBadges, ChatWidget, PageHero, ImageSlot, Icon,
                  FeatureList, FeatureCard, StatCard, StepCard, CtaSection, FaqList,
                  ContactForm, NewsletterForm, IndustryPage, Breadcrumbs, Section
  styles/         tokens.css (all raw hex lives here only), base.css, components.css
  scripts/        ui.js
  data/           site.ts, nav.ts, industries.ts, blog.ts
public/           robots.txt, favicon.svg, sitemap (generated)
scripts/          copy-icons.mjs, check.mjs, contrast-pairs.json
docs/             PLAN.md, PROGRESS.md
```

## Routes (22 + 404)
`/`, `/merchants`, `/affiliates`, `/tools`, `/fraud-prevention`, `/automatization`,
`/payouts`, `/lead-generation`, `/insurance`, `/finance`, `/home-services`,
`/real-estate`, `/travel`, `/rehab`, `/about`, `/contact`, `/careers`, `/blog`,
`/terms`, `/policy`, `/help`, `/support`, plus `/404`.

## Images
All images use the `ImageSlot` component with built-in SVG illustrations. No external or stock images are shipped. Each illustration is rendered from HTML, CSS and inline SVG using design tokens. The team can drop real photos into `public/images/` later and set `src` in the data files.

To add real images:
1. Drop the file into `public/images/` (e.g. `public/images/insurance-hero.jpg`).
2. In the data file or page, set `src="/images/insurance-hero.jpg"` on the `ImageSlot` and update the `label`.
3. Recommended aspect ratios are in each `ImageSlot` label (e.g. 440x440, 560x320, 600x300).

## CMS: blog posts
`src/pages/blog.astro` renders 3 cards from `src/data/blog.ts`. Posts do **not** link anywhere yet (no post pages exist). When the CMS team adds real posts:
1. Add entries to `src/data/blog.ts` (`category`, `title`, `excerpt`, optional `image` path under `public/images/`, optional `href`).
2. A card only renders as a link when `href` is set; otherwise it stays a non-linking card.

## Placeholders to replace before launch (`grep REPLACE`)
`src/data/site.ts` contains `/* REPLACE */` markers:
- `address` — real office address
- `phone` / `phoneHref` — real phone number
- `badges` — do NOT publish awards you have not earned (replace with real third-party awards/rating)
- `team` — real leadership names/roles/bios
- `socials` — real Facebook/Instagram/Twitter URLs (currently `#`)

## Claims to verify before launch (`grep VERIFY`)
Every unverifiable claim carries a `// VERIFY` comment. Run `grep -rn "VERIFY" src/` to list them, including:
- Industry stats (calls delivered, close rates, partner counts, revenue per call)
- Affiliate payout ranges (e.g. "$50-$150+ per qualified call")
- "3x better than digital leads" (home page)
- "LegitScript certified / HIPAA-aware" (rehab)
- Testimonials on `/about` (replace with real, attributable quotes)
- Founding/growth claims on `/about`
- Badge sources and ratings on every page

## Verification
`npm run check` builds the site and runs `scripts/check.mjs`, which asserts:
- all 22 routes + 404 exist and no extra routes
- no forbidden strings (the legacy brand name and its lowercase form, plus two blocked location tokens)
- unique title, meta description, canonical, exactly one `<h1>` per page
- all internal links resolve
- no raw hex colours outside `src/styles/tokens.css` and icons
- no forbidden dependencies, aliases, `.tsx`/`.mdx`, vite config
- WCAG AA contrast for every text/button state
- button state visibility (hover/focus/active) and dark-section guard

## CMS (Content Management)

The site uses Decap CMS (git-based) for managing all content without a backend.

### Access
- Admin UI: `http://localhost:4321/admin/` (when dev server is running)
- Entry point: `admin/index.html`
- Config: `admin/config.yml`

### Collections
| Collection | Purpose | Storage |
|---|---|---|
| **Blog Posts** | Blog cards (category, title, excerpt, image, link) | `src/data/cms/blog/*.json` |
| **Site Pages** | Page title, path, description, hero content | `src/data/cms/pages/*.json` |
| **Site Settings** | Brand name, domain, emails, socials, badges | `src/data/cms/site.json` |
| **Team Members** | Name, role, bio, initials | `src/data/cms/team/*.json` |
| **Job Openings** | Title, location | `src/data/cms/jobs/*.json` |
| **Industries** | Full industry page content (hero, verticals, stats, FAQ, affiliates) | `src/data/cms/industries.json` |

### Images
- Upload folder: `public/uploads/`
- Images uploaded via the CMS media library are stored here and referenced in JSON data files.
- Set `src` on any `ImageSlot` to `/uploads/filename.jpg` to use a real image instead of the built-in illustration.

### How It Works
1. Decap CMS commits changes directly to the git repo as JSON files.
2. `src/data/cms-loader.ts` imports those JSON files at build time.
3. Existing `.ts` data files (`site.ts`, `blog.ts`, `industries.ts`) use CMS data with inline fallback.
4. `npm run build` generates the static site with the latest CMS content.

### Local Development
For local development without a git gateway, the CMS falls back to inline data in the JSON files. Commit changes to update content.
