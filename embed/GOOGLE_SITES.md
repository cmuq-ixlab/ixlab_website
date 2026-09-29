# Embedding iX Lab in Google Sites

Two ways. Option B never scrolls inside a block.

---

## Why block height matters

Google Sites sizes an embed by **aspect ratio**, not pixels. Narrow the screen and the block
gets shorter while stacked content gets taller. A block holding a whole section is several
times too short on a phone. A block holding a single card is not, because a card is about the
same width in a 3-across desktop row as it is on a phone.

---

## Option A — six section blocks

Insert → Embed → Embed code, paste, Insert, then drag the block to the listed height.
These scroll internally on a phone. Never add `scrolling="no"`.

**Hero** — 770px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/hero.html" style="width:100%;height:770px;border:0;display:block" loading="lazy" title="iX Lab — Hero"></iframe>
```

**About / Team** — 1040px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/about.html" style="width:100%;height:1040px;border:0;display:block" loading="lazy" title="iX Lab — About / Team"></iframe>
```

**Focus Areas** — 1040px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/focus.html" style="width:100%;height:1040px;border:0;display:block" loading="lazy" title="iX Lab — Focus Areas"></iframe>
```

**Students in Action** — 1470px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/students.html" style="width:100%;height:1470px;border:0;display:block" loading="lazy" title="iX Lab — Students in Action"></iframe>
```

**Projects** — 2170px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/projects.html" style="width:100%;height:2170px;border:0;display:block" loading="lazy" title="iX Lab — Projects"></iframe>
```

**Contact** — 640px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/contact.html" style="width:100%;height:640px;border:0;display:block" loading="lazy" title="iX Lab — Contact"></iframe>
```

---

## Option B — 22 card blocks (no scrolling on any device)

1. **Section headings go in Google Sites, not in an embed.** Insert → Text box, style it as a
   Heading. Native text is responsive, and these headings are what your header anchors point to.
2. **Place the blocks three or four across.** That keeps each near 430px wide, close to a phone
   screen. At one or two across the phone box collapses and the fix stops working.
3. **Use the heights below.** Cards in a row share a height.

### Focus areas — 4 blocks

Height: **380px** each.

Digital Human

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/focus-1.html" style="width:100%;height:380px;border:0;display:block" loading="lazy" title="iX Lab — Digital Human"></iframe>
```

Synergistic Intelligence

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/focus-2.html" style="width:100%;height:380px;border:0;display:block" loading="lazy" title="iX Lab — Synergistic Intelligence"></iframe>
```

Robo Ventures

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/focus-3.html" style="width:100%;height:380px;border:0;display:block" loading="lazy" title="iX Lab — Robo Ventures"></iframe>
```

Immersive Intelligence

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/focus-4.html" style="width:100%;height:380px;border:0;display:block" loading="lazy" title="iX Lab — Immersive Intelligence"></iframe>
```

### Projects — 6 blocks, three across

Height: **920px** each.

Digital Ambassadors

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/project-1.html" style="width:100%;height:920px;border:0;display:block" loading="lazy" title="iX Lab — Digital Ambassadors"></iframe>
```

iX Consulting Platform

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/project-2.html" style="width:100%;height:920px;border:0;display:block" loading="lazy" title="iX Lab — iX Consulting Platform"></iframe>
```

Apex Search Unit

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/project-3.html" style="width:100%;height:920px;border:0;display:block" loading="lazy" title="iX Lab — Apex Search Unit"></iframe>
```

Neural Play

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/project-4.html" style="width:100%;height:920px;border:0;display:block" loading="lazy" title="iX Lab — Neural Play"></iframe>
```

BB2 Spatial Intelligence

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/project-5.html" style="width:100%;height:920px;border:0;display:block" loading="lazy" title="iX Lab — BB2 Spatial Intelligence"></iframe>
```

Immersive Spatial Art

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/project-6.html" style="width:100%;height:920px;border:0;display:block" loading="lazy" title="iX Lab — Immersive Spatial Art"></iframe>
```

### Students in action — 4 blocks

Height: **330px** each.

Explore

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/student-1.html" style="width:100%;height:330px;border:0;display:block" loading="lazy" title="iX Lab — Explore"></iframe>
```

Build

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/student-2.html" style="width:100%;height:330px;border:0;display:block" loading="lazy" title="iX Lab — Build"></iframe>
```

Collaborate

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/student-3.html" style="width:100%;height:330px;border:0;display:block" loading="lazy" title="iX Lab — Collaborate"></iframe>
```

Transform

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/student-4.html" style="width:100%;height:330px;border:0;display:block" loading="lazy" title="iX Lab — Transform"></iframe>
```

### How we work — 4 blocks

Height: **155px** each.

Explore

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/step-1.html" style="width:100%;height:155px;border:0;display:block" loading="lazy" title="iX Lab — Explore"></iframe>
```

Build

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/step-2.html" style="width:100%;height:155px;border:0;display:block" loading="lazy" title="iX Lab — Build"></iframe>
```

Collaborate

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/step-3.html" style="width:100%;height:155px;border:0;display:block" loading="lazy" title="iX Lab — Collaborate"></iframe>
```

Transform

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/step-4.html" style="width:100%;height:155px;border:0;display:block" loading="lazy" title="iX Lab — Transform"></iframe>
```

### Team — 2 blocks

Height: **430px** each.

Core team

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/team-core.html" style="width:100%;height:430px;border:0;display:block" loading="lazy" title="iX Lab — Core team"></iframe>
```

Lab assistants

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/team-assistants.html" style="width:100%;height:430px;border:0;display:block" loading="lazy" title="iX Lab — Lab assistants"></iframe>
```

### Mission — 1 block

Height: **240px** each.

Mission

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/mission.html" style="width:100%;height:240px;border:0;display:block" loading="lazy" title="iX Lab — Mission"></iframe>
```

### Contact — 1 block

Height: **460px** each.

Contact

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/contact-card.html" style="width:100%;height:460px;border:0;display:block" loading="lazy" title="iX Lab — Contact"></iframe>
```

---

## Notes

- Heights carry a cushion so a block still fits at phone width. If one shows a scrollbar, drag it taller.
- `embed/card/card.css` styles the card blocks only. `styles.css` is shared with the full site.
