---
id: 2
date: 2026-11-30
tool: Claude (claude.ai chat)
model: Claude Sonnet 5.5
stage: implementation
---
## Prompt summary
Student gave real personal data; assistant generated the website and documentation.

## Exact prompt
Student message: Student ID 24B031807; Zinatov Ruslan; group Tue 16-19; Information Systems, 3rd year; 125 High School of Taldyqorgan (private); subjects Calculus, Web Developing, OOP, ADS; hobbies training, games, photography (sunsets, perfect frame); no achievements; no extracurricular; plan: graduate and get a good position with high salary; Kazakh native, Russian almost native, English B1; no public contacts. (Original in Russian/English.)

## Complete response
Assistant created src/index.html, style.css, app.js, i18n.js (kk/ru/en), filled the template docs, CSVs, Mermaid diagrams and wireframes. (Full text: chat transcript.)

## Output used
All of src/ and the docs.

## Problems found
Contact method was missing (student wanted none public); resolved by pointing to the course Teams channel.

## Changes made
Student must re-read all three language versions and correct anything inaccurate.

## Verification sources
Course template and Submission Guide rules (data-testid, data-section, HTML lang).
