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

- `index.html` — masthead, domains, project index, how we work, people, contact
- `projects/*.html` — a page per project
- `styles.css` (~13KB), `main.js` (~0.5KB)
- `embed/` — Google Sites builds, see `embed/GOOGLE_SITES.md`
- `sitemap.xml`, `robots.txt`

## Design notes

The page is an index, not a landing page. Structure comes from type scale and space.
Rules appear only where they separate list rows. Removed along the way: the particle
canvas, custom cursor, scroll-reveal animations, gradient borders, glow layers, the
grid overlay, pill tags, bordered stat tiles and every card wrapper. The markup went
from roughly a hundred divs to fourteen.

Projects are a numbered index with square duotone thumbnails rather than a card grid,
which is how research labs actually present work. Domains list the projects that belong
to them, so the "intelligence graph" headline is literally true.
