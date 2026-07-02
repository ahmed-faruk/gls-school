# QA Pass — GH-5

Automated checks (browser automation was unavailable in this session, so a full interactive
pass — mobile/desktop breakpoints, click-through, map iframe load — still needs a manual
run in an actual browser before closing GH-5):

- [x] `index.html` parses without HTML errors
- [x] `script.js` has valid JS syntax (`node -c`)
- [x] All 74 `data-i18n` keys used in `index.html` exist in both `ar` and `en` dictionaries in `script.js`, with no orphaned or missing keys
- [ ] Manual: open `index.html` directly in a browser, verify layout at 360px / tablet / desktop widths
- [ ] Manual: click the language toggle, confirm text swaps and `dir` flips between `rtl`/`ltr`, and the choice persists on reload
- [ ] Manual: submit the registration form empty — confirm inline validation errors appear
- [ ] Manual: submit the registration form filled in — confirm a pre-filled `mailto:` opens and the on-page confirmation banner appears
- [ ] Manual: confirm the Google Maps iframe loads

## QA Pass — GH-7 (2026 visual refresh)

Automated checks (browser automation was unavailable in this session again — a manual
interactive pass across breakpoints is still needed before closing GH-7):

- [x] `index.html` parses without HTML errors after reordering Testimonials after Hero
- [x] `script.js` has valid JS syntax (`node -c`) after adding `initScrollReveal()`
- [x] i18n keys unchanged by the reorder/restyle — still all 74 covered in both dictionaries
- [x] New palette contrast checked (WCAG formula, manual script): all text/background/button pairs pass AA (ratios 5.85–14.74, see calc below)
- [ ] Manual: 320px, 375px, 768px, 1024px, 1440px widths — no horizontal scroll, organic hero blobs and gallery shapes don't overflow or obscure text
- [ ] Manual: RTL (Arabic, default) mirrors correctly at every breakpoint, including hero blob placement
- [ ] Manual: scroll-reveal — sections fade/slide in once as they enter viewport; confirm content is present (not blank) even if JS is disabled (view page source / disable JS and reload)
- [ ] Manual: enable "prefers-reduced-motion: reduce" in OS/browser settings, confirm reveal transitions are skipped (content just appears)
- [ ] Manual: confirm Testimonials now appears directly after the Hero, before Quick Facts/About

### Contrast check detail (WCAG relative luminance formula)
| Pair | Ratio | Result |
|---|---|---|
| Text on surface | 14.74 | AA pass |
| Text on surface-alt | 13.14 | AA pass |
| White text on primary button | 5.95 | AA pass |
| Primary link on surface | 5.85 | AA pass |
| Muted text on surface | 5.97 | AA pass |
| Footer white on primary-dark | 9.52 | AA pass |

## QA Pass — GH-9 (full redesign: "The Copybook" via the frontend-design skill)

GH-9 replaces the GH-3/GH-7 palette entirely and rewrites all copy per
`projects/gls-school/technical-designs/frontend-design-redesign.md` (apexyard
fork). Browser automation was unavailable again in this session — this is a
bigger visual change than GH-7, so the manual pass below matters more than usual
before merging:

- [x] `index.html` parses without HTML errors
- [x] `script.js` has valid JS syntax (`node -c`) after replacing `initScrollReveal()` with `initHeroBaseline()` + `initProgramsPath()`
- [x] i18n keys unchanged in count/shape — 74/74, no orphaned or missing keys, despite full copy rewrite
- [x] New "Copybook" palette contrast checked (WCAG formula): ink/pencil-gray/pen-red-text on paper, white on pen-red button, all pass AA (ratios 4.99–10.67); raw `--pen-red` (#C5432B) is AA-large only (4.10) so it's restricted to large/bold text, icon borders, and decorative use — small text/links use `--pen-red-text` (#A83722, 5.34)
- [x] CSS brace balance sanity check (123/123)
- [x] Self-critique pass: removed a dead `.hero-inner::before` rule and a redundant nested `position: relative` left over from drafting
- [ ] Manual: 320/375/768/1024/1440px — hero "page-fold" divider, folded card corners, and testimonial margin-rule don't break or overflow at any width
- [ ] Manual: RTL (Arabic, default) — card fold corner and testimonial margin rule mirror to the correct side (verify the `[dir="rtl"]` overrides in `styles.css`)
- [ ] Manual: hero baseline animates from dotted to solid once on load; programs path draws in once on scroll into view; both skip straight to their end state under `prefers-reduced-motion: reduce`
- [ ] Manual: confirm content (headline, program cards, etc.) is fully present/readable even before/without the animations firing (no JS = no dashoffset transition, but nothing is hidden)
- [ ] Manual: Fraunces/Amiri display fonts load and fall back gracefully if the Google Fonts request fails (body text must stay on system fonts regardless)
- [ ] Manual: re-run the GH-5 form/nav/map checklist (logic unchanged, but styling around inputs/buttons changed materially)

### Contrast check detail — Copybook palette
| Pair | Ratio | Result |
|---|---|---|
| Ink on paper | 10.67 | AA pass |
| Pencil-gray on paper | 6.23 | AA pass |
| White on pen-red button | 4.99 | AA pass |
| pen-red-text (dark variant) on paper | 5.34 | AA pass |
| Raw pen-red on paper | 4.10 | AA-large only — restricted to large/bold/decorative use |
| Ink on paper-alt | 9.56 | AA pass |
| Paper on ink (footer) | 10.67 | AA pass |

## QA Pass — GH-11 (simplification, screenshot-verified)

Unlike every prior pass, this one was actually rendered and inspected: installed headless
Chromium via `npx playwright install chromium` and screenshotted the real page at multiple
widths/languages before calling anything done — closing the gap that let #6/#8/#10 ship
unseen.

### What the first screenshot (pre-fix) showed was wrong
- Section backgrounds barely differed in tone — the whole page read as one flat beige block
- The hero SVG illustration (a squiggly hand-drawn line on ruled paper) looked like amateur
  clip-art, not a premium placeholder
- Weak typographic contrast/hierarchy overall

### What changed
- Removed the hero SVG illustration, the animated dotted/solid baseline SVG, and the
  animated programs-path SVG (all "Copybook"-specific, all unverified before this pass)
- One confident accent color (`--accent`, a warm red) instead of a multi-hue thematic
  palette; clear alternating white/`--surface`/dark-band section rhythm
- Larger, bolder system-font type scale; simple solid-color placeholder blocks (gallery,
  hero media) instead of illustrated SVGs
- Dropped the Google Fonts (Fraunces/Amiri) dependency — one less unverified variable
- Found and fixed via a second screenshot: the header logo text ("مدرسة جلوريز للغات")
  wrapped to 3 lines at 375px width, breaking the header — fixed by hiding the text below
  520px and keeping just the logo mark, plus `white-space: nowrap` + ellipsis above that

### Verified via screenshot (not just static checks)
- [x] Desktop (1440px), Arabic/RTL — clean section rhythm, no overlap, hero/cards/testimonials all read correctly
- [x] Desktop (1440px), English/LTR (toggled live via the actual `#lang-toggle` button) — mirrors correctly, no leftover RTL artifacts
- [x] Mobile (375px), Arabic/RTL — header fixed after the wrap bug found above; hero/CTA/media stack correctly
- [x] HTML parse, `node -c script.js`, i18n key parity (74/74), CSS brace balance (109/109)
- [x] WCAG AA contrast on the simplified palette — all pairs pass (4.99–16.84 ratio, see table below)
- [ ] Manual: 768px/1024px tablet widths (not screenshotted this pass — spot-check before merging)
- [ ] Manual: form validation/mailto submission, nav toggle click, map iframe (logic unchanged since GH-9, but re-verify after the markup/CSS changes)
- [ ] Manual: `prefers-reduced-motion` — no longer has custom animations to gate (only the existing `.btn-primary:hover` transform), so low risk, but worth a quick check

### Contrast check detail — simplified palette
| Pair | Ratio | Result |
|---|---|---|
| Ink on white | 14.94 | AA pass |
| Ink on surface (tan band) | 13.24 | AA pass |
| Muted text on white | 5.72 | AA pass |
| White on accent button | 4.99 | AA pass |
| Accent-dark link on white | 7.26 | AA pass |
| White on dark surface band | 16.84 | AA pass |
| White/70% on dark surface (fact labels) | 8.03 | AA pass |

## QA Pass — GH-13 (warm organic + motion, screenshot-verified)

Direction pivoted mid-ticket per stakeholder feedback: bento grid dropped (SaaS-flavored),
replaced with the warm organic education style (floating blob shapes, wavy section
dividers, friendly rounded cards with colored icon badges). Kept: El Messiri + Cairo
bilingual Google Fonts, vibrant palette, full named-motion list.

### Verified via screenshot (headless Chromium)
- [x] Desktop 1440px AR: blobs + wave divider + colorful fact cards render; El Messiri display font visibly loaded
- [x] Desktop 1440px EN (toggled via real `#lang-toggle` click): mirrors LTR correctly, Latin El Messiri renders
- [x] Mobile 375px AR: header intact, blobs/wave/cards stack correctly
- [x] Why-Us cards reveal on real scroll (`scrollIntoViewIfNeeded`) with stagger — full-page captures show opacity 0 only because they don't scroll (tool artifact, not a bug; verified via page.evaluate)
- [x] Reduced-motion emulation: all content visible, ambient animations disabled
- [x] Two-frame hero capture confirms entrance animation completes (not stuck hidden)

### Bugs caught and fixed by this loop
- Reduced-motion cascade: `html.js .reveal` outranked the reduced-motion override, leaving
  tiles invisible — fixed by matching specificity inside the media query
- Contrast: white small text on the light gradient stops (coral #ff6b52 = 2.81, sky = 2.62,
  mint = 2.32) failed AA — fact-card gradients darkened so the lightest stop passes
  (#cc4428 = 4.75, #33739e = 5.14, #25805b = 4.86); lighter hues kept only on decorative
  aria-hidden icon badges and blobs

### Static checks
- [x] `node -c script.js`, HTML parse, CSS brace balance (156/156)
- [x] i18n key parity: 74/74 both dictionaries, no orphans

### Remaining manual
- [ ] 768px tablet spot-check
- [ ] Form/nav/map functional re-check (logic untouched)
