# Three Sixty Nine — Implementation Plan

## Site
- Name: Three Sixty Nine
- Domain: threesixtynine.co.uk
- Stack: Astro (static, directory format), @astrojs/sitemap, @fontsource-variable (bricolage-grotesque, dm-sans), lucide-static icons, plain CSS, vanilla JS. No React/Tailwind/shadcn/MDX/content-collections/aliases/vite config/dynamic routes.

## Route table (22 routes + 404)
| Route | File | Purpose |
|-------|------|---------|
| / | src/pages/index.astro | Home |
| /merchants | src/pages/merchants.astro | For Advertisers |
| /affiliates | src/pages/affiliates.astro | For Affiliates |
| /tools | src/pages/tools.astro | Marketing Tools |
| /fraud-prevention | src/pages/fraud-prevention.astro | Fraud Prevention |
| /automatization | src/pages/automatization.astro | Automatization |
| /payouts | src/pages/payouts.astro | Payouts |
| /lead-generation | src/pages/lead-generation.astro | Lead Generation |
| /insurance | src/pages/insurance.astro | Industry: Insurance |
| /finance | src/pages/finance.astro | Industry: Finance |
| /home-services | src/pages/home-services.astro | Industry: Home Services |
| /real-estate | src/pages/real-estate.astro | Industry: Real Estate |
| /travel | src/pages/travel.astro | Industry: Travel |
| /rehab | src/pages/rehab.astro | Industry: Rehab |
| /about | src/pages/about.astro | About Us |
| /contact | src/pages/contact.astro | Contact Us |
| /careers | src/pages/careers.astro | Careers |
| /blog | src/pages/blog.astro | Blog listing (3 cards) |
| /terms | src/pages/terms.astro | Terms & Conditions |
| /policy | src/pages/policy.astro | Privacy Policy |
| /help | src/pages/help.astro | Help Center |
| /support | src/pages/support.astro | Contact Support |
| 404 | src/pages/404.astro | Page Not Found |

## Components (src/components/*.astro)
Header, Footer, TrustBadges, ChatWidget, PageHero, ImageSlot, Icon, FeatureList, FeatureCard, StatCard, StepCard, CtaSection, FaqList, ContactForm, NewsletterForm, IndustryPage, Breadcrumbs, Section

## Layouts
BaseLayout (imports global CSS, Header, Footer, TrustBadges, ChatWidget, ui.js)

## Styles
src/styles/tokens.css, src/styles/base.css, src/styles/components.css

## Data files (src/data/*.ts, named exports)
site.ts, nav.ts, industries.ts, blog.ts

## Scripts
src/scripts/ui.js, scripts/copy-icons.mjs, scripts/check.mjs, scripts/contrast-pairs.json
