(() => {
  "use strict";

  const files = {
    click: { src: "assets/audio/button-click.mp3", volume: 0.035 },
    insert: { src: "assets/audio/cassette-insert.mp3", volume: 0.05 },
    eject: { src: "assets/audio/cassette-eject.mp3", volume: 0.05 }
  };

  const players = {};
  for (const [name, config] of Object.entries(files)) {
    const audio = new Audio(config.src);
    audio.preload = "auto";
    audio.volume = config.volume;
    audio.preservesPitch = false;
    players[name] = audio;
  }

  let lastPlayedAt = 0;

  function play(name) {
    const audio = players[name];
    if (!audio) return;

    const now = performance.now();
    if (name === "click" && now - lastPlayedAt < 45) return;
    lastPlayedAt = now;

    try {
      audio.pause();
      audio.currentTime = 0;
      audio.playbackRate = 0.97 + Math.random() * 0.06;
      const result = audio.play();
      if (result && typeof result.catch === "function") result.catch(() => {});
    } catch (_) {}
  }

  document.addEventListener("click", event => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    if (target.closest("#deckCloseBtn")) {
      play("eject");
      return;
    }

    if (target.closest("#deckPrevBtn, #deckNextBtn, .deck-trigger")) {
      play("insert");
      return;
    }

    if (target.closest(".mini-deck button, .tape .spine, .tape .acts button, .tape .branch-toggle-btn, button[data-l]")) {
      play("click");
    }
  }, true);
})();
