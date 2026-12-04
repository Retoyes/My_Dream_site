(() => {
  "use strict";

  const DISCOVERED_KEY = "retoyes_cassette_zero_found";
  const AUDIO_SRC = "assets/audio/cassette-static.mp3";
  const translations = {
    ru: {
      label: "КАССЕТА № 0", mark: "UNKNOWN", caption: "сторона A · без подписи",
      open: "Осмотреть кассету", side: "SIDE A — UNKNOWN", title: "Ты нашёл её.",
      intro: "Странно. Я думал, её давно выбросили.",
      play: "▶ Воспроизвести запись", stop: "Ⅱ Остановить",
      transcript: "Ты нашёл её. Странно. Я думал, её давно выбросили.",
      ending: "ЗАПИСЬ ОБРЫВАЕТСЯ", close: "Закрыть",
      audioError: "Запись пока не отвечает. На плёнке остались только слова."
    },
    uk: {
      label: "КАСЕТА № 0", mark: "UNKNOWN", caption: "сторона A · без підпису",
      open: "Оглянути касету", side: "SIDE A — UNKNOWN", title: "Ти знайшов її.",
      intro: "Дивно. Я думав, її давно викинули.",
      play: "▶ Відтворити запис", stop: "Ⅱ Зупинити",
      transcript: "Ти знайшов її. Дивно. Я думав, її давно викинули.",
      ending: "ЗАПИС ОБРИВАЄТЬСЯ", close: "Закрити",
      audioError: "Запис поки не відповідає. На плівці залишилися лише слова."
    },
    en: {
      label: "CASSETTE NO. 0", mark: "UNKNOWN", caption: "side A · unlabelled",
      open: "Inspect cassette", side: "SIDE A — UNKNOWN", title: "You found it.",
      intro: "Strange. I thought it had been thrown away long ago.",
      play: "▶ Play recording", stop: "Ⅱ Stop",
      transcript: "You found it. Strange. I thought it had been thrown away long ago.",
      ending: "THE RECORDING ENDS", close: "Close",
      audioError: "The recording isn't responding yet. Only the words remain on the tape."
    }
  };

  const lang = () => translations[document.documentElement.lang] ? document.documentElement.lang : "ru";
  const mount = document.getElementById("cassetteZeroMount");
  if (!mount) return;

  const modal = document.createElement("div");
  modal.className = "cassette-zero-modal";
  modal.hidden = true;
  modal.innerHTML = `
    <section class="cassette-zero-dialog" role="dialog" aria-modal="true" aria-labelledby="cassetteZeroTitle">
      <button type="button" class="cassette-zero-close" aria-label="Close">×</button>
      <div class="cassette-zero-meta"><span class="zero-side"></span><span>00:00 / ??</span></div>
      <h2 id="cassetteZeroTitle" class="zero-title"></h2>
      <p class="zero-intro"></p>
      <button type="button" class="cassette-zero-play"></button>
      <div class="cassette-zero-transcript" hidden></div>
      <div class="cassette-zero-foot zero-ending"></div>
      <audio preload="none"></audio>
    </section>`;
  document.body.append(modal);

  const card = document.createElement("article");
  card.className = "cassette-zero-card";
  card.innerHTML = `
    <div class="cassette-zero-label"><span class="zero-label"></span><span class="cassette-zero-mark">UNKNOWN</span></div>
    <div class="cassette-zero-window" aria-hidden="true">
      <span class="cassette-zero-reel"></span><span class="cassette-zero-ribbon"></span><span class="cassette-zero-reel"></span>
    </div>
    <div class="cassette-zero-caption"></div>
    <button type="button" class="cassette-zero-open"></button>`;
  mount.append(card);

  const audio = modal.querySelector("audio");
  audio.src = AUDIO_SRC;
  audio.volume = 0.18; // Keep the cassette hiss deliberately quiet.
  const playButton = modal.querySelector(".cassette-zero-play");
  const transcript = modal.querySelector(".cassette-zero-transcript");
  let audioFailed = false;

  function updateLanguage() {
    const t = translations[lang()];
    card.querySelector(".zero-label").textContent = t.label;
    card.querySelector(".cassette-zero-mark").textContent = t.mark;
    card.querySelector(".cassette-zero-caption").textContent = t.caption;
    card.querySelector(".cassette-zero-open").textContent = t.open;
    modal.querySelector(".zero-side").textContent = t.side;
    modal.querySelector(".zero-title").textContent = t.title;
    modal.querySelector(".zero-intro").textContent = t.intro;
    modal.querySelector(".zero-ending").textContent = t.ending;
    modal.querySelector(".cassette-zero-close").setAttribute("aria-label", t.close);
    playButton.textContent = audio.paused ? t.play : t.stop;
    if (!transcript.hidden) transcript.textContent = t.transcript;
  }

  function showModal() {
    try { localStorage.setItem(DISCOVERED_KEY, "1"); } catch (e) {}
    modal.hidden = false;
    updateLanguage();
    modal.querySelector(".cassette-zero-close").focus();
  }
  function closeModal() {
    audio.pause();
    audio.currentTime = 0;
    modal.hidden = true;
    transcript.hidden = true;
    updateLanguage();
  }

  card.querySelector(".cassette-zero-open").addEventListener("click", showModal);
  modal.querySelector(".cassette-zero-close").addEventListener("click", closeModal);
  modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

  playButton.addEventListener("click", async () => {
    const t = translations[lang()];
    if (!audio.paused) {
      audio.pause();
      audio.currentTime = 0;
      playButton.textContent = t.play;
      return;
    }
    transcript.hidden = false;
    transcript.textContent = t.transcript;
    try {
      audioFailed = false;
      await audio.play();
      playButton.textContent = t.stop;
    } catch (error) {
      audioFailed = true;
      transcript.textContent = t.audioError;
      playButton.textContent = t.play;
    }
  });
  audio.addEventListener("ended", () => {
    playButton.textContent = translations[lang()].play;
  });
  audio.addEventListener("error", () => {
    if (!modal.hidden) {
      transcript.hidden = false;
      transcript.textContent = translations[lang()].audioError;
    }
  });

  let discovered = false;
  try { discovered = localStorage.getItem(DISCOVERED_KEY) === "1"; } catch (e) {}
  const appearsThisVisit = Math.random() < 0.03;
  if (discovered || appearsThisVisit) mount.classList.add("is-visible");

  const langObserver = new MutationObserver(updateLanguage);
  langObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  updateLanguage();
})();