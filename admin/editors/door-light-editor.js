(() => {
  "use strict";
  if (!window.RetoyesAdmin) return;
  const SCRIPT_URL = document.currentScript?.src || new URL("admin/editors/door-light-editor.js", location.href).href;
  const SOURCE_URL = new URL("../../index.html", SCRIPT_URL).href;
  const BASE = { brightness:100, warmth:50, width:100, length:100, core:100, spill:100 };
  const GRADIENTS = ["doorVoidGlow","doorVoidCore","doorCornerBlend","doorVoidDepth","floorBeamGrad","floorBeamCore","floorInnerFade","floorBounceSheen"];
  const FLOOR_GRADIENTS = new Set(["floorBeamGrad","floorBeamCore","floorInnerFade","floorBounceSheen"]);
  const PATHS = ["floorBeamGrad","floorBounceSheen","floorInnerFade","floorBeamCore"];
  const ANCHOR = {x:217,y:282};
  let root=null, svg=null, history=[], historyIndex=-1, values={...BASE}, controls={}, status=null;

  const clamp=(v,min,max)=>Math.min(max,Math.max(min,Number(v)));
  const round=v=>Math.round(v*100)/100;
  function mixColor(hex,target,amount){
    const parse=v=>v.match(/[a-f\d]{2}/gi).map(x=>parseInt(x,16));
    const a=parse(hex),b=parse(target);
    return "#"+a.map((v,i)=>Math.round(v+(b[i]-v)*amount).toString(16).padStart(2,"0")).join("");
  }
  function snapshot(){return JSON.stringify(values);}
  function saveHistory(){
    const current=snapshot();
    if(history[historyIndex]===current)return;
    history=history.slice(0,historyIndex+1);history.push(current);
    if(history.length>50)history.shift();
    historyIndex=history.length-1;updateHistoryButtons();
  }
  function updateHistoryButtons(){
    const undo=root?.querySelector("#dlUndo"),redo=root?.querySelector("#dlRedo");
    if(undo)undo.disabled=historyIndex<=0;
    if(redo)redo.disabled=historyIndex>=history.length-1;
  }
  function transformFor(x,y){
    return "translate("+ANCHOR.x+" "+ANCHOR.y+") scale("+x+" "+y+") translate("+(-ANCHOR.x)+" "+(-ANCHOR.y)+")";
  }
  function apply(){
    if(!svg)return;
    const sx=values.width/100,sy=values.length/100;
    PATHS.forEach(id=>{
      const path=svg.querySelector('path[fill="url(#'+id+')"]');
      if(path)path.setAttribute("transform",transformFor(sx,sy));
    });
    ["floorInnerFade","floorBeamCore"].forEach(id=>{
      const path=svg.querySelector('path[fill="url(#'+id+')"]');
      if(path)path.setAttribute("transform",transformFor(sx*values.core/100,sy*values.core/100));
    });
    GRADIENTS.forEach(id=>{
      const gradient=svg.querySelector("#"+id);if(!gradient)return;
      gradient.querySelectorAll("stop").forEach(stop=>{
        if(!stop.hasAttribute("data-base-opacity")){
          stop.setAttribute("data-base-opacity",stop.getAttribute("stop-opacity")||"1");
          stop.setAttribute("data-base-color",stop.getAttribute("stop-color")||"#ffd69a");
        }
        const opacity=Number(stop.getAttribute("data-base-opacity"));
        const offset=Number(stop.getAttribute("offset"))||0;
        const spillFactor=FLOOR_GRADIENTS.has(id)?(id==="floorBounceSheen"?1:1-offset*.38+offset*values.spill/100*.38):1;
        stop.setAttribute("stop-opacity",String(round(Math.min(1,opacity*values.brightness/100*spillFactor))));
        const base=stop.getAttribute("data-base-color");
        const target=values.warmth>=50?"#ffd08a":"#c9c9f0";
        stop.setAttribute("stop-color",mixColor(base,target,Math.abs(values.warmth-50)/50*.48));
      });
    });
    Object.entries(values).forEach(([key,value])=>{
      const output=root.querySelector('[data-output="'+key+'"]');
      if(output)output.textContent=key==="warmth"?(value<45?"Холоднее":value>55?"Теплее":"Исходный"):value+"%";
      if(controls[key]&&document.activeElement!==controls[key])controls[key].value=value;
    });
  }
  function restore(state){
    values=JSON.parse(state);apply();
    Object.entries(values).forEach(([key,value])=>{if(controls[key])controls[key].value=value;});
    updateHistoryButtons();
  }
  function setStatus(message,error){
    if(!status)return;status.textContent=message;status.style.color=error?"#e6a0a9":"";
  }
  function cleanExport(){
    const clone=svg.cloneNode(true);clone.removeAttribute("style");
    clone.querySelectorAll("[data-base-opacity],[data-base-color]").forEach(node=>{
      node.removeAttribute("data-base-opacity");node.removeAttribute("data-base-color");
    });
    return new XMLSerializer().serializeToString(clone);
  }
  function downloadSvg(){
    if(!svg)return;
    const blob=new Blob([cleanExport()],{type:"image/svg+xml;charset=utf-8"});
    const url=URL.createObjectURL(blob),link=document.createElement("a");
    link.href=url;link.download="retoyes-door-light.svg";link.click();URL.revokeObjectURL(url);
    setStatus("SVG скачан. Его можно использовать вместо блока .night в index.html.");
  }
  async function copySvg(){
    if(!svg)return;
    try{await navigator.clipboard.writeText(cleanExport());setStatus("SVG скопирован. Вставь его вместо блока .night в index.html.");}
    catch(e){setStatus("Браузер запретил копирование. Используй скачивание SVG.",true);}
  }
  function build(container){
    root=container;
    root.innerHTML = `
      <section class="dl-editor">
        <div class="dl-intro"><span class="dl-kicker">RETOYES / LIGHT LAB</span><h3>Свет из двери</h3><p>Настраивай яркость и температуру света двери и напольного пятна отдельно от геометрии. Главная страница не меняется, пока ты не экспортируешь результат.</p></div>
        <div class="dl-preview-shell"><div class="dl-preview-head"><span>ПРЕДПРОСМОТР</span><span class="dl-live"><i></i> LIVE</span></div><div id="dlPreview" class="dl-preview"><div class="dl-loading">Загружаю сцену...</div></div></div>
        <div class="dl-controls">
          <div class="dl-section-title"><span>01</span> СИЛА И ОТТЕНОК</div>
          <label class="dl-control"><span>Яркость света <output data-output="brightness">100%</output></span><input data-control="brightness" type="range" min="50" max="150" value="100"></label>
          <label class="dl-control"><span>Температура <output data-output="warmth">Исходный</output></span><input data-control="warmth" type="range" min="0" max="100" value="50"></label>
          <label class="dl-control"><span>Свет в дальней части <output data-output="spill">100%</output></span><input data-control="spill" type="range" min="20" max="160" value="100"></label>
          <div class="dl-section-title"><span>02</span> ГЕОМЕТРИЯ ПЯТНА</div>
          <label class="dl-control"><span>Ширина трапеции <output data-output="width">100%</output></span><input data-control="width" type="range" min="65" max="145" value="100"></label>
          <label class="dl-control"><span>Длина света <output data-output="length">100%</output></span><input data-control="length" type="range" min="65" max="145" value="100"></label>
          <label class="dl-control"><span>Размер внутреннего ядра <output data-output="core">100%</output></span><input data-control="core" type="range" min="55" max="140" value="100"></label>
        </div>
        <div class="dl-actions"><div class="dl-history"><button type="button" id="dlUndo" disabled>↶ Отменить</button><button type="button" id="dlRedo" disabled>↷ Повторить</button><button type="button" id="dlReset">Сбросить</button></div><div class="dl-export"><button type="button" id="dlCopy">Копировать SVG</button><button type="button" id="dlDownload" class="dl-primary">Скачать SVG</button></div></div>
        <p class="dl-status" id="dlStatus" role="status">Изменения пока только в предпросмотре.</p>
        <p class="dl-footnote">Экспорт не публикует изменения автоматически: он создаёт SVG с текущими настройками. Исходный код сайта остаётся нетронутым.</p>
      </section>
      <style>
        .dl-editor{display:grid;gap:16px;color:#e8e1e6}.dl-intro{display:grid;gap:5px}.dl-kicker{color:#c58a9e;font:9px ui-monospace,monospace;letter-spacing:.2em}.dl-intro h3{font:400 23px Georgia,serif;margin:0}.dl-intro p,.dl-footnote{margin:0;color:#9a97ad;font:11px/1.6 system-ui,sans-serif}
        .dl-preview-shell{overflow:hidden;border:1px solid #9a97ad2b;background:radial-gradient(ellipse at 70% 70%,#251c2c,#090d19 72%)}.dl-preview-head{display:flex;justify-content:space-between;padding:8px 11px;border-bottom:1px solid #9a97ad20;color:#9a97ad;font:9px ui-monospace,monospace;letter-spacing:.12em}.dl-live{color:#b6b5c4}.dl-live i{display:inline-block;width:6px;height:6px;margin-right:5px;border-radius:50%;background:#c58a9e;box-shadow:0 0 8px #c58a9e}
        .dl-preview{display:grid;place-items:center;min-height:300px;padding:10px;overflow:hidden}.dl-preview .night{display:block;width:min(100%,290px);max-height:390px;filter:drop-shadow(0 10px 26px #0008)}.dl-loading{padding:45px 10px;color:#9a97ad;font:12px ui-monospace,monospace}
        .dl-controls{display:grid;gap:13px;padding:14px;border:1px solid #9a97ad25;background:#090d19a8}.dl-section-title{display:flex;gap:9px;align-items:center;margin-top:2px;color:#e8e1e6;font:10px ui-monospace,monospace;letter-spacing:.12em}.dl-section-title span{color:#c58a9e}.dl-control{display:grid;gap:7px}.dl-control>span{display:flex;justify-content:space-between;gap:12px;color:#c8c4d0;font:11px system-ui,sans-serif}.dl-control output{color:#c58a9e;font:10px ui-monospace,monospace}.dl-control input{width:100%;accent-color:#c58a9e;cursor:pointer}
        .dl-actions{display:grid;gap:9px}.dl-history,.dl-export{display:flex;gap:7px;flex-wrap:wrap}.ra-drawer .dl-editor button{padding:8px 10px;border:1px solid #9a97ad35;background:#090d19;color:#d9d3df;font:10px ui-monospace,monospace}.ra-drawer .dl-editor button:disabled{opacity:.35;cursor:not-allowed}.ra-drawer .dl-editor .dl-primary{border-color:#c9718f88;background:linear-gradient(110deg,#501c3266,#101b38);color:#f0e6eb}.dl-status{min-height:17px;margin:0;color:#c58a9e;font:10px/1.5 system-ui,sans-serif}@media(max-width:420px){.dl-history,.dl-export{display:grid;grid-template-columns:1fr 1fr}.dl-preview{min-height:250px}}
      </style>`;
    status=root.querySelector("#dlStatus");controls={};
    Object.keys(BASE).forEach(key=>{
      controls[key]=root.querySelector('[data-control="'+key+'"]');
      controls[key].addEventListener("input",()=>{
        values[key]=clamp(controls[key].value,Number(controls[key].min),Number(controls[key].max));apply();
      });
      controls[key].addEventListener("change",saveHistory);
    });
    root.querySelector("#dlUndo").addEventListener("click",()=>{if(historyIndex>0){historyIndex--;restore(history[historyIndex]);}});
    root.querySelector("#dlRedo").addEventListener("click",()=>{if(historyIndex<history.length-1){historyIndex++;restore(history[historyIndex]);}});
    root.querySelector("#dlReset").addEventListener("click",()=>{
      values={...BASE};Object.entries(values).forEach(([key,value])=>controls[key].value=value);
      apply();saveHistory();setStatus("Исходные настройки восстановлены.");
    });
    root.querySelector("#dlCopy").addEventListener("click",copySvg);
    root.querySelector("#dlDownload").addEventListener("click",downloadSvg);
    loadScene();
  }
  async function loadScene(){
    try{
      const response=await fetch(SOURCE_URL,{cache:"no-store"});
      if(!response.ok)throw new Error("HTTP "+response.status);
      const html=await response.text(),parsed=new DOMParser().parseFromString(html,"text/html");
      const source=parsed.querySelector("svg.night");if(!source)throw new Error("SVG .night не найден");
      svg=document.importNode(source,true);
      root.querySelector("#dlPreview").replaceChildren(svg);
      history=[snapshot()];historyIndex=0;apply();updateHistoryButtons();
      setStatus("Сцена загружена из текущего index.html.");
    }catch(error){
      const preview=root.querySelector("#dlPreview");
      preview.textContent="Не удалось загрузить сцену: "+String(error.message);
      setStatus("Ошибка загрузки исходной сцены.",true);
    }
  }
  window.RetoyesAdmin.registerEditor({
    id:"door-light",title:"CMS — Свет двери",
    mount(container){values={...BASE};history=[];historyIndex=-1;build(container);},
    unmount(){root=null;svg=null;controls={};status=null;}
  });
})();