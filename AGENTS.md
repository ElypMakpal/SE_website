# AGENTS.md — instructions for AI coding agents

## Scope
Static trilingual (kk / ru / en) personal website of Makpal for the KBTU Software Engineering TSIS #01.
Hosted on InfinityFree (Apache, static files only).

## Commands
- No build step. Preview: `python -m http.server 8000`
- Syntax check: `node --check js/main.js && node --check js/i18n.js`

## Conventions
- Plain HTML5 + CSS3 + vanilla JavaScript. No frameworks, no npm packages, no backend.
- All visible texts live only in `js/i18n.js`, with the same keys for `kk`, `ru` and `en`.
- HTML uses `data-i18n="path.to.key"` for text and `data-i18n-attr="attribute:path.to.key"` for attributes.
- Lists (courses, projects, galleries) are rendered by `js/main.js` from `i18n.js` data with `textContent` (no user input, no `innerHTML` for texts).
- Colours and fonts come from CSS variables in `css/style.css`.
- Semantic HTML, one `<h1>`, `<h2>` per section.
- Never add: phone number, home address, grades, exam scores, documents, analytics or tracking cookies.
- The only external data flow is the feedback form (`initFeedback` in main.js) → FormSubmit → owner's email. Keep it minimal: rating, optional name, comment. Do not add email/phone fields.
- Never invent facts, achievements or projects.

## Acceptance criteria
- Every text exists in all three languages; switching works on every section and on the 404 page.
- `<html lang>`, `<title>` and meta description update on switch; choice is remembered.
- Layout works at 360px, 768px and 1280px; mobile menu opens and closes (also with Esc).
- All images have alt text in the current language; missing images are hidden.
- No console errors; site opens over HTTPS; unknown URLs show the custom 404 page.
