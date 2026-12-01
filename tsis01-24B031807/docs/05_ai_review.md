# AI workflow and agentic review

## Context given to the agent
Requirements (FR/NFR/US/AC from `requirements.csv`), repository map, constraints (static site, no libraries, markers `data-testid` and `data-section`), and the four files in `src/`. Tools: Claude (exchanges 01-06), another AI assistant (exchange 07, extra). R-04 and R-05 come from exchange 07. Every finding was verified by running code, not just accepted.

## Review findings

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | Add a favicon so the browser does not request a missing /favicon.ico (404) | accepted | Cheap and harmless; 404 was not reproduced in headless Chromium, but is likely on a real server | src/index.html (`<link rel="icon" href="data:,">`) |
| R-02 | Guard app.js against a missing i18n.js and fall back to English text for a missing key | accepted | Verified real bug: page threw "Cannot read properties of undefined" when i18n.js was blocked | src/app.js, test T-18, docs/evidence/review-verification.txt |
| R-03 | Add `<meta name="color-scheme" content="light dark">` | accepted | Browser draws the correct dark/light base immediately; no downside | src/index.html |
| R-04 | "The skip link has no explicit outline" (claim from exchange 07) | corrected | Wrong as stated: it already gets `outline: solid 2px` from `a:focus-visible`. The real problem found was different: white text on the light-blue accent in dark mode (contrast 2.61:1) on both the skip link and the active language button. Fixed with `--on-accent` (now 7.35:1) | src/style.css, test T-17, review-verification.txt |
| R-05 | Move focus to the section heading with JavaScript after clicking a menu link | rejected | Sections have no focusable content and the browser already sets the navigation start point; extra JS adds complexity and risk without benefit | docs/evidence/review-verification.txt (Tab test after anchor click) |

Security and dependability notes: no inputs or forms, no external scripts or fonts, `textContent` (not `innerHTML`) so no XSS, no secrets in the repository, no `http://` assets (T-08).
| R-06 | Translate the nav aria-label (found in exchange 04) | accepted | Real bug: screen reader label stayed English on kk/ru pages | src/i18n.js, src/app.js, test T-19, docs/evidence/debug-check-04.txt |
