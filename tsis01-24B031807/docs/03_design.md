# Design

## Sitemap and wireframes
See `diagrams/sitemap.mmd` and `diagrams/wireframes.md` (desktop and mobile).

## UML diagrams
- Sequence diagram: `diagrams/sequence_language_switch.mmd`
- Component diagram: `diagrams/component.mmd`

## Architecture and page structure
Static site, no server code. `index.html` holds the structure; `style.css` the look; `i18n.js` all texts in 3 languages; `app.js` switches language (with an English fallback if the texts file is missing). Each content block is a `<section data-section="...">`.

## Navigation
One page. The header has anchor links to each section and the language buttons. Same header is always visible (sticky), so the visitor never gets lost.

## Language switching
Buttons `data-testid="lang-kk|lang-ru|lang-en"`. On click `app.js` replaces the text of every element with `data-i18n`, sets `<html lang>`, `<title>` and meta description. English text is also in the HTML as a fallback if JavaScript fails.

## Storage
Only the chosen language in `localStorage` (key `lang`), wrapped in try/catch. No cookies, no database.

## Design decisions and trade-offs
1. **One page instead of many pages.** Simple, fast, language buttons exist once. Trade-off: a long page; mitigated by sticky navigation.
2. **Translations in JavaScript (`i18n.js`) instead of 3 copies of HTML.** Easy to maintain and keep consistent. Trade-off: text appears after JS runs and search engines see mostly English; accepted for a course portfolio, English fallback kept in HTML.
3. **No CSS framework.** Smaller and fully controlled. Trade-off: more hand-written CSS.

## Reused components
None. No libraries, fonts or images (see `LICENSES.md`).

## Visual redesign
The student redesigned the look himself by replacing `src/style.css` (cards with shadows, blurred sticky header, pill-style language switcher). HTML, texts and scripts were not changed; all automated tests were re-run and passed (32/32).
