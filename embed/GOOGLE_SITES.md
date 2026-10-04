# Embedding iX Lab in Google Sites

Two ways. Option B never scrolls inside a block.

---

## Why block height matters

Google Sites sizes an embed by **aspect ratio**, not pixels. Narrow the screen and the block
gets shorter while stacked content gets taller. A block holding a whole section ends up several
times too short on a phone. A block holding a single card does not, because a card is about the
same width in a 3-across desktop row as it is on a phone.

---

## Option A — five section blocks

Insert → Embed → Embed code, paste, Insert, then drag the block to the listed height.
These scroll internally on a phone. Never add `scrolling="no"`.

**Hero** — 640px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/hero.html" style="width:100%;height:640px;border:0;display:block" loading="lazy" title="iX Lab — Hero"></iframe>
```

**About, mission, how we work, team** — 1800px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/about.html" style="width:100%;height:1800px;border:0;display:block" loading="lazy" title="iX Lab — About, mission, how we work, team"></iframe>
```

**Focus areas** — 1040px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/focus.html" style="width:100%;height:1040px;border:0;display:block" loading="lazy" title="iX Lab — Focus areas"></iframe>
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

## Option B — 20 card blocks (no scrolling on any device)

1. **Section headings go in Google Sites, not in an embed.** Insert → Text box, style it as a
   Heading. Native text is responsive, and these headings are what your header anchors point to.
2. **Place the blocks three or four across.** That keeps each near 430px wide, close to a phone
   screen. At one or two across the phone box collapses and the fix stops working.
3. **Use the heights below.** Cards in a row share a height.

### Mission — 1 block, full width is fine

Height: **330px** each.

Mission

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/mission.html" style="width:100%;height:330px;border:0;display:block" loading="lazy" title="iX Lab — Mission"></iframe>
```

### How we work — 4 blocks

Height: **180px** each.

Explore

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/step-1.html" style="width:100%;height:180px;border:0;display:block" loading="lazy" title="iX Lab — Explore"></iframe>
```

Build

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/step-2.html" style="width:100%;height:180px;border:0;display:block" loading="lazy" title="iX Lab — Build"></iframe>
```

Curriculum

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/step-3.html" style="width:100%;height:180px;border:0;display:block" loading="lazy" title="iX Lab — Curriculum"></iframe>
```

Transform

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/step-4.html" style="width:100%;height:180px;border:0;display:block" loading="lazy" title="iX Lab — Transform"></iframe>
```

### Team — 4 blocks

Height: **470px** each.

Core team

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/team-1.html" style="width:100%;height:470px;border:0;display:block" loading="lazy" title="iX Lab — Core team"></iframe>
```

Lab assistants

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/team-2.html" style="width:100%;height:470px;border:0;display:block" loading="lazy" title="iX Lab — Lab assistants"></iframe>
```

Faculty

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/team-3.html" style="width:100%;height:470px;border:0;display:block" loading="lazy" title="iX Lab — Faculty"></iframe>
```

Volunteers and alumni

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/team-4.html" style="width:100%;height:470px;border:0;display:block" loading="lazy" title="iX Lab — Volunteers and alumni"></iframe>
```

### Focus areas — 4 blocks

Height: **380px** each.

Digital Human

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/focus-1.html" style="width:100%;height:380px;border:0;display:block" loading="lazy" title="iX Lab — Digital Human"></iframe>
```

Synergistic Agentic AI

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/focus-2.html" style="width:100%;height:380px;border:0;display:block" loading="lazy" title="iX Lab — Synergistic Agentic AI"></iframe>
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

### Contact — 1 block

Height: **420px** each.

Contact

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/contact-card.html" style="width:100%;height:420px;border:0;display:block" loading="lazy" title="iX Lab — Contact"></iframe>
```

---

## Notes

- Heights carry a cushion so a block still fits at phone width. If one shows a scrollbar, drag it taller.
- `embed/card/card.css` styles the card blocks only. `styles.css` is shared with the full site.
