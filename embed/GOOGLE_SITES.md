# Embedding iX Lab in Google Sites

Two ways. Option B never scrolls inside a block.

---

## Why block height matters

Google Sites sizes an embed by **aspect ratio**, not pixels. Narrow the screen and the block
gets shorter while stacked content gets taller. A block holding a whole section is several
times too short on a phone. A block holding a single item is not, because an item is about
the same width in a 3-across desktop row as it is on a phone.

---

## Option A — six section blocks

Insert → Embed → Embed code, paste, then drag the block to about the listed height.
On a phone each block scrolls internally. Never add `scrolling="no"`.

**Masthead** — 720px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/masthead.html" style="width:100%;height:720px;border:0;display:block" loading="lazy" title="iX Lab — Masthead"></iframe>
```

**Domains** — 1470px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/focus.html" style="width:100%;height:1470px;border:0;display:block" loading="lazy" title="iX Lab — Domains"></iframe>
```

**Projects** — 1860px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/projects.html" style="width:100%;height:1860px;border:0;display:block" loading="lazy" title="iX Lab — Projects"></iframe>
```

**How we work** — 770px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/work.html" style="width:100%;height:770px;border:0;display:block" loading="lazy" title="iX Lab — How we work"></iframe>
```

**People** — 680px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/about.html" style="width:100%;height:680px;border:0;display:block" loading="lazy" title="iX Lab — People"></iframe>
```

**Contact** — 540px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/contact.html" style="width:100%;height:540px;border:0;display:block" loading="lazy" title="iX Lab — Contact"></iframe>
```

---

## Option B — 17 item blocks (no scrolling on any device)

1. **Put section headings in Google Sites, not in an embed.** Insert → Text box, style it
   as a Heading. Native text is responsive, and these headings are what your header anchor
   links point to.
2. **Place the blocks three or four across.** That keeps each near 430px wide, close to a
   phone screen, which is what keeps the height honest. Avoid one or two across.
3. **Set each block to the height below.** Items in a row share a height.

### Suggested headings

| Above these blocks | Heading |
|---|---|
| Domain blocks | Emerging technologies at the frontier |
| Project blocks | Project intelligence graph |
| How-we-work blocks | How we work |
| Team blocks | A living laboratory of interaction |
| Contact block | Contact |

### Domains — 4 blocks

Height: **310px** each.

Digital Human

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/focus-1.html" style="width:100%;height:310px;border:0;display:block" loading="lazy" title="iX Lab — Digital Human"></iframe>
```

Synergistic Intelligence

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/focus-2.html" style="width:100%;height:310px;border:0;display:block" loading="lazy" title="iX Lab — Synergistic Intelligence"></iframe>
```

Robo Ventures

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/focus-3.html" style="width:100%;height:310px;border:0;display:block" loading="lazy" title="iX Lab — Robo Ventures"></iframe>
```

Immersive Intelligence

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/focus-4.html" style="width:100%;height:310px;border:0;display:block" loading="lazy" title="iX Lab — Immersive Intelligence"></iframe>
```

### Projects — 6 blocks, three across

Height: **690px** each.

Digital Ambassadors

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/project-1.html" style="width:100%;height:690px;border:0;display:block" loading="lazy" title="iX Lab — Digital Ambassadors"></iframe>
```

iX Consulting Platform

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/project-2.html" style="width:100%;height:690px;border:0;display:block" loading="lazy" title="iX Lab — iX Consulting Platform"></iframe>
```

Apex Search Unit

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/project-3.html" style="width:100%;height:690px;border:0;display:block" loading="lazy" title="iX Lab — Apex Search Unit"></iframe>
```

Neural Play

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/project-4.html" style="width:100%;height:690px;border:0;display:block" loading="lazy" title="iX Lab — Neural Play"></iframe>
```

BB2 Spatial Intelligence

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/project-5.html" style="width:100%;height:690px;border:0;display:block" loading="lazy" title="iX Lab — BB2 Spatial Intelligence"></iframe>
```

Immersive Spatial Art

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/project-6.html" style="width:100%;height:690px;border:0;display:block" loading="lazy" title="iX Lab — Immersive Spatial Art"></iframe>
```

### How we work — 4 blocks

Height: **245px** each.

Explore

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/work-1.html" style="width:100%;height:245px;border:0;display:block" loading="lazy" title="iX Lab — Explore"></iframe>
```

Build

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/work-2.html" style="width:100%;height:245px;border:0;display:block" loading="lazy" title="iX Lab — Build"></iframe>
```

Collaborate

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/work-3.html" style="width:100%;height:245px;border:0;display:block" loading="lazy" title="iX Lab — Collaborate"></iframe>
```

Transform

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/work-4.html" style="width:100%;height:245px;border:0;display:block" loading="lazy" title="iX Lab — Transform"></iframe>
```

### People — 2 blocks

Height: **450px** each.

Core team

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/team-core.html" style="width:100%;height:450px;border:0;display:block" loading="lazy" title="iX Lab — Core team"></iframe>
```

Lab assistants

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/team-assistants.html" style="width:100%;height:450px;border:0;display:block" loading="lazy" title="iX Lab — Lab assistants"></iframe>
```

### Contact — 1 block

Height: **260px** each.

Contact

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/contact-card.html" style="width:100%;height:260px;border:0;display:block" loading="lazy" title="iX Lab — Contact"></iframe>
```

---

## Notes

- Heights carry a cushion so a block still fits at phone width. If one shows a scrollbar, drag it taller.
- Project links open the full site in the top window, since separate iframes cannot scroll each other.
- `embed/card/card.css` styles the item blocks only. `styles.css` is shared with the full site.
