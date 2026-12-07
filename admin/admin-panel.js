(() => {
  "use strict";

  if (window.RetoyesAdmin) return;

  const state = { isAdmin: false, user: null, profile: null, editors: new Map(), activeEditor: null };
  let tab, backdrop, drawer, title, userLabel, content, editorSelect, roomTest, roomTestButton, roomTestStatus;

  function buildShell() {
    if (document.getElementById("retoyesAdminTab")) return;
    tab = document.createElement("button");
    tab.type = "button";
    tab.id = "retoyesAdminTab";
    tab.className = "ra-tab";
    tab.textContent = "CMS // ADMIN";
    tab.hidden = true;
    tab.setAttribute("aria-expanded", "false");
    tab.setAttribute("aria-controls", "retoyesAdminDrawer");

    backdrop = document.createElement("div");
    backdrop.id = "retoyesAdminBackdrop";
    backdrop.className = "ra-backdrop";
    backdrop.hidden = true;

    drawer = document.createElement("aside");
    drawer.id = "retoyesAdminDrawer";
    drawer.className = "ra-drawer";
    drawer.hidden = true;
    drawer.setAttribute("aria-label", "RETOYES Admin");
    drawer.innerHTML = `
      <div class="ra-head">
        <div><h2 id="retoyesAdminTitle">RETOYES // CMS</h2><span id="retoyesAdminUser" class="ra-user"></span></div>
        <div class="ra-head-actions"><button type="button" id="retoyesAdminLogout">Выйти</button><button type="button" id="retoyesAdminClose" aria-label="Закрыть">✕</button></div>
      </div>
      <section class="ra-room-test" id="retoyesRoomTest" hidden><div><strong>КОМНАТА НЕЗНАКОМЦА</strong><span>Тестовый вход, доступен только администратору</span></div><button type="button" id="retoyesRoomTestOpen">Открыть комнату</button><span id="retoyesRoomTestStatus" role="status"></span></section>
      <label class="ra-editor-switch">РАЗДЕЛ CMS<select id="retoyesAdminEditorSelect" aria-label="Раздел CMS"></select></label><div id="retoyesAdminContent"></div>`;

    document.body.append(tab, backdrop, drawer);
    title = drawer.querySelector("#retoyesAdminTitle");
    userLabel = drawer.querySelector("#retoyesAdminUser");
    content = drawer.querySelector("#retoyesAdminContent");
    editorSelect = drawer.querySelector("#retoyesAdminEditorSelect");
    roomTest = drawer.querySelector("#retoyesRoomTest");
    roomTestButton = drawer.querySelector("#retoyesRoomTestOpen");
    roomTestStatus = drawer.querySelector("#retoyesRoomTestStatus");
    editorSelect.addEventListener("change", () => activate(editorSelect.value));
    roomTestButton.addEventListener("click", () => {
      if (!window.RetoyesAuth?.getState?.().isAdmin) {
        roomTestStatus.textContent = "Доступ закрыт.";
        return;
      }
      const openWhenReady = () => {
        const roomApi = window.RETOYES_VISITOR_ROOM;
        if (roomApi && typeof roomApi.open === "function") {
          if (!document.getElementById("retoyesVisitor")) {
            roomTestStatus.textContent = "Незнакомец ещё не появился на странице.";
            return;
          }
          roomApi.open();
          roomTestStatus.textContent = "Тестовый вход запущен.";
          return;
        }
        roomTestStatus.textContent = "Подгружаю модуль комнаты…";
        let script = document.getElementById("retoyesRoomRetryScript");
        if (script) return;
        const existing = document.querySelector('script[src*="visitor-room.js"]');
        const src = existing ? existing.src.split("?")[0] : "visitor-room.js";
        script = document.createElement("script");
        script.id = "retoyesRoomRetryScript";
        script.src = src + "?v=20261207-room-retry1";
        script.onload = () => {
          const api = window.RETOYES_VISITOR_ROOM;
          if (api && typeof api.open === "function" && document.getElementById("retoyesVisitor")) {
            api.open();
            roomTestStatus.textContent = "Тестовый вход запущен.";
          } else {
            roomTestStatus.textContent = "Скрипт комнаты загрузился, но не запустился. Нужна проверка ошибки JavaScript.";
          }
        };
        script.onerror = () => {
          roomTestStatus.textContent = "Не удалось загрузить visitor-room.js. Проверь путь и публикацию сайта.";
        };
        document.body.appendChild(script);
      };
      openWhenReady();
    });

    tab.addEventListener("click", open);
    backdrop.addEventListener("click", close);
    drawer.querySelector("#retoyesAdminClose").addEventListener("click", close);
    drawer.querySelector("#retoyesAdminLogout").addEventListener("click", () => window.RetoyesAuth?.signOut());
    document.addEventListener("keydown", event => { if (event.key === "Escape" && !drawer.hidden) close(); });
  }

  function open() {
    if (!state.isAdmin || !drawer) return;
    drawer.hidden = false;
    backdrop.hidden = false;
    tab.setAttribute("aria-expanded", "true");
  }

  function close() {
    if (!drawer) return;
    drawer.hidden = true;
    backdrop.hidden = true;
    tab.setAttribute("aria-expanded", "false");
  }

  function setAuth(next) {
    state.isAdmin = Boolean(next?.isAdmin);
    state.user = next?.user || null;
    state.profile = next?.profile || null;
    if (tab) tab.hidden = !state.isAdmin;
    if (roomTest) roomTest.hidden = !state.isAdmin;
    if (roomTestStatus) roomTestStatus.textContent = "";
    if (userLabel) userLabel.textContent = state.profile?.nickname || state.profile?.username || state.user?.email || "";
    if (!state.isAdmin) close();
  }

  function registerEditor(editor) {
    if (!editor || !editor.id || typeof editor.mount !== "function") return;
    state.editors.set(editor.id, editor);
    if (editorSelect) {
      const option = document.createElement("option");
      option.value = editor.id;
      option.textContent = editor.title || editor.id;
      editorSelect.appendChild(option);
    }
    if (content && !state.activeEditor) activate(editor.id);
  }

  function activate(id) {
    const editor = state.editors.get(id);
    if (!editor || !content) return;
    if (state.activeEditor?.unmount) state.activeEditor.unmount();
    state.activeEditor = editor;
    if (editorSelect) editorSelect.value = id;
    title.textContent = editor.title || "RETOYES // CMS";
    content.replaceChildren();
    editor.mount(content, {
      getState: () => ({ ...state }),
      open,
      close
    });
  }

  buildShell();
  window.RetoyesAdmin = { registerEditor, activate, open, close, setAuth, getState: () => ({ ...state }) };
  if (window.RetoyesAuth?.onChange) window.RetoyesAuth.onChange(setAuth);
  else window.addEventListener("retoyes:auth-changed", event => setAuth(event.detail));
})();