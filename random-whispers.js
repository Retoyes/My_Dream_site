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

  function init() {
    if (!document.body || document.querySelector(".random-whisper")) return;

    const lang = ["ru", "uk", "en"].includes(document.documentElement.lang)
      ? document.documentElement.lang : "ru";
    const rarePool = window.RANDOM_WHISPERS_RARE;
    const isRare = rarePool && Math.random() < 0.008;

    if (!isRare && Math.random() > 0.30) return;

    const pool = isRare
      ? (rarePool[lang] || rarePool.ru)
      : [...(common[lang] || common.ru), ...((themed[page]?.[lang]) || [])];
    const message = pool[Math.floor(Math.random() * pool.length)];

    const whisper = document.createElement("div");
    whisper.className = isRare ? "random-whisper is-rare" : "random-whisper";
    whisper.textContent = message;
    whisper.dataset.text = message;
    whisper.setAttribute("aria-hidden", "true");

    const positions = [
      { top: "18%", left: "12%" },
      { top: "25%", right: "12%" },
      { top: "48%", left: "12%" },
      { top: "62%", right: "12%" },
      { bottom: "19%", left: "14%" },
      { bottom: "14%", right: "13%" },
      { top: "14%", right: "19%" },
      { bottom: "29%", left: "27%" }
    ];
    const position = positions[Math.floor(Math.random() * positions.length)];
    Object.assign(whisper.style, position);

    let removed = false;
    const remove = () => {
      if (removed) return;
      removed = true;
      whisper.classList.add("is-leaving");
      window.setTimeout(() => whisper.remove(), 420);
    };

    whisper.addEventListener("pointerenter", remove, { once: true });
    whisper.addEventListener("focusin", remove, { once: true });
    document.body.append(whisper);

    window.setTimeout(() => whisper.classList.add("is-visible"), 40);
    window.setTimeout(remove, 2500 + Math.random() * 1300);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();