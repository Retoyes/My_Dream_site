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
    ru: { label:"ВХОДЯЩАЯ ТРАНСЛЯЦИЯ", soundOn:"Включить звук", soundOff:"Выключить звук", close:"Закрыть трансляцию", from:"Источник", error:"Сигнал временно недоступен" },
    uk: { label:"ВХІДНА ТРАНСЛЯЦІЯ", soundOn:"Увімкнути звук", soundOff:"Вимкнути звук", close:"Закрити трансляцію", from:"Джерело", error:"Сигнал тимчасово недоступний" },
    en: { label:"INCOMING BROADCAST", soundOn:"Enable sound", soundOff:"Disable sound", close:"Close broadcast", from:"Source", error:"Signal temporarily unavailable" }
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
      #retoyesBroadcast{position:fixed;z-index:95;top:18px;left:50%;width:min(560px,calc(100vw - 28px));transform:translate(-50%,-14px);opacity:0;pointer-events:none;transition:opacity .45s ease,transform .45s ease}
      #retoyesBroadcast.is-visible{opacity:1;transform:translate(-50%,0);pointer-events:auto}
      #retoyesBroadcast .rb-shell{position:relative;padding:13px 42px 14px 16px;background:linear-gradient(112deg,rgba(10,17,34,.97),rgba(29,24,45,.96));border:1px solid rgba(154,166,194,.34);box-shadow:0 14px 45px rgba(0,0,0,.42),inset 0 1px rgba(232,225,230,.05);backdrop-filter:blur(12px)}
      #retoyesBroadcast .rb-top{display:flex;align-items:center;gap:8px;margin-bottom:7px;color:rgba(165,181,211,.8);font:9px/1.4 ui-monospace,Consolas,monospace;letter-spacing:.16em}
      #retoyesBroadcast .rb-dot{width:6px;height:6px;border-radius:50%;background:#8b9fc5;box-shadow:0 0 9px rgba(139,159,197,.7)}
      #retoyesBroadcast .rb-message{color:rgba(235,229,236,.95);font:italic 16px/1.5 Georgia,serif;overflow-wrap:anywhere;white-space:pre-wrap}
      #retoyesBroadcast .rb-footer{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:8px;color:rgba(154,151,173,.65);font:9px ui-monospace,Consolas,monospace;letter-spacing:.06em}
      #retoyesBroadcast button{padding:3px 5px;border:0;background:transparent;color:rgba(177,181,202,.72);font:inherit;cursor:pointer}
      #retoyesBroadcast button:hover{color:#e8dce5}
      #retoyesBroadcast .rb-close{position:absolute;right:9px;top:8px;font-size:15px}
      @media(prefers-reduced-motion:reduce){#retoyesBroadcast{transition:none}}
    `;
    document.head.appendChild(style);
    host = document.createElement("section");
    host.id = "retoyesBroadcast";
    host.setAttribute("aria-live","polite");
    host.setAttribute("aria-atomic","true");
    host.innerHTML = '<div class="rb-shell"><button class="rb-close" type="button" aria-label="Close">×</button><div class="rb-top"><span class="rb-dot"></span><span class="rb-label"></span></div><div class="rb-message"></div><div class="rb-footer"><span class="rb-source"></span><button class="rb-sound" type="button"></button></div></div>';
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
    button.textContent = soundEnabled ? t("soundOff") : t("soundOn");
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
    node.querySelector(".rb-label").textContent = t("label");
    node.querySelector(".rb-message").textContent = String(row.message).slice(0, 500);
    node.querySelector(".rb-source").textContent = t("from") + ": " + String(row.sender_label || "RETOYES").slice(0, 40);
    node.querySelector(".rb-close").setAttribute("aria-label", t("close"));
    renderSoundButton();
    node.classList.add("is-visible");
    if (isNew) playSignal();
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
    host.querySelector(".rb-source").textContent = t("from") + ": " + host.querySelector(".rb-source").textContent.split(": ").slice(1).join(": ");
    host.querySelector(".rb-close").setAttribute("aria-label", t("close"));
    renderSoundButton();
  });
  window.RetoyesBroadcast = { refresh: loadCurrent, toggleSound };
  loadCurrent();
  subscribe();
})();