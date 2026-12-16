---
name: marketing-seo
description: Typography and SEO rules for Tellvira marketing pages (home, pricing, solutions, legal). Not for the dashboard.
---
## Typography
- Exactly one h1 per page, then h2/h3 in logical order, no skipped levels.
- h1 48/56px desktop and 30/38px mobile; h2 32/40px and 26/34px; h3 22/30px.
- Body 16-18px, line-height 1.6, paragraph width max ~65-70 characters. Labels and buttons 14-15px; 12px only for badges.
- Text contrast at least 4.5:1 in light and dark mode; tap targets at least 44px.
- Fonts via next/font with display swap, at most 2 families, no text inside images.
## Layout
- Section padding 96px desktop and 64px mobile; container max 1200px, side padding 32px desktop and 20px mobile; card gap 24px; 8px grid.
## SEO and performance
- Every page has a unique title, meta description, canonical and OG tags via the shared metadata helper.
- Keep JSON-LD (Organization, FAQPage, Product/Offer) and static marketing routes.
- Descriptive link text, alt text on images, next/image with width/height (no layout shift).
- Dashboard and auth pages stay noindex. Avoid heavy client JS on marketing pages.
