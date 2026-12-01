# Agent instructions

## Scope
Static one-page personal website (kk/ru/en) for Ruslan Zinatov. No backend, no auth, no external assets.

## Commands
- Run locally: `cd src && python3 -m http.server 8000`
- Check: open the page, click KK / RU / EN, resize to 375 px width.

## Conventions
- All visible text lives in `src/i18n.js` (keys like `edu.uni`); HTML only holds `data-i18n` keys with English fallback text.
- Every language must have the same set of keys.
- Required markers: `data-testid="lang-kk|lang-ru|en"`, `data-section="intro|education|subjects|activities|projects|plans|contact|privacy"`.
- `<html lang>` must change with the language. UTF-8, viewport meta, meaningful title.
- Plain HTML/CSS/JS, no frameworks, no CDN, no `http://` links.
- Never add phone, address, grades, documents or private photos.

## Acceptance criteria
See `docs/requirements.csv` (AC-01..AC-08) and `docs/tests.csv`.

- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
