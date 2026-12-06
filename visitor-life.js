(() => {
  "use strict";
  if (window.RETOYES_VISITOR_LIFE) return;
  const KEY = "retoyes_visitor_life_v1";
  const PAGES = ["index.html","music.html","works.html","memories.html","friends.html","guestbook.html"];
  const TRACES = { "index.html":"feather", "music.html":"music-note", "works.html":"paper", "memories.html":"flower", "friends.html":"thread", "guestbook.html":"ink" };
  const SCENES = {
    "index.html": ["floating","resting","sleeping","observing","wandering","reading","listening","inspecting","decoding","collecting"],
    "music.html": ["listening","resting","observing","wandering","sleeping","collecting"],
    "works.html": ["decoding","inspecting","reading","observing","resting","wandering"],
    "memories.html": ["reading","resting","sleeping","observing","wandering","inspecting"],
    "friends.html": ["observing","reading","resting","wandering","listening"],
    "guestbook.html": ["reading","observing","resting","sleeping","wandering"]
  };
  const page = (() => {
    const path = location.pathname.split("/").pop().toLowerCase() || "index.html";
    return PAGES.includes(path) ? path : "index.html";
  })();
  const pick = list => list[Math.floor(Math.random() * list.length)];
  const randomTravelDelay = () => 210000 + Math.random() * 270000;
  const read = () => {
    try {
      const value = JSON.parse(localStorage.getItem(KEY) || "null");
      if (value && PAGES.includes(value.page) && SCENES[value.page]?.includes(value.scene)) return value;
    } catch (error) {}
    return null;
  };
  const write = state => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); return true; }
    catch (error) { return false; }
  };
  const createState = () => ({
    page, scene: pick(SCENES[page]), since: Date.now(), updatedAt: Date.now(),
    nextTravelAt: Date.now() + randomTravelDelay(), journeys: 0, traces: {}, memories: []
  });
  let state = read() || createState();
  function travelState(previous, now) {
    const nextPage = pick(PAGES.filter(item => item !== previous.page));
    const traces = { ...(previous.traces || {}) };
    // A trace is not left on every visit. Keep an undiscovered one until it is found.
    if (!traces[previous.page] && Math.random() < 0.16) {
      traces[previous.page] = {
        id: TRACES[previous.page], at: now,
        x: 10 + Math.random() * 78,
        y: 12 + Math.random() * 72
      };
    }
    return {
      page: nextPage, scene: pick(SCENES[nextPage]), since: now, updatedAt: now,
      nextTravelAt: now + randomTravelDelay(), journeys: (Number(previous.journeys) || 0) + 1, traces, memories: Array.isArray(previous.memories) ? previous.memories : []
    };
  }
  function emit(source) {
    window.dispatchEvent(new CustomEvent("retoyes:visitor-life-change", {
      detail: { state: { ...state }, here: state.page === page, source }
    }));
  }
  function advance() {
    let current = read() || state;
    const now = Date.now();
    let changed = false, safety = 0;
    while (current.nextTravelAt && current.nextTravelAt <= now && safety++ < 12) {
      current = travelState(current, current.nextTravelAt);
      changed = true;
    }
    state = current;
    if (changed) { write(state); emit("time"); }
  }
  advance();
  if (!read()) write(state);
  const api = {
    page,
    getState() { return { ...state }; },
    isHere() { return state.page === page; },
    getScenes() { return SCENES[page].slice(); },
    getTrace(targetPage = page) { const trace = (read() || state).traces?.[targetPage]; return trace ? { ...trace } : null; },
    getMemories() { return [...((read() || state).memories || [])]; },
    remember(id) {
      if (typeof id !== "string" || !id || id.length > 80) return false;
      const latest = read() || state;
      const memories = Array.isArray(latest.memories) ? latest.memories : [];
      if (memories.includes(id)) return false;
      state = { ...latest, memories: [...memories, id], updatedAt: Date.now() };
      return write(state);
    },
    clearTrace(targetPage = page) {
      const latest = read() || state;
      if (!latest.traces || !latest.traces[targetPage]) return false;
      const traces = { ...latest.traces };
      delete traces[targetPage];
      state = { ...latest, traces, updatedAt: Date.now() };
      return write(state);
    },
    setScene(scene) {
      if (!SCENES[page].includes(scene) || state.page !== page || state.scene === scene) return false;
      state = { ...state, scene, updatedAt: Date.now() };
      return write(state);
    },
    travel() {
      state = travelState(read() || state, Date.now());
      write(state); emit("local-travel");
      return { ...state };
    },
    travelTo(targetPage) {
      if (!PAGES.includes(targetPage) || targetPage === page) return null;
      const now = Date.now();
      const current = read() || state;
      const targetScenes = SCENES[targetPage];
      state = {
        page: targetPage, scene: pick(targetScenes), since: now, updatedAt: now,
        nextTravelAt: now + randomTravelDelay(), journeys: (Number(current.journeys) || 0) + 1, memories: Array.isArray(current.memories) ? current.memories : []
      };
      write(state);
      return { ...state };
    },
    refresh() {
      const latest = read();
      if (!latest) return;
      const changed = latest.page !== state.page || latest.scene !== state.scene || latest.updatedAt !== state.updatedAt;
      state = latest;
      if (changed) emit("sync");
      advance();
    }
  };
  window.RETOYES_VISITOR_LIFE = Object.freeze(api);
  window.setInterval(() => { if (document.visibilityState === "visible") advance(); }, 15000);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") advance(); });
  window.addEventListener("storage", event => {
    if (event.key !== KEY || !event.newValue) return;
    try {
      const latest = JSON.parse(event.newValue);
      if (!PAGES.includes(latest.page) || !SCENES[latest.page]?.includes(latest.scene)) return;
      const changed = latest.page !== state.page || latest.scene !== state.scene || latest.updatedAt !== state.updatedAt;
      state = latest;
      if (changed) emit("other-tab");
    } catch (error) {}
  });
})();