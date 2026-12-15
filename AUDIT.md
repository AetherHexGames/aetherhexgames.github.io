# Web Quality Audit — Aether Hex Games

**Date:** 2026-12-15
**Scope:** `build/` (index, games, about, duckyclicker/privacy)
**Method:** source inspection + static verification. Performed with the `web-quality-audit` skill.

> **No browser was available during this audit.** No Chrome/Chromium or Lighthouse exists on the
> machine that produced it, so **there are no measured lab numbers** — no LCP, CLS, or INP figure
> was ever captured. Every performance statement below is a source-derived cause with a specific
> mechanism, not a measurement. Field data (CrUX) was not consulted.

---

## Results at a glance

| Category | Status |
|---|---|
| Performance | **Not measured.** 2 critical payload defects, both fixed. 14.4 MB → 1.19 MB first load on `/index.html` |
| Accessibility | Structure was already strong. 4 provable defects found, **all fixed**. Manual/sr pass still pending |
| SEO | Crawlable and technically clean. Duplicate descriptions **fixed**; 5 signal gaps open |
| Best Practices | Solid. No defects found |
| Agentic Browsing | Not evaluated (no browser) |

---

## Evidence

| Signal | Scope | Result | Source |
|---|---|---|---|
| Header logo payload | all 4 pages, above fold, eager | 8.41 MB PNG for a 40×40 slot | `ls`, source |
| Hero video payload | `index.html` | 5.14 MB VP8 1920×1080 **60 fps** + Vorbis audio track, `preload="auto"` | `ffprobe` |
| First-load payload | `/index.html` | 14.39 MB before → **1.19 MB after** | measured |
| Contrast, `.btn--primary` | all pages | 3.51:1 at gradient light stop | computed (WCAG formula) |
| Images missing `alt` | 26 images, 4 pages | 0 | script |
| Images missing `width`/`height` | 26 images, 4 pages | 0 | script |
| Duplicate `id` | 4 pages | 0 | script |
| Broken internal links | 4 pages | 0 | script |
| `<title>` present | 4 pages | 4/4 | script |

**Tooling note:** the bundled `analyze.sh` reports "Missing `<title>` tag" on all 4 pages.
**False positive** — it greps for a literal `<title>`, and every title carries a `data-i18n-title`
attribute (`index.html:6`). Ignore these four.

---

## Critical (2 found, 2 fixed)

### 1. [Performance] The header logo was 8.41 MB — **FIXED**
`assets/logo-ph-transparent.png` was 1920×1920 and 8.41 MB, rendered at 40×40 in the header *and*
footer of every page (`index.html:25,256`, `games.html:25,369`, `about.html:25,176`).

- **Impact:** the largest byte cost on the site, on first paint, on every page. A 1920² RGBA decode
  also costs ~14 MB of RAM and main-thread time before first render.
- **Fix applied:** resampled to **120×120** (3× for the 40px CSS slot) with Lanczos → **17 KB**.
  Palette (PNG-8) quantization was tested at 256 colors and **rejected** — it bands visibly on the
  cauldron's radial gradient. RGBA retained.
- **Master preserved:** `source/icons/LogoPH-transparent.png` (1920×1920, 8.41 MB).
- **Result:** 8.41 MB → 17 KB (**−99.8%**).

### 2. [Performance] 5.14 MB autoplay background video — **FIXED**
`index.html:69-81`. Full-bleed `object-fit: cover` at `z-index: 0`, so it competes directly with the
LCP paint.

- **Impact:** on first load it competed with everything else for bandwidth — several seconds of dead
  time on mobile before the hero was usable.
- **Root causes found:** 1920×1080 source at **60 fps**, 3.66 Mbps VP8, and an entirely **unused
  Vorbis audio track** (the element is `muted`).
- **Fix applied:** re-encoded to **VP9 1280×720 @ 30 fps, audio stripped** → **309 KB**. Verified
  frame-for-frame at 2× zoom against the source: indistinguishable (the content is pixel art with
  large flat fields). Added `poster="assets/hero-poster.webp"` (16 KB, 1280×720) and changed
  `preload="auto"` → `preload="metadata"` so the poster paints immediately.
- **Master preserved:** `source/video/animated-video-bg.webm` (5.14 MB).
- **Result:** 5.14 MB → 309 KB (**−94%**).

> **Note:** `preload="metadata"` is overridden by `autoplay` in every browser — the attribute does
> not stop the download for regular visitors. The real protection is `initHeroVideo()` in
> `build/js/main.js`, which removes the `<source>` and aborts the fetch when
> `prefers-reduced-motion: reduce` or `navigator.connection.saveData` is set. Those users now get the
> 16 KB poster only. The CSS `@media (prefers-reduced-motion)` block **never** stopped this video —
> `animation-duration` has no effect on `<video>` playback.

---

## High (4 found, 4 fixed)

### 3. [Accessibility] Primary buttons failed WCAG AA contrast — **FIXED**
`build/css/styles.css` `.btn--primary`: `linear-gradient(135deg, #9b6cff, #7c4dff)` with
`color: #fff`. White on `#9b6cff` = **3.51:1**; required 4.5:1 at 0.98rem / weight 600. Affects the
main CTA on every page.

- **Fix applied:** gradient re-solved to `#8753f3 → #6b3fef`. Measured white contrast is now
  **4.60:1** at the light stop and **5.86:1** at the dark stop.
- The lightest purple that clears 4.5:1 with white was found numerically; `#8753f3` is the closest
  passing value to the original hue. `--color-brand` (`#9b6cff`) is **deliberately unchanged** — it
  is used as text on the dark background at 5.61:1, and darkening it would break *that* pairing.
  Only the button gradient moved.
- Dark text on the original gradient was rejected: it passes at the light stop (5.61:1) but fails at
  the dark stop (4.09:1).

### 4. [Accessibility] Visible email was hidden from its accessible name — **FIXED**
`build/about.html:154-159`: `<a href="mailto:…" aria-label="Contact email">hello@…</a>`.

- **Impact:** WCAG 2.5.3 *Label in Name* failure. Voice-control users saying "click hello at aether
  hex games dot com" could not activate the link, because its accessible name was "Contact email".
- **Fix applied:** removed `aria-label` and its `data-i18n-aria` hook. The accessible name is now the
  visible address. The now-unused `contact.email.label` key was deleted from both dictionaries.

### 5. [Accessibility] Footer navigation landmark was mislabeled by i18n — **FIXED**
`<nav class="footer__nav" aria-label="Footer" data-i18n-aria="nav.label">` on all 4 pages.
`build/js/main.js` overwrote the label with `nav.label` = "Main navigation" / "Navegación principal".

- **Impact:** every page had **two `<nav>` landmarks with the identical name**, so screen-reader
  users could not tell header navigation from footer navigation. On the privacy page the authored
  Spanish label "Pie de página" was overwritten with "Navegación principal" — the wrong language
  *and* the wrong name.
- **Fix applied:** new `nav.footer` key in both dictionaries ("Footer navigation" /
  "Navegación del pie de página"), footer navs repointed to it. Verified distinct landmark names on
  all 4 pages.

### 6. [Accessibility/SEO] The privacy page declared the wrong language — **FIXED**
`build/duckyclicker/privacy.html:2` was `<html lang="es">` with Spanish body copy, but
`getInitialLang()` returned `"en"` for any non-Spanish browser, and `applyLanguage()` then set
`document.documentElement.lang = "en"` plus an English `<title>` — while the policy body carries no
`data-i18n` keys at all and stayed Spanish.

- **Impact:** WCAG 3.1.1 *Language of Page* failure — screen readers switched to an English voice
  over Spanish legal text. Also a contradictory language signal for search.
- **Fix applied:** added `data-lang-locked` to that page's `<html>`. `main.js` now skips
  `initLanguage()` on locked pages (the page keeps `lang="es"` and its authored Spanish), and CSS
  hides the now-meaningless EN/ES switcher via `html[data-lang-locked] .lang`.
- **Not chosen:** giving the policy body full EN/ES keys would make it a genuinely bilingual page.
  That is a content/translation task, not a code fix. Revisit if a full English policy is needed.

---

## Medium (9 found, 0 fixed — open backlog)

7. **Duplicate meta descriptions — FIXED.** `games.html` and `about.html` reused the homepage
   description verbatim (all three pointed at the single `meta.description` key). Each page now has a
   unique, page-specific description in both dictionaries **and** in the static HTML, and the games
   and about titles were rewritten to lead with searchable terms.
   See the [copy pass](#follow-up-pass--site-copy--metadata) below.
8. **No canonical URLs** on any page. With `www.aether-hex-games.com` plus GitHub Pages host
   aliasing, add `<link rel="canonical">`.
9. **No Open Graph / Twitter Card tags.** Link previews when press or players share are
   uncontrolled. `assets/*/feature-graphic.png` are 1024×500 — exactly the OG ratio.
10. **No structured data.** `Organization` + `VideoGame` JSON-LD is the cheapest rich-result win for
    a studio with two named titles.
11. **No `robots.txt`, no `sitemap.xml`** in `build/`. `duckyclicker/privacy.html` is currently
    reachable only from `games.html:101` — the footer privacy links are commented out
    (`index.html:274`).
12. **Fonts load through a CSS `@import`.** *(CLOSED 2026-12-15 by the design rebuild — fonts now
   load via `<link rel="preconnect">` + `<link rel="stylesheet">` with trimmed weights in every
   page head. Original finding kept for the record.)* `build/css/styles.css:5` imports Google Fonts, producing
    a serialized chain: HTML → CSS → font CSS → font files. No `preconnect` in any page. Move to
    `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>` + `<link rel="stylesheet">`
    in each `<head>`. Inter **and** Rubik are requested across full weight ranges with italics;
    trimming to the 4–6 weights actually used will cut the font payload substantially.
13. **Screenshots have no `srcset`.** `games.html:141-189` serves 1280×800 WebP at 358–506 KB each;
    `games.html:271-319` serves 1920×1082 JPG at 192–277 KB each — five of each, all lazy. The
    DuckyClicker WebPs are *larger* than the Mech Spa JPGs despite smaller images; re-encode at
    ~800px wide q75 WebP (~60–90 KB each).
14. **App icons are oversized.** `assets/DuckyClicker/app-icon.png` is **737 KB** at 512×512
    (`index.html:108,141`) and is now the single largest item on the homepage — 62% of the 1.19 MB
    total. `assets/MechSpa/app-icon.png` does the identical job at 15 KB. ~720 KB available.
15. **Spanish content is invisible to search.** Language is a `localStorage`-driven client-side swap
    with no separate URLs and no `hreflang`. Crawlers index English only. Also, because `main.js` is
    `defer`red, Spanish visitors see English text first and then a full text swap after
    `DOMContentLoaded` — a visible reflow on first load. Fix the flash by resolving the language in a
    tiny inline `<head>` script before paint.

## Low (5 found, 0 fixed — open backlog)

16. **Mobile nav has no focus management.** *(CLOSED 2026-12-15 by the design rebuild — the menu
   now moves focus to the first link on open and returns it to the toggle on close/Escape.)*
   `main.js` toggles `aria-expanded` and closes on Escape,
    but focus never moves into the opened menu and is not returned to the toggle. Acceptable, not
    exemplary. (Closed-state menus use `visibility: hidden`, so their links are correctly
    unfocusable — no keyboard trap.)
17. **Gallery label is JS-only.** `role="group"` on `.gallery__track` (`games.html:139,269`) has no
    `aria-label` until `applyLanguage` runs.
18. **Nine inline `style=""` attributes** *(CLOSED 2026-12-15 by the design rebuild — zero remain;
   spacing moved to layout rules.)* (`index.html:95,137,209`; `about.html:82,116`;
    `games.html:93,228`). Code quality now, and they block any future CSP without `unsafe-inline`.
19. **~2.1 MB of dead assets** in the repo: `DuckyClicker/feature-graphic-alt.png` (1.7 MB),
    `DuckyClicker/logo.png` (357 KB), `MechSpa/logo.png` (20 KB) — zero references.
20. **No `apple-touch-icon` or web manifest.**

---

## Follow-up pass — site copy & metadata

A second pass reviewing every title, meta description and on-page string surfaced problems the
original audit did not catch, because they live in the **i18n dictionary** rather than in the HTML
markup. Since the language switch runs client-side, the static HTML is what crawlers see while users
see the dictionary — so any divergence between the two is invisible to a markup-only review.

**Metadata (SEO):**

| Page | Title | Description |
|---|---|---|
| `index.html` | `Aether Hex Games — Indie Game Studio` (36c) | 144c — now names both games |
| `games.html` | `Ducky Clicker & Mech Spa — Aether Hex Games` (43c) *(was "Our games — …")* | 138c — unique |
| `about.html` | `About the Studio — Aether Hex Games` (35c) *(was "About — …")* | 135c — unique |
| `duckyclicker/privacy.html` | unchanged (57c) | 139c — now states the actual policy posture |

Descriptions are unique per page in **both** languages, 135–144 characters, and the game names
(`Ducky Clicker`, `Mech Spa`) now appear in titles and descriptions — those are the terms people
actually search. The home title was deliberately left alone: it is the branded query page and
already reads well.

**Text bugs found and fixed:**

1. **`game.mech.platform.tag` said "Premium" in the English dictionary** — that is the *price*
   model, not a platform. The Spanish dictionary had it right at `"Steam"`, which confirmed the
   bug. Also `games.html` rendered the same badge as `"Pixel art"`, duplicating the genre tag beside
   it. Both now read **Steam**.
2. **`footer.tagline` collapsed three different authored lines into one.** Home authored "We fill
   the cauldron with magic.", the inner pages "Small team. Big heart.", and the dictionary held a
   third, weaker variant ("The cauldron of games with magic.") that overwrote all of them on every
   page load. Split into `footer.tagline.home` and `footer.tagline.studio`; the awkward dictionary
   variant is gone and each page keeps its intended line.
3. **Mech Spa fact labels were wrong in the markup.** `games.html` labelled the platform row
   `"Steam"` and the price row `"Pricing Model"`, while Ducky Clicker used `"Platform"` / `"Price"`
   for the same facts — two different vocabularies on one page. Both games now read
   **Genre / Platform / Price**.
4. **Spanish was missing four keys**, so `game.mech.fact.platform`, `.platform.value`, `.fact.price`
   and `.fact.price.value` silently fell back to English for Spanish visitors. Added
   (`Plataforma`, `Steam`, `Precio`, `Premium`).
5. **Hero headline drifted.** Static HTML said "Games with a spark of *aether*." while the
   dictionary rendered "Every game with a spark of *aether*." — crawlers indexed a headline users
   never saw. HTML now matches the dictionary.
6. **Punctuation drift** in `game.ducky.desc2` (`:` in HTML vs `—` in the dictionary); aligned.

**Verification:** `node --check` clean; 0 missing dictionary keys across 4 pages; every
`data-i18n` string in the markup now matches the English dictionary, with the sole exceptions being
the language-locked Spanish privacy page (by design). Titles 35–57 characters, descriptions 135–144.

**Open question for you:** `game.ducky.fact.platform.value` rendered `Android / Web` in the markup
but the dictionary overwrote it with `Android` on every load — so the live site already said
"Android". I made the markup match (`Android`) rather than guess. **If Ducky Clicker has a web
build, say so and I will set both to `Android / Web`** — that is the better search term.

**Dead dictionary keys — REMOVED.** `hero.eyebrow`, `featured.eyebrow`, `about.eyebrow`, and — in
Spanish only — `game.mech.fact.art`, `.art.value`, `.fact.setting`, `.setting.value`. Nothing in the
markup referenced them, and the four Mech Spa keys had no English counterpart at all. Both
dictionaries are now **94 keys with identical key sets**. If those two Mech Spa facts
(*Arte* / *Ambiente*) are wanted on `games.html` later, re-add the keys alongside the markup.

---

## What was already good

Worth recording so it is not broken later:

- Every image has descriptive `alt` **and** explicit `width`/`height` — zero CLS risk from images.
- Skip link, correct `h1 → h2 → h3` order on all pages, `:focus-visible` with a 3px accent outline.
- `prefers-reduced-motion` handled in **both** CSS and JS (`.reveal` is skipped entirely).
- `.reveal` only hides content when `html.js` is present, so the site is fully readable without JS.
- `role="list"` on nav `<ul>`, `aria-current="page"`, `aria-expanded`/`aria-controls` on the toggle,
  `aria-pressed` on the language buttons — all correct.
- `passive` scroll listeners, `requestAnimationFrame`-throttled header, `IntersectionObserver` with
  `unobserve` after reveal. No deprecated APIs, valid doctype, `charset` first in `<head>`.
- Contrast on body text, muted text, accent and warm colors: 6.5–16.5:1. Comfortably AA/AAA.

---

## Recommended priority (remaining)

1. **Shrink `DuckyClicker/app-icon.png`** — 737 KB → ~15 KB for the same job. Now the biggest single
   item on the page and a one-file fix.
2. **Head hygiene** — canonical, OG, JSON-LD, robots, sitemap, font `preconnect`.
   All mechanical, all high-leverage for a storefront. (Unique descriptions: done.)
3. **Screenshots + `srcset`** — ~3 MB of gallery images across `games.html` / `about.html`.
4. **Language flash + hreflang** — if the Spanish-speaking market matters.
5. **Cleanup** — dead assets, inline styles, mobile nav focus management.

---

## Verification log

**Verified after fixes (2026-12-15):**

- `node --check build/js/main.js` — clean.
- Contrast recomputed for every text/background pair actually in use:
  `.btn--primary` 4.60:1 / 5.86:1, skip-link and active language chip 4.81:1 — all **PASS** at AA.
- Structural recheck, 4 pages: 0 missing `alt`, 0 missing dimensions, 0 duplicate `id`, 0 broken
  links, 4/4 titles.
- Landmark audit, 4 pages: header nav and footer nav now report **distinct** names in both languages.
- No remaining references to the removed `contact.email.label` key or the old `nav.label` footer hook.
- Payload measured, `/index.html`: **14.39 MB → 1.19 MB** (−91.7%), excluding fonts.
  *(Correction: an earlier draft of this report estimated 15.5 MB before, double-counting
  `DuckyClicker/feature-graphic.png`, which appears on `about.html` and `games.html`, not the
  homepage. 14.39 MB is the accurate figure.)*

**Copy pass (2026-12-15):**

- Titles and descriptions unique across all 4 pages in both languages; 35–57c titles, 135–144c
  descriptions. Measured, not estimated.
- Dictionary key coverage: **0 keys used in markup but absent from either language** (was 4 missing
  in Spanish), and **0 dead keys** (was 7). Both dictionaries now hold 94 keys with identical key
  sets — the first time they have been in parity.
- Every `data-i18n` string in the markup now matches the English dictionary — 0 real divergences.
  (`aria`-label keys and the language-locked Spanish privacy page are excluded by design.)
- Both game fact lists render identical label sets: Genre / Platform / Price.
- Structural recheck unchanged: 0 missing `alt`, 0 missing dimensions, 0 duplicate `id`.

**Still requires a real browser — open:**

- LCP / CLS / INP on all 4 pages, mobile and desktop. Nothing in this audit is a measurement.
- Keyboard tab order through the mobile menu and both screenshot galleries.
- Screen-reader pass on the language switcher and on the locked privacy page.
- Confirm the new VP9 video decodes on Safari (14.1+ for VP9/WebM; the poster covers any failure).
