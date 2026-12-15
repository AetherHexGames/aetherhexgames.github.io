# DESIGN.md - Aether Hex Games

Single source of truth for the site's design system. Code is generated from this file; if the CSS
drifts from here, DESIGN.md wins.

## Context (from discovery)

- Artifact type: portfolio / brand site (studio storefront), marketing composite
- Positioning: playful / creative (indie game studio)
- Audience: players, press, potential collaborators | Primary action: explore the games
  (drives wishlists and downloads)
- Adjectives: playful, crafted, bold, electric, alchemical
- Visual word translations:
  - playful -> chunky rounded display face, pill tags, snappy brief micro-interactions
  - crafted -> pixel-notch frames, hexagon brand markers, pixel micro-labels, hand-set details
  - electric -> violet/indigo identity with a cyan spark accent, gradient on primary actions only
  - bold -> oversized chunky headlines, one loud accent, high contrast, game art at full size
  - alchemical -> hex-grid motif from the studio name used as structure; violet cauldron glow
    story on a deep indigo ground
- Aesthetic essence (3 words): arcane arcade alchemy
- Single-minded proposition: a tiny studio that makes warm, handmade-feeling games; the site
  should feel like stepping into one of their worlds
- References: admire the studio's own game art as primary reference (Ducky Clicker title screen:
  pool-aqua + sunny yellow, chunky bubble lettering; Mech Spa UI: warm coral pixel art, chunky
  pixel lettering) transposed into the shell; external references to mine for composition only
  (see appendix). Avoid: the dark indigo SaaS landing template's *structure and craft tells*
  (gradient text, glow shadows, ambient haze, Inter, card-grid boilerplate) - the violet/indigo
  hue itself is a documented brand requirement (see Color)
- Mode: warm dark only (deep indigo ink ground; "warm" refers to the game art carrying the
  warmth) | Density: airy
- Constraints: vanilla HTML5 / CSS3 / ES6+ only, zero dependencies, no build tools (AGENTS.md);
  EN/ES client-side i18n must keep working; all AUDIT.md accessibility fixes must survive;
  placeholder logo (`logo-ph`) stays until a real mark arrives (logo slot spec below)

## Aesthetic

- Direction: bespoke, "Arcane arcade alchemy" (transposed from the studio's game art and name;
  palette revised 2026-12-15 to a violet/indigo identity at the studio's explicit request)
- Defining trait: a deep indigo ground where the game art is the light source; structure drawn
  with hexagon markers and stair-stepped pixel-notch frames
- Signature move: the pixel notch - stair-stepped 8-bit corners on primary media frames, cards,
  and the CTA band (clip-path stepped polygon, 6px step unit)

## Typography

- Display: Baloo 2 | source: Google Fonts | license: OFL
  (transposes Ducky Clicker's chunky bubble lettering)
- Body: Figtree | source: Google Fonts | license: OFL
- Micro-labels: Pixelify Sans | source: Google Fonts | license: OFL
  (transposes Mech Spa's pixel UI lettering; tags, eyebrow, fact labels ONLY, never body copy)
- Scale: ratio 1.25 Major Third, base 16px

  | step | size | line-height | use |
  |------|------|-------------|-----|
  | display | clamp 2.4-3.05rem | 1.05 | hero headline (short phrasing only) |
  | h1 | 2.44rem | 1.1 | page title |
  | h2 | 1.95rem | 1.15 | section title |
  | h3 | 1.56rem | 1.2 | card / sub-section |
  | lg | 1.25rem | 1.5 | lede |
  | body | 1rem | 1.6 | text |
  | sm | 0.875rem | 1.5 | meta |
  | micro | 0.75rem | 1.2 | tags, eyebrows (Pixelify Sans, uppercase) |

- Weights: Baloo 2 600/700/800, Figtree 400/600/700, Pixelify Sans 400/500
- Measure: 65ch max | Tracking: display -0.01em max (never tighter); micro labels +0.06em

## Color

- Strategy: the violet/indigo identity is an explicit brand decision (studio request 2026-12-15,
  after the first deslop pass). The indigo band is therefore a documented brief requirement, not
  a default. Differentiation now comes from the type trio, the pixel-notch signature, and
  game-art-forward composition. Gradient discipline: the violet gradient appears ONLY on primary
  actions, using the AUDIT.md stops that pass white contrast. No gradient text, no glow shadows,
  no ambient haze, no gray text on colored grounds.
- Distribution: 60 indigo neutral / 30 violet brand / 10 cyan + warm accent
- Palette (role -> OKLCH | hex), all contrast pairs verified numerically. Background and neutral
  hexes are derived from the listed OKLCH; brand hexes are authoritative (studio identity plus
  AUDIT.md-verified stops) with their measured OKLCH shown:

  - bg: oklch(0.155 0.022 290) | #0c0b15
  - bg-soft: oklch(0.20 0.026 290) | #161421
  - surface: oklch(0.245 0.028 292) | #211e2d
  - surface-2: oklch(0.29 0.032 292) | #2b283a
  - fg (lavender white): oklch(0.93 0.020 290) | #e7e6f5 (15.86:1 on bg)
  - muted: oklch(0.72 0.035 295) | #a6a1b9 (7.84:1 on bg, 6.54:1 on surface, 5.74:1 on surface-2)
  - border (decorative): oklch(0.37 0.035 292) | #403d51
  - border-strong (interactive boundaries): oklch(0.581 0.075 294) | #7d72a3
    (4.48:1 on bg, 3.73:1 on surface, 3.28:1 on surface-2 - clears the 3:1 UI-component rule)
  - accent (electric violet; text, markers, links on dark): oklch(0.72 0.165 295) | #b18cff
    (7.51:1 on bg, 6.98:1 on bg-soft, 6.26:1 on surface, 5.50:1 on surface-2)
  - accent-strong (fills; gradient start): oklch(0.598 0.255 293) | #894aff (white 4.68:1)
  - accent-deep (gradient end): oklch(0.539 0.262 287) | #6e36f6 (white 5.96:1)
  - hover gradient: #8245ff -> #6332ed (white 4.95:1 to 6.54:1)
  - accent-fg (text on violet fills): #ffffff
  - aqua (electric cyan spark accent): oklch(0.868 0.132 200) | #5fe9f5 (13.46:1 on bg)
  - warm (secondary highlight): oklch(0.824 0.141 70) | #ffb454 (11.08:1 on bg)
  - success: oklch(0.78 0.15 150) | #67d283 (10.13:1 on bg)
  - warning: #ffb454
  - error: oklch(0.66 0.20 25) | #f4514f (5.59:1 on bg)

- Gradient rule: `linear-gradient(135deg, accent-strong, accent-deep)` on `.btn--primary` only.
  Skip-link and active language chip use solid accent-strong with white (4.68:1).
- Tinted bands: `.page-hero` ground is `color-mix(in oklch, bg-soft, accent 7%)` (renders #1e1b2e;
  muted 6.73:1) and `.cta-band` is `color-mix(in oklch, surface-2, accent 9%)` (renders #35314a;
  muted 4.98:1, fg 10.08:1). Subtle tints, never haze or glow.
- Light mode: out of scope (single dark mode, confirmed 2026-12-15).

## Spacing, radius, shadow

- Spacing base: 8px; scale: 1, 2, 3, 4, 6, 8, 12 (8/16/24/32/48/64/96px)
- Radius: 2 values only. 4px (cards, media, panels) and pill 999px (buttons, tags, chips).
  The pixel notch is a clip-path, not a radius.
- Shadow approach: defined edge. Cards and media use a 1px warm border, never a diffuse shadow.
  Exactly one soft shadow token exists (--shadow-overlay) for overlay elevation (mobile menu).

## Layout and composition

- Grid: 12-column inside a 1120px container, plus full-bleed game bands that break the container
- Spacing rhythm: tight within groups (8-16px), generous between sections (clamp 3.25-5.75rem)
- Signature layout move: alternating full-bleed "game marquee" bands (oversized game art with a
  pixel-notched overlapping fact panel) replacing the same-sized card grid. Each game gets a
  marquee; the studio itself gets an asymmetric two-column band.
- Density: airy | Scanning: Z on home, F on game detail sections
- Responsive: mobile-first | breakpoints: 560px, 860px, 1120px
- Hero: asymmetric. Headline and actions left-aligned (not centered); game art cluster right.
  Long headlines are set at h1 size, never blown to display size.

## Components and states

- Button hierarchy (ranked by importance, never by meaning):
  - primary: violet gradient fill (accent-strong -> accent-deep), white text (4.68:1 to 5.96:1);
    hover deepens the gradient (4.95:1 to 6.54:1)
  - secondary: outlined border-strong, fg text
  - tertiary: text link with underline offset 3px
  - States: hover (translateY -2px, background shift), active (settle to 0),
    focus-visible (3px aqua box-shadow ring, 2px offset), disabled (opacity .45, no motion),
    loading (n/a for static site, defined as aria-busy + reduced affordance)
  - Font weight never changes on hover (no layout shift)
- Tags / chips: pill, Pixelify Sans micro, uppercase, cream on surface-2
- Fact panels: surface bg, 1px border, 4px radius, Pixelify label + Figtree value
- Game marquee band: full-bleed art with warm scrim behind text (guarantees text contrast),
  pixel-notched frame on the art
- Gallery: scroll-snap track with equal inline gutters (first/last items never flush to edge),
  44px circular arrow buttons with accessible names, disabled state at track ends
- Focus ring: 3px aqua box-shadow, 2px offset, on every interactive element
- Empty / loading / error: video poster as loading state; images carry descriptive alt as
  content fallback; galleries readable without JS (track scrolls natively)

## Motion

- Duration scale: fast 120ms / normal 180ms / slow 260ms
- Easing: --ease-out cubic-bezier(0.22, 1, 0.36, 1) for enter; linear-ish for exits
- What animates: transform and opacity ONLY. No box-shadow transitions on hover, no layout
  properties. Buttons lift via transform; states change via background/border color.
- Scroll reveal: single subtle fade + translateY(12px), staggered <= 80ms, one pass
- No infinite decorative animation (hex drift and hero float are removed). The hero video is the
  only ambient motion, and it is skipped under prefers-reduced-motion or save-data
- prefers-reduced-motion: animations swap to a plain fade (or nothing); never a blunt global
  zero that leaves content hidden

## Iconography

- Set: custom, drawn from the brand motif. Hexagon marker (clip-path) and pixel-notch brackets.
  One 24px design grid, one visual weight, stepped corners matching the signature notch.
- No emoji as icons. Icon-only controls have accessible names (gallery arrows, nav toggle).
- Pixelify Sans doubles as the text-label "icon" language for tags and badges.

## Imagery and illustration

- Mode: real game art is the primary material (app icons, screenshots, feature graphics, hero
  video). The shell never competes with it.
- Rules: game art displayed large and full-color; warm scrim (bg at 70-88% over art) whenever
  text sits on it; no grading of the game art itself
- Avoid: gradient blobs, radial haze, floating decorative shapes, stock imagery, abstract
  "tech glow" where a real screenshot belongs
- Text-over-image contrast: guaranteed by the warm scrim token (--scrim), verified per pairing

## Dark mode (in scope; single mode, designed not inverted)

- Base bg: #0c0b15 (L 0.155, deep indigo ink, never #000) | fg: #e7e6f5 (never #fff)
- Elevation ramp: 0.155 -> 0.20 -> 0.245 -> 0.29 lightness steps (bg -> bg-soft -> surface ->
  surface-2). Elevation is lightness; the only shadow is --shadow-overlay for overlays.
- Accents: electric violet #b18cff / electric cyan #5fe9f5 / warm #ffb454, all verified 5.5:1 or
  better on every surface; violet fills carry white at 4.68:1 or better
- Borders are lighter than their surface; no theme-switch animation

## Accessibility

- Contrast: every text pair verified numerically (see Color). AA minimum, most at AAA.
  Interactive boundaries clear 3:1 (border-strong #7d72a3); violet fills carry white at
  4.68:1 (rest) to 6.54:1 (hover).
- Focus: visible, managed (3px aqua ring). Mobile menu moves focus in and returns it (AUDIT.md
  backlog item #16 folded into the rebuild).
- Keyboard: fully operable; targets >= 44px (buttons, gallery arrows, lang chips, nav toggle)
- Color independence: tags and states carry text/shape, never color alone
- Reduced motion: honored in CSS and JS (hero video excluded via JS)
- The AUDIT.md fixes (contrast on primary CTA, label-in-name, footer landmark names, lang-lock
  on the Spanish privacy page) are part of the baseline and must survive the rebuild

## Tokens (source of truth)

```css
:root {
  /* color - arcane arcade alchemy (violet identity, brand-mandated) */
  --color-bg: #0c0b15;
  --color-bg-soft: #161421;
  --color-surface: #211e2d;
  --color-surface-2: #2b283a;
  --color-fg: #e7e6f5;
  --color-muted: #a6a1b9;
  --color-border: #403d51;
  --color-border-strong: #7d72a3;
  --color-accent: #b18cff;
  --color-accent-strong: #894aff;
  --color-accent-strong-hover: #8245ff;
  --color-accent-deep: #6e36f6;
  --color-accent-deep-hover: #6332ed;
  --color-accent-fg: #ffffff;
  --color-aqua: #5fe9f5;
  --color-warm: #ffb454;
  --color-success: #67d283;
  --color-warning: #ffb454;
  --color-error: #f4514f;
  --scrim: rgba(12, 11, 21, 0.82);

  /* type */
  --font-display: "Baloo 2", system-ui, sans-serif;
  --font-body: "Figtree", system-ui, sans-serif;
  --font-micro: "Pixelify Sans", monospace;
  --text-display: clamp(2.4rem, 6vw, 3.05rem);
  --text-h1: 2.44rem;
  --text-h2: 1.95rem;
  --text-h3: 1.56rem;
  --text-lg: 1.25rem;
  --text-body: 1rem;
  --text-sm: 0.875rem;
  --text-micro: 0.75rem;

  /* space (base 8) */
  --space-1: 8px;  --space-2: 16px; --space-3: 24px;
  --space-4: 32px; --space-6: 48px; --space-8: 64px; --space-12: 96px;

  /* radius: exactly two */
  --radius: 4px;
  --radius-pill: 999px;

  /* shadow: defined edge; one overlay shadow only */
  --shadow-overlay: 0 24px 48px -24px rgba(0, 0, 0, 0.8);

  /* motion */
  --dur-fast: 120ms;
  --dur-normal: 180ms;
  --dur-slow: 260ms;
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);

  /* signature: pixel-notch frame (6px step unit) */
  --notch: polygon(0 6px, 6px 6px, 6px 0,
    calc(100% - 6px) 0, calc(100% - 6px) 6px, 100% 6px,
    100% calc(100% - 6px), calc(100% - 6px) calc(100% - 6px), calc(100% - 6px) 100%,
    6px 100%, 6px calc(100% - 6px), 0 calc(100% - 6px));
}
```

- Adapter: plain CSS custom properties (per AGENTS.md; oklch() values may be used directly with
  the hexes above as documented fallbacks)

## Cards and surfaces

- Surfaces: 1px warm border XOR shadow (chose border), 4px radius or pixel notch, padding
  24-32px, elevation by lightness step
- Nesting: no cards inside cards. Fact panels may sit beside art but never inside a card.

## Slop audit

- Date: 2026-12-15 | Result: pre-deslop build scored 3/10 against the checklist. 14 tells found:
  (1) purple/indigo gradient identity, (2) gradient text on hero heading, (3) radial glow haze
  behind hero and page-hero, (4) glowing colored box-shadow on primary CTA, (5) Inter as primary
  face, (6) no modular scale / destructive -0.03em display tracking, (7) hero + identical cards +
  CTA boilerplate with no brief-specific move, (8) icon-tile-above-heading value cards,
  (9) hairline border + diffuse shadow stacked on cards/media/panels, (10) 22px blob radii +
  4 radii defined, (11) image-scale-on-hover default + 4-property hover animation, (12) floating
  decorative hex orbs with infinite drift + infinite hero icon float, (13) repeating-gradient
  stripe texture (dead code), (14) editorial eyebrow kicker (dead code).
- Structural (bare-structure check): the page skeleton itself (hero -> grids -> CTA -> footer) is
  the category default; the rebuild changes composition, not just styling.
- Post-rebuild re-audit (2026-12-15, Firefox headless renders at 1280px and 390px, plus
  prefers-reduced-motion captures of both): **pass**. 13 of 14 tells fixed and verified in the
  render. Tell #1 (indigo hue band) is retained as an explicit brief requirement (studio request,
  documented in the changelog); the gradient is restricted to primary buttons with
  white-contrast-verified stops, and none of its original slop companions (gradient text, glow
  shadows, ambient haze) are present. One borderline accepted: the hero headline is a full
  sentence at display size, but it occupies a two-column hero without dominating the viewport and
  its copy is i18n-locked; recorded rather than regenerated.
- Rendered checklist: layout defects pass (no occlusion, balanced rows, headings attach to their
  content, no overflow, gallery gutters aligned with a scroll affordance). Build correctness pass
  (content visible without JS and under reduced-motion; reveal gated on `html.js` which is now
  set before first paint). Accessibility gate pass (focus ring on every interactive element,
  DOM-order keyboard traversal, targets >= 24px with buttons/arrows at 44px, meaning never by
  color alone, all text pairs AA or better).
- Bugs caught by the render pass and fixed: (a) mobile nav and reveal elements flashed visible
  for one transition period on load because `html.js` was added post-paint; fixed with a tiny
  inline head script. (b) hero game icons stretched to 512px tall (the HTML height attribute
  overrode aspect-ratio); fixed with `height: auto`. (c) Mech Spa feature graphic appeared twice
  on the homepage; the about teaser now shows the hangar screenshot.

## Changelog

- 2026-12-15: initial system. Transposed from the studio's own game art (Ducky Clicker, Mech Spa)
  and name (aether hex). Replaces the dark indigo SaaS default. Direction confirmed with the
  studio: warm arcade alchemy, warm dark only, placeholder logo retained with a drop-in slot.
- 2026-12-15: Phases 1-3 implemented across `build/` (tokens + type, components, composition).
  Deviations recorded: (a) notched surfaces (hero art, marquee art, game banners, CTA band) are
  borderless on purpose - the pixel notch is their edge treatment; hairline borders remain on
  rounded panels (facts, values, contact, gallery items). (b) gallery scroll-snap is `start`
  (was `center`) so items rest with matching gutters. (c) `btn--text` (tertiary rank) is defined
  but currently unused in markup. (d) Font loading moved to `<link rel="preconnect">` + stylesheet
  with trimmed weights (closes AUDIT.md backlog #12); mobile menu focus management added (closes
  #16); inline styles removed in the restructure (closes #18). Phases 4-5 (motion retune,
  cleanup sweep, verification + re-audit) pending.
- 2026-12-15: palette revision at the studio's explicit request: the warm ink / amber system is
  replaced by the violet-indigo identity ("Arcane arcade alchemy"). Slop-checklist tell #1
  (indigo hue band) is now a documented brief requirement, not a default. All craft gains kept:
  gradient restricted to primary buttons with AUDIT.md-verified stops, no gradient text, no glow
  shadows, no ambient haze, notch signature, type trio unchanged. Every contrast pair re-verified
  numerically (see Color); theme-color updated on all 4 pages.
- 2026-12-15: electric tuning at the studio's request. Accent violet lifted to #b18cff, spark
  cyan to #5fe9f5, gradient stops pushed to #894aff -> #6e36f6 (hover #8245ff -> #6332ed) -
  every white-contrast stop re-verified (4.68:1 to 6.54:1). Violet now clears 4.5:1 on
  surface-2 as well (5.50:1), so the former "no violet text on surface-2" caveat is lifted.
  Gradient reach: primary buttons plus subtle violet tints on the page-hero and CTA band
  (color-mix 7% and 9%, contrast-re-checked on both tints).
- 2026-12-15: Phases 4-5 complete. Motion retuned to the 120/180/260ms scale (reveal now
  260ms ease-out with <= 240ms batch stagger in `initReveal`); cleanup sweep done (no dead CSS,
  no inline styles, no-op `gallery--landscape` class dropped). Verification performed with
  Firefox headless renders at 1280px and 390px plus reduced-motion captures; three render bugs
  fixed (post-paint `html.js` flash on mobile nav and reveals, hero icon aspect-ratio stretch,
  duplicated Mech art on home). Re-audit result: pass with one documented exception (indigo band
  as brief requirement). AUDIT.md backlog items #12 (font loading), #16 (mobile nav focus) and
  #18 (inline styles) are closed by this rebuild. Remaining open in AUDIT.md: image payload work
  (now including the 1.6MB Ducky feature graphic on the home marquee, loading-lazy), head
  hygiene, hreflang / language flash, and the JS-only gallery label.

## Appendix - deslop execution plan

Phase 1 - Tokens and type. Replace the `:root` block with the tokens above; swap Inter/Rubik for
Baloo 2 + Figtree + Pixelify Sans; move font loading from CSS `@import` to `<link rel="preconnect">`
+ `<link rel="stylesheet">` with trimmed weights in each page head (also closes AUDIT.md backlog
item #12). Delete all hex/px values that are now tokens.

Phase 2 - Components. Rebuild buttons (3-rank hierarchy, full state matrix, box-shadow focus ring,
no shadow transitions), tags, fact panels, gallery (edge gutters, arrow states), nav, footer,
CTA band (notched frame, no gradient haze), values section (hexagon markers, no icon tiles),
mobile menu (focus in / focus out).

Phase 3 - Composition. Home: asymmetric hero with game art cluster, then alternating full-bleed
game marquee bands replacing the card grid. Games page: each game gets a marquee band with
notched art frame and overlapping fact panel. About: asymmetric story band + marker-led values.

Phase 4 - Motion and cleanup. Remove dead CSS (`hero__grid`, `eyebrow`, `hex-drift`, `float`,
`.cta-band::after`, the logo drop-shadow filter); remove infinite animations; retune reveals to
the duration scale; fold AUDIT.md backlog item #18 (inline styles) into the restructure.

Phase 5 - Verify. Recompute every contrast pair actually in use; keyboard pass (mobile menu,
galleries); reduced-motion pass; run the rendered-page checklist items (layout defects, build
correctness) against a real browser; run the full slop checklist and record the result above.

Out of scope (tracked in AUDIT.md): image payload work (app icon, srcset), head hygiene
(canonical, OG, JSON-LD, robots, sitemap), hreflang / language flash, logo replacement.

Reference mining (transpose, never clone; verify licenses before reusing anything): for game
marquee composition and warm-dark game-studio shells, browse Godly, Land-book, and the Awwwards
game-studio category. Mech Spa's own pixel UI and Ducky Clicker's title lettering remain the
primary references.