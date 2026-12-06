(() => {
  "use strict";
  if (window.RetoyesBroadcast) return;

  const TABLE = "site_broadcasts";
  const SUPABASE_URL = window.RETOYES_SUPABASE_URL || "https://xzqgikrzxvlmgqaiziag.supabase.co";
  const SUPABASE_KEY = window.RETOYES_SUPABASE_ANON_KEY || "sb_publishable_We24K1rWCDd-nDKYj0SrBA_Fq5-xpE5";
  const LANG = () => {
    const value = (localStorage.getItem("lang") || document.documentElement.lang || "ru").toLowerCase();
    return value.startsWith("uk") || value.startsWith("ua") ? "uk" : value.startsWith("en") ? "en" : "ru";
  };
  const TEXT = {
    ru: { label:"ВХОДЯЩАЯ ТРАНСЛЯЦИЯ", soundOn:"Включить звук", soundOff:"Выключить звук", close:"Закрыть трансляцию", from:"Источник" },
    uk: { label:"ВХІДНА ТРАНСЛЯЦІЯ", soundOn:"Увімкнути звук", soundOff:"Вимкнути звук", close:"Закрити трансляцію", from:"Джерело" },
    en: { label:"INCOMING BROADCAST", soundOn:"Enable sound", soundOff:"Disable sound", close:"Close broadcast", from:"Source" }
  };
  const t = key => (TEXT[LANG()] || TEXT.ru)[key];
  let client = null, channel = null, currentId = null, soundEnabled = false, audioContext = null, host = null, expiryTimer = null;

  function getClient() {
    if (window.retoyesSupabase || window.supabaseClient) return window.retoyesSupabase || window.supabaseClient;
    if (!window.supabase?.createClient) return null;
    client = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
    window.retoyesSupabase = window.supabaseClient = client;
    return client;
  }

  function ensureHost() {
    if (host) return host;
    const style = document.createElement("style");
    style.textContent = `
      #retoyesBroadcast{position:fixed;z-index:55;top:0;left:0;width:100%;transform:translateY(-110%);opacity:0;pointer-events:none;transition:transform .45s ease,opacity .35s ease}
      #retoyesBroadcast.is-visible{transform:translateY(0);opacity:1;pointer-events:auto}
      #retoyesBroadcast .rb-shell{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:18px;min-height:48px;padding:8px 16px;background:linear-gradient(100deg,rgba(8,14,29,.12),rgba(25,22,42,.09));border-bottom:1px solid rgba(154,166,194,.10);box-shadow:0 4px 14px rgba(0,0,0,.045);backdrop-filter:blur(2px) saturate(110%)}
      #retoyesBroadcast .rb-top{display:flex;align-items:center;gap:8px;white-space:nowrap;color:rgba(165,181,211,.82);font:9px/1.4 ui-monospace,Consolas,monospace;letter-spacing:.13em}
      #retoyesBroadcast .rb-dot{width:6px;height:6px;flex:0 0 6px;border-radius:50%;background:#a2b2d1;box-shadow:0 0 9px rgba(139,159,197,.65)}
      #retoyesBroadcast .rb-viewport{min-width:0;overflow:hidden;mask-image:linear-gradient(90deg,transparent,#000 3%,#000 97%,transparent)}
      #retoyesBroadcast .rb-track{display:flex;width:max-content;align-items:center;gap:72px;animation:rb-marquee var(--rb-duration,24s) linear infinite}
      #retoyesBroadcast .rb-viewport:hover .rb-track,#retoyesBroadcast .rb-viewport:focus-within .rb-track{animation-play-state:paused}
      #retoyesBroadcast .rb-copy{flex:0 0 auto;color:rgba(238,232,239,.96);font:italic 15px/1.45 Georgia,serif;white-space:nowrap}
      #retoyesBroadcast .rb-copy::before{content:"✦";margin-right:14px;color:rgba(177,151,183,.72);font:10px Georgia,serif}
      #retoyesBroadcast .rb-controls{display:flex;align-items:center;gap:9px;white-space:nowrap}
      #retoyesBroadcast .rb-source{color:rgba(154,151,173,.7);font:9px ui-monospace,Consolas,monospace}
      #retoyesBroadcast button{padding:4px 6px;border:0;background:transparent;color:rgba(177,181,202,.78);font:10px ui-monospace,Consolas,monospace;cursor:pointer}
      #retoyesBroadcast button:hover{color:#e8dce5}
      #retoyesBroadcast .rb-close{font-size:16px;line-height:1}
      @keyframes rb-marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}
      @media(max-width:700px){#retoyesBroadcast .rb-shell{grid-template-columns:1fr auto;gap:5px 12px;padding:8px 12px}#retoyesBroadcast .rb-top{grid-column:1;grid-row:1;font-size:8px}#retoyesBroadcast .rb-controls{grid-column:2;grid-row:1}#retoyesBroadcast .rb-viewport{grid-column:1/-1;grid-row:2}#retoyesBroadcast .rb-copy{font-size:14px}}
      @media(prefers-reduced-motion:reduce){#retoyesBroadcast{transition:none}#retoyesBroadcast .rb-track{animation:none!important;width:100%}#retoyesBroadcast .rb-copy:nth-child(2){display:none}#retoyesBroadcast .rb-copy{white-space:normal}}
    `;
    document.head.appendChild(style);
    host = document.createElement("section");
    host.id = "retoyesBroadcast";
    host.setAttribute("aria-live","polite");
    host.setAttribute("aria-atomic","true");
    host.innerHTML = '<div class="rb-shell"><div class="rb-top"><span class="rb-dot"></span><span class="rb-label"></span></div><div class="rb-viewport"><div class="rb-track"><span class="rb-copy"></span><span class="rb-copy" aria-hidden="true"></span></div></div><div class="rb-controls"><span class="rb-source"></span><button class="rb-sound" type="button"></button><button class="rb-close" type="button" aria-label="Close">×</button></div></div>';
    document.body.appendChild(host);
    host.querySelector(".rb-close").addEventListener("click", () => host.classList.remove("is-visible"));
    host.querySelector(".rb-sound").addEventListener("click", toggleSound);
    return host;
  }

  function playSignal() {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      audioContext ||= new AudioCtx();
      if (audioContext.state === "suspended") audioContext.resume();
      const now = audioContext.currentTime;
      [0, .13].forEach((offset, index) => {
        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();
        osc.type = "sine";
        osc.frequency.value = index ? 740 : 520;
        gain.gain.setValueAtTime(.0001, now + offset);
        gain.gain.exponentialRampToValueAtTime(.035, now + offset + .012);
        gain.gain.exponentialRampToValueAtTime(.0001, now + offset + .095);
        osc.connect(gain); gain.connect(audioContext.destination);
        osc.start(now + offset); osc.stop(now + offset + .1);
      });
    } catch (e) {}
  }

  function toggleSound() {
    soundEnabled = !soundEnabled;
    try { localStorage.setItem("retoyes_broadcast_sound", soundEnabled ? "1" : "0"); } catch (e) {}
    renderSoundButton();
    if (soundEnabled) playSignal();
  }

  function renderSoundButton() {
    if (!host) return;
    const button = host.querySelector(".rb-sound");
    button.textContent = soundEnabled ? "♫" : "♪";
    button.title = soundEnabled ? t("soundOff") : t("soundOn");
    button.setAttribute("aria-label", button.title);
    button.setAttribute("aria-pressed", String(soundEnabled));
  }

  function show(row, isNew) {
    if (!row || !row.id || !String(row.message || "").trim()) return;
    if (row.expires_at && new Date(row.expires_at).getTime() <= Date.now()) return;
    const node = ensureHost();
    if (currentId === String(row.id) && node.classList.contains("is-visible")) return;
    currentId = String(row.id);
    if (expiryTimer) window.clearTimeout(expiryTimer);
    if (row.expires_at) {
      const remaining = new Date(row.expires_at).getTime() - Date.now();
      if (remaining > 0) expiryTimer = window.setTimeout(() => { node.classList.remove("is-visible"); currentId = null; }, remaining);
    }
    const message = String(row.message).slice(0, 500);
    node.querySelector(".rb-label").textContent = t("label");
    node.querySelectorAll(".rb-copy").forEach(copy => copy.textContent = message);
    const track = node.querySelector(".rb-track");
    track.style.setProperty("--rb-duration", Math.max(18, Math.min(65, message.length * .42)) + "s");
    node.querySelector(".rb-source").textContent = String(row.sender_label || "RETOYES").slice(0, 40);
    node.querySelector(".rb-close").setAttribute("aria-label", t("close"));
    renderSoundButton();
    node.classList.add("is-visible");
    if (isNew) {
      playSignal();
      window.dispatchEvent(new CustomEvent("retoyes:broadcast", {
        detail: { isNew: true, message, sender: String(row.sender_label || "RETOYES").slice(0, 40) }
      }));
    }
  }

  async function loadCurrent() {
    const sb = getClient();
    if (!sb) return;
    const { data, error } = await sb.from(TABLE).select("id,message,sender_label,created_at,expires_at").eq("is_active", true).order("created_at", { ascending: false }).limit(1);
    if (error) { console.warn("RETOYES broadcast load:", error.message); return; }
    if (data?.[0]) show(data[0], false);
  }

  function subscribe() {
    const sb = getClient();
    if (!sb?.channel) return;
    channel = sb.channel("retoyes-site-broadcasts")
      .on("postgres_changes", { event:"*", schema:"public", table:TABLE }, payload => {
        const row = payload.new || payload.old;
        if (payload.eventType === "INSERT" && row?.is_active) show(row, true);
        if ((payload.eventType === "UPDATE" || payload.eventType === "DELETE") && row?.id && String(row.id) === currentId && (payload.eventType === "DELETE" || !row.is_active)) {
          host?.classList.remove("is-visible");
          currentId = null;
        }
        if (payload.eventType === "UPDATE" && row?.is_active) show(row, true);
      })
      .subscribe();
  }

  try { soundEnabled = localStorage.getItem("retoyes_broadcast_sound") === "1"; } catch (e) {}
  window.addEventListener("languagechange", () => {
    if (!host) return;
    host.querySelector(".rb-label").textContent = t("label");
    host.querySelector(".rb-close").setAttribute("aria-label", t("close"));
    renderSoundButton();
  });
  window.RetoyesBroadcast = { refresh: loadCurrent, toggleSound };
  loadCurrent();
  subscribe();
})();