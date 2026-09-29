# Embedding iXLab in Google Sites

Two ways to do it. Option B is the one that never scrolls inside a block.

---

## Why block height matters

Google Sites sizes an embed by **aspect ratio**, not pixels. Narrow the screen and the
block gets shorter, while stacked content gets taller. A block holding a whole section
is four to six times too short on a phone. A block holding a single card is not, because
a card is about the same width in a 3-across desktop row as it is on a phone.

---

## Option A — six section blocks (quick, scrolls on mobile)

Insert → Embed → Embed code, paste, then drag the block to about the listed height.
On a phone each block scrolls internally. Do not add `scrolling="no"`, or the overflow
becomes unreachable.

**Hero** — 690px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/hero.html" style="width:100%;height:690px;border:0;display:block" loading="lazy" title="iXLab — Hero"></iframe>
```

**About / Team** — 1040px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/about.html" style="width:100%;height:1040px;border:0;display:block" loading="lazy" title="iXLab — About / Team"></iframe>
```

**Focus Areas** — 1020px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/focus.html" style="width:100%;height:1020px;border:0;display:block" loading="lazy" title="iXLab — Focus Areas"></iframe>
```

**Students in Action** — 1200px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/students.html" style="width:100%;height:1200px;border:0;display:block" loading="lazy" title="iXLab — Students in Action"></iframe>
```

**Projects** — 2320px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/projects.html" style="width:100%;height:2320px;border:0;display:block" loading="lazy" title="iXLab — Projects"></iframe>
```

**Contact** — 630px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/contact.html" style="width:100%;height:630px;border:0;display:block" loading="lazy" title="iXLab — Contact"></iframe>
```

---

## Option B — 22 card blocks (no scrolling on any device)

### How to lay it out

1. **Section headings go in Google Sites, not in an embed.** Insert → Text box, set the
   style to Heading, and type the heading. Native text is already responsive, and these
   headings are what your header anchor links point to.
2. **Place the card blocks three across.** Insert the first one, then drag the next
   alongside it. Three across keeps each block near 430px wide, close to a phone screen,
   which is what keeps the height honest. Four across is fine too. Avoid one or two across.
3. **Set each block to the height listed below.** Cards in the same row share a height.
4. Google Sites stacks the row vertically on a phone, one card per screen width.

### Suggested headings

| Above these blocks | Heading text |
|---|---|
| Team cards | Who we are |
| How we work cards | How we work |
| Focus cards | Technology domains |
| Student cards | Students in action |
| Project cards | Projects |
| Contact card | Contact |

### Team — 2 blocks, place side by side

Height: **440px** each.

Core team

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/team-core.html" style="width:100%;height:440px;border:0;display:block" loading="lazy" title="iXLab — Core team"></iframe>
```

Lab assistants

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/team-assistants.html" style="width:100%;height:440px;border:0;display:block" loading="lazy" title="iXLab — Lab assistants"></iframe>
```

### How we work — 4 blocks, place four across

Height: **160px** each.

Explore

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/step-1.html" style="width:100%;height:160px;border:0;display:block" loading="lazy" title="iXLab — Explore"></iframe>
```

Build

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/step-2.html" style="width:100%;height:160px;border:0;display:block" loading="lazy" title="iXLab — Build"></iframe>
```

Collaborate

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/step-3.html" style="width:100%;height:160px;border:0;display:block" loading="lazy" title="iXLab — Collaborate"></iframe>
```

Transform

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/step-4.html" style="width:100%;height:160px;border:0;display:block" loading="lazy" title="iXLab — Transform"></iframe>
```

### Technology domains — 4 blocks, two rows of two or four across

Height: **320px** each.

Digital Human

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/focus-1.html" style="width:100%;height:320px;border:0;display:block" loading="lazy" title="iXLab — Digital Human"></iframe>
```

Synergistic Intelligence

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/focus-2.html" style="width:100%;height:320px;border:0;display:block" loading="lazy" title="iXLab — Synergistic Intelligence"></iframe>
```

Robo Ventures

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/focus-3.html" style="width:100%;height:320px;border:0;display:block" loading="lazy" title="iXLab — Robo Ventures"></iframe>
```

Immersive Intelligence

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/focus-4.html" style="width:100%;height:320px;border:0;display:block" loading="lazy" title="iXLab — Immersive Intelligence"></iframe>
```

### Students in action — 4 blocks

Height: **230px** each.

Explore

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/student-1.html" style="width:100%;height:230px;border:0;display:block" loading="lazy" title="iXLab — Explore"></iframe>
```

Build

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/student-2.html" style="width:100%;height:230px;border:0;display:block" loading="lazy" title="iXLab — Build"></iframe>
```

Collaborate

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/student-3.html" style="width:100%;height:230px;border:0;display:block" loading="lazy" title="iXLab — Collaborate"></iframe>
```

Transform

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/student-4.html" style="width:100%;height:230px;border:0;display:block" loading="lazy" title="iXLab — Transform"></iframe>
```

### Projects — 6 blocks, three across, two rows

Height: **950px** each.

Digital Ambassadors

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/project-1.html" style="width:100%;height:950px;border:0;display:block" loading="lazy" title="iXLab — Digital Ambassadors"></iframe>
```

iX Consulting Platform

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/project-2.html" style="width:100%;height:950px;border:0;display:block" loading="lazy" title="iXLab — iX Consulting Platform"></iframe>
```

Apex Search Unit

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/project-3.html" style="width:100%;height:950px;border:0;display:block" loading="lazy" title="iXLab — Apex Search Unit"></iframe>
```

Neural Play

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/project-4.html" style="width:100%;height:950px;border:0;display:block" loading="lazy" title="iXLab — Neural Play"></iframe>
```

BB2 Spatial Intelligence

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/project-5.html" style="width:100%;height:950px;border:0;display:block" loading="lazy" title="iXLab — BB2 Spatial Intelligence"></iframe>
```

Immersive Spatial Art

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/project-6.html" style="width:100%;height:950px;border:0;display:block" loading="lazy" title="iXLab — Immersive Spatial Art"></iframe>
```

### Mission — 1 block, full width is fine here (it is short)

Height: **250px** each.

Mission

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/mission.html" style="width:100%;height:250px;border:0;display:block" loading="lazy" title="iXLab — Mission"></iframe>
```

### Contact — 1 block

Height: **470px** each.

Contact

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/contact-card.html" style="width:100%;height:470px;border:0;display:block" loading="lazy" title="iXLab — Contact"></iframe>
```

---

## Notes

- Heights include a cushion so the block still fits at phone width. If a block shows a
  scrollbar, drag it slightly taller.
- The hero is best done natively: a Google Sites text box for the heading and paragraph,
  plus `images/logo-mark-red.png` as an ordinary image. That avoids an embed entirely.
- `embed/card/card.css` controls the card blocks only. `styles.css` is shared with the
  full site at https://alemzhan-a.github.io/ixlab_website/
