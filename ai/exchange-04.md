---
id: 4
date: 2026-12-01
tool: Claude (claude.ai chat)
model: Claude Sonnet 5.5
stage: debugging
---
## Prompt summary
Check src/ for bugs and accessibility (alt, focus, contrast, lang) and list the problems. (Performed on 2026-12-01 after exchanges 05-06 were recorded; the stage label stays "debugging". The files of src/ and the requirements were available to the assistant from earlier in the same chat.)

## Exact prompt
Проверь src/ на баги и доступность (alt, фокус, контраст, lang). Дай список проблем.

## Complete response
Checked src/ with a real browser (Playwright/Chromium), results in docs/evidence/debug-check-04.txt.

Problems list:
1. **Real bug (fixed):** `<nav aria-label="Main">` stayed English when the page was switched to Kazakh or Russian, so a screen reader would announce an English label on a kk/ru page. Fix: new key `nav.label` in i18n.js (kk, ru, en) and app.js sets the nav aria-label with the other texts.
2. **alt:** the page has no <img>, so no missing alt. No problem.
3. **Focus:** every link and button has a visible outline when reached by keyboard (2-3 px); the skip link gets an outline too; keyboard order is skip link, 8 nav links, KK, RU, EN; Enter on a language button switches the language. No problem.
4. **Contrast:** light and dark text colours measured earlier are all at least 5.5:1; the accent-colour button text was already fixed (7.35:1 dark theme, 5.67:1 light). No problem.
5. **lang:** <html lang> changes to kk, ru and en correctly. Earlier found: if i18n.js fails to load, the script crashed (already fixed with a guard, exchange 06).
6. **Other checks, no problem:** no duplicate ids, headings H1 then H2s in order, landmarks header/nav/main/footer present, touch targets at least 24 px, no horizontal scroll at 320 px and 375 px, zoom not blocked.
7. **Minor, not changed:** language buttons are labelled only KK/RU/EN (abbreviations). Acceptable; a longer label would be a possible future improvement.

## Output used
The problem list; fix for item 1 applied.

## Problems found
Nav aria-label not translated (item 1).

## Changes made
src/i18n.js (new key nav.label), src/app.js (sets nav aria-label), src/index.html (nav aria-label default "Main navigation"). Re-ran 32 automated checks: all PASS.

## Verification sources
docs/evidence/debug-check-04.txt (Playwright run and output), docs/evidence/local-test-output.txt.
