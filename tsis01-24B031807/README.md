# TSIS #01 personal website

## Student
Zinatov Ruslan, ID 24B031807, group Tue 16-19. KBTU, Information Systems, 3rd year.

## Links
- Public site (HTTPS): see `submission/04_Demo.txt`
- Release tag: `v1.0`

## Scope
A one-page personal website in Kazakh, Russian and English (kk/ru/en) with sections:
intro, education, subjects, activities, projects, plans, contact, privacy.
No login, no forms, no database, no cookies. Works on desktop and mobile.

## How to run
No build step. Open `src/index.html` in a browser, or run `cd src && python3 -m http.server 8000`
and open http://localhost:8000. To deploy: upload the contents of `src/` into `htdocs/` on InfinityFree.

## Repository map
- `src/` - website (index.html, style.css, app.js, i18n.js = all translated text)
- `docs/` - requirements, privacy, design, testing, AI review, deployment, reflection, checkpoints
- `docs/diagrams/` - Mermaid sources, sitemap, wireframes
- `docs/evidence/` - screenshots, initial prompt, first output
- `ai/` - AI exchanges
- `submission/` - files for the submission form

> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.
