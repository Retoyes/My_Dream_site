(() => {
  "use strict";

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const page = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  const common = {
    ru: ["ты снова здесь.", "кажется, мы уже встречались.", "здесь что-то было…", "не задерживайся. или задержись.", "кто-то оставил свет.", "ты ничего не забыл?", "сегодня здесь тихо."],
    uk: ["ти знову тут.", "здається, ми вже зустрічалися.", "тут щось було…", "не затримуйся. або затримайся.", "хтось залишив світло.", "ти нічого не забув?", "сьогодні тут тихо."],
    en: ["you're here again.", "I think we've met before.", "something was here…", "don't stay too long. or do.", "someone left the light on.", "did you forget something?", "it's quiet here today."]
  };
  const themed = {
    "music.html": {
      ru: ["эта кассета уже играла.", "сторона B помнит больше.", "плёнка ещё тёплая."],
      uk: ["ця касета вже грала.", "сторона B пам'ятає більше.", "плівка ще тепла."],
      en: ["this tape has played before.", "side B remembers more.", "the tape is still warm."]
    },
    "memories.html": {
      ru: ["на обратной стороне что-то есть.", "это фото было здесь вчера?", "не все моменты проявились."],
      uk: ["на звороті щось є.", "це фото було тут учора?", "не всі миті проявилися."],
      en: ["there's something on the back.", "was this photo here yesterday?", "not every moment has developed."]
    },
    "guestbook.html": {
      ru: ["кто-то хотел что-то написать.", "чернила ещё не высохли.", "страница помнит прикосновения."],
      uk: ["хтось хотів щось написати.", "чорнило ще не висохло.", "сторінка пам'ятає дотики."],
      en: ["someone wanted to write something.", "the ink hasn't dried yet.", "the page remembers being touched."]
    },
    "works.html": {
      ru: ["это ещё не закончено.", "некоторые вещи лучше не подписывать.", "черновик всё ещё здесь."],
      uk: ["це ще не завершено.", "деякі речі краще не підписувати.", "чернетка досі тут."],
      en: ["this isn't finished yet.", "some things are better left unnamed.", "the draft is still here."]
    }
  };

  const protectedSelector = [
    "header", "nav", "footer", "button", "a", "input", "textarea", "select",
    "iframe", "video", "img", "[role='dialog']", "[aria-modal='true']",
    ".mini-deck", ".cassette-zero", ".random-whisper",
    "[data-whisper-ignore]"
  ].join(",");

  function intersects(a, b, gap = 10) {
    return a.left < b.right + gap && a.right > b.left - gap &&
      a.top < b.bottom + gap && a.bottom > b.top - gap;
  }

  function shuffle(items) {
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  }

  function findFreePosition(whisper) {
    const vw = document.documentElement.clientWidth;
    const vh = document.documentElement.clientHeight;
    const marginX = Math.max(18, vw * 0.08);
    const marginY = Math.max(18, vh * 0.10);

    const occupied = [...document.querySelectorAll(protectedSelector)]
      .filter(el => el !== whisper && !el.closest(".random-whisper"))
      .map(el => {
        const style = getComputedStyle(el);
        if (style.display === "none" || style.visibility === "hidden" ||
            Number(style.opacity) === 0) return null;
        const r = el.getBoundingClientRect();
        if (r.width < 2 || r.height < 2 || r.bottom <= 0 || r.right <= 0 ||
            r.top >= vh || r.left >= vw) return null;
        return {
          left: Math.max(0, r.left), top: Math.max(0, r.top),
          right: Math.min(vw, r.right), bottom: Math.min(vh, r.bottom)
        };
      }).filter(Boolean);

    // Also protect any fixed or sticky interface element, even if it has no known class.
    document.querySelectorAll("body *").forEach(el => {
      if (el === whisper || el.closest(".random-whisper") ||
          el.matches(protectedSelector)) return;
      const style = getComputedStyle(el);
      if (style.position !== "fixed" && style.position !== "sticky") return;
      if (style.display === "none" || style.visibility === "hidden" ||
          Number(style.opacity) === 0) return;
      const r = el.getBoundingClientRect();
      if (r.width > 1 && r.height > 1 && r.bottom > 0 && r.right > 0 &&
          r.top < vh && r.left < vw) {
        occupied.push({
          left: Math.max(0, r.left), top: Math.max(0, r.top),
          right: Math.min(vw, r.right), bottom: Math.min(vh, r.bottom)
        });
      }
    });

    const w = whisper.getBoundingClientRect().width;
    const h = whisper.getBoundingClientRect().height;
    const candidates = [];

    // Use a loose set of anchors rather than a rigid grid.
    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < 4; col++) {
        candidates.push({
          x: marginX + (vw - w - marginX * 2) * (col / 3) + (Math.random() - 0.5) * 34,
          y: marginY + (vh - h - marginY * 2) * (row / 4) + (Math.random() - 0.5) * 28
        });
      }
    }

    for (const point of shuffle(candidates)) {
      const x = Math.max(marginX, Math.min(vw - w - marginX, point.x));
      const y = Math.max(marginY, Math.min(vh - h - marginY, point.y));
      const rect = { left: x, top: y, right: x + w, bottom: y + h };
      if (!occupied.some(area => intersects(rect, area))) {
        return { left: x + "px", top: y + "px" };
      }
    }
    return null;
  }

  function init() {
    if (!document.body || document.querySelector(".random-whisper")) return;

    const lang = ["ru", "uk", "en"].includes(document.documentElement.lang)
      ? document.documentElement.lang : "ru";
    const rarePool = window.RANDOM_WHISPERS_RARE;

    // Measure a worst-case message first, so placement is checked before
    // either probability roll and the eventual whisper will fit the same space.
    const allMessages = [
      ...Object.values(common).flat(),
      ...Object.values(themed).flatMap(pagePool => Object.values(pagePool).flat()),
      ...Object.values(rarePool || {}).flat()
    ];
    const probeText = allMessages.reduce(
      (longest, message) => message.length > longest.length ? message : longest,
      ""
    );

    const whisper = document.createElement("div");
    whisper.className = "random-whisper";
    whisper.textContent = probeText;
    whisper.setAttribute("aria-hidden", "true");
    whisper.style.visibility = "hidden";
    document.body.append(whisper);

    const position = findFreePosition(whisper);
    if (!position) {
      whisper.remove();
      return;
    }

    // Only roll for a whisper after confirming that a clear position exists.
    // Rare: 0.4% per eligible page load. Ordinary: 15%.
    const isRare = Boolean(rarePool && Math.random() < 0.004);
    if (!isRare && Math.random() > 0.15) {
      whisper.remove();
      return;
    }

    const atmosphereEvents = window.RETOYES_ATMOSPHERE || (window.RETOYES_ATMOSPHERE = {
      active: null,
      claim(name) { if (this.active) return false; this.active = name; return true; },
      release(name) { if (this.active === name) this.active = null; },
      isBusy() { return Boolean(this.active); }
    });
    if (!atmosphereEvents.claim("whisper")) {
      whisper.remove();
      return;
    }

    const pool = isRare
      ? (rarePool[lang] || rarePool.ru)
      : [...(common[lang] || common.ru), ...((themed[page]?.[lang]) || [])];
    const message = pool[Math.floor(Math.random() * pool.length)];

    whisper.className = isRare ? "random-whisper is-rare" : "random-whisper";
    whisper.textContent = message;
    whisper.dataset.text = message;
    Object.assign(whisper.style, position);
    whisper.style.visibility = "";

    let removed = false;
    const remove = () => {
      if (removed) return;
      removed = true;
      whisper.classList.add("is-leaving");
      window.setTimeout(() => {
        whisper.remove();
        atmosphereEvents.release("whisper");
      }, 420);
    };

    whisper.addEventListener("pointerenter", remove, { once: true });
    whisper.addEventListener("focusin", remove, { once: true });
    window.setTimeout(() => whisper.classList.add("is-visible"), 40);
    window.setTimeout(remove, 2500 + Math.random() * 1300);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();