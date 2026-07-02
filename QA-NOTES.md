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
