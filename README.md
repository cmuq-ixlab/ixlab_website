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
- `styles.css`, `main.js` — shared
- `embed/` — Google Sites builds (see `embed/GOOGLE_SITES.md`)
- `sitemap.xml`, `robots.txt`


## Google Sites

Three ways to publish it, in `embed/GOOGLE_SITES.md`:

1. One embed of the whole site. Embed mode turns on automatically inside an iframe.
2. Six section blocks. Simple, but each scrolls internally on a phone.
3. Twenty-two card blocks. No internal scrolling on any device.

## Mobile

Audited at 320, 360, 390 and 430px, on the page and every embed, with no
horizontal overflow at any width. Large displays scale up from 1500px.

- Hero figures sit three across rather than stacking into three tall tiles.
- Name lists (assistants, faculty, alumni) drop to one column below 560px, so
  no name breaks mid-word.
- Project spec tables are shown on phones. They used to be hidden, which meant
  mobile visitors saw less than desktop ones.
- Hover-only effects are switched off under `hover: none`, so a card does not
  stay stuck in its hover state after a tap.
- Tap targets padded to a comfortable size, and the iOS tap highlight is tinted
  to the brand red instead of the default blue block.
