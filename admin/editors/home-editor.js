(() => {
  "use strict";

  const sb = window.retoyesSupabase || window.supabaseClient || null;
  const list = document.getElementById("recentTracesList");
  const message = document.getElementById("recentTracesMessage");
  if (!list || !message || !window.RetoyesAdmin) return;

  let rows = [];
  let isAdmin = false;
  let form;
  let cmsMessage;
  let cmsList;
  let disposed = false;

  const TEXT = {
    ru: { empty:"Пока здесь тихо.", loadError:"Не удалось загрузить последние следы из Supabase.", saved:"Запись сохранена.", deleted:"Запись удалена.", deleteAsk:"Удалить эту запись?", saveError:"Ошибка сохранения: ", deleteError:"Ошибка удаления: ", edit:"Изм.", remove:"Уд.", hidden:"скрыто", published:"опубликовано" },
    uk: { empty:"Поки тут тихо.", loadError:"Не вдалося завантажити останні сліди із Supabase.", saved:"Запис збережено.", deleted:"Запис видалено.", deleteAsk:"Видалити цей запис?", saveError:"Помилка збереження: ", deleteError:"Помилка видалення: ", edit:"Зм.", remove:"Вид.", hidden:"приховано", published:"опубліковано" },
    en: { empty:"Nothing here yet.", loadError:"Could not load latest traces from Supabase.", saved:"Entry saved.", deleted:"Entry deleted.", deleteAsk:"Delete this entry?", saveError:"Save error: ", deleteError:"Delete error: ", edit:"Edit", remove:"Del.", hidden:"hidden", published:"published" }
  };
  const lang = () => TEXT[document.documentElement.lang] ? document.documentElement.lang : "ru";
  const localized = (row, field) => String(row[field+"_"+lang()] || row[field+"_ru"] || row[field+"_en"] || "");
  const date = value => { const p=String(value||"").slice(0,10).split("-"); return p.length===3 ? p[2]+"."+p[1]+"."+p[0] : ""; };

  function renderFeed() {
    list.replaceChildren();
    const visible = rows.filter(row => row.is_published || isAdmin);
    visible.forEach(row => {
      const li=document.createElement("li"), time=document.createElement("time");
      time.dateTime=String(row.event_date||"").slice(0,10); time.textContent=date(row.event_date);
      const title=document.createElement("strong"); title.textContent=localized(row,"title");
      const body=document.createElement("span"); body.textContent=localized(row,"body");
      li.append(time,title,document.createTextNode(" — "),body); list.appendChild(li);
    });
    message.hidden=visible.length>0;
    message.textContent=visible.length ? "" : TEXT[lang()].empty;
  }

  function buildEditor(root) {
    root.innerHTML = `
      <form id="homeTracesForm">
        <input type="hidden" id="homeTracesId">
        <div class="home-traces-grid">
          <div class="home-traces-field"><label for="homeTracesDate">Дата события</label><input id="homeTracesDate" type="date" required></div>
          <div class="home-traces-field"><label for="homeTracesOrder">Порядок (меньше — выше)</label><input id="homeTracesOrder" type="number" value="100" required></div>
          <div class="home-traces-field full"><label class="home-traces-check"><input id="homeTracesPublished" type="checkbox" checked> Опубликовано</label></div>
          <div class="home-traces-field full"><label for="homeTracesTitleRu">Заголовок RU</label><input id="homeTracesTitleRu" maxlength="120" required></div>
          <div class="home-traces-field full"><label for="homeTracesBodyRu">Текст RU</label><textarea id="homeTracesBodyRu" maxlength="1200" required></textarea></div>
          <div class="home-traces-field full"><label for="homeTracesTitleUk">Заголовок UA</label><input id="homeTracesTitleUk" maxlength="120"></div>
          <div class="home-traces-field full"><label for="homeTracesBodyUk">Текст UA</label><textarea id="homeTracesBodyUk" maxlength="1200"></textarea></div>
          <div class="home-traces-field full"><label for="homeTracesTitleEn">Заголовок EN</label><input id="homeTracesTitleEn" maxlength="120"></div>
          <div class="home-traces-field full"><label for="homeTracesBodyEn">Текст EN</label><textarea id="homeTracesBodyEn" maxlength="1200"></textarea></div>
        </div>
        <div class="home-traces-actions"><button type="submit" id="homeTracesSave">Сохранить в Supabase</button><button type="button" id="homeTracesReset">Очистить форму</button><button type="button" id="homeTracesNew">+ Новая запись</button></div>
        <p id="homeTracesMessage" class="home-traces-message" role="status"></p>
      </form>
      <div id="homeTracesCmsList" class="home-traces-list"></div>`;
    form=root.querySelector("#homeTracesForm");
    cmsMessage=root.querySelector("#homeTracesMessage");
    cmsList=root.querySelector("#homeTracesCmsList");
    root.querySelector("#homeTracesReset").onclick=resetForm;
    root.querySelector("#homeTracesNew").onclick=()=>{resetForm();window.RetoyesAdmin.open();};
    form.onsubmit=saveForm;
    resetForm();
    renderCmsList();
  }

  function resetForm() {
    if(!form) return;
    form.reset();
    form.querySelector("#homeTracesId").value="";
    form.querySelector("#homeTracesDate").value=new Date().toISOString().slice(0,10);
    form.querySelector("#homeTracesOrder").value=String((rows.length+1)*10);
    form.querySelector("#homeTracesPublished").checked=true;
    cmsMessage.textContent="";
  }

  function fillForm(row) {
    form.querySelector("#homeTracesId").value=row.id;
    form.querySelector("#homeTracesDate").value=String(row.event_date||"").slice(0,10);
    form.querySelector("#homeTracesOrder").value=String(row.sort_order??100);
    form.querySelector("#homeTracesPublished").checked=Boolean(row.is_published);
    ["ru","uk","en"].forEach(code=>{
      const suffix=code[0].toUpperCase()+code.slice(1);
      form.querySelector("#homeTracesTitle"+suffix).value=row["title_"+code]||"";
      form.querySelector("#homeTracesBody"+suffix).value=row["body_"+code]||"";
    });
    cmsMessage.textContent="Редактируется: "+(row.title_ru||"");
    window.RetoyesAdmin.open();
    form.scrollIntoView({block:"start",behavior:"smooth"});
  }

  function renderCmsList() {
    if(!cmsList) return;
    cmsList.replaceChildren();
    rows.forEach(row=>{
      const item=document.createElement("div"); item.className="home-traces-row";
      const info=document.createElement("div"), title=document.createElement("strong"), meta=document.createElement("div");
      title.textContent=row.title_ru||"(без заголовка)";
      meta.className="home-traces-meta";
      meta.textContent=date(row.event_date)+" • порядок: "+row.sort_order+" • "+(row.is_published?TEXT[lang()].published:TEXT[lang()].hidden);
      info.append(title,meta);
      const actions=document.createElement("div"); actions.className="home-traces-row-actions";
      const edit=document.createElement("button"); edit.type="button"; edit.textContent=TEXT[lang()].edit; edit.onclick=()=>fillForm(row);
      const del=document.createElement("button"); del.type="button"; del.textContent=TEXT[lang()].remove;
      del.onclick=async()=>{
        if(!isAdmin||!sb||!confirm(TEXT[lang()].deleteAsk)) return;
        del.disabled=true;
        const {error}=await sb.from("recent_traces").delete().eq("id",row.id);
        del.disabled=false;
        if(error){cmsMessage.textContent=TEXT[lang()].deleteError+error.message;return;}
        cmsMessage.textContent=TEXT[lang()].deleted; await load();
      };
      actions.append(edit,del); item.append(info,actions); cmsList.appendChild(item);
    });
  }

  async function load() {
    if(!sb){message.hidden=false;message.textContent=TEXT[lang()].loadError;return;}
    const {data,error}=await sb.from("recent_traces").select("*").order("sort_order",{ascending:true}).order("event_date",{ascending:false});
    if(disposed) return;
    if(error){message.hidden=false;message.textContent=TEXT[lang()].loadError+" "+error.message;return;}
    rows=data||[]; renderFeed(); if(isAdmin)renderCmsList();
  }

  async function saveForm(event) {
    event.preventDefault();
    if(!isAdmin||!sb){cmsMessage.textContent="Нужен вход администратора.";return;}
    const value=id=>form.querySelector("#"+id);
    const id=value("homeTracesId").value.trim();
    const payload={
      title_ru:value("homeTracesTitleRu").value.trim(),body_ru:value("homeTracesBodyRu").value.trim(),
      title_uk:value("homeTracesTitleUk").value.trim(),body_uk:value("homeTracesBodyUk").value.trim(),
      title_en:value("homeTracesTitleEn").value.trim(),body_en:value("homeTracesBodyEn").value.trim(),
      event_date:value("homeTracesDate").value,sort_order:Number(value("homeTracesOrder").value),
      is_published:value("homeTracesPublished").checked
    };
    if(!payload.title_ru||!payload.body_ru||!payload.event_date){cmsMessage.textContent="Заполни заголовок, текст RU и дату.";return;}
    const button=value("homeTracesSave");button.disabled=true;cmsMessage.textContent="Сохраняю...";
    try{
      const query=id?sb.from("recent_traces").update(payload).eq("id",id):sb.from("recent_traces").insert(payload);
      const {error}=await query;if(error)throw error;
      cmsMessage.textContent=TEXT[lang()].saved;await load();resetForm();
    }catch(error){cmsMessage.textContent=TEXT[lang()].saveError+(error?.message||error);}
    finally{button.disabled=false;}
  }

  function applyAuth(state) {
    const wasAdmin=isAdmin;
    isAdmin=Boolean(state?.isAdmin);
    if(isAdmin)renderCmsList();
    renderFeed();
    if(wasAdmin!==isAdmin)load();
  }

  window.addEventListener("languagechange",()=>{renderFeed();renderCmsList();});
  window.RetoyesAdmin.registerEditor({id:"home",title:"CMS — Последние следы",mount(root){disposed=false;buildEditor(root);load();},unmount(){disposed=true;}});
  if(window.RetoyesAuth?.onChange)window.RetoyesAuth.onChange(applyAuth);
  else window.addEventListener("retoyes:auth-changed",event=>applyAuth(event.detail));
})();