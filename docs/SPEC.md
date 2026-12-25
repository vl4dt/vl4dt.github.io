# Personal Website — Spec

**Owner:** Ricardo Alfredo Salgado Bárcenas
**Status:** DRAFT for review — not yet built
**Last updated:** 2026-12-24
**Repo (planned):** `vl4dt/vl4dt.github.io` (GitHub Pages user site) — see Open Decisions

---

## 1. Purpose

A lean, fast, professional single-page site that acts as the **hub of Ricardo's job search**. It gives recruiters and hiring managers one polished destination that tells his story better than a GitHub repo list or a LinkedIn profile alone — and it is the link he puts on his CV and cover letters.

## 2. Goals (measurable)

1. A visitor understands **who Ricardo is and what he builds** in under 30 seconds.
2. Reframe the **Apr 2022 → present** period as *self-directed / independent work*, backed by visible artifacts (godot-skills, mudhole, etc.) — not a gap.
3. Drive one action: **contact** (email / LinkedIn) or **view the work** (GitHub).
4. Rank / look credible for **US / Canada / Europe** remote and direct-hire roles.

## 3. Audience

| Priority | Audience | What they need |
|---|---|---|
| 1 | Hiring managers + technical recruiters, **US/Canada/Europe**, remote/direct-hire | Proof of skill, availability, timezone fit, clear contact |
| 2 | Outsourcing / nearshore platforms + Asian companies | Stack + experience summary |
| 3 | Peers / open-source community | The projects + "why" |

## 4. Positioning

**Headline:** Senior Software Engineer — Python · Node.js · React · Cloud · **Agentic AI tooling**

**Differentiators (lead with these):**
1. **13+ years**, including **Technical Lead** (BairesDev) and Senior Developer (Laureate) roles.
2. **Rare domain depth:** tax / fintech / govtech (Honduras tax authority — DEI) + **CPA background** + API-security certifications.
3. **Actively building open-source agentic-AI tooling:** godot-skills (50+ stars, npm), mudhole (open-core engine).
4. **Nearshore experience** with US-style dev culture (BairesDev) — fluent English, US-hours overlap.

**Tone:** direct, honest, confident. No buzzword soup. Every claim has a link.

## 5. Site structure (single page, anchored sections)

1. **Hero** — name, headline, one-line value prop, availability badge ("Open to remote — US hours"), CTAs: *View work* + *Contact*.
2. **About** — 3–4 sentence story: who he is, the independent-work period, what he's building now.
3. **Featured work** — 5–6 cards. Each: name, one-line "why" (reused from the repo READMEs), stack tags, links (repo / demo / npm).
   - Candidates: `godot-skills`, `mudhole`, `ClearCage`, `RookNews`, `Vulture`, + one of `OSINTote` / `BoutyHunter` / `exhumed`.
4. **Skills** — grouped: Languages · Frameworks · Cloud · Databases · Domains (tax/fintech/gov, API security).
5. **Experience** — condensed timeline (BairesDev, Laureate, DEI) with a **Download CV** button. (Full detail lives in the CV.)
6. **Contact** — email, LinkedIn, GitHub, location (Santa Rosa de Copán, Honduras — UTC-6), "open to remote."
7. **Footer** — copyright, "built by hand, no framework."

## 6. Content sources

- **"Why" lines** → reuse the repo READMEs already written (in `D:\Lab\JobHunt\readme-drafts\` + the live repos).
- **Bio / experience** → `Profile.pdf` (resume) + `job-leads-2026-12-24.md` positioning.
- **CV file** → `Profile.pdf` (regenerate clean first — it has encoding artifacts; see Plan).

## 7. Design

- **Style:** clean, professional, generous whitespace, readable type. Not flashy.
- **Palette:** neutral base + one accent. (Optional: Catppuccin, matching chronopop — but keep it subtle/professional.)
- **Typography:** system font stack or one webfont (e.g., Inter). No heavy font loading.
- **Layout:** mobile-first, single column on mobile, 2-col on desktop for cards.
- **Dark mode:** nice-to-have (respect `prefers-color-scheme`). v1 can ship light-only.
- **Accessibility:** semantic HTML, sufficient contrast, focus states, alt text. Target WCAG AA basics.

## 8. Technical approach

- **Stack:** plain **HTML + CSS + a sprinkle of vanilla JS**. **No build step, no framework, no dependencies.**
  - Rationale: it's "just a page." Zero install, zero build, instant GitHub Pages deploy, trivial to maintain and to keep working years from now.
  - (If a component system is ever wanted, Astro is the upgrade path — but not for v1.)
- **Responsive:** CSS grid/flexbox, mobile-first.
- **Performance:** inline critical CSS or one small stylesheet; no heavy JS; lazy-load any images. Target Lighthouse 95+.
- **Metadata / SEO:** `<title>`, meta description, Open Graph + Twitter cards, canonical URL, favicon, and **JSON-LD `Person`** schema (name, job title, sameAs → GitHub/LinkedIn, knowsAbout).
- **OG image:** a simple 1200×630 card (name + headline) — can be generated or hand-made.

## 9. Hosting & domain

- **Hosting:** **GitHub Pages** (free). Repo `vl4dt.github.io` → serves at `https://vl4dt.github.io`.
- **Custom domain (recommended):** a personal domain (~$10/yr) looks more professional to US/EU employers.
  - Candidates to check: `ricardosalgado.dev`, `rsalgado.dev`, `ricardo-salgado.dev`, `salgado.dev`.
  - `.dev` / `.io` are well-regarded for developers. Point the domain at GitHub Pages (CNAME + A/AAAA records or a `CNAME` file).
- **DNS:** if a domain is bought, add a `CNAME` file + configure GitHub Pages custom domain.

## 10. Analytics (optional)

- Privacy-friendly and optional: **GoatCounter** or **Plausible**, or **none** for v1. Don't add Google Analytics (slow + privacy concerns undermine the "professional" story).

## 11. Out of scope for v1 (deliberately)

- Blog / CMS / writing section (can add later — the README "whys" can become posts).
- Complex animations, 3D, canvas.
- A build pipeline / framework.
- Multiple pages (keep it one page with anchors).

## 12. Definition of done (v1)

- [ ] Live on GitHub Pages (and custom domain if chosen).
- [ ] All 7 sections present, mobile + desktop verified.
- [ ] 5–6 featured projects with real links.
- [ ] CV downloadable (clean PDF).
- [ ] Lighthouse ≥ 90 (perf/a11y/seo/best-practices).
- [ ] Metadata + OG image + JSON-LD in place.
- [ ] LinkedIn + CV + GitHub all link to it consistently.

---

## Decisions (locked 2026-12-24)

1. **Repo / URL:** `vl4dt.github.io` (GitHub user site) → https://vl4dt.github.io
2. **Custom domain:** none for v1 — ship on github.io first, buy a domain later if the site proves its worth.
3. **Featured projects (6):** godot-skills, mudhole, ClearCage, RookNews, Vulture, BoutyHunter.
4. **Theme:** neutral-professional, **light only** for v1 (dark mode = v1.1 candidate).
5. **Experience:** condensed timeline on the page (BairesDev / Laureate / DEI / independent) + Download CV button.
6. **Analytics:** GoatCounter (privacy-friendly, one script tag).