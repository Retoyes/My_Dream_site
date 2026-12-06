(() => {
  if (document.getElementById("retoyesVisitor")) return;
  const lines = {
    ru: { name:"НЕЗНАКОМЕЦ", hello:"О. Ты меня заметил. Обычно бывает наоборот.", idle:["Я здесь не живу. Просто давно не уходил.","Не смотри так. Я тоже не знаю, почему у меня крылья.","Сегодня дверь светит чуть иначе. Или это я?","Ты пришёл куда-то или просто проверяешь, существует ли это место?"], questions:[["Ты кто?","Хороший вопрос. Я бы ответил, если бы помнил, кем был до этого места."],["Что ты здесь делаешь?","Слежу, чтобы тишина не чувствовала себя одиноко. Иногда она следит за мной."],["Что за дверь?","Та, которую замечают не сразу. И правильно делают."]], aria:"Поговорить с незнакомцем", other:"Может, о другом?", topics:[["О тебе","Иногда мне кажется, что я здесь дольше, чем помню.","Ты всегда такой загадочный?","Нет. Иногда я просто забываю, что хотел сказать.","Ты что-нибудь помнишь о себе?","Обрывки. Запах дождя, чужой голос и лестницу, которой здесь нет."],["О месте","У этого места есть привычка притворяться обычным. Получается не очень.","Ты знаешь это место?","Достаточно, чтобы не заблудиться. Недостаточно, чтобы найти выход.","Здесь есть что-то ещё?","Есть. Но некоторые вещи появляются только тогда, когда перестаёшь их искать."],["Просто так","Скажи, ты когда-нибудь заходил в комнату и забывал зачем? Здесь это случается постоянно.","И что ты тогда делаешь?","Стою и делаю вид, что так и было задумано.","Тебе не скучно?","Скука — это когда ничего не происходит. А здесь слишком многое происходит тихо."]]},
    uk: { name:"НЕЗНАЙОМЕЦЬ", hello:"О. Ти мене помітив. Зазвичай буває навпаки.", idle:["Я тут не живу. Просто давно не йшов.","Не дивись так. Я теж не знаю, чому в мене крила.","Сьогодні двері світяться трохи інакше. Чи це я?","Ти прийшов кудись чи просто перевіряєш, чи існує це місце?"], questions:[["Хто ти?","Гарне питання. Я б відповів, якби пам’ятав, ким був до цього місця."],["Що ти тут робиш?","Стежу, щоб тиша не почувалася самотньою. Іноді вона стежить за мною."],["Що це за двері?","Ті, які помічають не одразу. І правильно роблять."]], aria:"Поговорити з незнайомцем", other:"Може, про інше?", topics:[["Про тебе","Іноді мені здається, що я тут довше, ніж пам’ятаю.","Ти завжди такий загадковий?","Ні. Іноді я просто забуваю, що хотів сказати.","Ти щось пам’ятаєш про себе?","Уривки. Запах дощу, чужий голос і сходи, яких тут немає."],["Про це місце","Це місце має звичку вдавати звичайне. Не дуже добре виходить.","Ти знаєш це місце?","Достатньо, щоб не заблукати. Недостатньо, щоб знайти вихід.","Тут є ще щось?","Є. Але деякі речі з’являються лише тоді, коли перестаєш їх шукати."],["Просто так","Скажи, ти колись заходив до кімнати й забував навіщо? Тут таке постійно.","І що ти тоді робиш?","Стою й удаю, що так і було задумано.","Тобі не нудно?","Нудьга — це коли нічого не відбувається. А тут надто багато всього відбувається тихо."]]},
    en: { name:"THE STRANGER", hello:"Oh. You noticed me. It is usually the other way around.", idle:["I don’t live here. I simply haven’t left in a while.","Don’t look at me like that. I don’t know why I have wings either.","The door seems a little brighter today. Or is that me?","Did you come here for a reason, or just to see if this place exists?"], questions:[["Who are you?","Good question. I would answer if I remembered who I was before this place."],["What are you doing here?","Making sure the silence doesn’t feel lonely. Sometimes it watches me instead."],["What is that door?","The one people don’t notice right away. That’s probably for the best."]], aria:"Talk to the stranger", other:"Something else?", topics:[["About you","Sometimes I think I have been here longer than I can remember.","Are you always this mysterious?","No. Sometimes I just forget what I was going to say.","Do you remember anything about yourself?","Fragments. The smell of rain, someone’s voice, and a staircase that isn’t here."],["About this place","This place has a habit of pretending to be ordinary. It isn’t very good at it.","Do you know this place?","Well enough not to get lost. Not well enough to find the way out.","Is there more here?","There is. But some things only appear when you stop looking for them."],["Just chatting","Tell me, have you ever walked into a room and forgotten why? It happens here all the time.","What do you do then?","I stand there and pretend that was the plan.","Don’t you get bored?","Boredom is when nothing happens. Too much happens here, very quietly."]]}
  };
  const css = [
    "#retoyesVisitor{position:fixed;right:clamp(14px,3vw,34px);bottom:18px;z-index:35;width:112px;color:#e8e1e6;font-family:Georgia,serif}",
    "#retoyesVisitor *{box-sizing:border-box}",
    "#retoyesVisitor__toggle{display:block;width:112px;height:142px;padding:0;border:0;background:transparent;cursor:pointer;filter:drop-shadow(0 9px 20px rgba(0,0,0,.62));transition:transform .3s ease,filter .3s ease}",
    "#retoyesVisitor__toggle:hover{transform:translateY(-4px);filter:drop-shadow(0 10px 22px rgba(112,48,72,.24))}",
    "#retoyesVisitor__toggle:focus-visible{outline:2px solid #c58a9e;outline-offset:4px;border-radius:50%}",
    "#retoyesVisitor__art{width:100%;height:100%;overflow:visible}",
    "#retoyesVisitor .wing{transform-box:fill-box;transform-origin:center;animation:visitor-wing 5s ease-in-out infinite}",
    "#retoyesVisitor .wing.right{animation-delay:-2.5s}",
    "#retoyesVisitor .visitor-eye{transform-box:fill-box;transform-origin:center;animation:visitor-blink 7s infinite}",
    "#retoyesVisitor__bubble{position:absolute;right:0;bottom:148px;width:min(286px,calc(100vw - 34px));padding:15px 16px 13px;border:1px solid rgba(154,151,173,.22);background:linear-gradient(145deg,rgba(16,27,56,.96),rgba(8,12,25,.96));box-shadow:0 15px 50px rgba(0,0,0,.34),inset 0 1px rgba(232,225,230,.04);backdrop-filter:blur(9px);opacity:0;visibility:hidden;transform:translateY(8px);transition:opacity .25s ease,transform .25s ease,visibility .25s}",
    "#retoyesVisitor.is-open #retoyesVisitor__bubble{opacity:1;visibility:visible;transform:translateY(0)}",
    "#retoyesVisitor__bubble::after{content:\"\";position:absolute;right:38px;bottom:-6px;width:10px;height:10px;background:#0d1429;border-right:1px solid rgba(154,151,173,.22);border-bottom:1px solid rgba(154,151,173,.22);transform:rotate(45deg)}",
    "#retoyesVisitor__name{display:block;margin-bottom:8px;color:#9a97ad;font:9px/1.4 ui-monospace,Consolas,monospace;letter-spacing:.2em}",
    "#retoyesVisitor__line{min-height:54px;color:#e8e1e6;font:italic 15px/1.5 Georgia,serif}",
    "#retoyesVisitor__choices{display:grid;gap:5px;margin-top:12px}",
    "#retoyesVisitor__choices button{padding:6px 0;border:0;border-top:1px solid rgba(154,151,173,.12);background:transparent;color:#c58a9e;text-align:left;font:11px/1.4 ui-monospace,Consolas,monospace;cursor:pointer}",
    "#retoyesVisitor__choices button:hover{color:#f0c0cf}",
    "#retoyesVisitor__dismiss{position:absolute;right:8px;top:7px;padding:2px 5px;border:0;background:transparent;color:#777f99;font-size:15px;cursor:pointer}",
    "@keyframes visitor-wing{0%,100%{transform:rotate(0)}50%{transform:rotate(5deg)}}",
    "@keyframes visitor-blink{0%,46%,50%,100%{transform:scaleY(1)}48%{transform:scaleY(.08)}}",
    "@media(max-width:620px){#retoyesVisitor{right:10px;bottom:10px;width:88px}#retoyesVisitor__toggle{width:88px;height:112px}#retoyesVisitor__bubble{bottom:119px;right:0}}",
    "@media(prefers-reduced-motion:reduce){#retoyesVisitor__toggle,#retoyesVisitor__bubble{transition:none}#retoyesVisitor .wing,#retoyesVisitor .visitor-eye{animation:none}}"
  ].join("");
  const style=document.createElement("style"); style.textContent=css; document.head.appendChild(style);
  const root=document.createElement("aside"); root.id="retoyesVisitor";
  root.innerHTML = '<div id="retoyesVisitor__bubble" role="dialog" aria-live="polite"><button id="retoyesVisitor__dismiss" type="button" aria-label="Close">×</button><span id="retoyesVisitor__name"></span><p id="retoyesVisitor__line"></p><div id="retoyesVisitor__choices"></div></div><button id="retoyesVisitor__toggle" type="button"><svg id="retoyesVisitor__art" viewBox="0 0 120 150" aria-hidden="true"><defs><linearGradient id="visitorWing" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#555363"/><stop offset="1" stop-color="#171925"/></linearGradient><linearGradient id="visitorSuit" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#20202d"/><stop offset="1" stop-color="#080a12"/></linearGradient><radialGradient id="visitorHead"><stop stop-color="#393541"/><stop offset="1" stop-color="#11131d"/></radialGradient></defs><g class="wing left" fill="url(#visitorWing)" stroke="#555363" stroke-width=".8"><path d="M43 42C27 18 9 17 7 27c-2 8 9 11 15 16C9 36 2 43 8 51c5 6 17 2 26-2-13 7-15 16-8 19 8 3 17-8 22-17Z"/><path d="M37 46C24 34 14 30 10 28M36 51C23 48 14 48 8 51M40 55C30 61 25 66 26 68" fill="none"/></g><g class="wing right" fill="url(#visitorWing)" stroke="#9299ad" stroke-width=".8"><path d="M77 42c16-24 34-25 36-15 2 8-9 11-15 16 13-7 20 0 14 8-5 6-17 2-26-2 13 7 15 16 8 19-8 3-17-8-22-17Z"/><path d="M83 46c13-12 23-16 27-18M84 51c13-3 22-3 28 0M80 55c10 6 15 11 14 13" fill="none"/></g><g><path d="M39 91Q60 82 81 91L91 139H29Z" fill="url(#visitorSuit)" stroke="#454354" stroke-width="1"/><path d="M51 88L60 103L69 88L65 133H55Z" fill="#777080" opacity=".58"/><path d="M56 103L60 110L64 103L62 124H58Z" fill="#54283d"/><path d="M43 95L31 119M77 95L89 119" stroke="#454354" stroke-width="4" stroke-linecap="round"/><path d="M31 119l-3 8M89 119l3 8" stroke="#777080" stroke-width="4" stroke-linecap="round"/><path d="M45 139h-9M75 139h9" stroke="#555363" stroke-width="4" stroke-linecap="round"/></g><path d="M60 21C77 21 86 33 84 51C82 69 72 83 60 84C48 83 38 69 36 51C34 33 43 21 60 21Z" fill="url(#visitorHead)" stroke="#555363" stroke-width="1.2"/><g class="visitor-eye"><path d="M43 52Q60 34 77 52Q60 70 43 52Z" fill="#9b8790" stroke="#574653" stroke-width="1"/><circle cx="61" cy="52" r="8.5" fill="#653c50"/><circle cx="62" cy="52" r="4.2" fill="#080910"/><circle cx="64" cy="49" r="1.7" fill="#e0cbd0" opacity=".48"/></g><path d="M47 30Q60 24 73 30" fill="none" stroke="#a18b98" stroke-opacity=".18" stroke-width="1"/><ellipse cx="60" cy="144" rx="28" ry="3" fill="#050812" opacity=".4"/></svg></button>';
  document.body.appendChild(root);
  const toggle=root.querySelector("#retoyesVisitor__toggle"), name=root.querySelector("#retoyesVisitor__name"), line=root.querySelector("#retoyesVisitor__line"), choices=root.querySelector("#retoyesVisitor__choices");
  const memory = window.RETOYES_VISITOR_MEMORY;
  const dialogueLibrary = window.RETOYES_VISITOR_DIALOGUES || {};
  const secretDialogueIds = {
    "home-rhombus": "secret-home-rhombus",
    "second-floor": "secret-second-floor"
  };
  let greeted=Boolean(memory && memory.hasMet()), idleIndex=0, activeDialogue=null;
  const lang=()=>lines[document.documentElement.lang]?document.documentElement.lang:"ru";
  function askLabel(){return lang()==="en"?"Ask something else":lang()==="uk"?"Запитати ще":"Спросить ещё";}
  function showChoices(items, onBack){
    choices.replaceChildren();
    items.forEach((item)=>{
      const b=document.createElement("button"); b.type="button"; b.textContent=item[0];
      b.addEventListener("click",()=>{
        line.textContent=item[1]; choices.replaceChildren();
        const back=document.createElement("button"); back.type="button"; back.textContent=askLabel();
        back.addEventListener("click",()=>onBack()); choices.appendChild(back);
      });
      choices.appendChild(b);
    });
  }
  function showBaseTopics(){
    activeDialogue=null;
    const t=lines[lang()];
    line.textContent=t.hello;
    showChoices(t.questions,()=>showBaseTopics());
    addOtherTopicButton(t);
  }
  function addOtherTopicButton(t){
    const b=document.createElement("button");
    b.type="button";
    b.textContent=t.other;
    b.addEventListener("click",()=>showAlternativeTopics());
    choices.appendChild(b);
  }
  function showAlternativeTopics(){
    const t=lines[lang()];
    line.textContent=lang()==="en"?"All right. What shall we talk about?":lang()==="uk"?"Гаразд. Про що поговоримо?":"Ладно. О чём поговорим?";
    choices.replaceChildren();
    t.topics.forEach(topic=>{
      const b=document.createElement("button");
      b.type="button";
      b.textContent=topic[0];
      b.addEventListener("click",()=>{
        line.textContent=topic[1];
        showChoices([[topic[2],topic[3]],[topic[4],topic[5]]],()=>showAlternativeTopics());
        const back=document.createElement("button");
        back.type="button";
        back.textContent=t.other;
        back.addEventListener("click",()=>showAlternativeTopics());
        choices.appendChild(back);
      });
      choices.appendChild(b);
    });
    const back=document.createElement("button");
    back.type="button";
    back.textContent=lang()==="en"?"Back":lang()==="uk"?"Назад":"Назад";
    back.addEventListener("click",()=>showBaseTopics());
    choices.appendChild(back);
  }
  function showSecretTopic(id){
    const dialogueId=secretDialogueIds[id];
    const dialogue=dialogueLibrary[dialogueId];
    const localized=dialogue && (dialogue[lang()] || dialogue.ru);
    if(!localized)return false;
    activeDialogue=id;
    if(memory)memory.markConversation(id);
    line.textContent=localized.line;
    showChoices(localized.questions,()=>showSecretTopic(id));
    return true;
  }
  function nextSecretTopic(){
    if(!memory)return null;
    return Object.keys(secretDialogueIds).find(id=>memory.hasSecret(id)&&!memory.hasConversation(id)) || null;
  }
  function open(){
    const t=lines[lang()];
    root.classList.add("is-open"); name.textContent=t.name;
    if(memory)memory.markMet();
    const secret=nextSecretTopic();
    if(secret && showSecretTopic(secret))return;
    line.textContent=greeted?t.idle[idleIndex++%t.idle.length]:t.hello;
    showChoices(t.questions,()=>showBaseTopics());
    addOtherTopicButton(t);
    greeted=true;
  }
  window.addEventListener("retoyes:visitor-context",event=>{
    if(event.detail && event.detail.type==="secret-found" && root.classList.contains("is-open")){
      showSecretTopic(event.detail.id);
    }
  });
  toggle.setAttribute("aria-label",lines[lang()].aria); toggle.addEventListener("click",()=>root.classList.contains("is-open")?root.classList.remove("is-open"):open());
  root.querySelector("#retoyesVisitor__dismiss").addEventListener("click",()=>root.classList.remove("is-open"));
  window.addEventListener("languagechange",()=>{const t=lines[lang()];toggle.setAttribute("aria-label",t.aria);if(root.classList.contains("is-open")){name.textContent=t.name;line.textContent=t.hello;showChoices(t.questions);}});
})();