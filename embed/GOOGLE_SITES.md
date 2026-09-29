# Google Sites — one embed per section
Add these in order on one page. For each: **Insert → Embed → Embed code**, paste, Insert,
then drag the block's bottom handle until no empty space or scrollbar remains.

## Important: do not use `scrolling="no"`

Google Sites sizes every embed block by **aspect ratio**, not by pixels. On a phone the block
gets narrower, so it also gets shorter, while the stacked content gets taller. With
`scrolling="no"` the extra content is cut off and unreachable. The snippets below leave
scrolling on, so on a phone each block scrolls internally instead of hiding content.

Heights below are measured at 1370px wide, the desktop editor width.

## Hero  (desktop height ≈ 640px)

URL: `https://alemzhan-a.github.io/ixlab_website/embed/hero.html`

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/hero.html" style="width:100%;height:640px;border:0;display:block" loading="lazy" title="iXLab — Hero"></iframe>
```

## About / Team  (desktop height ≈ 1060px)

URL: `https://alemzhan-a.github.io/ixlab_website/embed/about.html`

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/about.html" style="width:100%;height:1060px;border:0;display:block" loading="lazy" title="iXLab — About / Team"></iframe>
```

## Focus Areas  (desktop height ≈ 1020px)

URL: `https://alemzhan-a.github.io/ixlab_website/embed/focus.html`

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/focus.html" style="width:100%;height:1020px;border:0;display:block" loading="lazy" title="iXLab — Focus Areas"></iframe>
```

## Students in Action  (desktop height ≈ 1220px)

URL: `https://alemzhan-a.github.io/ixlab_website/embed/students.html`

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/students.html" style="width:100%;height:1220px;border:0;display:block" loading="lazy" title="iXLab — Students in Action"></iframe>
```

## Projects  (desktop height ≈ 2300px)

URL: `https://alemzhan-a.github.io/ixlab_website/embed/projects.html`

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/projects.html" style="width:100%;height:2300px;border:0;display:block" loading="lazy" title="iXLab — Projects"></iframe>
```

## Contact  (desktop height ≈ 640px)

URL: `https://alemzhan-a.github.io/ixlab_website/embed/contact.html`

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/contact.html" style="width:100%;height:640px;border:0;display:block" loading="lazy" title="iXLab — Contact"></iframe>
```

## Notes

- The hero buttons open the full site in the top window, because separate iframes cannot scroll each other.
- The site nav bar is left out. Use Google Sites' own header navigation.
- Edit `embed/split.css` to change spacing for the embedded copies only. `styles.css` is shared with the full site.
- Mobile layouts are deliberately compact: project spec tables are hidden, headings and padding shrink, and images use a 16:9 crop. This roughly halves each section's height on a phone.
