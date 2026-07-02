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
