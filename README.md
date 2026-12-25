# vl4dt.github.io

Personal site — [vl4dt.github.io](https://vl4dt.github.io)

Single-page portfolio for Ricardo Salgado (software engineer). Plain HTML + CSS + a sprinkle of vanilla JS. No build step, no framework, no dependencies.

## Structure

```
index.html      # the whole site — one page, anchored sections
css/style.css   # one stylesheet, mobile-first, CSS variables for the theme
js/main.js      # tiny (footer year)
assets/         # favicon, OG image, CV
docs/           # SPEC.md, PLAN.md, content.md (copy source of truth)
```

## Local preview

Any static server works, e.g.:

```powershell
python -m http.server 8080
# open http://localhost:8080
```

## Editing content

All copy lives in `docs/content.md` (marked ✅ confirmed / ✍️ draft). Change it there first, then mirror into `index.html`.

## Deploy

Push to `main` — GitHub Pages serves it automatically. Analytics: GoatCounter (set your site code in `index.html`).