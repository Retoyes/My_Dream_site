(() => {
  "use strict";

  if (!window.RetoyesAdmin) return;

  const KEY = "retoyes_floor_door_preview";
  const STATES = [
    { value: "new", label: "Новая дверь", detail: "Целая печать, исходное состояние." },
    { value: "remembered", label: "Уже открывали", detail: "Повреждённая печать и надпись о прошлом визите." },
    { value: "open", label: "Открытая дверь", detail: "Демонстрация открытого полотна и света." }
  ];

  let root = null;
  let isAdmin = false;
  let selected = "new";
  let buttons = [];

  function readState() {
    try {
      const preview = localStorage.getItem(KEY);
      if (STATES.some(item => item.value === preview)) return preview;
      return localStorage.getItem("retoyes_floor_door_seen_open") === "1" ? "remembered" : "new";
    } catch (e) {
      return "new";
    }
  }

  function apply(value) {
    if (!isAdmin) return;
    try {
      if (value === "reset") localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, value);
    } catch (e) {}
    selected = readState();
    window.dispatchEvent(new Event("retoyes:door-state-preview"));
    render();
  }

  function render() {
    if (!root) return;
    root.replaceChildren();

    const wrap = document.createElement("section");
    wrap.className = "fd-editor";
    const title = document.createElement("h3");
    title.textContent = "Второй этаж // состояние двери";
    const intro = document.createElement("p");
    intro.textContent = "Тестовый режим действует только в этом браузере и только для администратора. Реальное состояние посетителей не меняется.";
    wrap.append(title, intro);

    const current = document.createElement("p");
    current.className = "fd-editor-current";
    current.textContent = "Сейчас выбрано: " + (STATES.find(item => item.value === selected)?.label || STATES[0].label);
    wrap.appendChild(current);

    const list = document.createElement("div");
    list.className = "fd-editor-options";
    buttons = [];
    STATES.forEach(item => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "fd-editor-option";
      button.setAttribute("aria-pressed", String(selected === item.value));
      const name = document.createElement("strong");
      name.textContent = item.label;
      const detail = document.createElement("span");
      detail.textContent = item.detail;
      button.append(name, detail);
      button.addEventListener("click", () => apply(item.value));
      buttons.push(button);
      list.appendChild(button);
    });
    wrap.appendChild(list);

    const reset = document.createElement("button");
    reset.type = "button";
    reset.className = "fd-editor-reset";
    reset.textContent = "Сбросить тестовый режим";
    reset.addEventListener("click", () => apply("reset"));
    wrap.appendChild(reset);

    const note = document.createElement("p");
    note.className = "fd-editor-note";
    note.textContent = "Чтобы увидеть выбранный вариант, закрой и снова открой модальное окно двери.";
    wrap.appendChild(note);
    root.appendChild(wrap);
  }

  function authChanged(state) {
    isAdmin = Boolean(state?.isAdmin);
    if (isAdmin) {
      selected = readState();
      if (root) render();
    } else {
      selected = "new";
      try { localStorage.removeItem(KEY); } catch (e) {}
      window.dispatchEvent(new Event("retoyes:door-state-preview"));
      if (root) root.replaceChildren();
    }
  }

  window.RetoyesAdmin.registerEditor({
    id: "floor-door",
    title: "CMS — Второй этаж",
    mount(container) {
      root = container;
      selected = readState();
      render();
    },
    unmount() {
      root = null;
      buttons = [];
    }
  });

  if (window.RetoyesAuth?.onChange) window.RetoyesAuth.onChange(authChanged);
  else window.addEventListener("retoyes:auth-changed", event => authChanged(event.detail));
})();