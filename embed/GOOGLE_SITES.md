# Google Sites — one embed per section
Add these in order on one Google Sites page. For each: **Insert → Embed → Embed code**, paste the snippet, Insert, then drag the block's bottom handle to roughly the listed height so no inner scrollbar appears.
Alternatively use **Insert → Embed → By URL** with the URL shown.
Heights were measured at 1370px width. If a section shows an inner scrollbar, drag the block a little taller.

## Hero  (height ≈ 640px)

URL: `https://alemzhan-a.github.io/ixlab_website/embed/hero.html`

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/hero.html" style="width:100%;height:640px;border:0;display:block" scrolling="no" loading="lazy" title="iXLab — Hero"></iframe>
```

## About / Team  (height ≈ 1050px)

URL: `https://alemzhan-a.github.io/ixlab_website/embed/about.html`

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/about.html" style="width:100%;height:1050px;border:0;display:block" scrolling="no" loading="lazy" title="iXLab — About / Team"></iframe>
```

## Focus Areas  (height ≈ 1010px)

URL: `https://alemzhan-a.github.io/ixlab_website/embed/focus.html`

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/focus.html" style="width:100%;height:1010px;border:0;display:block" scrolling="no" loading="lazy" title="iXLab — Focus Areas"></iframe>
```

## Students in Action  (height ≈ 1340px)

URL: `https://alemzhan-a.github.io/ixlab_website/embed/students.html`

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/students.html" style="width:100%;height:1340px;border:0;display:block" scrolling="no" loading="lazy" title="iXLab — Students in Action"></iframe>
```

## Projects  (height ≈ 3000px)

URL: `https://alemzhan-a.github.io/ixlab_website/embed/projects.html`

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/projects.html" style="width:100%;height:3000px;border:0;display:block" scrolling="no" loading="lazy" title="iXLab — Projects"></iframe>
```

## Contact + Footer  (height ≈ 1040px)

URL: `https://alemzhan-a.github.io/ixlab_website/embed/contact.html`

```html
<iframe src="https://alemzhan-a.github.io/ixlab_website/embed/contact.html" style="width:100%;height:1040px;border:0;display:block" scrolling="no" loading="lazy" title="iXLab — Contact + Footer"></iframe>
```

## Notes

- The hero buttons open the full site (`../index.html`) in the top window because sections are separate iframes and cannot scroll each other. To point them at your Google Sites pages instead, edit the two `href` values in `embed/hero.html`.
- The site nav bar is intentionally left out. Use Google Sites' own navigation.
- Edit `embed/split.css` to tweak spacing for the embedded versions only. `styles.css` is shared with the full site.
