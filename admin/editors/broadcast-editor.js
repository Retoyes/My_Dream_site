(() => {
  "use strict";
  if (!window.RetoyesAdmin) return;
  const TABLE = "site_broadcasts";
  const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[char]));
  const client = () => window.retoyesSupabase || window.supabaseClient || null;

  window.RetoyesAdmin.registerEditor({
    id: "broadcast",
    title: "RETOYES // BROADCAST",
    mount(root) {
      let active = null;
      root.innerHTML = `
        <section class="ra-section">
          <h3>Глобальная трансляция</h3>
          <p class="ra-hint">Сообщение появится у посетителей на всех открытых страницах RETOYES.</p>
          <label class="ra-field"><span>Текст сообщения</span><textarea id="rbAdminMessage" rows="4" maxlength="500" placeholder="Кто-нибудь ещё не спит?"></textarea></label>
          <label class="ra-field"><span>Отправитель</span><input id="rbAdminSender" maxlength="40" value="RETOYES"></label>
          <label class="ra-field"><span>Время показа</span><select id="rbAdminDuration"><option value="30">30 минут</option><option value="120" selected>2 часа</option><option value="720">12 часов</option><option value="1440">24 часа</option><option value="0">Пока не отключу вручную</option></select></label>
          <div class="ra-actions"><button type="button" class="ra-primary" id="rbAdminSend">ТРАНСЛИРОВАТЬ</button><span class="ra-status" id="rbAdminStatus" aria-live="polite"></span></div>
          <div class="ra-divider"></div>
          <h3>Текущая передача</h3><div id="rbAdminCurrent" class="ra-hint">Загружаю...</div>
          <button type="button" id="rbAdminStop" hidden>Завершить трансляцию</button>
        </section>`;
      const message = root.querySelector("#rbAdminMessage");
      const sender = root.querySelector("#rbAdminSender");
      const duration = root.querySelector("#rbAdminDuration");
      const status = root.querySelector("#rbAdminStatus");
      const current = root.querySelector("#rbAdminCurrent");
      const stop = root.querySelector("#rbAdminStop");
      const send = root.querySelector("#rbAdminSend");

      async function refresh() {
        const sb = client();
        if (!sb) { current.textContent = "Supabase недоступен."; return; }
        const { data, error } = await sb.from(TABLE).select("id,message,sender_label,created_at,expires_at").eq("is_active", true).order("created_at", { ascending:false }).limit(1);
        if (error) { current.textContent = "Ошибка загрузки: " + error.message; return; }
        active = data?.[0] || null;
        current.textContent = active ? "«" + active.message + "» — " + (active.sender_label || "RETOYES") : "Сейчас ничего не транслируется.";
        stop.hidden = !active;
      }

      send.addEventListener("click", async () => {
        const text = message.value.trim();
        if (!text) { status.textContent = "Сначала напиши сообщение."; return; }
        if (text.length > 500) { status.textContent = "Максимум 500 символов."; return; }
        const sb = client();
        if (!sb) { status.textContent = "Supabase недоступен."; return; }
        send.disabled = true;
        status.textContent = "Отправляю...";
        try {
          const { error: stopError } = await sb.from(TABLE).update({ is_active:false }).eq("is_active", true);
          if (stopError) throw stopError;
          const minutes = Number(duration.value);
          const expiresAt = minutes > 0 ? new Date(Date.now() + minutes * 60000).toISOString() : null;
          const { error } = await sb.from(TABLE).insert({ message:text, sender_label:sender.value.trim() || "RETOYES", is_active:true, expires_at:expiresAt });
          if (error) throw error;
          message.value = "";
          status.textContent = "Трансляция отправлена.";
          await refresh();
        } catch (error) {
          status.textContent = "Не удалось отправить: " + (error?.message || error);
        } finally { send.disabled = false; }
      });

      stop.addEventListener("click", async () => {
        if (!active) return;
        stop.disabled = true;
        status.textContent = "Завершаю...";
        try {
          const { error } = await client().from(TABLE).update({ is_active:false }).eq("id", active.id);
          if (error) throw error;
          status.textContent = "Трансляция завершена.";
          await refresh();
        } catch (error) {
          status.textContent = "Не удалось завершить: " + (error?.message || error);
        } finally { stop.disabled = false; }
      });
      refresh();
    }
  });
})();