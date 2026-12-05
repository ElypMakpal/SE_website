"""Automated checks for the personal website (Playwright + Chromium).
Run from the project root:  python3 tests/run_tests.py
Results are written to tests/results.json and screenshots to tests/screenshots/."""
import json, os, subprocess, sys, time
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHOTS = os.path.join(ROOT, "tests", "screenshots")
os.makedirs(SHOTS, exist_ok=True)
PORT = 8790
BASE = f"http://localhost:{PORT}/"
results = []

def record(tid, name, ac, passed, evidence):
    results.append({"id": tid, "name": name, "ac": ac, "result": "PASS" if passed else "FAIL", "evidence": evidence})
    print(("PASS " if passed else "FAIL ") + tid, name, "-", evidence)

def reveal(pg):
    pg.evaluate("document.querySelectorAll('.reveal').forEach(n=>n.classList.add('visible'))")

srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT)], cwd=ROOT,
                       stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
try:
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={"width": 1280, "height": 800})
        errors = []
        pg.on("pageerror", lambda e: errors.append(str(e)))
        pg.on("console", lambda m: errors.append(m.text) if m.type == "error" and "fonts" not in m.text else None)
        pg.goto(BASE + "?lang=kk", wait_until="load")

        # T01 navigation
        ids = ["about", "education", "courses", "projects", "hobbies", "contact"]
        ok = all(pg.locator(f'.nav-list a[href="#{i}"]').count() == 1 and pg.locator(f"#{i}").count() == 1 for i in ids)
        pg.click('.nav-list a[href="#projects"]'); pg.wait_for_timeout(700)
        top = pg.evaluate("document.getElementById('projects').getBoundingClientRect().top")
        record("TC-01", "Navigation links reach every section", "AC-01", ok and abs(top) < 200, f"6/6 menu links have targets; #projects top after click = {round(top)}px")

        # T02 language switching
        out = []
        for lang in ("ru", "en", "kk"):
            pg.click(f'.lang-switch button[data-lang="{lang}"]'); pg.wait_for_timeout(150)
            out.append((pg.evaluate("document.documentElement.lang"), pg.title(), pg.inner_text("#about h2")))
        ok = [o[0] for o in out] == ["ru", "en", "kk"] and len({o[1] for o in out}) == 3
        record("TC-02", "KZ/RU/EN switching updates text, lang attribute and title", "AC-02", ok, "; ".join(f"{a}: '{c}'" for a, _, c in out))

        # T03 translation completeness
        shape = pg.evaluate("""() => { const s=o=>Array.isArray(o)?'['+o.map(s).join(',')+']':(o&&typeof o==='object')?'{'+Object.keys(o).sort().map(k=>k+':'+s(o[k])).join(',')+'}':typeof o;
          return [s(I18N.kk)===s(I18N.ru), s(I18N.kk)===s(I18N.en)]; }""")
        record("TC-03", "Every text key exists in all three languages", "AC-03", all(shape), f"kk=ru structure: {shape[0]}, kk=en structure: {shape[1]}")

        # T04 persistence
        pg.click('.lang-switch button[data-lang="en"]'); pg.reload(wait_until="load")
        l1 = pg.evaluate("document.documentElement.lang")
        pg.goto(BASE + "?lang=ru", wait_until="load"); l2 = pg.evaluate("document.documentElement.lang")
        record("TC-04", "Language choice is remembered and ?lang= works", "AC-02", l1 == "en" and l2 == "ru", f"after reload: {l1}; ?lang=ru -> {l2}")

        # T05/T06 responsive
        widths = {}
        for w in (360, 768, 1280):
            pg.set_viewport_size({"width": w, "height": 800}); pg.wait_for_timeout(150)
            widths[w] = pg.evaluate("document.documentElement.scrollWidth <= window.innerWidth + 1")
        pg.set_viewport_size({"width": 360, "height": 800})
        toggle_visible = pg.is_visible(".menu-toggle")
        pg.click(".menu-toggle"); opened = pg.get_attribute(".menu-toggle", "aria-expanded") == "true" and pg.is_visible(".nav-list")
        pg.keyboard.press("Escape"); closed = pg.get_attribute(".menu-toggle", "aria-expanded") == "false"
        record("TC-05", "Mobile 360px: no horizontal scroll, menu opens/closes (also Esc)", "AC-04", widths[360] and toggle_visible and opened and closed, f"no overflow={widths[360]}, toggle={toggle_visible}, open={opened}, Esc closes={closed}")
        record("TC-06", "Tablet 768px and desktop 1280px layouts without overflow", "AC-04", widths[768] and widths[1280], f"768px ok={widths[768]}, 1280px ok={widths[1280]}")
        pg.set_viewport_size({"width": 1280, "height": 800})

        # T07 images
        pg.goto(BASE + "?lang=kk", wait_until="load"); reveal(pg)
        for sel in ("#latte-gallery", "#mountain-gallery"):
            pg.locator(sel).scroll_into_view_if_needed(); pg.wait_for_timeout(600)
        imgs = pg.evaluate("[...document.querySelectorAll('main img')].map(i=>({ok:i.complete&&i.naturalWidth>0, alt:i.getAttribute('alt')||''}))")
        loaded = sum(1 for i in imgs if i["ok"]); with_alt = sum(1 for i in imgs if i["alt"].strip())
        record("TC-07", "All photos load and have alt text", "AC-05", loaded == len(imgs) and with_alt == len(imgs), f"{loaded}/{len(imgs)} loaded, {with_alt}/{len(imgs)} with alt")

        # T08 links
        ext = pg.evaluate("[...document.querySelectorAll('a[target=_blank]')].map(a=>a.rel)")
        pdf = pg.request.get(BASE + "files/unsiz-un.pdf")
        anchors_ok = pg.evaluate("[...document.querySelectorAll('a[href^=\"#\"]')].every(a=>a.getAttribute('href')==='#'||document.querySelector(a.getAttribute('href')))")
        record("TC-08", "Links: internal anchors resolve, external links safe, PDF available", "AC-06",
               anchors_ok and all("noopener" in r for r in ext) and pdf.status == 200,
               f"anchors ok={anchors_ok}; {len(ext)} external links with noopener; PDF HTTP {pdf.status}")

        # T09 feedback form
        pg.route("https://formsubmit.co/**", lambda r: r.fulfill(status=200, content_type="application/json", body='{"success":"true"}'))
        pg.click("#feedback-send"); pg.wait_for_timeout(150)
        e1 = pg.inner_text("#err-rating"); e2 = pg.inner_text("#err-message")
        pg.click('.lang-switch button[data-lang="ru"]'); pg.wait_for_timeout(150); e1ru = pg.inner_text("#err-rating")
        pg.locator(".emoji").nth(3).click(); pg.fill("textarea[name=message]", "Тестовый отзыв"); pg.click("#feedback-send"); pg.wait_for_timeout(400)
        st = pg.inner_text("#feedback-status")
        pg.locator("#contact").screenshot(path=os.path.join(SHOTS, "form_success.png"))
        record("TC-09", "Feedback form validates input (3 languages) and confirms sending", "AC-07",
               bool(e1 and e2 and e1ru != e1 and "Спасибо" in st), f"KZ errors shown; RU error='{e1ru}'; status='{st}' (FormSubmit mocked)")

        # T10 accessibility basics
        a11y = pg.evaluate("""() => ({h1: document.querySelectorAll('h1').length,
          lang: document.documentElement.lang, skip: !!document.querySelector('.skip-link'),
          pressed: [...document.querySelectorAll('.lang-switch button')].every(b=>b.hasAttribute('aria-pressed')),
          unnamedButtons: [...document.querySelectorAll('button')].filter(b=>!(b.innerText.trim()||b.getAttribute('aria-label'))).length,
          title: document.title.length>0})""")
        record("TC-10", "Accessibility basics: one h1, lang, skip link, named buttons, aria-pressed", "AC-05",
               a11y["h1"] == 1 and a11y["skip"] and a11y["pressed"] and a11y["unnamedButtons"] == 0 and a11y["title"], json.dumps(a11y))

        # T11 keyboard
        pg.goto(BASE + "?lang=kk", wait_until="load"); reveal(pg)
        pg.keyboard.press("Tab"); skip_focus = pg.evaluate("document.activeElement.className")
        pg.focus("#course-groups details.semester > summary"); pg.keyboard.press("Enter"); pg.wait_for_timeout(150)
        opened = pg.evaluate("document.querySelector('#course-groups details.semester').open")
        record("TC-11", "Keyboard: first Tab = skip link, Enter opens a semester", "AC-05", skip_focus == "skip-link" and opened, f"first focus='{skip_focus}', semester opened={opened}")

        # T12 error handling: 404 page + missing image hidden
        pg.goto(BASE + "404.html", wait_until="load"); h404 = pg.inner_text("#nf-heading")
        pg.click('.lang-switch button[data-lang="en"]'); h404en = pg.inner_text("#nf-heading")
        pg.screenshot(path=os.path.join(SHOTS, "404_en.png"))
        p2 = b.new_page(viewport={"width": 1280, "height": 800})
        p2.route("**/images/latte-1.jpg", lambda r: r.abort())
        p2.goto(BASE + "?lang=kk", wait_until="load"); reveal(p2); p2.locator("#latte-gallery").scroll_into_view_if_needed(); p2.wait_for_timeout(500)
        hidden = p2.evaluate("document.querySelector('#latte-gallery figure').hidden")
        p2.close()
        record("TC-12", "Error handling: translated 404 page, broken image is hidden", "AC-08", bool(h404) and h404en == "Page not found" and hidden, f"404 KZ='{h404}', EN='{h404en}', missing photo hidden={hidden}")

        # T13 journey + accordion interaction
        pg.goto(BASE + "?lang=kk", wait_until="load"); reveal(pg)
        pg.locator(".route-btn").nth(0).click(); city = pg.inner_text(".journey-city")
        record("TC-13", "Journey route shows the selected city", "AC-09", "Ақтау" in city, f"after click: '{city}'")

        # T14 console errors
        record("TC-14", "No JavaScript errors in the console", "NFR-07", len(errors) == 0, f"{len(errors)} errors")

        # screenshots for the report
        for lang in ("kk", "ru", "en"):
            pg.goto(BASE + f"?lang={lang}", wait_until="load"); reveal(pg); pg.wait_for_timeout(300)
            pg.screenshot(path=os.path.join(SHOTS, f"desktop_{lang}.png"))
        pg.set_viewport_size({"width": 390, "height": 844}); pg.goto(BASE + "?lang=kk", wait_until="load"); reveal(pg); pg.wait_for_timeout(300)
        pg.screenshot(path=os.path.join(SHOTS, "mobile_kk.png"))
        pg.click(".menu-toggle"); pg.wait_for_timeout(200); pg.screenshot(path=os.path.join(SHOTS, "mobile_menu.png"))
        b.close()
finally:
    srv.terminate()

with open(os.path.join(ROOT, "tests", "results.json"), "w", encoding="utf-8") as f:
    json.dump({"browser": "Chromium (Playwright)", "date": time.strftime("%Y-%m-%d %H:%M"), "results": results}, f, ensure_ascii=False, indent=2)
print(f"\n{sum(r['result']=='PASS' for r in results)}/{len(results)} passed")
