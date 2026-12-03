(() => {
  const SUPABASE_URL = window.RETOYES_SUPABASE_URL || "https://xzqgikrzxvlmgqaiziag.supabase.co";
  const SUPABASE_ANON_KEY = window.RETOYES_SUPABASE_ANON_KEY || "sb_publishable_We24K1rWCDd-nDKYj0SrBA_Fq5-xpE5";

  const I18N = {
    ru: {
      signInShort: "Войти",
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
    if (window.supabaseClient) return window.supabaseClient;
    if (window.supabase && typeof window.supabase.createClient === "function") {
      if (/^https?:\/\//i.test(SUPABASE_URL) && SUPABASE_ANON_KEY) {
        window.supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        return window.supabaseClient;
      }
    }
    return null;
  }

  function injectStyles() {
    if (document.getElementById("retoyes-corner-auth-styles")) return;
    const style = document.createElement("style");
    style.id = "retoyes-corner-auth-styles";
    style.textContent = `
      .r-corner-btn{display:inline-flex;align-items:center;gap:6px;border:1px solid #501c3275;background:#101b3899;color:var(--text,#E8E1E6);padding:5px 10px;font-family:ui-monospace,Consolas,monospace;font-size:12px;cursor:pointer}
      .r-corner-btn:hover{border-color:var(--rose,#C9718F)}
      .r-corner-btn.signed-in{border-color:var(--rose,#C9718F);background:var(--panel,#101B38)}
      .r-corner-avatar{width:18px;height:18px;border-radius:50%;object-fit:cover;border:1px solid var(--rose,#C9718F);display:none}
      .r-corner-btn.signed-in .r-corner-avatar.has-img{display:inline-block}
      .r-modal-backdrop{position:fixed;inset:0;background:#050811d9;display:flex;align-items:center;justify-content:center;padding:18px;z-index:60;overflow-y:auto}
      .r-modal-backdrop[hidden]{display:none}
      .r-modal-card{width:100%;max-width:420px;background:var(--panel,#101B38);color:var(--text,#E8E1E6);border:1px solid var(--wine,#501C32);padding:22px;box-shadow:0 18px 50px #000000b8;max-height:92vh;overflow-y:auto}
      .r-modal-card h3{font:400 22px Georgia,serif;margin:0 0 12px}
      .r-auth-tabs{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:14px}
      .r-auth-tab{padding:6px 10px;font-family:ui-monospace,Consolas,monospace;font-size:12px;background:#090D19;color:var(--dim,#9A97AD);border:1px solid #501c3275;cursor:pointer}
      .r-auth-tab.is-active{color:var(--text,#E8E1E6);border-color:var(--rose,#C9718F);background:#16244a}
      .r-field{display:flex;flex-direction:column;gap:6px;margin-bottom:12px}
      .r-field[hidden]{display:none}
      .r-field label{font-family:ui-monospace,Consolas,monospace;font-size:12px;color:var(--dim,#9A97AD)}
      .r-field input,.r-field textarea{width:100%;padding:9px 11px;background:#090D19;color:var(--text,#E8E1E6);border:1px solid #501c3275;font:14px/1.5 system-ui,-apple-system,sans-serif}
      .r-req-box{padding:12px;background:#090D19;border:1px solid #501c3266;margin-bottom:12px;display:grid;gap:8px}
      .r-req-title{font-family:ui-monospace,Consolas,monospace;font-size:11px;color:var(--rose,#C9718F);text-transform:uppercase}
      .r-req-status{font-size:13px;color:var(--dim,#9A97AD)}
      .r-req-btn{align-self:flex-start;font-size:12px;background:#101B38;color:var(--text,#E8E1E6);border:1px solid var(--wine,#501C32);padding:5px 10px;cursor:pointer}
      .r-req-btn:hover{border-color:var(--rose,#C9718F)}
      .r-modal-actions{display:flex;gap:10px;margin-top:14px;flex-wrap:wrap}
      .r-modal-actions button{font:inherit;font-size:13px;background:#090D19;color:var(--text,#E8E1E6);border:1px solid var(--wine,#501C32);padding:6px 12px;cursor:pointer}
      .r-modal-actions button:hover{border-color:var(--rose,#C9718F)}
      .r-modal-msg{margin-top:10px;font-size:13px;color:var(--rose,#C9718F);min-height:18px;overflow-wrap:anywhere}
      .r-corner-top{display:flex;gap:14px;align-items:center;margin-bottom:14px}
      .r-corner-big-av{width:58px;height:58px;border-radius:50%;object-fit:cover;border:2px solid var(--rose,#C9718F);background:#090D19;flex-shrink:0}
      .r-corner-ph{width:58px;height:58px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#090D19;border:2px solid var(--rose,#C9718F);font-family:ui-monospace,Consolas,monospace;font-size:18px;color:var(--rose,#C9718F);flex-shrink:0}
      .r-corner-nick{font:400 19px Georgia,serif;color:var(--text,#E8E1E6)}
      .r-corner-role{font-family:ui-monospace,Consolas,monospace;font-size:11px;color:var(--rose,#C9718F);text-transform:uppercase;letter-spacing:.06em}
      .r-corner-into{font-size:13px;color:var(--dim,#9A97AD);margin-top:3px}
      .r-corner-lines{display:grid;gap:6px;padding:12px;background:#090D19;border:1px solid #501c3255;font-size:13px;color:var(--dim,#9A97AD);margin-bottom:12px}
      .r-corner-lines strong{color:var(--text,#E8E1E6);font-weight:500}
      .r-corner-links{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px}
      .r-corner-links a{font-family:ui-monospace,Consolas,monospace;font-size:12px;padding:5px 9px;border:1px solid #501c3275;background:#090D19;color:var(--rose,#C9718F);text-decoration:none}
      .r-corner-links a:hover{border-color:var(--rose,#C9718F)}
    `;
    document.head.appendChild(style);
  }

  let currentUser = null;
  let currentProfile = null;
  let isAdmin = false;
  let isFriend = false;
  let myFriendRequest = null;
  let authMode = "login";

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

  function syncAuthModeUI(aMod) {
    const isSignup = authMode === "signup";
    const titleEl = aMod.querySelector("#rAuthTitle");
    const tabLogin = aMod.querySelector("#rTabLogin");
    const tabSignup = aMod.querySelector("#rTabSignup");
    const nickField = aMod.querySelector("#rAuthNickField");
    const nickLbl = aMod.querySelector("#rAuthNickLbl");
    const nickInput = aMod.querySelector("#rAuthNick");
    const passInput = aMod.querySelector("#rAuthPass");
    const passLbl = aMod.querySelector("#rAuthPassLbl");
    const confirmField = aMod.querySelector("#rAuthPassConfirmField");
    const confirmLbl = aMod.querySelector("#rAuthPassConfirmLbl");
    const confirmInput = aMod.querySelector("#rAuthPassConfirm");
    const submitBtn = aMod.querySelector("#rAuthSubmit");
    const closeBtn = aMod.querySelector("#rAuthClose");

    if (titleEl) titleEl.textContent = isSignup ? t("regTitle") : t("authTitle");
    if (tabLogin) {
      tabLogin.textContent = t("tabLogin");
      tabLogin.classList.toggle("is-active", !isSignup);
    }
    if (tabSignup) {
      tabSignup.textContent = t("tabSignup");
      tabSignup.classList.toggle("is-active", isSignup);
    }
    if (nickField) nickField.hidden = !isSignup;
    if (nickLbl) nickLbl.textContent = t("authNickLabel");
    if (nickInput) nickInput.placeholder = t("authNickPlaceholder");
    if (passLbl) passLbl.textContent = t("authPassLabel");
    if (passInput) passInput.autocomplete = isSignup ? "new-password" : "current-password";
    if (confirmField) confirmField.hidden = !isSignup;
    if (confirmLbl) confirmLbl.textContent = t("authPassConfirmLabel");
    if (confirmInput) {
      confirmInput.required = isSignup;
      confirmInput.autocomplete = "new-password";
    }
    if (submitBtn) submitBtn.textContent = isSignup ? t("regSubmit") : t("authSubmit");
    if (closeBtn) closeBtn.textContent = t("close");
  }

  function ensureModals() {
    if (!document.getElementById("rSharedCornerModal")) {
      const cMod = document.createElement("div");
      cMod.id = "rSharedCornerModal";
      cMod.className = "r-modal-backdrop";
      cMod.hidden = true;
      cMod.setAttribute("role", "dialog");
      cMod.setAttribute("aria-modal", "true");
      cMod.addEventListener("click", (e) => {
        if (e.target === cMod) cMod.hidden = true;
      });
      cMod.innerHTML = `
        <div class="r-modal-card">
          <h3 id="rCornerTitle">${t("cornerHeading")}</h3>
          <div id="rCornerBody"></div>
          <div class="r-modal-actions">
            <button type="button" id="rCornerSignOut">${t("modLogout")}</button>
            <button type="button" id="rCornerClose">${t("close")}</button>
          </div>
        </div>
      `;
      cMod.addEventListener("click", (e) => {
        if (e.target === cMod || e.target.id === "rCornerClose") cMod.hidden = true;
      });
      cMod.querySelector("#rCornerSignOut").addEventListener("click", async () => {
        const sb = getSupabase();
        if (sb) { try { await sb.auth.signOut(); } catch (e) {} }
        currentUser = null;
        currentProfile = null;
        isAdmin = false;
        isFriend = false;
        myFriendRequest = null;
        cMod.hidden = true;
        renderSlots();
      });
      document.body.appendChild(cMod);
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
              <input id="rAuthNick" type="text" maxlength="40" autocomplete="nickname">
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
        if (!sb) {
          msgEl.textContent = t("needConfig");
          return;
        }

        const email = aMod.querySelector("#rAuthEmail").value.trim();
        const password = aMod.querySelector("#rAuthPass").value;
        const nickname = aMod.querySelector("#rAuthNick").value.trim();
        const confirmPass = aMod.querySelector("#rAuthPassConfirm").value;

        if (authMode === "signup") {
          if (password.length < 6) {
            msgEl.textContent = t("passTooShort");
            return;
          }
          if (password !== confirmPass) {
            msgEl.textContent = t("passMismatch");
            return;
          }

          try {
            const fallbackNick = nickname || email.split("@")[0] || "User";
            const { data, error } = await sb.auth.signUp({
              email,
              password,
              options: { data: { nickname: fallbackNick } }
            });
            if (error) {
              msgEl.textContent = `${t("regErrorPrefix")}: ${error.message}`;
              return;
            }
            if (!data?.session) {
              msgEl.textContent = t("signupConfirmEmail");
              return;
            }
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
          if (error) {
            msgEl.textContent = `${t("authErrorPrefix")}: ${error.message}`;
            return;
          }
          await resolveMember(data.user);
          aMod.hidden = true;
          e.target.reset();
        } catch (err) {
          msgEl.textContent = `${t("authErrorPrefix")}: ${err?.message || err}`;
        }
      });

      aMod.addEventListener("click", (e) => {
        if (e.target === aMod) aMod.hidden = true;
      });
      document.body.appendChild(aMod);
    }

    if (!window.__retoyesSharedEscapeBound) {
      window.__retoyesSharedEscapeBound = true;
      document.addEventListener("keydown", (e) => {
        if (e.key !== "Escape") return;
        const cornerEl = document.getElementById("rSharedCornerModal");
        if (cornerEl && !cornerEl.hidden) {
          e.preventDefault();
          cornerEl.hidden = true;
          return;
        }
        const authEl = document.getElementById("rSharedAuthModal");
        if (authEl && !authEl.hidden) {
          e.preventDefault();
          authEl.hidden = true;
        }
      });
    }
  }

  function renderCornerBody() {
    const body = document.getElementById("rCornerBody");
    const title = document.getElementById("rCornerTitle");
    const outBtn = document.getElementById("rCornerSignOut");
    const clsBtn = document.getElementById("rCornerClose");
    if (!body) return;
    if (title) title.textContent = t("cornerHeading");
    if (outBtn) outBtn.textContent = t("modLogout");
    if (clsBtn) clsBtn.textContent = t("close");
    body.innerHTML = "";

    const nick = cleanText(currentProfile?.nickname) || currentUser?.email || "User";
    const roleText = getRoleLabel();
    const avUrl = cleanText(currentProfile?.avatar_url);

    const top = document.createElement("div");
    top.className = "r-corner-top";
    if (avUrl && isSafeHttpUrl(avUrl)) {
      const img = document.createElement("img");
      img.className = "r-corner-big-av";
      img.src = avUrl;
      img.alt = nick;
      img.onerror = () => { img.style.display = "none"; };
      top.appendChild(img);
    } else {
      const ph = document.createElement("div");
      ph.className = "r-corner-ph";
      ph.textContent = cleanText(currentProfile?.accent_symbol) || nick.slice(0, 1).toUpperCase();
      top.appendChild(ph);
    }

    const info = document.createElement("div");
    const roleEl = document.createElement("div");
    roleEl.className = "r-corner-role";
    roleEl.textContent = roleText;
    const nickEl = document.createElement("div");
    nickEl.className = "r-corner-nick";
    nickEl.textContent = nick;
    const intoEl = document.createElement("div");
    intoEl.className = "r-corner-into";
    const intoVal = cleanText(currentProfile?.currently_into);
    intoEl.textContent = intoVal ? `${t("cornerCurrentlyInto")}: ${intoVal}` : (currentUser?.email || "");
    info.append(roleEl, nickEl, intoEl);
    top.appendChild(info);
    body.appendChild(top);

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
            const { data, error } = await sb
              .from("friend_requests")
              .insert({
                user_id: currentUser.id,
                message: cleanText(ta.value).slice(0, 300),
                why_join: cleanText(ta.value).slice(0, 300)
              })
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
    ensureModals();
    await loadMyFriendRequest();
    renderCornerBody();
    const cMod = document.getElementById("rSharedCornerModal");
    if (cMod) cMod.hidden = false;
  }

  function openAuth(initialMode = "login") {
    authMode = initialMode === "signup" ? "signup" : "login";
    ensureModals();
    const aMod = document.getElementById("rSharedAuthModal");
    if (!aMod) return;
    syncAuthModeUI(aMod);
    aMod.querySelector("#rAuthMsg").textContent = "";
    aMod.hidden = false;
    aMod.querySelector("#rAuthEmail").focus();
  }

  function renderSlots() {
    const logged = Boolean(currentUser);
    const nick = cleanText(currentProfile?.nickname) || currentUser?.email?.split("@")[0] || "User";
    const avUrl = cleanText(currentProfile?.avatar_url);

    document.querySelectorAll("[data-auth-slot]").forEach((slot) => {
      slot.innerHTML = "";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "r-corner-btn" + (logged ? " signed-in" : "");

      const img = document.createElement("img");
      img.className = "r-corner-avatar" + (logged && avUrl && isSafeHttpUrl(avUrl) ? " has-img" : "");
      img.alt = "";
      if (logged && avUrl && isSafeHttpUrl(avUrl)) img.src = avUrl;

      const icon = document.createElement("span");
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = "👤";

      const label = document.createElement("span");
      label.textContent = logged ? nick : t("signInShort");

      btn.append(img, icon, label);
      btn.addEventListener("click", () => (logged ? openCorner() : openAuth("login")));
      slot.appendChild(btn);
    });
  }

  async function resolveMember(user, opts = {}) {
    currentUser = user || null;
    currentProfile = null;
    isAdmin = false;
    isFriend = false;
    myFriendRequest = null;
    const sb = getSupabase();

    if (!sb || !currentUser) {
      renderSlots();
      return false;
    }

    try {
      const [adminRes, profRes] = await Promise.all([
        sb.from("admin_users").select("user_id").eq("user_id", currentUser.id).maybeSingle(),
        sb.from("profiles").select("*").eq("id", currentUser.id).maybeSingle()
      ]);

      if (!adminRes.error && adminRes.data) isAdmin = true;
      if (!profRes.error && profRes.data && profRes.data.is_active !== false) {
        currentProfile = profRes.data;
        if (profRes.data.role === "owner") isAdmin = true;
        isFriend = isAdmin || profRes.data.role === "friend" || Boolean(profRes.data.is_friend) === true;
      } else if (opts && cleanText(opts.nickname)) {
        currentProfile = { id: currentUser.id, nickname: cleanText(opts.nickname).slice(0, 30), is_active: true };
      }
      await loadMyFriendRequest();
    } catch (e) {}

    renderSlots();
    const cMod = document.getElementById("rSharedCornerModal");
    if (cMod && !cMod.hidden) renderCornerBody();
    return true;
  }

  async function init() {
    injectStyles();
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
        } else if (session?.user) {
          await resolveMember(session.user);
        }
      });
    } catch (e) {}
  }

  window.RetoyesAuth = { openAuth, openCorner, refresh: renderSlots };
  window.addEventListener("languagechange", renderSlots);
  window.addEventListener("storage", (e) => { if (e.key === "lang") renderSlots(); });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
