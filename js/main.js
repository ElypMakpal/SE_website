/* Main script: language switching, rendering of lists, mobile menu,
   scroll animations and photo lightbox. No external libraries. */
(function () {
  "use strict";

  var LANGS = ["kk", "ru", "en"];
  var DEFAULT_LANG = "kk";
  var STORAGE_KEY = "makpal-lang";
  var currentLang = DEFAULT_LANG;

  /* ---------- helpers ---------- */
  function get(obj, path) {
    return path.split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, obj);
  }
  function t(path) {
    var value = get(I18N[currentLang], path);
    return value === undefined ? get(I18N[DEFAULT_LANG], path) : value;
  }
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }
  function saveLang(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* storage blocked: ignore */ }
  }
  function loadLang() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }
  function initialLang() {
    var fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (LANGS.indexOf(fromUrl) !== -1) return fromUrl;
    var saved = loadLang();
    if (LANGS.indexOf(saved) !== -1) return saved;
    return DEFAULT_LANG;
  }

  /* ---------- icons ---------- */
  var ICONS = {
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7"/>',
    film: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>',
    cake: '<path d="M4 20h16v-7H4z"/><path d="M4 16c2 1 4-1 6 0s4 1 6 0 3-1 4 0M12 13V9M12 6a1.5 1.5 0 0 0 0-3"/>',
    ticket: '<path d="M3 7a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-3a2 2 0 0 0 0-4z"/><path d="M14 5v14"/>',
    journal: '<path d="M6 3h12v18H6z"/><path d="M9 7h6M9 11h6M9 15h3"/>',
    check: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="m8 12 3 3 5-6"/>'
  };
  function icon(name) {
    return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[name] + "</svg>";
  }

  /* ---------- render dynamic lists ---------- */
  function renderAbout() {
    var extra = document.getElementById("extra-list");
    extra.innerHTML = "";
    t("about.extra").forEach(function (item) {
      var li = el("li");
      li.appendChild(el("strong", null, item.title));
      li.appendChild(el("p", null, item.text));
      extra.appendChild(li);
    });
    var ach = document.getElementById("ach-list");
    ach.innerHTML = "";
    t("about.ach").forEach(function (text) { ach.appendChild(el("li", null, text)); });
  }

  function renderEducation() {
    var list = document.getElementById("edu-list");
    list.innerHTML = "";
    t("education.items").forEach(function (item, i) {
      var li = el("li", i === 0 ? "current" : "");
      li.appendChild(el("span", "timeline-years", item.years));
      li.appendChild(el("strong", null, item.place));
      if (item.text) li.appendChild(el("p", null, item.text));
      list.appendChild(li);
    });
  }

  function renderCourses() {
    var wrap = document.getElementById("course-groups");
    var openNow = [];
    wrap.querySelectorAll("details.semester").forEach(function (d, i) { if (d.open) openNow.push(i); });
    wrap.innerHTML = "";
    t("courses.semesters").forEach(function (sem, i) {
      /* Each semester is a collapsible block; course cards inside are collapsible too */
      var block = el("details", "semester" + (sem.current ? " semester-current" : ""));
      if (openNow.indexOf(i) !== -1) block.open = true;
      var summary = el("summary", "semester-summary");
      var head = el("span", "semester-head");
      head.appendChild(el("span", "semester-title", sem.title));
      head.appendChild(el("span", "semester-period", sem.period));
      if (sem.current) head.appendChild(el("span", "badge", t("courses.inProgress")));
      summary.appendChild(head);
      summary.appendChild(el("span", "chevron"));
      block.appendChild(summary);

      var grid = el("div", "grid-3 semester-body");
      sem.items.forEach(function (course) {
        var card = el("details", "card course-card");
        var cs = el("summary", "course-summary");
        cs.appendChild(el("span", "card-title", course.name));
        cs.appendChild(el("span", "chevron"));
        card.appendChild(cs);
        card.appendChild(el("p", "muted course-text", course.text));
        grid.appendChild(card);
      });
      block.appendChild(grid);
      wrap.appendChild(block);
    });
  }

  function renderProjects() {
    var list = document.getElementById("project-list");
    var icons = ["ticket", "journal", "check"];
    list.innerHTML = "";
    t("projects.items").forEach(function (p, i) {
      var card = el("article", "card project-card");
      var ic = el("div", "card-icon");
      ic.innerHTML = icon(icons[i] || "check");
      card.appendChild(ic);
      card.appendChild(el("h3", "card-title", p.title));
      card.appendChild(el("p", "meta", p.meta));
      card.appendChild(el("p", "muted", p.text));
      if (p.role) {
        var role = el("p", "muted");
        role.appendChild(el("strong", null, t("projects.roleLabel") + " "));
        role.appendChild(document.createTextNode(p.role));
        card.appendChild(role);
      }
      if (p.links.length) {
        var links = el("p", "card-links");
        p.links.forEach(function (link) {
          var a = el("a", null, link.label + " ↗");
          a.href = link.url;
          if (/^https?:/.test(link.url)) {
            a.target = "_blank";
            a.rel = "noopener noreferrer";
            a.appendChild(el("span", "sr-only", " " + t("a11y.newTab")));
          }
          links.appendChild(a);
        });
        card.appendChild(links);
      }
      list.appendChild(card);
    });
  }

  function addPhoto(container, src, alt, caption) {
    var fig = el("figure", "photo");
    var btn = el("button", "photo-btn");
    btn.type = "button";
    btn.setAttribute("aria-label", alt);
    var img = el("img");
    img.src = src;
    img.alt = alt;
    img.loading = "lazy";
    img.width = 600;
    img.height = 800;
    img.addEventListener("error", function () { fig.hidden = true; }); /* hide missing photos */
    btn.appendChild(img);
    btn.addEventListener("click", function () { openLightbox(src, alt, btn); });
    fig.appendChild(btn);
    if (caption) fig.appendChild(el("figcaption", null, caption));
    container.appendChild(fig);
  }

  /* collapsible cards for favourite books / series / films */
  function renderFavourites(id, list) {
    var box = document.getElementById(id);
    box.innerHTML = "";
    list.forEach(function (item) {
      var card = el("details", "card course-card book-card");
      var sum = el("summary", "course-summary");
      var head = el("span", "book-head");
      head.appendChild(el("span", "card-title", item.name));
      head.appendChild(el("span", "book-author", item.author));
      sum.appendChild(head);
      sum.appendChild(el("span", "chevron"));
      card.appendChild(sum);
      card.appendChild(el("p", "muted course-text", item.text));
      box.appendChild(card);
    });
  }

  /* ---------- journey: three-stop route Aktau -> Atyrau -> Almaty ---------- */
  var CITY_ICON = { aktau: "🌊", atyrau: "📚", almaty: "🏔️" };
  var selectedCity = "almaty";

  function renderJourney() {
    var box = document.getElementById("journey-map");
    if (!box) return;
    var cities = t("journey.cities");
    box.innerHTML = "";
    var route = el("ol", "route");
    route.setAttribute("aria-label", t("journey.mapLabel"));
    cities.forEach(function (city) {
      var li = el("li", "route-stop" + (city.id === selectedCity ? " active" : ""));
      var btn = el("button", "route-btn");
      btn.type = "button";
      btn.setAttribute("aria-pressed", city.id === selectedCity ? "true" : "false");
      var circle = el("span", "route-circle", CITY_ICON[city.id]);
      circle.setAttribute("aria-hidden", "true");
      btn.appendChild(circle);
      btn.appendChild(el("span", "route-name", city.name));
      btn.appendChild(el("span", "route-years", city.years));
      btn.addEventListener("click", function () { selectedCity = city.id; renderJourney(); });
      li.appendChild(btn);
      route.appendChild(li);
    });
    box.appendChild(route);

    var info = document.getElementById("journey-info");
    var cur = cities.filter(function (x) { return x.id === selectedCity; })[0];
    info.innerHTML = "";
    info.appendChild(el("span", "badge", cur.role));
    info.appendChild(el("h4", "journey-city", CITY_ICON[cur.id] + " " + cur.name));
    info.appendChild(el("p", "journey-years", cur.years));
    info.appendChild(el("p", "muted", cur.text));
  }

  function renderHobbies() {
    var latte = document.getElementById("latte-gallery");
    latte.innerHTML = "";
    t("hobbies.latteAlts").forEach(function (alt, i) {
      addPhoto(latte, "images/latte-" + (i + 1) + ".jpg", alt);
    });
    var mountains = document.getElementById("mountain-gallery");
    mountains.innerHTML = "";
    t("hobbies.mountains").forEach(function (m, i) {
      addPhoto(mountains, "images/mountains-" + (i + 1) + ".jpg", m.alt, m.caption);
    });
    var cards = document.getElementById("hobby-cards");
    cards.innerHTML = "";
    t("hobbies.cards").forEach(function (c) {
      var card = el("article", "card hobby-card");
      var ic = el("div", "card-icon");
      ic.innerHTML = icon(c.icon);
      card.appendChild(ic);
      card.appendChild(el("h3", "card-title", c.title));
      card.appendChild(el("p", "muted", c.text));
      cards.appendChild(card);
    });
    renderFavourites("book-list", t("hobbies.books"));
    renderFavourites("show-list", t("hobbies.shows"));
  }

  function refreshFeedbackTexts() {
    var checked = document.querySelector('#feedback-form input[name="rating"]:checked');
    var label = document.getElementById("rating-label");
    if (label) label.textContent = checked ? t("feedback.r" + checked.value) : "";
    [["err-rating", "feedback.errRating"], ["err-message", "feedback.errMessage"]].forEach(function (p) {
      var n = document.getElementById(p[0]);
      if (n && !n.hidden) n.textContent = t(p[1]);
    });
    var st = document.getElementById("feedback-status");
    if (st && st.classList.contains("ok")) st.textContent = t("feedback.success");
    if (st && st.classList.contains("fail")) st.textContent = t("feedback.error");
  }

  /* ---------- apply language ---------- */
  function applyLang(lang) {
    if (LANGS.indexOf(lang) === -1) lang = DEFAULT_LANG;
    currentLang = lang;
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      var value = t(node.getAttribute("data-i18n"));
      if (typeof value === "string") node.textContent = value;
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (node) {
      var parts = node.getAttribute("data-i18n-attr").split(":");
      node.setAttribute(parts[0], t(parts[1]));
    });
    document.title = t("meta.title");

    renderAbout();
    renderEducation();
    renderJourney();
    renderCourses();
    renderProjects();
    renderHobbies();
    refreshFeedbackTexts();

    document.querySelectorAll(".lang-switch button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
    });

    var url = new URL(window.location.href);
    url.searchParams.set("lang", lang);
    try { history.replaceState(null, "", url); } catch (e) { /* file:// may block this */ }
    saveLang(lang);
  }

  /* ---------- mobile menu ---------- */
  function initMenu() {
    var toggle = document.querySelector(".menu-toggle");
    var nav = document.getElementById("site-nav");
    function close() {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("open");
    }
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", open ? "false" : "true");
      nav.classList.toggle("open", !open);
    });
    nav.querySelectorAll(".nav-list a").forEach(function (a) { a.addEventListener("click", close); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  }

  /* ---------- highlight current section in menu ---------- */
  function initActiveLink() {
    if (!("IntersectionObserver" in window)) return;
    var links = document.querySelectorAll(".nav-list a");
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          if (a.getAttribute("href") === "#" + entry.target.id) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (s) { observer.observe(s); });
  }

  /* ---------- fade-up animation ---------- */
  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      items.forEach(function (n) { n.classList.add("visible"); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (n) { observer.observe(n); });
  }

  /* ---------- lightbox ---------- */
  var lastTrigger = null;
  function openLightbox(src, alt, trigger) {
    var box = document.getElementById("lightbox");
    var img = document.getElementById("lightbox-img");
    img.src = src;
    img.alt = alt;
    lastTrigger = trigger;
    if (typeof box.showModal === "function") box.showModal();
    else window.open(src, "_blank", "noopener");
  }
  function initLightbox() {
    var box = document.getElementById("lightbox");
    document.getElementById("lightbox-close").addEventListener("click", function () { box.close(); });
    box.addEventListener("click", function (e) { if (e.target === box) box.close(); });
    box.addEventListener("close", function () { if (lastTrigger) lastTrigger.focus(); });
  }

  /* ---------- feedback form (emoji rating -> email via FormSubmit) ---------- */
  var FEEDBACK_URL = "https://formsubmit.co/ajax/yellipovva@gmail.com";
  var EMOJI = ["", "😞", "😕", "😐", "😊", "😍"];

  function initFeedback() {
    var form = document.getElementById("feedback-form");
    if (!form) return;
    var status = document.getElementById("feedback-status");
    var errRating = document.getElementById("err-rating");
    var errMessage = document.getElementById("err-message");
    var label = document.getElementById("rating-label");
    var sendBtn = document.getElementById("feedback-send");

    function showError(node, key) {
      if (key) { node.textContent = t(key); node.hidden = false; }
      else { node.textContent = ""; node.hidden = true; }
    }

    form.querySelectorAll('input[name="rating"]').forEach(function (r) {
      r.addEventListener("change", function () {
        label.textContent = t("feedback.r" + r.value);
        showError(errRating, null);
      });
    });
    form.message.addEventListener("input", function () { showError(errMessage, null); });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      status.textContent = ""; status.className = "feedback-status";
      var checked = form.querySelector('input[name="rating"]:checked');
      var message = form.message.value.trim();
      var valid = true;
      if (!checked) { showError(errRating, "feedback.errRating"); valid = false; }
      if (message.length < 3) { showError(errMessage, "feedback.errMessage"); valid = false; }
      if (!valid) return;
      if (form._honey.value) return; /* bot */

      sendBtn.disabled = true;
      sendBtn.textContent = t("feedback.sending");
      fetch(FEEDBACK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          _subject: "Сайтқа жаңа пікір / New website feedback",
          _template: "table",
          _captcha: "false",
          rating: checked.value + "/5 " + EMOJI[checked.value],
          name: form.name.value.trim() || "—",
          message: message,
          language: currentLang
        })
      }).then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      }).then(function (data) {
        if (String(data.success) !== "true") throw new Error(data.message || "failed");
        status.textContent = t("feedback.success");
        status.classList.add("ok");
        form.reset();
        label.textContent = "";
      }).catch(function () {
        status.textContent = t("feedback.error");
        status.classList.add("fail");
      }).then(function () {
        sendBtn.disabled = false;
        sendBtn.textContent = t("feedback.send");
      });
    });
  }

  /* ---------- start ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".lang-switch button").forEach(function (b) {
      b.addEventListener("click", function () { applyLang(b.getAttribute("data-lang")); });
    });
    applyLang(initialLang());
    initMenu();
    initActiveLink();
    initReveal();
    initLightbox();
    initFeedback();
  });
})();
