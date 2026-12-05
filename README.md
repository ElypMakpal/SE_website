# Makpal Elyp (Элып Мақпал) — personal website (Software Engineering, TSIS #01)

A static, trilingual (Kazakh / Russian / English), responsive personal website of Makpal Elyp,
a third-year Information Systems student at KBTU.

## Features
- One-page site: About, Education, Courses, Projects, Hobbies, Contact
- Language switcher KZ / RU / EN on every screen; choice saved in `localStorage` and in the URL (`?lang=kk|ru|en`)
- `<html lang>`, page title and meta description change with the language
- Responsive layout (mobile menu below 768px), photo galleries with lightbox
- Accessibility: skip link, semantic HTML, alt texts, visible focus, WCAG AA colours, `prefers-reduced-motion`
- Feedback form: emoji rating (1–5) + comment, sent to the owner's email via FormSubmit (AJAX). Validation messages in kk/ru/en. First submission requires one-time activation from the FormSubmit email.
- Custom 404 page, HTTPS redirect via `.htaccess`
- No frameworks, no build step, no own backend, no tracking cookies

## File structure
```
index.html        main page
404.html          error page
.htaccess         HTTPS redirect, 404 page, UTF-8
css/style.css     styles ("Strawberry Cream" palette)
js/i18n.js        all texts in kk / ru / en
js/main.js        language switching, rendering, menu, animations, lightbox
images/           profile.jpg, latte-1..6.jpg, mountains-1..3.jpg
files/unsiz-un.pdf  team magazine «Үнсіз үн» (compressed)
README.md
AGENTS.md
LICENSE           MIT for code; content rights listed inside
vercel.json       security headers for the backup deployment on Vercel
docs/             sitemap, Mermaid diagrams, initial AI prompt
tests/            automated Playwright checks (run_tests.py) and results
```

## Run locally
Open `index.html` in a browser, or run a local server:
```
python -m http.server 8000
```
then open http://localhost:8000

## Deploy to InfinityFree
1. Create an InfinityFree account and a free subdomain.
2. Open File Manager (or connect via FTP) and go to the `htdocs` folder.
3. Upload all files and folders (including `.htaccess`).
4. In the control panel, install the free SSL certificate for the subdomain.
5. Open the `https://` address and check all three languages.

## Tests
```
pip install playwright && python -m playwright install chromium
python3 tests/run_tests.py
```

## Editing texts
All texts are in `js/i18n.js`. Every key must exist in `kk`, `ru` and `en`.

## Credits and licenses
- Fonts: Playfair Display and Inter (Google Fonts, SIL Open Font License 1.1)
- Icons: simple inline SVG drawn for this project
- Magazine «Үнсіз үн» (files/unsiz-un.pdf): team work of 14 KBTU students, publish only with the team's permission
- Photos: all photos are owned by Makpal.
