# Testing, security and quality

## Automated checks
Playwright (Chromium) script run locally on 2026-11-30 against desktop (1280 px) and mobile (375 px): language switching, html lang, sections, horizontal scroll, alt text, console errors, persistence, translation key parity, blocked storage, privacy patterns. Results: `tests.csv` T-01..T-11 and later T-17..T-19 (all PASS), screenshots in `docs/evidence/`.

## Manual user testing
The student personally checked the deployed site (T-12..T-16, reported by the student on 2026-12-01). T-16 was done with another person, who completed the scenario (find Education, switch to Kazakh) successfully, as reported by the student.

## Defects and corrections
- Found during self-review: anchor links could hide under the sticky header. Fix: `scroll-margin-top` on sections (included in the final CSS).
- Dark mode: active language button had white text on light blue, contrast 2.61:1 (below 4.5:1). Fixed with dark text colour (T-17). Fixed in final CSS.
- Another AI claimed the skip link had no outline and a possible favicon 404; the outline claim was false, the favicon fix was applied as a precaution (see `05_ai_review.md`).
- Missing i18n.js crashed the script (T-18): fixed with a guard and English fallback.
- The menu label for screen readers stayed English on Kazakh and Russian pages (T-19): fixed with a translated label (key `nav.label`).
- No defects were reported by the second tester.

## HTTPS, input validation, secrets, authentication, failure handling, backup
- HTTPS: InfinityFree subdomain served over HTTPS; no `http://` assets (T-08).
- Input validation: the site has no inputs or forms.
- Secrets: none in the repository; FTP/hosting passwords are never committed.
- Authentication: none (`has_auth` is false).
- Graceful failure: works if localStorage is blocked (T-10); English fallback if JS fails.
- Backup: full source in public GitHub repository and local copy.
