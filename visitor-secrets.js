(() => {
  const memory = window.RETOYES_VISITOR_MEMORY;
  if (!memory) return;

  const knownSecrets = {
    "home-rhombus": () => {
      try { return localStorage.getItem("retoyes_quest_digit_home") === "1"; }
      catch (error) { return false; }
    },
    "second-floor": () => {
      try { return localStorage.getItem("retoyes_floor_door_seen_open") === "1"; }
      catch (error) { return false; }
    }
  };

  function announce(id) {
    if (!knownSecrets[id] || !memory.markSecret(id)) return;
    window.dispatchEvent(new CustomEvent("retoyes:visitor-context", {
      detail: { type: "secret-found", id }
    }));
  }

  window.addEventListener("retoyes:secret-found", event => {
    announce(event.detail && event.detail.id);
  });

  Object.entries(knownSecrets).forEach(([id, wasFound]) => {
    if (wasFound()) announce(id);
  });
})();