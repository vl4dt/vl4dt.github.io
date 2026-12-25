# Personal Website — Plan

**Companion to:** `SPEC.md` · **Status:** DRAFT — pending decisions in SPEC §Open decisions
**Target:** v1 live in 1–2 focused days. Ship the minimum good version, then iterate.

## Guiding principle

The risk is not building it — it's over-polishing it into another parked project. Every phase has a definition of done so we can stop and launch.

## Phases

### Phase 0 — Decisions & setup (~30 min, blocked on Ricardo)
- Confirm the open decisions in SPEC.md (repo/URL, domain, featured projects, theme, experience section, analytics).
- Create repo + `git init`, set remote, first commit.

**Done when:** repo exists, decisions locked, folder is a git repo.

### Phase 1 — Content gathering (~1–2 hrs)
- Final 5–6 featured projects + one-line "why" each (reuse READMEs already written).
- About paragraph (independent-work framing), hero value-prop line.
- Skills grouped by category.
- Regenerate a clean `cv.pdf` (EN) — `Profile.pdf` has encoding artifacts.

**Done when:** all copy exists as text in `docs/content.md`.

### Phase 2 — Scaffold (~2–3 hrs)
```
personal-site/
├── index.html          # single page, all sections, semantic HTML
├── css/style.css       # one stylesheet, mobile-first, CSS vars for theme
├── js/main.js          # tiny: theme toggle (if dark mode), smooth scroll
├── assets/
│   ├── favicon.svg
│   ├── og-image.png    # 1200x630
│   └── cv.pdf
├── docs/               # SPEC.md, PLAN.md, content.md
├── .gitignore
└── README.md
```
**Done when:** page renders locally with placeholder content, all 7 sections anchored.

### Phase 3 — Fill content (~1–2 hrs)
- Replace placeholders with Phase 1 copy. Project cards with real links.
- JSON-LD `Person` schema, meta/OG/Twitter tags, canonical URL.

**Done when:** no placeholder text remains; links all resolve.

### Phase 4 — Polish (~1–2 hrs)
- Favicon, OG image, dark mode (if chosen), focus states, contrast check.
- Lighthouse pass ≥ 90 on perf/a11y/seo/best-practices.
- Mobile check (real device or devtools).

**Done when:** definition of done in SPEC §12 checklist is green.

### Phase 5 — Deploy (~30 min)
- Push to `vl4dt.github.io` (or chosen repo) → GitHub Pages live.
- Optional: custom domain (CNAME file + DNS records).
- Update GitHub profile README + LinkedIn with the site link.

**Done when:** site loads at its URL from a fresh browser, no console errors.

### Phase 6 — Iterate (post-launch, optional)
- Bilingual ES/EN toggle, blog posts from README whys, more projects, analytics.

## Task checklist (tracker)

| # | Task | Phase | Status |
|---|------|-------|--------|
| 1 | Lock open decisions | 0 | ✅ 2026-12-24 (vl4dt.github.io, no domain, 6 projects w/ BoutyHunter, light-only, timeline+CV, GoatCounter) |
| 2 | Repo + git init | 0 | ✅ repo created, pushed |
| 3 | Content gathering doc | 1 | ✅ docs/content.md (✍️ drafts await your corrections) |
| 4 | Clean CV (EN) | 1 | ⬜ stopgap = copy of Profile.pdf at assets/cv.pdf |
| 5 | Scaffold files | 2 | ✅ index.html + css + js + assets + docs |
| 6 | Fill content + metadata | 3 | ✅ (OG image, JSON-LD, meta done) |
| 7 | Polish + Lighthouse | 4 | ⬜ |
| 8 | Deploy Pages | 5 | ✅ LIVE at https://vl4dt.github.io/ (2026-12-24) |
| 9 | Cross-link (GitHub/LinkedIn) | 5 | ⬜ |
| 10 | GoatCounter signup → replace YOUR-CODE in index.html | 5 | ✅ 2026-12-25 (account: vl4dt.goatcounter.com, wired into index.html; email verification pending in user's inbox) |