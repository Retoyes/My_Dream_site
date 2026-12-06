(() => {
  "use strict";

  const pages = [
    { href: "memories.html", icon: "✦", labels: { ru: "Воспоминания", uk: "Спогади", en: "Memories" } },
    { href: "guestbook.html", icon: "✎", labels: { ru: "Гостевая", uk: "Гостьова", en: "Guestbook" } },
    { href: "friends.html", icon: "❖", labels: { ru: "Друзья", uk: "Друзі", en: "Friends" } },
    { href: "works.html", icon: "◈", labels: { ru: "Работы", uk: "Роботи", en: "Works" } },
    { href: "music.html", icon: "♫", labels: { ru: "Музыка", uk: "Музика", en: "Music" } }
  ];

  function bindStrangerTransitions() {
    if (document.documentElement.dataset.strangerTransitions === "ready") return;
    document.documentElement.dataset.strangerTransitions = "ready";
    const validPages = new Set(["index.html", ...pages.map(page => page.href)]);
    const visitor = document.getElementById("retoyesVisitor");
    const life = window.RETOYES_VISITOR_LIFE;
    if (!visitor || !life) return;

    const destinationFrom = link => {
      try {
        const url = new URL(link.href, location.href);
        if (url.origin !== location.origin) return null;
        const target = url.pathname.split("/").pop().toLowerCase() || "index.html";
        return validPages.has(target) && target !== life.page ? target : null;
      } catch (error) { return null; }
    };

    document.addEventListener("click", event => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest("a[href]");
      if (!link || link.target === "_blank" || link.hasAttribute("download")) return;
      const target = destinationFrom(link);
      if (!target) return;
      event.preventDefault();
      try { sessionStorage.setItem("retoyes_visitor_arrival", target); } catch (error) {}
      if (visitor.classList.contains("is-away") || visitor.classList.contains("is-open") ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        life.travelTo(target);
        location.href = link.href;
        return;
      }
      visitor.classList.remove("is-portal-in");
      visitor.classList.add("is-portal-out");
      life.travelTo(target);
      window.setTimeout(() => { location.href = link.href; }, 720);
    });
  }

  function renderNavigation() {
    const headerRight = document.querySelector("header .header-right");
    if (!headerRight) return;

    let nav = headerRight.querySelector('nav[aria-label="Pages"], nav[aria-label="Sections"]');
    if (!nav) {
      nav = document.createElement("nav");
      nav.className = "nav-links";
      nav.setAttribute("aria-label", "Sections");
      const authSlot = headerRight.querySelector("[data-auth-slot]");
      headerRight.insertBefore(nav, authSlot || headerRight.firstChild);
    }

    let storedLang = "ru";
    try { storedLang = localStorage.getItem("lang") || "ru"; } catch (error) {}
    const lang = document.documentElement.lang || storedLang;
    const language = ["ru", "uk", "en"].includes(lang) ? lang : "ru";
    const currentPage = window.location.pathname.split("/").pop().toLowerCase() || "index.html";
    const isHomeStyle = nav.classList.contains("top-links");

    nav.replaceChildren();
    nav.classList.add("nav-links");
    for (const page of pages) {
      const link = document.createElement("a");
      link.href = page.href;
      if (currentPage === page.href) {
        link.setAttribute("aria-current", "page");
      }
      if (isHomeStyle) {
        const icon = document.createElement("span");
        icon.className = "ico";
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = page.icon;
        link.append(icon);
      }
      const label = document.createElement("span");
      label.textContent = page.labels[language];
      link.append(label);
      nav.append(link);
    }
  }

  function loadRandomWhispers() {
    if (!document.querySelector('link[data-random-whispers]')) {
      const style = document.createElement("link");
      style.rel = "stylesheet";
      style.href = "random-whispers.css";
      style.dataset.randomWhispers = "true";
      document.head.append(style);
    }

    if (!document.querySelector('script[data-random-whispers]')) {
      const loadMainScript = () => {
        if (document.querySelector('script[data-random-whispers]')) return;
        const script = document.createElement("script");
        script.src = "random-whispers.js";
        script.dataset.randomWhispers = "true";
        document.body.append(script);
      };

      if (window.RANDOM_WHISPERS_RARE) {
        loadMainScript();
      } else {
        const rareScript = document.createElement("script");
        rareScript.src = "random-whispers-rare.js";
        rareScript.dataset.randomWhispersRare = "true";
        rareScript.onload = loadMainScript;
        rareScript.onerror = loadMainScript;
        document.body.append(rareScript);
      }
    }
  }

  function init() {
    renderNavigation();
    bindStrangerTransitions();
    loadRandomWhispers();
    window.setTimeout(renderNavigation, 0);
    window.setTimeout(renderNavigation, 250);
    const observer = new MutationObserver(renderNavigation);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    window.addEventListener("languagechange", renderNavigation);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();