(() => {
  const SUPABASE_URL = window.RETOYES_SUPABASE_URL || "https://YOUR_PROJECT_REF.supabase.co";
  const SUPABASE_ANON_KEY = window.RETOYES_SUPABASE_ANON_KEY || "YOUR_SUPABASE_ANON_KEY";

  const I18N = {
    ru: {
      signIn: "Войти",
      signUp: "Регистрация",
      signOut: "Выйти",
      accountTitle: "Аккаунт",
      tabLogin: "Вход",
      tabRegister: "Создать аккаунт",
      emailLabel: "Почта",
      passwordLabel: "Пароль",
      nameLabel: "Ник / имя",
      submitLogin: "Войти",
      submitRegister: "Зарегистрироваться",
      loading: "Секунду...",
      needSupabase: "Не найден клиент Supabase. Подключи supabase-js перед auth-ui.js.",
      badCreds: "Проверь почту и пароль.",
      regSuccess: "Аккаунт создан. Если включено подтверждение почты — проверь входящие.",
      signedInAs: "В сети:",
      guest: "Гость"
    },
    uk: {
      signIn: "Увійти",
      signUp: "Реєстрація",
      signOut: "Вийти",
      accountTitle: "Акаунт",
      tabLogin: "Вхід",
      tabRegister: "Створити акаунт",
      emailLabel: "Пошта",
      passwordLabel: "Пароль",
      nameLabel: "Нік / ім'я",
      submitLogin: "Увійти",
      submitRegister: "Зареєструватися",
      loading: "Хвилинку...",
      needSupabase: "Не знайдено клієнт Supabase. Підключи supabase-js перед auth-ui.js.",
      badCreds: "Перевір пошту та пароль.",
      regSuccess: "Акаунт створено. Якщо увімкнено підтвердження пошти — перевір пошту.",
      signedInAs: "У мережі:",
      guest: "Гість"
    },
    en: {
      signIn: "Sign in",
      signUp: "Sign up",
      signOut: "Sign out",
      accountTitle: "Account",
      tabLogin: "Log in",
      tabRegister: "Create account",
      emailLabel: "Email",
      passwordLabel: "Password",
      nameLabel: "Handle / name",
      submitLogin: "Sign in",
      submitRegister: "Create account",
      loading: "One moment...",
      needSupabase: "Supabase client not found. Load supabase-js before auth-ui.js.",
      badCreds: "Check your email and password.",
      regSuccess: "Account created. If email confirmation is enabled, check your inbox.",
      signedInAs: "Signed in:",
      guest: "Guest"
    }
  };

  function getLang() {
    const saved = (localStorage.getItem("retoyes_lang") || document.documentElement.lang || "ru").toLowerCase();
    if (saved.startsWith("uk") || saved.startsWith("ua")) return "uk";
    if (saved.startsWith("en")) return "en";
    return "ru";
  }

  function getSupabase() {
    if (window.supabaseClient) return window.supabaseClient;
    if (window.supabase && typeof window.supabase.createClient === "function") {
      if (!SUPABASE_URL.includes("YOUR_PROJECT_REF") && !SUPABASE_ANON_KEY.includes("YOUR_SUPABASE_ANON_KEY")) {
        window.supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        return window.supabaseClient;
      }
    }
    return null;
  }

  function injectStyles() {
    if (document.getElementById("retoyes-auth-ui-styles")) return;
    const style = document.createElement("style");
    style.id = "retoyes-auth-ui-styles";
    style.textContent = `
      .r-auth-wrap { display: inline-flex; align-items: center; gap: 8px; flex-wrap: wrap; }
      .r-auth-badge {
        display: inline-flex; align-items: center; gap: 6px;
        padding: 6px 10px; border-radius: 999px;
        background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.16);
        font-size: 13px; line-height: 1.2; color: inherit;
      }
      .r-auth-btn {
        cursor: pointer; padding: 7px 12px; border-radius: 10px;
        border: 1px solid rgba(255,255,255,0.22); background: rgba(255,255,255,0.12);
        color: inherit; font: inherit; font-size: 13px; transition: background .15s ease, transform .1s ease;
      }
      .r-auth-btn:hover { background: rgba(255,255,255,0.2); }
      .r-auth-btn:active { transform: scale(0.98); }
      .r-auth-btn--primary { background: #6366f1; border-color: #818cf8; color: #fff; }
      .r-auth-btn--primary:hover { background: #4f46e5; }
      .r-auth-backdrop {
        position: fixed; inset: 0; z-index: 9999; display: none;
        align-items: center; justify-content: center; padding: 16px;
        background: rgba(0,0,0,0.65); backdrop-filter: blur(4px);
      }
      .r-auth-backdrop.is-open { display: flex; }
      .r-auth-modal {
        width: 100%; max-width: 400px; border-radius: 16px; padding: 20px;
        background: #14161f; color: #f3f4f6; border: 1px solid rgba(255,255,255,0.14);
        box-shadow: 0 20px 50px rgba(0,0,0,0.5);
      }
      .r-auth-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px; }
      .r-auth-title { margin: 0; font-size: 18px; font-weight: 600; }
      .r-auth-close {
        cursor: pointer; background: transparent; border: none; color: #9ca3af;
        font-size: 20px; line-height: 1; padding: 4px 8px; border-radius: 8px;
      }
      .r-auth-close:hover { color: #fff; background: rgba(255,255,255,0.08); }
      .r-auth-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-bottom: 14px; }
      .r-auth-tab {
        cursor: pointer; padding: 8px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.12);
        background: rgba(255,255,255,0.04); color: #d1d5db; font: inherit; font-size: 13px;
      }
      .r-auth-tab.is-active { background: rgba(99,102,241,0.25); border-color: #818cf8; color: #fff; }
      .r-auth-field { display: flex; flex-direction: column; gap: 6px; margin-bottom: 12px; }
      .r-auth-field label { font-size: 12px; color: #9ca3af; }
      .r-auth-field input {
        padding: 10px 12px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.16);
        background: rgba(0,0,0,0.3); color: #fff; font: inherit; font-size: 14px;
      }
      .r-auth-msg { min-height: 18px; font-size: 12px; color: #fca5a5; margin-bottom: 10px; }
      .r-auth-msg.is-ok { color: #86efac; }
      .r-auth-submit { width: 100%; padding: 10px 14px; }
    `;
    document.head.appendChild(style);
  }

  let currentUser = null;
  let mode = "login";

  function ensureModal() {
    let backdrop = document.getElementById("retoyes-auth-modal");
    if (backdrop) return backdrop;

    const t = I18N[getLang()];
    backdrop = document.createElement("div");
    backdrop.id = "retoyes-auth-modal";
    backdrop.className = "r-auth-backdrop";
    backdrop.innerHTML = `
      <div class="r-auth-modal" role="dialog" aria-modal="true">
        <div class="r-auth-head">
          <h3 class="r-auth-title">${t.accountTitle}</h3>
          <button type="button" class="r-auth-close" data-auth-close aria-label="Close">×</button>
        </div>
        <div class="r-auth-tabs">
          <button type="button" class="r-auth-tab is-active" data-auth-mode="login">${t.tabLogin}</button>
          <button type="button" class="r-auth-tab" data-auth-mode="register">${t.tabRegister}</button>
        </div>
        <form data-auth-form>
          <div class="r-auth-field" data-auth-name-wrap style="display:none;">
            <label>${t.nameLabel}</label>
            <input type="text" name="username" maxlength="40" placeholder="Retoyes" />
          </div>
          <div class="r-auth-field">
            <label>${t.emailLabel}</label>
            <input type="email" name="email" required autocomplete="email" placeholder="name@example.com" />
          </div>
          <div class="r-auth-field">
            <label>${t.passwordLabel}</label>
            <input type="password" name="password" required minlength="6" autocomplete="current-password" placeholder="••••••••" />
          </div>
          <div class="r-auth-msg" data-auth-msg></div>
          <button type="submit" class="r-auth-btn r-auth-btn--primary r-auth-submit" data-auth-submit>${t.submitLogin}</button>
        </form>
      </div>
    `;

    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop || e.target.closest("[data-auth-close]")) {
        closeModal();
      }
    });

    backdrop.querySelectorAll("[data-auth-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setMode(btn.getAttribute("data-auth-mode"));
      });
    });

    const form = backdrop.querySelector("[data-auth-form]");
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const tCur = I18N[getLang()];
      const msgEl = backdrop.querySelector("[data-auth-msg]");
      const submitBtn = backdrop.querySelector("[data-auth-submit]");
      msgEl.classList.remove("is-ok");
      msgEl.textContent = "";

      const sb = getSupabase();
      if (!sb) {
        msgEl.textContent = tCur.needSupabase;
        return;
      }

      const fd = new FormData(form);
      const email = String(fd.get("email") || "").trim();
      const password = String(fd.get("password") || "");
      const username = String(fd.get("username") || "").trim();

      submitBtn.disabled = true;
      submitBtn.textContent = tCur.loading;

      try {
        if (mode === "login") {
          const { error } = await sb.auth.signInWithPassword({ email, password });
          if (error) throw error;
          closeModal();
        } else {
          const { error } = await sb.auth.signUp({
            email,
            password,
            options: username ? { data: { username, full_name: username } } : undefined
          });
          if (error) throw error;
          msgEl.classList.add("is-ok");
          msgEl.textContent = tCur.regSuccess;
        }
      } catch (err) {
        msgEl.textContent = err?.message || tCur.badCreds;
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = mode === "login" ? tCur.submitLogin : tCur.submitRegister;
      }
    });

    document.body.appendChild(backdrop);
    return backdrop;
  }

  function setMode(nextMode) {
    mode = nextMode;
    const modal = ensureModal();
    const t = I18N[getLang()];
    modal.querySelectorAll("[data-auth-mode]").forEach((b) => {
      b.classList.toggle("is-active", b.getAttribute("data-auth-mode") === mode);
    });
    const nameWrap = modal.querySelector("[data-auth-name-wrap]");
    const submitBtn = modal.querySelector("[data-auth-submit]");
    const msgEl = modal.querySelector("[data-auth-msg]");
    nameWrap.style.display = mode === "register" ? "flex" : "none";
    submitBtn.textContent = mode === "login" ? t.submitLogin : t.submitRegister;
    msgEl.textContent = "";
    msgEl.classList.remove("is-ok");
  }

  function openModal(initialMode = "login") {
    const modal = ensureModal();
    setMode(initialMode);
    modal.classList.add("is-open");
  }

  function closeModal() {
    const modal = document.getElementById("retoyes-auth-modal");
    if (modal) modal.classList.remove("is-open");
  }

  function renderSlots() {
    const t = I18N[getLang()];
    const slots = document.querySelectorAll("[data-auth-slot]");
    slots.forEach((slot) => {
      slot.classList.add("r-auth-wrap");
      if (currentUser) {
        const label =
          currentUser.user_metadata?.username ||
          currentUser.user_metadata?.full_name ||
          currentUser.email ||
          t.accountTitle;
        slot.innerHTML = `
          <span class="r-auth-badge">${t.signedInAs} <strong>${escapeHtml(label)}</strong></span>
          <button type="button" class="r-auth-btn" data-auth-signout>${t.signOut}</button>
        `;
        const outBtn = slot.querySelector("[data-auth-signout]");
        if (outBtn) {
          outBtn.addEventListener("click", async () => {
            const sb = getSupabase();
            if (sb) await sb.auth.signOut();
          });
        }
      } else {
        slot.innerHTML = `
          <button type="button" class="r-auth-btn r-auth-btn--primary" data-auth-open="login">${t.signIn}</button>
          <button type="button" class="r-auth-btn" data-auth-open="register">${t.signUp}</button>
        `;
        slot.querySelectorAll("[data-auth-open]").forEach((btn) => {
          btn.addEventListener("click", () => openModal(btn.getAttribute("data-auth-open")));
        });
      }
    });
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      "&": "&",
      "<": "<",
      ">": ">",
      '"': """,
      "'": "'"
    }[ch]));
  }

  async function init() {
    injectStyles();
    renderSlots();

    const sb = getSupabase();
    if (!sb) return;

    const { data } = await sb.auth.getSession();
    currentUser = data?.session?.user || null;
    renderSlots();

    sb.auth.onAuthStateChange((_event, session) => {
      currentUser = session?.user || null;
      renderSlots();
      window.dispatchEvent(new CustomEvent("retoyes:auth-changed", { detail: { user: currentUser } }));
    });
  }

  window.RetoyesAuth = {
    openModal,
    closeModal,
    getUser: () => currentUser,
    refresh: renderSlots
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
