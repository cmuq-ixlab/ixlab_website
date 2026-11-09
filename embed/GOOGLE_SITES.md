# iX Lab in Google Sites — blocks that never scroll on a phone

Google Sites sizes an embed by **aspect ratio**, not pixels. Narrow the screen and the
block gets shorter while stacked content gets taller, so a block holding a whole section
is several times too short on a phone. A block holding a single card is not: a card is
about the same width in a 3-across desktop row as it is on a phone, so its height barely
moves and the fixed ratio still fits.

## Rules that make this work

1. **Section headings go in Google Sites, not in an embed.** Insert → Text box, style it
   as a Heading. Native text is responsive and these headings carry your nav anchors.
2. **Place blocks three or four across, never one or two.** At two across each block is
   ~650px wide, the ratio halves, and the phone box collapses. That is what brings the
   scrolling back.
3. **Use the heights below.** They are measured content heights with a 5% cushion.
4. **Never add `scrolling="no"`.** If a block is ever short, you want a scrollbar as a
   warning rather than silently cut content.

5. **A single card still needs a one-third column.** Mission and Contact are one card
   each. Drag the block's side handle so it fills about a third of the row and leave the
   rest of the row empty, or put a Sites text box beside it. Stretched full width the
   ratio collapses and the card scrolls on a phone.

If two blocks sit side by side and you want them level, set both to the taller value.

---

## Technology domains — place 4 across

**Digital Human** — 350px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/focus-1.html" style="width:100%;height:350px;border:0;display:block" loading="lazy" title="iX Lab — Digital Human"></iframe>
```

**Synergistic Agentic AI** — 440px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/focus-2.html" style="width:100%;height:440px;border:0;display:block" loading="lazy" title="iX Lab — Synergistic Agentic AI"></iframe>
```

**Robo Ventures** — 320px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/focus-3.html" style="width:100%;height:320px;border:0;display:block" loading="lazy" title="iX Lab — Robo Ventures"></iframe>
```

**Immersive Intelligence** — 360px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/focus-4.html" style="width:100%;height:360px;border:0;display:block" loading="lazy" title="iX Lab — Immersive Intelligence"></iframe>
```

---

## Projects — place 3 across

**Digital Ambassadors** — 900px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/project-1.html" style="width:100%;height:900px;border:0;display:block" loading="lazy" title="iX Lab — Digital Ambassadors"></iframe>
```

**iX Consulting Platform** — 950px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/project-2.html" style="width:100%;height:950px;border:0;display:block" loading="lazy" title="iX Lab — iX Consulting Platform"></iframe>
```

**Apex Search Unit** — 900px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/project-3.html" style="width:100%;height:900px;border:0;display:block" loading="lazy" title="iX Lab — Apex Search Unit"></iframe>
```

**Neural Play** — 930px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/project-4.html" style="width:100%;height:930px;border:0;display:block" loading="lazy" title="iX Lab — Neural Play"></iframe>
```

**BB2 Spatial Intelligence** — 930px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/project-5.html" style="width:100%;height:930px;border:0;display:block" loading="lazy" title="iX Lab — BB2 Spatial Intelligence"></iframe>
```

**Immersive Spatial Art** — 950px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/project-6.html" style="width:100%;height:950px;border:0;display:block" loading="lazy" title="iX Lab — Immersive Spatial Art"></iframe>
```

---

## How we work — place 4 across

**Explore** — 200px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/step-1.html" style="width:100%;height:200px;border:0;display:block" loading="lazy" title="iX Lab — Explore"></iframe>
```

**Build** — 220px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/step-2.html" style="width:100%;height:220px;border:0;display:block" loading="lazy" title="iX Lab — Build"></iframe>
```

**Curriculum** — 200px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/step-3.html" style="width:100%;height:200px;border:0;display:block" loading="lazy" title="iX Lab — Curriculum"></iframe>
```

**Transform** — 220px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/step-4.html" style="width:100%;height:220px;border:0;display:block" loading="lazy" title="iX Lab — Transform"></iframe>
```

---

## Team — place 3 across

**Core team** — 380px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/team-1.html" style="width:100%;height:380px;border:0;display:block" loading="lazy" title="iX Lab — Core team"></iframe>
```

**Lab assistants** — 920px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/team-2.html" style="width:100%;height:920px;border:0;display:block" loading="lazy" title="iX Lab — Lab assistants"></iframe>
```

**Faculty & experts** — 350px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/team-3.html" style="width:100%;height:350px;border:0;display:block" loading="lazy" title="iX Lab — Faculty & experts"></iframe>
```

**Volunteers & alumni** — 660px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/team-4.html" style="width:100%;height:660px;border:0;display:block" loading="lazy" title="iX Lab — Volunteers & alumni"></iframe>
```

**Past members** — 530px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/team-5.html" style="width:100%;height:530px;border:0;display:block" loading="lazy" title="iX Lab — Past members"></iframe>
```

---

## Mission — one-third width

**Mission** — 340px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/mission.html" style="width:100%;height:340px;border:0;display:block" loading="lazy" title="iX Lab — Mission"></iframe>
```

---

## Contact — one-third width

**Contact** — 420px

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/card/contact-card.html" style="width:100%;height:420px;border:0;display:block" loading="lazy" title="iX Lab — Contact"></iframe>
```

---

## Notes

- Heights were measured at 320, 390 and 430px and sized for the worst case of each.
- `embed/card/card.css` styles these blocks only; `styles.css` is shared with the full site.
- The five whole-section embeds still exist under `embed/` if you ever want them back,
  but they scroll inside the block on phones. That is the trade-off this set removes.
