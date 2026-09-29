# iXLab — CMU Qatar

Static rebuild of https://ixlab-cmuq.base44.app with the performance problems removed.

## Run
Open `index.html` directly, or serve the folder:

    python3 -m http.server 8000

## What was fixed vs. the original
- **Particle canvas**: 40–90 particles instead of 120, squared-distance checks (no sqrt in the hot loop), pauses when the hero scrolls out of view or the tab is hidden, DPR capped at 1.5.
- **Custom cursor**: no permanent requestAnimationFrame loop; it only animates while the ring is catching up, uses `transform` instead of `top/left`, and no React re-renders on every hover.
- **Blur glows**: six `filter: blur(200–250px)` elements replaced with radial gradients (the blur filters were repainted on every scroll).
- **Images**: 7.8 MB of 1024px PNGs → 0.9 MB of 900px JPEGs, lazy-loaded.
- **No framework**: 500 KB React/Framer Motion bundle replaced with ~10 KB of vanilla JS and CSS transitions.
- Honors `prefers-reduced-motion`.

## Files
- `index.html` — all content (single page, anchor navigation)
- `styles.css` — styling
- `main.js` — nav, mobile menu, scroll reveal, cursor, particles
- `images/` — project images + favicon

## Structure

- `index.html` — the one-page site
- `projects/*.html` — a detail page per project, linked from each card
- `styles.css`, `main.js` — shared
- `embed/` — Google Sites builds (see `embed/GOOGLE_SITES.md`)
- `sitemap.xml`, `robots.txt`

## Practices applied

- **Accessibility** — skip link, one `h1` per page, landmarks, visible focus rings,
  `aria-pressed` on the filters, a live region announcing filter results, and body text
  contrast raised to meet WCAG AA (the old grey was 3.5:1 against white, below the 4.5:1 minimum).
- **Progressive enhancement** — the project filter bar ships hidden and is revealed by
  JavaScript, so every project stays visible when scripts do not run.
- **SEO** — canonical URLs, Open Graph and Twitter cards with a generated 1200x630 cover,
  JSON-LD for the organisation, the project list, and each project, plus a sitemap.
- **Performance** — no blocking scripts, explicit image dimensions to avoid layout shift,
  lazy loading below the fold, `fetchpriority` on hero art, and no CSS blur filters.

## Google Sites

Three ways to publish it, in `embed/GOOGLE_SITES.md`:

1. One embed of the whole site. Embed mode turns on automatically inside an iframe.
2. Six section blocks. Simple, but each scrolls internally on a phone.
3. Twenty-two card blocks. No internal scrolling on any device.
