# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal portfolio website for Tauqeer Ashraf, Senior Software Engineer. Single-page, section-based site built with Angular 21 (standalone components, SCSS), to be deployed on Vercel.

## Commands

- `npm start` (or `npx ng serve`) — dev server at http://localhost:4200
- `npx ng build` — production build to `dist/tauqeer-portfolio`
- `npx ng test --watch=false` — run unit tests once (Vitest, not Karma — do **not** pass `--browsers=ChromeHeadless`)
- `npx ng test` — tests in watch mode
- Run a single test file: `npx ng test --watch=false --include src/app/app.spec.ts`

## Architecture

Single-page app with **no Angular router** (deliberately removed — `app.routes.ts` deleted, no `provideRouter` in `app.config.ts`). Navigation is plain `#fragment` anchor links with CSS `scroll-behavior: smooth` and `scroll-padding-top: var(--nav-height)` on `html` handling the sticky-nav offset for every anchor target (no per-section `scroll-margin-top` needed). The last section (Contact) must fill the viewport below the nav (`:host` min-height `calc(100vh - var(--nav-height))` including its footer) — otherwise the page can't scroll far enough for the `#contact` jump to land the section top under the nav.

Section components live in `src/app/components/<name>/` with the Angular 21 file style (`nav.ts` / `nav.html` / `nav.scss`, class names without a `Component` suffix). `App` composes them in order in `app.html`. Section order: Nav, Hero, Experience, Skills, Projects, About, Contact/Footer — all built. Contact ends with a thin footer bar (`© <year> Tauqeer Ashraf. Built with Angular.`, year computed in `contact.ts`); nothing may render after it — the page must end cleanly at the footer. About is a normal-sized short bio plus four interest `.tag` pills (small amber inline-SVG icons), grouped as one compact block vertically centered in an 80vh section — the sense of fullness comes from the visible ambient amber glow around the block (`.about-content::before`), not from oversized text. Glow gotcha: don't add `filter: blur()` on top of a low-alpha radial gradient — it dilutes it to invisibility; the gradient is already soft. Projects is a compact equal-weight 3-column card grid (1 column mobile) — deliberately no featured/dominant card; each card links to its real repo under `github.com/Baladuri/` (slugs in `projects.ts`). It renders two groups from separate arrays: three standalone projects, then a muted "Short experiments with AI coding tools" subtitle above the three smaller AI-tool experiments — keep that priority distinction when adding projects. Skills is a data-driven grid of grouped outlined `.tag` pills (shared class in `styles.scss`, also intended for About's interest tags) — no skill bars or ratings; depth is implied only by tag order within each category (strongest first). Experience is deliberately the most substantial section on the page — full case-study treatment (Problem / Approach columns, monospace architecture strip, Result) with older roles as one-line timeline entries; Projects stays compact by comparison.

Scroll entrances use the `Reveal` directive (`src/app/directives/reveal.ts`): put `appReveal` on an element (or `[appReveal]="delayMs"` to stagger siblings that enter together) and it applies the global `.reveal`/`.is-visible` classes via a one-shot IntersectionObserver. Sections start with a numbered `.section-label` (e.g. "02 — Experience", shared class in `styles.scss`).

Static assets go in `public/` (served from the app root, e.g. `public/images/x.png` → `images/x.png`); `src/assets` is **not** configured in `angular.json`, so files placed there won't be served. Real image assets: `public/images/profile.webp` (owner's photo, pre-color-treated to blend into the navy background; 490×430 is the source's native size — a sharper retina version needs a higher-res original) and `icons-row.webp` (single transparent lossless-WebP image, 920px wide = 2× its 460px display size, with a 460w variant `icons-row-460.webp` served via `srcset` for 1× screens; contains all three hero line-art icons side by side — orchestrator, systems architecture, full-stack/API — rendered as one `<img>`, not split up). `Tauqeer_Ashraf_CV.pdf` is referenced by the Download CV buttons but not yet added to `public/`. Favicons (`favicon.ico`/`.svg`, `favicon-32.png`, `icon-192/512.png`, `apple-touch-icon.png`) and `og-image.png` are the amber-on-navy "TA" mark, generated with Pillow (Helvetica Neue Bold standing in for Inter). The `og:image` meta in `index.html` is an absolute URL on the production domain (https://tauqeer-portfolio-omega.vercel.app) — social scrapers can't resolve relative paths, so keep it absolute if the domain changes.

## Design System

All tokens are CSS custom properties in `src/styles.scss` — always use `var(--…)` instead of hard-coding values:

- **Colors**: dark near-black navy background `--color-bg: #01132c` (sampled from the owner's reference image — do not lighten or purple-shift it), raised surface `--color-bg-raised`, amber accent `--color-accent: #ff8a3d`, cream badge `--color-cream: #e8dcc4`, off-white text `--color-text`, muted text `--color-text-muted`, and `--color-border` (1px low-opacity lines for all section/column dividers).
- **Typography**: Inter (`--font-sans`) for headings and body; JetBrains Mono (`--font-mono`, via the `.mono` utility class) for small technical accents like the hero's rotating `I'm a < ROLE />` line. Loaded from Google Fonts in `index.html`.
- **Shape**: moderate rounded corners via `--radius-sm` (8px, buttons/badges) and `--radius-md` (12px, cards/images).
- **Shared classes** in `styles.scss`: `.container` (1200px max), `.btn-primary` (amber filled), `.btn-outline` (amber outlined), `.reveal`/`.is-visible` (scroll-triggered fade-up for section entrances), and `.reveal-load` + `--reveal-index: N` inline style (one-shot staggered fade-up on initial page load, 300ms fade / 100ms stagger, pure CSS — used on the hero's seven elements). Both respect `prefers-reduced-motion`.

## Behavior & Animation Rules

Keep animation minimal by design: the staggered hero entrance on page load (badge → name → role → description → buttons → photo → icons), the rotating hero role text (fade, 2.2s cycle, in `hero.ts`) with a blinking amber cursor after the `/>` — rotation starts on the first user interaction, not on load, because automated contrast audits (Lighthouse/axe) that snapshot a mid-fade word at partial opacity report a false a11y failure — a static diffuse amber glow behind the photo (`.hero-photo-wrap::before`, ~7% opacity — keep it barely noticeable), and subtle hover-lift on project cards plus a quiet fade-up on section entrance. No parallax or auto-playing effects.

Responsive breakpoint is `900px`: nav collapses to a hamburger menu (signal-driven in `nav.ts`), the hero's two-column split stacks text-first, and multi-column sections collapse to one column. The hero's right column (photo + icons) must stay fully transparent — no background, border, or shadow on it (owner preference); the page navy shows through everywhere.
