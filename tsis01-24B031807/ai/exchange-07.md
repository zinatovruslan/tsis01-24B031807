---
id: 7
date: 2026-12-01
tool: Other AI chat assistant (student believes Gemini; name not confirmed)
model: not visible
stage: debugging (extra exchange)
---
## Prompt summary
Check src/ for bugs and accessibility (alt, focus, contrast, lang).

## Exact prompt
Проверь src/ на баги и доступность (alt, фокус, контраст, lang). Дай список проблем.

## Complete response
Ничего страшного, давайте сделаем всё по шагам и максимально просто. Вы уже прикрепили сами файлы `app.js`, `i18n.js`, `index.html` и `style.css` — я вижу их прямо сейчас, поэтому вам не нужно ничего искать в коде самому.

Ниже — готовый результат **обмена 04 (`debugging`)** по вашим файлам и простой порядок, как с ним поступить.

### 1. Что делать с «запросами» (обмены 04, 05, 06)
(Gemini перечислил порядок действий с шаблонами exchange-04/05/06 и предложил запросы для обменов 05 и 06.)

### 2. Готовый разбор для обмена 04 (баги и доступность в `src/`)

**Запрос (Exact prompt):**
> Проверь src/ на баги и доступность (alt, фокус, контраст, lang). Дай список проблем.

Что найдено в текущих `index.html`, `style.css`, `app.js` и `i18n.js`:

* **Изображения и `alt`:** на странице сейчас нет тегов `<img>`, поэтому пропущенных `alt` на картинках нет. Зато при открытии в браузере в консоли появляется ошибка `404` для `/favicon.ico`, так как в `index.html` не задана иконка сайта.
* **Атрибут `lang`:** в `index.html` изначально стоит `<html lang="en">`, а при переключении языка в `app.js` вызывается `document.documentElement.setAttribute("lang", lang)`. Это работает, но если `window.I18N` или ключ не загрузится, `lang` может остаться прежним.
* **Фокус с клавиатуры:** для `a:focus-visible` и `button:focus-visible` задан `outline: 2px solid var(--accent)`, а `.skip` выезжает при фокусе. Но у `.skip:focus` не задан явный `outline`, а при клике по якорной ссылке в меню фокус остаётся на ссылке, а не переводится на заголовок секции.
* **Контраст цветов:** в светлой теме текст `nav a` использует `--muted` (`#5a6478`) на светлом фоне шапки (`rgba(255, 255, 255, 0.85)`), а в тёмной теме активная кнопка языка получила фикс тёмного текста `#0c0f16`. Мелкие подписи (`0.82rem`–`0.92rem`) и приглушённые серые тексты стоит проверить на контраст отдельно в обоих режимах.
* **Возможные баги в логике и разметке:** в `app.js` используется `el.textContent = d[key]` — безопасно от XSS, но при отсутствии ключа в `i18n.js` текст молча не обновится. Также в `index.html` в разделе «Проекты» в английском тексте по умолчанию остаётся старая фраза про `vibe-coding`, пока не обновите `i18n.js`.

## Output used
The list of suspected problems was used as input for exchanges 04, 05 and 06. Each claim was then verified by running code (see docs/evidence/review-verification.txt).

## Problems found
Claims checked with Claude's help (exchange 04) on 2026-12-01: (1) favicon 404 - not reproduced in headless Chromium, no request seen (plausible on a real server, so a harmless fix was applied); (2) `lang` could stay unchanged if I18N missing - TRUE, page threw 'Cannot read properties of undefined' when i18n.js was blocked; (3) `.skip` has no outline - FALSE, it gets `outline: solid 2px` from `a:focus-visible`; (4) focus does not move to the section after anchor click - not a real problem (no focusable content inside sections; browser handles it); (5) contrast of muted text - measured, all >= 5.5:1 in both themes; (6) old vibe-coding text in Projects - TRUE, replaced by the real projects text.

## Changes made
No code changes in this exchange itself; changes were made in exchanges 04, 05 and 06.

## Verification sources
src/index.html, src/style.css, src/app.js, src/i18n.js; Playwright run and contrast calculation in docs/evidence/review-verification.txt.
