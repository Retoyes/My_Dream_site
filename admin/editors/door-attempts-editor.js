(() => {
  "use strict";

  const sb = window.retoyesSupabase || window.supabaseClient;
  let disposed = false;

  function make(tag, text, className) {
    const node = document.createElement(tag);
    if (text != null) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  async function load(root, status, list) {
    if (disposed) return;
    status.textContent = "Загружаю историю…";
    list.replaceChildren();
    if (!sb) {
      status.textContent = "Supabase не подключён.";
      return;
    }
    try {
      const { data, error } = await sb
        .from("door_attempt_logs")
        .select("nickname, success, created_at")
        .order("created_at", { ascending: false })
        .limit(100);
      if (error) throw error;
      if (!data?.length) {
        status.textContent = "Записей пока нет.";
        return;
      }
      status.textContent = "Последние " + data.length + " попыток";
      const table = make("table");
      table.style.cssText = "width:100%;border-collapse:collapse;font:12px ui-monospace,Consolas,monospace";
      const head = make("tr");
      ["Пользователь", "Дата и время", "Результат"].forEach(label => {
        const th = make("th", label);
        th.style.cssText = "text-align:left;padding:8px 6px;border-bottom:1px solid var(--rose,#8b5267);color:var(--dim,#aaa)";
        head.appendChild(th);
      });
      const thead = make("thead");
      thead.appendChild(head);
      table.appendChild(thead);
      const tbody = make("tbody");
      data.forEach(item => {
        const tr = make("tr");
        const date = new Date(item.created_at);
        const values = [
          item.nickname || "User",
          Number.isNaN(date.getTime()) ? "—" : date.toLocaleString(),
          item.success ? "Успех" : "Неудача"
        ];
        values.forEach((value, index) => {
          const td = make("td", value);
          td.style.cssText = "padding:8px 6px;border-bottom:1px solid rgba(180,160,180,.16);vertical-align:top";
          if (index === 2) td.style.color = item.success ? "#9ac9a4" : "#d99a9a";
          tr.appendChild(td);
        });
        tbody.appendChild(tr);
      });
      table.appendChild(tbody);
      list.appendChild(table);
    } catch (error) {
      status.textContent = "Не удалось загрузить историю: " + (error?.message || error);
    }
  }

  window.RetoyesAdmin.registerEditor({
    id: "door-attempts",
    title: "История попыток // Второй этаж",
    mount(root) {
      disposed = false;
      root.style.cssText = "display:grid;gap:12px";
      const intro = make("p", "Попытки входа зарегистрированных пользователей. История ограничена последними 100 записями.");
      intro.style.cssText = "color:var(--dim);font-size:12px;line-height:1.6";
      const refresh = make("button", "Обновить");
      refresh.type = "button";
      refresh.style.cssText = "justify-self:start;border:1px solid var(--rose);background:#101b38;color:var(--text);padding:7px 12px;cursor:pointer";
      const status = make("p", "");
      status.setAttribute("role", "status");
      const list = make("div");
      root.append(intro, refresh, status, list);
      refresh.addEventListener("click", () => load(root, status, list));
      load(root, status, list);
    },
    unmount() { disposed = true; }
  });
})();
