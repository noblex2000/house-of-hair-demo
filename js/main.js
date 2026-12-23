(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------- Fill in business details from config.js ---------- */
  function applyConfig(cfg) {
    if (!cfg) return;

    $$('[data-config="name"]').forEach(el => { el.textContent = cfg.name; });
    $$('[data-config="instagramLabel"]').forEach(el => { el.textContent = cfg.instagramLabel; });

    $$('[data-config="address"]').forEach(el => {
      el.replaceChildren(...cfg.address.flatMap((line, i) => (i ? [document.createElement("br"), line] : [line])));
    });

    const links = {
      phone: "tel:" + cfg.phone.replace(/[^\d+]/g, ""),
      instagram: cfg.instagramUrl,
      maps: "https://www.google.com/maps/dir/?api=1&destination=" +
        encodeURIComponent(cfg.mapsDestination || cfg.address.join(", "))
    };
    $$("[data-config-link]").forEach(el => { el.href = links[el.dataset.configLink]; });
    $$('a.contact-phone').forEach(el => { el.textContent = cfg.phone; });

    const hours = $("#hours");
    if (hours) {
      hours.replaceChildren(...cfg.hours.map(([day, time]) => {
        const row = document.createElement("div");
        const dt = document.createElement("dt");
        const dd = document.createElement("dd");
        dt.textContent = day;
        dd.textContent = time;
        row.append(dt, dd);
        return row;
      }));
    }
  }

  function markToday() {
    const rows = $$("#hours > div");
    const index = (new Date().getDay() + 6) % 7; // Monday = 0
    if (rows[index]) {
      rows[index].classList.add("today");
      rows[index].setAttribute("aria-current", "date");
    }
  }

  /* ---------- Mobile menu ---------- */
  function initMenu() {
    const header = $("#header");
    const toggle = $(".menu-toggle");
    const background = [$("#main"), $(".site-footer"), $(".brand")];
    const desktop = window.matchMedia("(min-width: 1100px)");

    function setOpen(open) {
      header.classList.toggle("menu-open", open);
      document.body.classList.toggle("no-scroll", open);
      toggle.setAttribute("aria-expanded", String(open));
      background.forEach(el => { el.inert = open; });
    }

    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
    $$("#nav a").forEach(a => a.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && header.classList.contains("menu-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
    desktop.addEventListener("change", () => setOpen(false));
  }

  /* ---------- Header background and active nav link ---------- */
  function initScroll() {
    const header = $("#header");
    const sections = $$("main section[id]");
    const navLinks = $$("#nav li a");
    let queued = false;

    function update() {
      queued = false;
      header.classList.toggle("scrolled", window.scrollY > 30);

      const marker = window.innerHeight * 0.4;
      let current = sections[0];
      sections.forEach(s => { if (s.getBoundingClientRect().top <= marker) current = s; });
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atEnd) current = sections[sections.length - 1];

      navLinks.forEach(a => {
        if (a.getAttribute("href") === "#" + current.id) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    }

    window.addEventListener("scroll", () => {
      if (!queued) { queued = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* ---------- Fade sections in as they appear ---------- */
  function initReveal() {
    const items = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach(el => el.classList.add("visible"));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    items.forEach(el => observer.observe(el));
  }

  /* ---------- Gallery viewer ---------- */
  function initLightbox() {
    const box = $(".lightbox");
    const links = $$(".gallery a");
    if (!box || typeof box.showModal !== "function") return; // links still open the image

    const img = $("img", box);
    const caption = $("figcaption", box);
    let index = 0;
    let startX = null;

    function show(i) {
      index = (i + links.length) % links.length;
      const link = links[index];
      img.src = link.getAttribute("href");
      img.alt = $("img", link).alt;
      caption.textContent = $("span", link).textContent;
    }

    links.forEach((link, i) => link.addEventListener("click", e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      show(i);
      box.showModal();
    }));

    $(".lb-close", box).addEventListener("click", () => box.close());
    $(".lb-prev", box).addEventListener("click", () => show(index - 1));
    $(".lb-next", box).addEventListener("click", () => show(index + 1));
    box.addEventListener("click", e => { if (e.target === box) box.close(); });
    box.addEventListener("keydown", e => {
      if (e.key === "ArrowLeft") show(index - 1);
      if (e.key === "ArrowRight") show(index + 1);
    });
    box.addEventListener("touchstart", e => { startX = e.touches[0].clientX; }, { passive: true });
    box.addEventListener("touchend", e => {
      if (startX === null) return;
      const moved = e.changedTouches[0].clientX - startX;
      if (Math.abs(moved) > 50) show(index + (moved < 0 ? 1 : -1));
      startX = null;
    });
  }

  applyConfig(window.SITE_CONFIG);
  markToday();
  initMenu();
  initScroll();
  initReveal();
  initLightbox();
  $("#year").textContent = new Date().getFullYear();
})();
