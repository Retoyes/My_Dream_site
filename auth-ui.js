(() => {
  const SUPABASE_URL = window.RETOYES_SUPABASE_URL || "https://xzqgikrzxvlmgqaiziag.supabase.co";
  const SUPABASE_ANON_KEY = window.RETOYES_SUPABASE_ANON_KEY || "sb_publishable_We24K1rWCDd-nDKYj0SrBA_Fq5-xpE5";

  const AVATAR_PRESETS = [
    { id: "preset:rose", label: "♫", bg: "#501c32", fg: "#ffd4e3" },
    { id: "preset:night", label: "☾", bg: "#172754", fg: "#c7dbff" },
    { id: "preset:tape", label: "▶", bg: "#2b1d3d", fg: "#f3c5d6" },
    { id: "preset:wave", label: "∿", bg: "#143042", fg: "#bde8ff" },
    { id: "preset:star", label: "✦", bg: "#381c36", fg: "#ffe2bc" }
  ];

  const I18N = {
    ru: {
      signInShort: "Войти",
      signOutShort: "exit",
      themeTitle: "Цветовая тема", themeHint: "Акцентный цвет будет применён ко всем страницам только для твоего аккаунта.", themeSave: "Сохранить тему", themeReset: "Вернуть розовый", themeSaving: "Сохраняю тему...", themeSaved: "Тема сохранена.", themeSaveError: "Не удалось сохранить тему",
      cornerHeading: "Личный уголок",
      cornerRoleOwner: "OWNER / ADMIN",
      cornerRoleFriend: "FRIEND",
      cornerRoleUser: "USER",
      cornerCurrentlyInto: "Сейчас увлекаюсь",
      cornerGames: "Игры",
      cornerMusic: "Музыка",
      cornerInterests: "Интересы",
      cornerOpenFriends: "Friends",
      cornerOpenWorks: "Our Works",
      cornerOpenMemories: "Memories",
      cornerOpenGuestbook: "Guestbook",
      cornerEditBtn: "Профиль и аватарка",
      profModalTitle: "Профиль и аватарка",
      profNickLabel: "Никнейм",
      profPresetsLabel: "Готовая аватарка-марка",
      profFileLabel: "Или загрузить картинку (PNG/JPG/WEBP)",
      profSaveBtn: "Сохранить профиль",
      profSaving: "Сохраняю...",
      profSaved: "Профиль обновлён.",
      profUploadErr: "Не удалось загрузить файл",
      profSaveErr: "Ошибка сохранения профиля",
      reqTitle: "Заявка на роль друга",
      reqPlaceholder: "Коротко напиши, кто ты (необязательно)...",
      reqSend: "Отправить просьбу",
      reqPending: "Заявка отправлена и ждёт решения админа.",
      reqRejected: "Прошлая заявка отклонена. Можешь отправить новую:",
      reqError: "Не удалось отправить заявку",
      authTitle: "Вход в аккаунт",
      regTitle: "Регистрация",
      tabLogin: "Войти",
      tabSignup: "Регистрация",
      authNickLabel: "Никнейм",
      authNickPlaceholder: "Например, Retoyes (необязательно)",
      authPassLabel: "Пароль",
      authPassConfirmLabel: "Повторите пароль",
      authSubmit: "Войти",
      regSubmit: "Создать аккаунт",
      modLogout: "Выйти",
      close: "Закрыть",
      needConfig: "Не заданы параметры подключения Supabase.",
      authErrorPrefix: "Ошибка входа",
      regErrorPrefix: "Ошибка регистрации",
      passMismatch: "Пароли не совпадают.",
      passTooShort: "Пароль должен быть не короче 6 символов.",
      signupConfirmEmail: "Аккаунт создан! Проверь почту и подтверди email, чтобы войти."
    },
    uk: {
      signInShort: "Увійти",
      signOutShort: "exit",
      themeTitle: "Кольорова тема", themeHint: "Акцентний колір буде застосовано до всіх сторінок лише для твого акаунта.", themeSave: "Зберегти тему", themeReset: "Повернути рожевий", themeSaving: "Зберігаю тему...", themeSaved: "Тему збережено.", themeSaveError: "Не вдалося зберегти тему",
      cornerHeading: "Особистий куточок",
      cornerRoleOwner: "OWNER / ADMIN",
      cornerRoleFriend: "FRIEND",
      cornerRoleUser: "USER",
      cornerCurrentlyInto: "Зараз захоплююсь",
      cornerGames: "Ігри",
      cornerMusic: "Музика",
      cornerInterests: "Інтереси",
      cornerOpenFriends: "Friends",
      cornerOpenWorks: "Our Works",
      cornerOpenMemories: "Memories",
      cornerOpenGuestbook: "Guestbook",
      cornerEditBtn: "Профіль і аватарка",
      profModalTitle: "Профіль і аватарка",
      profNickLabel: "Нікнейм",
      profPresetsLabel: "Готова аватарка-марка",
      profFileLabel: "Або завантажити картинку (PNG/JPG/WEBP)",
      profSaveBtn: "Зберегти профіль",
      profSaving: "Зберігаю...",
      profSaved: "Профіль оновлено.",
      profUploadErr: "Не вдалося завантажити файл",
      profSaveErr: "Помилка збереження профілю",
      reqTitle: "Запит на роль друга",
      reqPlaceholder: "Коротко напиши, хто ти (необов'язково)...",
      reqSend: "Надіслати запит",
      reqPending: "Запит надіслано та очікує рішення адміна.",
      reqRejected: "Минулий запит відхилено. Можеш надіслати новий:",
      reqError: "Не вдалося надіслати запит",
      authTitle: "Вхід в акаунт",
      regTitle: "Реєстрація",
      tabLogin: "Увійти",
      tabSignup: "Реєстрація",
      authNickLabel: "Нікнейм",
      authNickPlaceholder: "Наприклад, Retoyes (необов'язково)",
      authPassLabel: "Пароль",
      authPassConfirmLabel: "Повторіть пароль",
      authSubmit: "Увійти",
      regSubmit: "Створити акаунт",
      modLogout: "Вийти",
      close: "Закрити",
      needConfig: "Не вказано параметри підключення Supabase.",
      authErrorPrefix: "Помилка входу",
      regErrorPrefix: "Помилка реєстрації",
      passMismatch: "Паролі не збігаються.",
      passTooShort: "Пароль має містити щонайменше 6 символів.",
      signupConfirmEmail: "Акаунт створено! Перевір пошту та підтвердь email, щоб увійти."
    },
    en: {
      signInShort: "Sign in",
      signOutShort: "exit",
      themeTitle: "Color theme", themeHint: "Your accent color will be applied across all pages for your account only.", themeSave: "Save theme", themeReset: "Restore pink", themeSaving: "Saving theme...", themeSaved: "Theme saved.", themeSaveError: "Could not save theme",
      cornerHeading: "Personal corner",
      cornerRoleOwner: "OWNER / ADMIN",
      cornerRoleFriend: "FRIEND",
      cornerRoleUser: "USER",
      cornerCurrentlyInto: "Currently into",
      cornerGames: "Games",
      cornerMusic: "Music",
      cornerInterests: "Interests",
      cornerOpenFriends: "Friends",
      cornerOpenWorks: "Our Works",
      cornerOpenMemories: "Memories",
      cornerOpenGuestbook: "Guestbook",
      cornerEditBtn: "Profile & avatar",
      profModalTitle: "Profile & avatar",
      profNickLabel: "Nickname",
      profPresetsLabel: "Preset stamp avatar",
      profFileLabel: "Or upload an image (PNG/JPG/WEBP)",
      profSaveBtn: "Save profile",
      profSaving: "Saving...",
      profSaved: "Profile updated.",
      profUploadErr: "Failed to upload file",
      profSaveErr: "Failed to save profile",
      reqTitle: "Friend role request",
      reqPlaceholder: "Short note about yourself (optional)...",
      reqSend: "Request friend role",
      reqPending: "Request sent and waiting for admin review.",
      reqRejected: "Previous request was rejected. You can send a new one:",
      reqError: "Could not send request",
      authTitle: "Account Sign In",
      regTitle: "Create Account",
      tabLogin: "Log in",
      tabSignup: "Sign up",
      authNickLabel: "Nickname",
      authNickPlaceholder: "e.g. Retoyes (optional)",
      authPassLabel: "Password",
      authPassConfirmLabel: "Confirm password",
      authSubmit: "Log in",
      regSubmit: "Sign up",
      modLogout: "Sign out",
      close: "Close",
      needConfig: "Supabase connection settings are missing.",
      authErrorPrefix: "Sign-in error",
      regErrorPrefix: "Sign-up error",
      passMismatch: "Passwords do not match.",
      passTooShort: "Password must be at least 6 characters.",
      signupConfirmEmail: "Account created! Check your inbox and confirm your email to sign in."
    }
  };

  function getLang() {
    let saved = null;
    try { saved = localStorage.getItem("lang"); } catch (e) {}
    const l = (saved || document.documentElement.lang || "ru").toLowerCase();
    if (l.startsWith("uk") || l.startsWith("ua")) return "uk";
    if (l.startsWith("en")) return "en";
    return "ru";
  }

  function t(key) {
    const dict = I18N[getLang()] || I18N.ru;
    return dict[key] !== undefined ? dict[key] : (I18N.ru[key] || key);
  }

  function cleanText(val) {
    return String(val ?? "").trim();
  }

  function isSafeHttpUrl(url) {
    return /^https?:\/\//i.test(cleanText(url));
  }

  function getSupabase() {
    if (window.retoyesSupabase) return window.retoyesSupabase;
    if (window.supabaseClient) {
      window.retoyesSupabase = window.supabaseClient;
      return window.supabaseClient;
    }
    if (window.supabase && typeof window.supabase.createClient === "function") {
      if (/^https?:\/\//i.test(SUPABASE_URL) && SUPABASE_ANON_KEY) {
        const client = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        window.retoyesSupabase = client;
        window.supabaseClient = client;
        return client;
      }
    }
    return null;
  }

  const DEFAULT_THEME_ACCENT="#C9718F";
  const THEME_PRESETS=[{name:"Original",color:"#C9718F"},{name:"Cold Blue",color:"#789ACB"},{name:"Dream Purple",color:"#A58ACB"},{name:"Quiet Green",color:"#83A995"},{name:"Old Gold",color:"#C4A36A"},{name:"Dried Rose",color:"#A85D68"}];
  let pendingThemeAccent=DEFAULT_THEME_ACCENT;
  function isValidThemeAccent(v){return /^#[0-9a-f]{6}$/i.test(cleanText(v));}
  function getThemeAccent(){const v=currentProfile?.theme_accent||currentUser?.user_metadata?.retoyes_theme_accent;return isValidThemeAccent(v)?v:DEFAULT_THEME_ACCENT;}
  function applyThemeAccent(v){const c=isValidThemeAccent(v)?v:DEFAULT_THEME_ACCENT;document.documentElement.style.setProperty("--rose",c);window.dispatchEvent(new CustomEvent("retoyes:theme-changed",{detail:{accent:c}}));}
  async function persistThemeAccent(v,msg,btn){const c=isValidThemeAccent(v)?v:DEFAULT_THEME_ACCENT;const sb=getSupabase();if(!sb||!currentUser)return;if(btn)btn.disabled=true;if(msg)msg.textContent=t("themeSaving");try{const metadata={...(currentUser.user_metadata||{}),retoyes_theme_accent:c};const result=await sb.auth.updateUser({data:metadata});if(result.error)throw result.error;currentUser=result.data?.user||{...currentUser,user_metadata:metadata};currentProfile=normalizeProfile({...currentProfile,theme_accent:c},currentUser);pendingThemeAccent=c;applyThemeAccent(c);if(msg)msg.textContent=t("themeSaved");emitAuthChange();}catch(err){if(msg)msg.textContent=t("themeSaveError")+": "+(err?.message||err);}finally{if(btn)btn.disabled=false;}}
  function normalizeProfile(row, user) {
    const raw = row && typeof row === "object" ? row : {};
    const fallbackNick =
      cleanText(raw.nickname) ||
      cleanText(raw.username) ||
      cleanText(user?.user_metadata?.nickname) ||
      cleanText(user?.user_metadata?.username) ||
      cleanText(user?.email?.split("@")[0]) ||
      "User";

    const roleRaw = cleanText(raw.role).toLowerCase();
    const games = cleanText(raw.favorite_games || raw.games);
    const music = cleanText(raw.favorite_music || raw.music);
    const interests = cleanText(raw.interests);
    const into = cleanText(raw.currently_into);

    return {
      ...raw,
      id: raw.id || user?.id || null,
      nickname: fallbackNick.slice(0, 30),
      username: fallbackNick.slice(0, 30),
      avatar_url: cleanText(raw.avatar_url) || AVATAR_PRESETS[0].id,
      favorite_games: games,
      games,
      favorite_music: music,
      music,
      interests,
      currently_into: into,
      theme_accent: isValidThemeAccent(raw.theme_accent)?raw.theme_accent:(isValidThemeAccent(user?.user_metadata?.retoyes_theme_accent)?user.user_metadata.retoyes_theme_accent:DEFAULT_THEME_ACCENT),
      role: roleRaw,
      is_friend: Boolean(raw.is_friend) || roleRaw === "friend",
      is_active: raw.is_active !== false
    };
  }

  function renderAvatarNode(avatarVal, nameVal, sizePx = 22) {
    const span = document.createElement("span");
    span.className = "r-mini-ava";
    span.style.width = sizePx + "px";
    span.style.height = sizePx + "px";
    if (sizePx >= 48) span.style.fontSize = Math.round(sizePx * 0.36) + "px";

    const val = cleanText(avatarVal);
    if (isSafeHttpUrl(val)) {
      const img = document.createElement("img");
      img.src = val;
      img.alt = cleanText(nameVal) || "avatar";
      img.onerror = () => {
        img.remove();
        span.textContent = (cleanText(nameVal).charAt(0) || "?").toUpperCase();
      };
      span.appendChild(img);
      return span;
    }

    const preset = AVATAR_PRESETS.find((p) => p.id === val);
    if (preset) {
      span.style.background = preset.bg;
      span.style.color = preset.fg;
      span.textContent = preset.label;
      return span;
    }

    span.textContent = (cleanText(nameVal).charAt(0) || "?").toUpperCase();
    return span;
  }

  function injectStyles() {
    if (document.getElementById("retoyes-corner-auth-styles")) return;
    const style = document.createElement("style");
    style.id = "retoyes-corner-auth-styles";
    style.textContent = `
      .r-account-chip{display:inline-flex;align-items:center;gap:6px;padding:3px 6px 3px 5px;background:rgba(16,27,56,.92);border:1px solid color-mix(in srgb,var(--rose) 45%,transparent);border-radius:999px;font-family:ui-monospace,Consolas,monospace;font-size:12px;color:var(--text,#E8E1E6)}
      .r-corner-btn{display:inline-flex;align-items:center;gap:7px;padding:2px 7px 2px 2px;border-radius:999px;border:1px solid transparent;background:transparent;color:var(--text,#E8E1E6);font-family:ui-monospace,Consolas,monospace;font-size:12px;cursor:pointer;transition:border-color .2s ease,background .2s ease}
      .r-corner-btn:hover{border-color:color-mix(in srgb,var(--rose) 45%,transparent);background:rgba(80,28,50,.28)}
      .r-guest-btn{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;border:1px solid color-mix(in srgb,var(--rose) 40%,transparent);background:rgba(16,27,56,.88);color:var(--text,#E8E1E6);font-family:ui-monospace,Consolas,monospace;font-size:12px;cursor:pointer;transition:border-color .2s ease,background .2s ease}
      .r-guest-btn:hover{border-color:var(--rose,#C9718F);background:rgba(80,28,50,.35)}
      .r-exit-btn{padding:2px 7px!important;font-family:ui-monospace,Consolas,monospace!important;font-size:11px!important;border-radius:999px!important;border:1px solid rgba(154,151,173,.3)!important;background:transparent!important;color:var(--dim,#9A97AD)!important;cursor:pointer}
      .r-exit-btn:hover{color:var(--text,#E8E1E6)!important;border-color:var(--rose,#C9718F)!important}
      .r-mini-ava{width:22px;height:22px;border-radius:50%;object-fit:cover;display:inline-flex;align-items:center;justify-content:center;background:#1a2952;color:var(--rose,#C9718F);border:1px solid color-mix(in srgb,var(--rose) 55%,transparent);font-size:11px;font-weight:700;flex-shrink:0;overflow:hidden}
      .r-mini-ava img{width:100%;height:100%;object-fit:cover;display:block}
      .r-modal-backdrop{position:fixed;inset:0;background:#050811d9;display:flex;align-items:center;justify-content:center;padding:18px;z-index:80;overflow-y:auto}
      .r-modal-backdrop[hidden]{display:none}
      .r-modal-card{width:100%;max-width:430px;background:var(--panel,#101B38);color:var(--text,#E8E1E6);border:1px solid var(--wine,#501C32);border-radius:10px;padding:22px;box-shadow:0 18px 50px #000000b8;max-height:92vh;overflow-y:auto}
      .r-modal-card h3{font:400 22px Georgia,serif;margin:0 0 12px}
      .r-auth-tabs{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:14px}
      .r-auth-tab{padding:6px 10px;font-family:ui-monospace,Consolas,monospace;font-size:12px;background:#090D19;color:var(--dim,#9A97AD);border:1px solid #501c3275;border-radius:4px;cursor:pointer}
      .r-auth-tab.is-active{color:var(--text,#E8E1E6);border-color:var(--rose,#C9718F);background:#501c3266}
      .r-field{display:flex;flex-direction:column;gap:6px;margin-bottom:12px}
      .r-field[hidden]{display:none}
      .r-field label{font-family:ui-monospace,Consolas,monospace;font-size:12px;color:var(--dim,#9A97AD)}
      .r-field input,.r-field textarea{width:100%;padding:9px 11px;background:#090D19;color:var(--text,#E8E1E6);border:1px solid #501c3275;border-radius:4px;font:14px/1.5 system-ui,-apple-system,sans-serif}
      .r-ava-presets{display:flex;gap:8px;flex-wrap:wrap;margin-top:2px}
      .r-ava-preset-btn{width:34px;height:34px;border-radius:50%;padding:0;display:inline-flex;align-items:center;justify-content:center;font-weight:700;font-size:13px;border:2px solid transparent;cursor:pointer;transition:transform .15s ease,border-color .15s ease}
      .r-ava-preset-btn.is-selected{border-color:var(--rose,#C9718F);transform:scale(1.07)}
      .r-req-box{padding:12px;background:#090D19;border:1px solid #501c3266;border-radius:4px;margin-bottom:12px;display:grid;gap:8px}
      .r-req-title{font-family:ui-monospace,Consolas,monospace;font-size:11px;color:var(--rose,#C9718F);text-transform:uppercase}
      .r-req-status{font-size:13px;color:var(--dim,#9A97AD)}
      .r-req-btn{align-self:flex-start;font-size:12px;background:#101B38;color:var(--text,#E8E1E6);border:1px solid var(--wine,#501C32);border-radius:4px;padding:5px 10px;cursor:pointer}
      .r-req-btn:hover{border-color:var(--rose,#C9718F)}
      .r-modal-actions{display:flex;gap:8px;margin-top:14px;flex-wrap:wrap}
      .r-modal-actions button{font:inherit;font-size:13px;background:#090D19;color:var(--text,#E8E1E6);border:1px solid var(--wine,#501C32);border-radius:4px;padding:6px 12px;cursor:pointer}
      .r-modal-actions button:hover{border-color:var(--rose,#C9718F)}
      .r-modal-msg{margin-top:10px;font-size:13px;color:var(--rose,#C9718F);min-height:18px;overflow-wrap:anywhere}
      .r-corner-top{display:flex;gap:14px;align-items:center;margin-bottom:14px}
      .r-corner-nick{font:400 20px/1.25 Georgia,serif;color:var(--text,#E8E1E6)}
      .r-corner-role{font-family:ui-monospace,Consolas,monospace;font-size:11px;color:var(--rose,#C9718F);text-transform:uppercase;letter-spacing:.07em}
      .r-corner-into{font-size:13px;color:var(--dim,#9A97AD);margin-top:3px}
      .r-corner-lines{display:grid;gap:5px;padding:12px;background:#090D19;border:1px solid #501c3255;border-radius:4px;font-size:13px;color:var(--dim,#9A97AD);margin-bottom:12px}
      .r-corner-lines strong{color:var(--text,#E8E1E6);font-weight:500}
      .r-corner-links{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px}
      .r-corner-links a{font-family:ui-monospace,Consolas,monospace;font-size:12px;padding:5px 9px;border:1px solid #501c3275;border-radius:4px;background:#090D19;color:var(--rose,#C9718F);text-decoration:none}
      .r-corner-links a:hover{border-color:var(--rose,#C9718F)}
      .r-theme-box{padding:12px;background:#090D19;border:1px solid color-mix(in srgb,var(--rose) 30%,transparent);border-radius:4px;margin:12px 0;display:grid;gap:9px}
      .r-theme-title{font:11px/1.4 ui-monospace,Consolas,monospace;color:var(--rose);letter-spacing:.08em;text-transform:uppercase}
      .r-theme-hint{font-size:12px;line-height:1.5;color:var(--dim)}
      .r-theme-swatches{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}
      .r-theme-swatch{display:flex;align-items:center;gap:7px;padding:6px 7px!important;border:1px solid rgba(154,151,173,.18)!important;border-radius:4px!important;background:#101B38!important;color:var(--text)!important;font:11px ui-monospace,Consolas,monospace!important;text-align:left}
      .r-theme-swatch:hover,.r-theme-swatch.is-selected{border-color:var(--swatch-color)!important}.r-theme-swatch.is-selected{box-shadow:inset 0 0 0 1px var(--swatch-color)}
      .r-theme-dot{width:15px;height:15px;flex:0 0 15px;border-radius:50%;background:var(--swatch-color)}
      .r-theme-custom{display:flex;align-items:center;justify-content:space-between;gap:10px;color:var(--dim);font:12px ui-monospace,Consolas,monospace}.r-theme-custom input{width:42px;height:30px;padding:2px;border:1px solid var(--rose);border-radius:4px;background:#101B38;cursor:pointer}
      .r-theme-actions{display:flex;gap:7px;flex-wrap:wrap}.r-theme-actions button{font:12px ui-monospace,Consolas,monospace;padding:6px 9px;border:1px solid var(--rose);border-radius:4px;background:#101B38;color:var(--text);cursor:pointer}
      .r-theme-msg{min-height:16px;font-size:12px;color:var(--rose)}@media(max-width:420px){.r-theme-swatches{grid-template-columns:repeat(2,minmax(0,1fr))}}
    `;
    document.head.appendChild(style);
  }

  let currentUser = null;
  let currentProfile = null;
  let isAdmin = false;
  let isFriend = false;
  let myFriendRequest = null;
  let authMode = "login";
  let resolveGen = 0;
  const listeners = new Set();

  function getRoleKey() {
    if (!currentUser) return "guest";
    if (isAdmin) return "owner";
    if (isFriend) return "friend";
    return "user";
  }

  function getState() {
    return {
      user: currentUser,
      profile: currentProfile,
      role: getRoleKey(),
      isAdmin,
      isFriend,
      isGuest: !currentUser
    };
  }

  function emitAuthChange() {
    const state = getState();
    listeners.forEach((fn) => {
      try { fn(state); } catch (e) {}
    });
    window.dispatchEvent(new CustomEvent("retoyes:auth-changed", { detail: state }));
  }

  function getRoleLabel() {
    if (isAdmin) return t("cornerRoleOwner");
    if (isFriend) return t("cornerRoleFriend");
    return t("cornerRoleUser");
  }

  async function loadMyFriendRequest() {
    myFriendRequest = null;
    const sb = getSupabase();
    if (!sb || !currentUser || isAdmin || isFriend) return;
    try {
      const { data } = await sb
        .from("friend_requests")
        .select("id, status, message, why_join, created_at")
        .eq("user_id", currentUser.id)
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();
      if (data) myFriendRequest = data;
    } catch (e) {}
  }

  async function ensureProfileRow(user, preferredNick) {
    const sb = getSupabase();
    if (!sb || !user) return null;
    const { data } = await sb.from("profiles").select("*").eq("id", user.id).maybeSingle();
    if (data) return normalizeProfile(data, user);

    const fallbackNick = (
      cleanText(preferredNick) ||
      cleanText(user.user_metadata?.nickname) ||
      cleanText(user.user_metadata?.username) ||
      cleanText(user.email?.split("@")[0]) ||
      "User"
    ).slice(0, 30);

    try {
      let { data: created, error } = await sb
        .from("profiles")
        .insert({ id: user.id, nickname: fallbackNick, avatar_url: AVATAR_PRESETS[0].id })
        .select("*")
        .single();
      if (error && /column/i.test(error.message || "")) {
        const retry = await sb
          .from("profiles")
          .insert({ id: user.id, username: fallbackNick, avatar_url: AVATAR_PRESETS[0].id })
          .select("*")
          .single();
        created = retry.data;
      }
      if (created) return normalizeProfile(created, user);
    } catch (e) {}

    return normalizeProfile({ id: user.id, nickname: fallbackNick }, user);
  }

  async function signOut() {
    resolveGen++;
    const sb = getSupabase();
    if (sb) {
      try { await sb.auth.signOut(); } catch (e) {}
    }
    currentUser = null;
    currentProfile = null;
    isAdmin = false;
    isFriend = false;
    myFriendRequest = null;
    const cMod = document.getElementById("rSharedCornerModal");
    const pMod = document.getElementById("rSharedProfileModal");
    if (cMod) cMod.hidden = true;
    if (pMod) pMod.hidden = true;
    applyThemeAccent(DEFAULT_THEME_ACCENT);
    renderSlots();
    emitAuthChange();
  }

  function syncAuthModeUI(aMod) {
    const isSignup = authMode === "signup";
    aMod.querySelector("#rAuthTitle").textContent = isSignup ? t("regTitle") : t("authTitle");
    const tabLogin = aMod.querySelector("#rTabLogin");
    const tabSignup = aMod.querySelector("#rTabSignup");
    tabLogin.textContent = t("tabLogin");
    tabLogin.classList.toggle("is-active", !isSignup);
    tabSignup.textContent = t("tabSignup");
    tabSignup.classList.toggle("is-active", isSignup);

    aMod.querySelector("#rAuthNickField").hidden = !isSignup;
    aMod.querySelector("#rAuthNickLbl").textContent = t("authNickLabel");
    aMod.querySelector("#rAuthNick").placeholder = t("authNickPlaceholder");
    aMod.querySelector("#rAuthPassLbl").textContent = t("authPassLabel");
    aMod.querySelector("#rAuthPass").autocomplete = isSignup ? "new-password" : "current-password";
    aMod.querySelector("#rAuthPassConfirmField").hidden = !isSignup;
    aMod.querySelector("#rAuthPassConfirmLbl").textContent = t("authPassConfirmLabel");
    aMod.querySelector("#rAuthPassConfirm").required = isSignup;
    aMod.querySelector("#rAuthSubmit").textContent = isSignup ? t("regSubmit") : t("authSubmit");
    aMod.querySelector("#rAuthClose").textContent = t("close");
  }

  let selectedPresetId = AVATAR_PRESETS[0].id;
  let keepExistingAvatarUrl = false;

  function renderPresetButtons(pMod) {
    const wrap = pMod.querySelector("#rAvaPresets");
    wrap.innerHTML = "";
    AVATAR_PRESETS.forEach((p) => {
      const b = document.createElement("button");
      b.type = "button";
      const active = !keepExistingAvatarUrl && selectedPresetId === p.id;
      b.className = "r-ava-preset-btn" + (active ? " is-selected" : "");
      b.style.background = p.bg;
      b.style.color = p.fg;
      b.textContent = p.label;
      b.addEventListener("click", () => {
        keepExistingAvatarUrl = false;
        selectedPresetId = p.id;
        pMod.querySelector("#rProfAvatarFile").value = "";
        renderPresetButtons(pMod);
      });
      wrap.appendChild(b);
    });
  }

  function openProfileModal() {
    if (!currentUser) return;
    ensureModals();
    const pMod = document.getElementById("rSharedProfileModal");
    pMod.querySelector("#rProfTitle").textContent = t("profModalTitle");
    pMod.querySelector("#rProfNickLbl").textContent = t("profNickLabel");
    pMod.querySelector("#rProfPresetsLbl").textContent = t("profPresetsLabel");
    pMod.querySelector("#rProfFileLbl").textContent = t("profFileLabel");
    pMod.querySelector("#rProfSaveBtn").textContent = t("profSaveBtn");
    pMod.querySelector("#rProfCloseBtn").textContent = t("close");
    pMod.querySelector("#rProfMsg").textContent = "";

    pMod.querySelector("#rProfNick").value = cleanText(currentProfile?.nickname);
    pMod.querySelector("#rProfAvatarFile").value = "";

    const curAv = cleanText(currentProfile?.avatar_url);
    if (AVATAR_PRESETS.some((p) => p.id === curAv)) {
      selectedPresetId = curAv;
      keepExistingAvatarUrl = false;
    } else if (isSafeHttpUrl(curAv)) {
      selectedPresetId = AVATAR_PRESETS[0].id;
      keepExistingAvatarUrl = true;
    } else {
      selectedPresetId = AVATAR_PRESETS[0].id;
      keepExistingAvatarUrl = false;
    }
    renderPresetButtons(pMod);
    pMod.hidden = false;
    pMod.querySelector("#rProfNick").focus();
  }

  function ensureModals() {
    if (!document.getElementById("rSharedCornerModal")) {
      const cMod = document.createElement("div");
      cMod.id = "rSharedCornerModal";
      cMod.className = "r-modal-backdrop";
      cMod.hidden = true;
      cMod.setAttribute("role", "dialog");
      cMod.setAttribute("aria-modal", "true");
      cMod.innerHTML = `
        <div class="r-modal-card">
          <h3 id="rCornerTitle">${t("cornerHeading")}</h3>
          <div id="rCornerBody"></div>
          <div class="r-modal-actions">
            <button type="button" id="rCornerEditProfile">${t("cornerEditBtn")}</button>
            <button type="button" id="rCornerSignOut">${t("modLogout")}</button>
            <button type="button" id="rCornerClose">${t("close")}</button>
          </div>
        </div>
      `;
      cMod.addEventListener("click", (e) => {
        if (e.target === cMod || e.target.id === "rCornerClose") { cMod.hidden = true; applyThemeAccent(getThemeAccent()); }
      });
      cMod.querySelector("#rCornerEditProfile").addEventListener("click", () => {
        cMod.hidden = true;
        openProfileModal();
      });
      cMod.querySelector("#rCornerSignOut").addEventListener("click", signOut);
      document.body.appendChild(cMod);
    }

    if (!document.getElementById("rSharedProfileModal")) {
      const pMod = document.createElement("div");
      pMod.id = "rSharedProfileModal";
      pMod.className = "r-modal-backdrop";
      pMod.hidden = true;
      pMod.setAttribute("role", "dialog");
      pMod.setAttribute("aria-modal", "true");
      pMod.innerHTML = `
        <div class="r-modal-card">
          <h3 id="rProfTitle">${t("profModalTitle")}</h3>
          <form id="rProfForm">
            <div class="r-field">
              <label id="rProfNickLbl" for="rProfNick">${t("profNickLabel")}</label>
              <input id="rProfNick" type="text" maxlength="30" required>
            </div>
            <div class="r-field">
              <label id="rProfPresetsLbl">${t("profPresetsLabel")}</label>
              <div id="rAvaPresets" class="r-ava-presets"></div>
            </div>
            <div class="r-field">
              <label id="rProfFileLbl" for="rProfAvatarFile">${t("profFileLabel")}</label>
              <input id="rProfAvatarFile" type="file" accept="image/png,image/jpeg,image/webp,image/gif">
            </div>
            <div class="r-modal-actions">
              <button type="submit" id="rProfSaveBtn">${t("profSaveBtn")}</button>
              <button type="button" id="rProfCloseBtn">${t("close")}</button>
            </div>
            <div id="rProfMsg" class="r-modal-msg" role="alert"></div>
          </form>
        </div>
      `;
      pMod.addEventListener("click", (e) => {
        if (e.target === pMod || e.target.id === "rProfCloseBtn") {
          pMod.hidden = true;
          applyThemeAccent(getThemeAccent());
        }
      });
      pMod.querySelector("#rProfForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const sb = getSupabase();
        if (!sb || !currentUser) return;
        const msgEl = pMod.querySelector("#rProfMsg");
        msgEl.textContent = t("profSaving");

        const nextName = cleanText(pMod.querySelector("#rProfNick").value).slice(0, 30) || "User";
        let nextAvatar = keepExistingAvatarUrl && currentProfile?.avatar_url
          ? currentProfile.avatar_url
          : selectedPresetId;

        const file = pMod.querySelector("#rProfAvatarFile").files?.[0];
        if (file) {
          const ext = (file.name.split(".").pop() || "png").toLowerCase().replace(/[^a-z0-9]/g, "") || "png";
          const path = `${currentUser.id}/avatar.${ext}`;
          const { error: upErr } = await sb.storage.from("avatars").upload(path, file, { upsert: true });
          if (upErr) {
            msgEl.textContent = `${t("profUploadErr")}: ${upErr.message}`;
            return;
          }
          const { data: pub } = sb.storage.from("avatars").getPublicUrl(path);
          if (pub?.publicUrl) nextAvatar = `${pub.publicUrl}?t=${Date.now()}`;
        }

        let { data: updated, error } = await sb
          .from("profiles")
          .upsert({ id: currentUser.id, nickname: nextName, avatar_url: nextAvatar, updated_at: new Date().toISOString() })
          .select("*")
          .single();

        if (error && /column/i.test(error.message || "")) {
          const retry = await sb
            .from("profiles")
            .upsert({ id: currentUser.id, username: nextName, avatar_url: nextAvatar })
            .select("*")
            .single();
          updated = retry.data;
          error = retry.error;
        }

        if (error) {
          msgEl.textContent = `${t("profSaveErr")}: ${error.message}`;
          return;
        }

        currentProfile = normalizeProfile({ ...(currentProfile || {}), ...(updated || {}), nickname: nextName, avatar_url: nextAvatar }, currentUser);
        renderSlots();
        emitAuthChange();
        msgEl.textContent = t("profSaved");
        setTimeout(() => { pMod.hidden = true; }, 350);
      });
      document.body.appendChild(pMod);
    }

    if (!document.getElementById("rSharedAuthModal")) {
      const aMod = document.createElement("div");
      aMod.id = "rSharedAuthModal";
      aMod.className = "r-modal-backdrop";
      aMod.hidden = true;
      aMod.setAttribute("role", "dialog");
      aMod.setAttribute("aria-modal", "true");
      aMod.innerHTML = `
        <div class="r-modal-card">
          <h3 id="rAuthTitle">${t("authTitle")}</h3>
          <div class="r-auth-tabs" role="tablist">
            <button type="button" class="r-auth-tab is-active" id="rTabLogin" role="tab">${t("tabLogin")}</button>
            <button type="button" class="r-auth-tab" id="rTabSignup" role="tab">${t("tabSignup")}</button>
          </div>
          <form id="rAuthForm">
            <div class="r-field">
              <label for="rAuthEmail">Email</label>
              <input id="rAuthEmail" type="email" required autocomplete="username">
            </div>
            <div class="r-field" id="rAuthNickField" hidden>
              <label id="rAuthNickLbl" for="rAuthNick">${t("authNickLabel")}</label>
              <input id="rAuthNick" type="text" maxlength="30" autocomplete="nickname">
            </div>
            <div class="r-field">
              <label id="rAuthPassLbl" for="rAuthPass">${t("authPassLabel")}</label>
              <input id="rAuthPass" type="password" required autocomplete="current-password">
            </div>
            <div class="r-field" id="rAuthPassConfirmField" hidden>
              <label id="rAuthPassConfirmLbl" for="rAuthPassConfirm">${t("authPassConfirmLabel")}</label>
              <input id="rAuthPassConfirm" type="password" autocomplete="new-password">
            </div>
            <div class="r-modal-actions">
              <button type="submit" id="rAuthSubmit">${t("authSubmit")}</button>
              <button type="button" id="rAuthClose">${t("close")}</button>
            </div>
            <div id="rAuthMsg" class="r-modal-msg" role="alert"></div>
          </form>
        </div>
      `;

      aMod.querySelector("#rTabLogin").addEventListener("click", () => {
        authMode = "login";
        aMod.querySelector("#rAuthMsg").textContent = "";
        syncAuthModeUI(aMod);
      });
      aMod.querySelector("#rTabSignup").addEventListener("click", () => {
        authMode = "signup";
        aMod.querySelector("#rAuthMsg").textContent = "";
        syncAuthModeUI(aMod);
      });
      aMod.addEventListener("click", (e) => {
        if (e.target === aMod || e.target.id === "rAuthClose") aMod.hidden = true;
      });

      aMod.querySelector("#rAuthForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const msgEl = aMod.querySelector("#rAuthMsg");
        msgEl.textContent = "";
        const sb = getSupabase();
        if (!sb) { msgEl.textContent = t("needConfig"); return; }

        const email = aMod.querySelector("#rAuthEmail").value.trim();
        const password = aMod.querySelector("#rAuthPass").value;
        const nickname = aMod.querySelector("#rAuthNick").value.trim();
        const confirmPass = aMod.querySelector("#rAuthPassConfirm").value;

        if (authMode === "signup") {
          if (password.length < 6) { msgEl.textContent = t("passTooShort"); return; }
          if (password !== confirmPass) { msgEl.textContent = t("passMismatch"); return; }
          try {
            const fallbackNick = nickname || email.split("@")[0] || "User";
            const { data, error } = await sb.auth.signUp({
              email,
              password,
              options: { data: { nickname: fallbackNick, username: fallbackNick } }
            });
            if (error) { msgEl.textContent = `${t("regErrorPrefix")}: ${error.message}`; return; }
            if (!data?.session) { msgEl.textContent = t("signupConfirmEmail"); return; }
            await resolveMember(data.user, { nickname: fallbackNick });
            aMod.hidden = true;
            e.target.reset();
          } catch (err) {
            msgEl.textContent = `${t("regErrorPrefix")}: ${err?.message || err}`;
          }
          return;
        }

        try {
          const { data, error } = await sb.auth.signInWithPassword({ email, password });
          if (error) { msgEl.textContent = `${t("authErrorPrefix")}: ${error.message}`; return; }
          await resolveMember(data.user);
          aMod.hidden = true;
          e.target.reset();
        } catch (err) {
          msgEl.textContent = `${t("authErrorPrefix")}: ${err?.message || err}`;
        }
      });

      document.body.appendChild(aMod);
    }

    if (!window.__retoyesSharedEscapeBound) {
      window.__retoyesSharedEscapeBound = true;
      document.addEventListener("keydown", (e) => {
        if (e.key !== "Escape") return;
        for (const id of ["rSharedProfileModal", "rSharedCornerModal", "rSharedAuthModal"]) {
          const el = document.getElementById(id);
          if (el && !el.hidden) {
            e.preventDefault();
            el.hidden = true;
            if (id === "rSharedCornerModal" || id === "rSharedProfileModal") applyThemeAccent(getThemeAccent());
            return;
          }
        }
      });
    }
  }

  function renderCornerBody() {
    const body = document.getElementById("rCornerBody");
    if (!body) return;
    document.getElementById("rCornerTitle").textContent = t("cornerHeading");
    document.getElementById("rCornerEditProfile").textContent = t("cornerEditBtn");
    document.getElementById("rCornerSignOut").textContent = t("modLogout");
    document.getElementById("rCornerClose").textContent = t("close");
    body.innerHTML = "";

    const nick = cleanText(currentProfile?.nickname) || currentUser?.email || "User";
    const top = document.createElement("div");
    top.className = "r-corner-top";
    const bigAva = renderAvatarNode(currentProfile?.avatar_url, nick, 58);
    bigAva.style.borderWidth = "2px";
    bigAva.style.borderColor = "var(--rose, #C9718F)";

    const info = document.createElement("div");
    const roleEl = document.createElement("div");
    roleEl.className = "r-corner-role";
    roleEl.textContent = getRoleLabel();
    const nickEl = document.createElement("div");
    nickEl.className = "r-corner-nick";
    nickEl.textContent = nick;
    const intoEl = document.createElement("div");
    intoEl.className = "r-corner-into";
    const intoVal = cleanText(currentProfile?.currently_into);
    intoEl.textContent = intoVal ? `${t("cornerCurrentlyInto")}: ${intoVal}` : (currentUser?.email || "");
    info.append(roleEl, nickEl, intoEl);
    top.append(bigAva, info);
    body.appendChild(top);

    pendingThemeAccent=getThemeAccent();const themeBox=document.createElement("section");themeBox.className="r-theme-box";
    const themeTitle=document.createElement("div");themeTitle.className="r-theme-title";themeTitle.textContent=t("themeTitle");
    const themeHint=document.createElement("div");themeHint.className="r-theme-hint";themeHint.textContent=t("themeHint");
    const swatches=document.createElement("div");swatches.className="r-theme-swatches";const themeMsg=document.createElement("div");themeMsg.className="r-theme-msg";
    const customRow=document.createElement("label");customRow.className="r-theme-custom";const customLabel=document.createElement("span");customLabel.textContent=getLang()==="en"?"Custom color":(getLang()==="uk"?"Власний колір":"Свой цвет");
    const colorInput=document.createElement("input");colorInput.type="color";colorInput.value=pendingThemeAccent;colorInput.setAttribute("aria-label",customLabel.textContent);
    const updateThemeSelection=(color)=>{pendingThemeAccent=color;applyThemeAccent(color);swatches.querySelectorAll(".r-theme-swatch").forEach((b)=>{const selected=b.dataset.color.toLowerCase()===color.toLowerCase();b.classList.toggle("is-selected",selected);b.setAttribute("aria-pressed",selected?"true":"false");});colorInput.value=color;themeMsg.textContent="";};
    THEME_PRESETS.forEach((preset)=>{const b=document.createElement("button");b.type="button";b.className="r-theme-swatch";b.dataset.color=preset.color;b.style.setProperty("--swatch-color",preset.color);const dot=document.createElement("span");dot.className="r-theme-dot";dot.setAttribute("aria-hidden","true");const label=document.createElement("span");label.textContent=preset.name;b.append(dot,label);b.addEventListener("click",()=>updateThemeSelection(preset.color));swatches.appendChild(b);});
    colorInput.addEventListener("input",()=>updateThemeSelection(colorInput.value.toUpperCase()));customRow.append(customLabel,colorInput);
    const actions=document.createElement("div");actions.className="r-theme-actions";const saveBtn=document.createElement("button");saveBtn.type="button";saveBtn.textContent=t("themeSave");saveBtn.addEventListener("click",()=>persistThemeAccent(pendingThemeAccent,themeMsg,saveBtn));
    const resetBtn=document.createElement("button");resetBtn.type="button";resetBtn.textContent=t("themeReset");resetBtn.addEventListener("click",()=>{updateThemeSelection(DEFAULT_THEME_ACCENT);persistThemeAccent(DEFAULT_THEME_ACCENT,themeMsg,saveBtn);});
    actions.append(saveBtn,resetBtn);themeBox.append(themeTitle,themeHint,swatches,customRow,actions,themeMsg);updateThemeSelection(pendingThemeAccent);body.appendChild(themeBox);

    const detailRows = [];
    if (cleanText(currentProfile?.favorite_games)) detailRows.push([t("cornerGames"), currentProfile.favorite_games]);
    if (cleanText(currentProfile?.favorite_music)) detailRows.push([t("cornerMusic"), currentProfile.favorite_music]);
    if (cleanText(currentProfile?.interests)) detailRows.push([t("cornerInterests"), currentProfile.interests]);
    if (detailRows.length) {
      const lines = document.createElement("div");
      lines.className = "r-corner-lines";
      detailRows.forEach(([lbl, val]) => {
        const line = document.createElement("div");
        const strong = document.createElement("strong");
        strong.textContent = `${lbl}: `;
        line.append(strong, document.createTextNode(val));
        lines.appendChild(line);
      });
      body.appendChild(lines);
    }

    if (!isAdmin && !isFriend && currentUser) {
      const box = document.createElement("div");
      box.className = "r-req-box";
      const rTitle = document.createElement("div");
      rTitle.className = "r-req-title";
      rTitle.textContent = t("reqTitle");
      box.appendChild(rTitle);

      if (myFriendRequest?.status === "pending") {
        const st = document.createElement("div");
        st.className = "r-req-status";
        st.textContent = t("reqPending");
        box.appendChild(st);
      } else {
        if (myFriendRequest?.status === "rejected") {
          const rej = document.createElement("div");
          rej.className = "r-req-status";
          rej.textContent = t("reqRejected");
          box.appendChild(rej);
        }
        const ta = document.createElement("textarea");
        ta.maxLength = 300;
        ta.placeholder = t("reqPlaceholder");
        const errEl = document.createElement("div");
        errEl.className = "r-modal-msg";
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "r-req-btn";
        btn.textContent = t("reqSend");
        btn.addEventListener("click", async () => {
          errEl.textContent = "";
          btn.disabled = true;
          try {
            const sb = getSupabase();
            const msg = cleanText(ta.value).slice(0, 300);
            const { data, error } = await sb
              .from("friend_requests")
              .insert({ user_id: currentUser.id, message: msg, why_join: msg })
              .select("id, status, message, why_join, created_at")
              .single();
            if (error) {
              errEl.textContent = `${t("reqError")}: ${error.message}`;
              btn.disabled = false;
              return;
            }
            myFriendRequest = data;
            renderCornerBody();
          } catch (err) {
            errEl.textContent = `${t("reqError")}: ${err?.message || err}`;
            btn.disabled = false;
          }
        });
        box.append(ta, btn, errEl);
      }
      body.appendChild(box);
    }

    const links = document.createElement("div");
    links.className = "r-corner-links";
    [
      ["friends.html", t("cornerOpenFriends")],
      ["works.html", t("cornerOpenWorks")],
      ["memories.html", t("cornerOpenMemories")],
      ["guestbook.html", t("cornerOpenGuestbook")]
    ].forEach(([href, lbl]) => {
      const a = document.createElement("a");
      a.href = href;
      a.textContent = lbl;
      links.appendChild(a);
    });
    body.appendChild(links);
  }

  async function openCorner() {
    if (!currentUser) {
      openAuth("login");
      return;
    }
    ensureModals();
    await loadMyFriendRequest();
    renderCornerBody();
    document.getElementById("rSharedCornerModal").hidden = false;
  }

  function openAuth(initialMode = "login") {
    authMode = initialMode === "signup" ? "signup" : "login";
    ensureModals();
    const aMod = document.getElementById("rSharedAuthModal");
    syncAuthModeUI(aMod);
    aMod.querySelector("#rAuthMsg").textContent = "";
    aMod.hidden = false;
    aMod.querySelector("#rAuthEmail").focus();
  }

  function renderSlots() {
    const logged = Boolean(currentUser);
    const nick = cleanText(currentProfile?.nickname) || currentUser?.email?.split("@")[0] || "User";

    document.querySelectorAll("[data-auth-slot]").forEach((slot) => {
      slot.innerHTML = "";
      if (!logged) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "r-guest-btn";
        const icon = document.createElement("span");
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = "👤";
        const label = document.createElement("span");
        label.textContent = t("signInShort");
        btn.append(icon, label);
        btn.addEventListener("click", () => openAuth("login"));
        slot.appendChild(btn);
        return;
      }

      const chip = document.createElement("span");
      chip.className = "r-account-chip";

      const profBtn = document.createElement("button");
      profBtn.type = "button";
      profBtn.className = "r-corner-btn";
      profBtn.title = t("cornerHeading");
      const ava = renderAvatarNode(currentProfile?.avatar_url, nick, 22);
      const label = document.createElement("span");
      label.textContent = nick;
      profBtn.append(ava, label);
      profBtn.addEventListener("click", openCorner);

      const exitBtn = document.createElement("button");
      exitBtn.type = "button";
      exitBtn.className = "r-exit-btn";
      exitBtn.textContent = t("signOutShort");
      exitBtn.addEventListener("click", signOut);

      chip.append(profBtn, exitBtn);
      slot.appendChild(chip);
    });
  }

  function showBlockedNotice(reason = "") {
    let modal=document.getElementById("rAccountBlockedNotice");
    if(!modal){
      modal=document.createElement("div");modal.id="rAccountBlockedNotice";
      modal.style.cssText="position:fixed;inset:0;z-index:10000;background:#050811e8;display:flex;align-items:center;justify-content:center;padding:20px";
      const card=document.createElement("div");card.style.cssText="width:min(440px,100%);padding:24px;background:linear-gradient(160deg,#16244a,#090d19);border:1px solid #8b5267;box-shadow:0 18px 55px #000b;color:#e8e1e6";
      const title=document.createElement("div");title.textContent="RETOYES // ACCESS RESTRICTED";title.style.cssText="font:12px ui-monospace,Consolas,monospace;letter-spacing:.1em;color:#c9718f;margin-bottom:14px";
      const msg=document.createElement("p");msg.dataset.blockedMessage="1";msg.style.cssText="font:16px/1.6 Georgia,serif;margin-bottom:10px";
      const detail=document.createElement("p");detail.dataset.blockedReason="1";detail.style.cssText="font:13px/1.5 system-ui;color:#9a97ad;white-space:pre-wrap;overflow-wrap:anywhere";
      const close=document.createElement("button");close.type="button";close.textContent="OK";close.style.cssText="margin-top:18px;border:1px solid #8b5267;padding:7px 14px;color:#e8e1e6;background:#090d19;cursor:pointer";close.onclick=()=>modal.remove();
      card.append(title,msg,detail,close);modal.appendChild(card);document.body.appendChild(modal);
    }
    const lang=getLang();
    modal.querySelector("[data-blocked-message]").textContent=lang==="en"?"Access to this RETOYES account has been restricted by moderation.":lang==="uk"?"Доступ до цього акаунта RETOYES обмежено модерацією.":"Доступ к этому аккаунту RETOYES ограничен модерацией.";
    modal.querySelector("[data-blocked-reason]").textContent=cleanText(reason)?(lang==="en"?"Reason: ":"Причина: ")+cleanText(reason):"";
  }

  async function resolveMember(user, opts = {}) {
    const gen = ++resolveGen;
    currentUser = user || null;
    currentProfile = null;
    isAdmin = false;
    isFriend = false;
    myFriendRequest = null;
    const sb = getSupabase();

    if (!sb || !currentUser) {
      applyThemeAccent(DEFAULT_THEME_ACCENT);
      renderSlots();
      emitAuthChange();
      return false;
    }

    try {
      const [adminRes, prof] = await Promise.all([
        sb.from("admin_users").select("user_id").eq("user_id", currentUser.id).maybeSingle(),
        ensureProfileRow(currentUser, opts.nickname)
      ]);
      if (gen !== resolveGen) return false;

      if (prof?.is_blocked === true) {
        const reason=prof.blocked_reason||"";
        try { await sb.auth.signOut(); } catch(e) {}
        if(gen!==resolveGen)return false;
        currentUser=null;currentProfile=null;isAdmin=false;isFriend=false;myFriendRequest=null;
        applyThemeAccent(DEFAULT_THEME_ACCENT);renderSlots();emitAuthChange();showBlockedNotice(reason);
        return false;
      }

      if (!adminRes.error && adminRes.data) isAdmin = true;
      if (prof && prof.is_active !== false) {
        currentProfile = prof;
        if (["admin", "owner"].includes(String(prof.role || "").toLowerCase())) {
          isAdmin = true;
        }
        isFriend = isAdmin || prof.role === "friend" || Boolean(prof.is_friend);
      }
      await loadMyFriendRequest();
    } catch (e) {}

    if (gen !== resolveGen) return false;
    applyThemeAccent(getThemeAccent());
    renderSlots();
    const cMod = document.getElementById("rSharedCornerModal");
    if (cMod && !cMod.hidden) renderCornerBody();
    emitAuthChange();
    return true;
  }

  async function init() {
    injectStyles();
    applyThemeAccent(DEFAULT_THEME_ACCENT);
    renderSlots();
    const sb = getSupabase();
    if (!sb) return;
    try {
      const { data } = await sb.auth.getSession();
      if (data?.session?.user) await resolveMember(data.session.user);
      sb.auth.onAuthStateChange(async (event, session) => {
        if (event === "SIGNED_OUT") {
          currentUser = null;
          currentProfile = null;
          isAdmin = false;
          isFriend = false;
          myFriendRequest = null;
          renderSlots();
          emitAuthChange();
        } else if (session?.user && (!currentUser || currentUser.id !== session.user.id || event === "SIGNED_IN" || event === "USER_UPDATED")) {
          await resolveMember(session.user);
        }
      });
    } catch (e) {}
  }

  window.RetoyesAuth = {
    openAuth,
    openCorner,
    openProfile: openProfileModal,
    signOut,
    refresh: renderSlots,
    getState,
    renderAvatar: renderAvatarNode,
    onChange(fn) {
      if (typeof fn !== "function") return () => {};
      listeners.add(fn);
      fn(getState());
      return () => listeners.delete(fn);
    }
  };

  window.addEventListener("languagechange", () => {
    renderSlots();
    const cMod = document.getElementById("rSharedCornerModal");
    if (cMod && !cMod.hidden) renderCornerBody();
  });
  window.addEventListener("storage", (e) => {
    if (e.key === "lang") renderSlots();
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
