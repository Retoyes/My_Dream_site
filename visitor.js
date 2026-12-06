(() => {
  if (document.getElementById("retoyesVisitor")) return;
  const lines = {
    ru: { name:"НЕЗНАКОМЕЦ", hello:"О. Ты меня заметил. Обычно бывает наоборот.", idle:["Я здесь не живу. Просто давно не уходил.","Не смотри так. Я тоже не знаю, почему у меня крылья.","Сегодня дверь светит чуть иначе. Или это я?","Ты пришёл куда-то или просто проверяешь, существует ли это место?"], questions:[["Ты кто?","Хороший вопрос. Я бы ответил, если бы помнил, кем был до этого места."],["Что ты здесь делаешь?","Слежу, чтобы тишина не чувствовала себя одиноко. Иногда она следит за мной."],["Что за дверь?","Та, которую замечают не сразу. И правильно делают."]], aria:"Поговорить с незнакомцем", other:"Может, о другом?",irritation:[["Ты сегодня разговорчивый.","Мы уже говорили об этом. Кажется.","Ты проверяешь, сломался ли я?"],["Ты напрягаешь.","Может, дадим тишине сказать хоть слово?","Ты знал, что умеешь портить атмосферу?"],["...Я начинаю жалеть, что научился отвечать.","Если нажмёшь ещё раз, я начну брать плату за каждое слово.","Я сейчас просто посмотрю на тебя. Вот так. Доволен?"]], topics:[["О тебе","Иногда мне кажется, что я здесь дольше, чем помню.","Ты всегда такой загадочный?","Нет. Иногда я просто забываю, что хотел сказать.","Ты что-нибудь помнишь о себе?","Обрывки. Запах дождя, чужой голос и лестницу, которой здесь нет."],["О месте","У этого места есть привычка притворяться обычным. Получается не очень.","Ты знаешь это место?","Достаточно, чтобы не заблудиться. Недостаточно, чтобы найти выход.","Здесь есть что-то ещё?","Есть. Но некоторые вещи появляются только тогда, когда перестаёшь их искать."],["Просто так","Скажи, ты когда-нибудь заходил в комнату и забывал зачем? Здесь это случается постоянно.","И что ты тогда делаешь?","Стою и делаю вид, что так и было задумано.","Тебе не скучно?","Скука — это когда ничего не происходит. А здесь слишком многое происходит тихо."]]},
    uk: { name:"НЕЗНАЙОМЕЦЬ", hello:"О. Ти мене помітив. Зазвичай буває навпаки.", idle:["Я тут не живу. Просто давно не йшов.","Не дивись так. Я теж не знаю, чому в мене крила.","Сьогодні двері світяться трохи інакше. Чи це я?","Ти прийшов кудись чи просто перевіряєш, чи існує це місце?"], questions:[["Хто ти?","Гарне питання. Я б відповів, якби пам’ятав, ким був до цього місця."],["Що ти тут робиш?","Стежу, щоб тиша не почувалася самотньою. Іноді вона стежить за мною."],["Що це за двері?","Ті, які помічають не одразу. І правильно роблять."]], aria:"Поговорити з незнайомцем", other:"Може, про інше?",irritation:[["Ти сьогодні балакучий.","Здається, ми вже це обговорювали.","Ти перевіряєш, чи я не зламався?"],["Ти напружуєш.","Може, дамо тиші хоч щось сказати?","Ти знав, що вмієш псувати атмосферу?"],["...Я починаю шкодувати, що навчився відповідати.","Ще одне натискання — і братиму плату за кожне слово.","Я просто подивлюся на тебе. Ось так. Задоволений?"]], topics:[["Про тебе","Іноді мені здається, що я тут довше, ніж пам’ятаю.","Ти завжди такий загадковий?","Ні. Іноді я просто забуваю, що хотів сказати.","Ти щось пам’ятаєш про себе?","Уривки. Запах дощу, чужий голос і сходи, яких тут немає."],["Про це місце","Це місце має звичку вдавати звичайне. Не дуже добре виходить.","Ти знаєш це місце?","Достатньо, щоб не заблукати. Недостатньо, щоб знайти вихід.","Тут є ще щось?","Є. Але деякі речі з’являються лише тоді, коли перестаєш їх шукати."],["Просто так","Скажи, ти колись заходив до кімнати й забував навіщо? Тут таке постійно.","І що ти тоді робиш?","Стою й удаю, що так і було задумано.","Тобі не нудно?","Нудьга — це коли нічого не відбувається. А тут надто багато всього відбувається тихо."]]},
    en: { name:"THE STRANGER", hello:"Oh. You noticed me. It is usually the other way around.", idle:["I don’t live here. I simply haven’t left in a while.","Don’t look at me like that. I don’t know why I have wings either.","The door seems a little brighter today. Or is that me?","Did you come here for a reason, or just to see if this place exists?"], questions:[["Who are you?","Good question. I would answer if I remembered who I was before this place."],["What are you doing here?","Making sure the silence doesn’t feel lonely. Sometimes it watches me instead."],["What is that door?","The one people don’t notice right away. That’s probably for the best."]], aria:"Talk to the stranger", other:"Something else?",irritation:[["You’re quite talkative today.","I think we have covered this already.","Are you checking whether I’m broken?"],["You’re getting on my nerves.","Perhaps we could let the silence speak?","Did you know you’re remarkably good at ruining the atmosphere?"],["...I’m beginning to regret learning how to answer.","One more click and I start charging per word.","I’m just going to stare at you now. There. Happy?"]], topics:[["About you","Sometimes I think I have been here longer than I can remember.","Are you always this mysterious?","No. Sometimes I just forget what I was going to say.","Do you remember anything about yourself?","Fragments. The smell of rain, someone’s voice, and a staircase that isn’t here."],["About this place","This place has a habit of pretending to be ordinary. It isn’t very good at it.","Do you know this place?","Well enough not to get lost. Not well enough to find the way out.","Is there more here?","There is. But some things only appear when you stop looking for them."],["Just chatting","Tell me, have you ever walked into a room and forgotten why? It happens here all the time.","What do you do then?","I stand there and pretend that was the plan.","Don’t you get bored?","Boredom is when nothing happens. Too much happens here, very quietly."]]}
  };
  const css = [
    "#retoyesVisitor{position:fixed;right:clamp(14px,3vw,34px);bottom:18px;z-index:35;width:112px;color:#e8e1e6;font-family:Georgia,serif}",
    "#retoyesVisitor.is-door-context{z-index:110}",
    "#retoyesVisitor *{box-sizing:border-box}",
    "#retoyesVisitor__toggle{display:block;width:132px;height:142px;padding:0;border:0;background:transparent;cursor:pointer;filter:drop-shadow(0 9px 20px rgba(0,0,0,.62));transition:transform .3s ease,filter .3s ease}",
    "#retoyesVisitor__toggle:hover{transform:translateY(-4px);filter:drop-shadow(0 10px 22px rgba(112,48,72,.24))}",
    "#retoyesVisitor__toggle:focus-visible{outline:2px solid #c58a9e;outline-offset:4px;border-radius:50%}",
    "#retoyesVisitor__art{width:100%;height:100%;overflow:visible}",
    "#retoyesVisitor .wing{transform-box:fill-box;transform-origin:center;animation:visitor-wing 6s ease-in-out infinite}",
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
    "@keyframes visitor-wing{0%,100%{transform:rotate(0)}50%{transform:rotate(3deg)}}",
    "@keyframes visitor-blink{0%,46%,50%,100%{transform:scaleY(1)}48%{transform:scaleY(.08)}}",
    "@media(max-width:620px){#retoyesVisitor{right:10px;bottom:10px;width:88px}#retoyesVisitor__toggle{width:104px;height:112px}#retoyesVisitor__bubble{bottom:119px;right:0}}",
    "@media(prefers-reduced-motion:reduce){#retoyesVisitor__toggle,#retoyesVisitor__bubble{transition:none}#retoyesVisitor .wing,#retoyesVisitor .visitor-eye{animation:none}}"
  ].join("");
  const style=document.createElement("style"); style.textContent=css; document.head.appendChild(style);
  const root=document.createElement("aside"); root.id="retoyesVisitor";
 root.innerHTML = '<div id="retoyesVisitor__bubble" role="dialog" aria-live="polite"><button id="retoyesVisitor__dismiss" type="button" aria-label="Close">×</button><span id="retoyesVisitor__name"></span><p id="retoyesVisitor__line"></p><div id="retoyesVisitor__choices"></div></div><button id="retoyesVisitor__toggle" type="button"><svg id="retoyesVisitor__art" viewBox="0 0 140 150" aria-hidden="true"><defs> <radialGradient id="visitorVoid"><stop stop-color="#353142"/><stop offset=".62" stop-color="#171725"/><stop offset="1" stop-color="#080b15"/></radialGradient> <linearGradient id="visitorFeather" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#777183"/><stop offset=".55" stop-color="#343343"/><stop offset="1" stop-color="#111521"/></linearGradient> <linearGradient id="visitorRagged" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#656174"/><stop offset="1" stop-color="#171a29"/></linearGradient> <radialGradient id="visitorIris"><stop stop-color="#d0a7b6"/><stop offset=".42" stop-color="#8d526d"/><stop offset="1" stop-color="#321e35"/></radialGradient> <filter id="visitorGlow"><feGaussianBlur stdDeviation="5"/></filter> </defs> <ellipse cx="70" cy="139" rx="34" ry="4" fill="#050812" opacity=".48"/> <g class="wing left" fill="url(#visitorFeather)" stroke="#6c687a" stroke-width="1"> <path d="M61 67C43 46 28 14 14 13C11 29 24 43 31 52C14 41 5 43 4 54C15 65 28 66 40 67C20 70 13 81 19 89C34 91 48 80 59 75Z"/> <path d="M56 70C38 56 21 33 14 17M47 70C28 63 14 56 6 54M48 75C32 83 25 87 20 88" fill="none" opacity=".65"/> <path d="M53 65C41 39 39 19 46 5C57 17 60 39 61 61Z" opacity=".75"/> </g> <g class="wing right" fill="url(#visitorRagged)" stroke="#858093" stroke-width=".9"> <path d="M82 66C99 43 112 37 130 42C126 56 115 63 106 68C123 65 135 72 132 82C118 89 103 82 92 77C108 91 108 103 98 107C85 102 80 88 78 77Z"/> <path d="M87 69C104 57 118 47 128 44M93 75C111 75 123 78 131 82M88 80C98 92 101 101 98 106" fill="none" opacity=".7"/> </g> <g class="tendril"><path d="M61 83C49 102 54 116 42 129" fill="none" stroke="#4d495d" stroke-width="2"/><path d="M83 84C97 102 91 117 104 128" fill="none" stroke="#4d495d" stroke-width="2"/><circle cx="41" cy="131" r="2" fill="#9b8291"/><circle cx="105" cy="130" r="2" fill="#9b8291"/></g> <circle cx="71" cy="69" r="34" fill="#a66d88" opacity=".13" filter="url(#visitorGlow)"/> <path d="M70 34C91 35 105 49 102 71C100 91 84 105 67 101C48 97 37 82 39 64C41 46 53 34 70 34Z" fill="url(#visitorVoid)" stroke="#706b80" stroke-width="1.4"/> <path d="M49 66C59 51 83 48 94 66C84 83 59 86 49 66Z" fill="#9b8796" stroke="#56495b" stroke-width="1.2"/> <g class="visitor-eye"><ellipse cx="72" cy="67" rx="14" ry="15" fill="url(#visitorIris)"/><ellipse cx="74" cy="67" rx="4.3" ry="12" fill="#080911"/><circle cx="78" cy="60" r="2.2" fill="#f0dce3" opacity=".7"/></g> <path d="M62 43Q73 37 85 43" fill="none" stroke="#c2a7b7" stroke-opacity=".25"/> <path d="M38 106l-7 8 11-2M103 111l8 6-2-10" fill="none" stroke="#746c81" stroke-width="1.2"/> </svg></button>';
  document.body.appendChild(root);
  const toggle=root.querySelector("#retoyesVisitor__toggle"), name=root.querySelector("#retoyesVisitor__name"), line=root.querySelector("#retoyesVisitor__line"), choices=root.querySelector("#retoyesVisitor__choices");
  const memory = window.RETOYES_VISITOR_MEMORY;
  const dialogueLibrary = window.RETOYES_VISITOR_DIALOGUES || {};
  const secretDialogueIds = {
    "home-rhombus": "secret-home-rhombus",
    "second-floor": "secret-second-floor"
  };
  let greeted=Boolean(memory && memory.hasMet()), idleIndex=0, activeDialogue=null, interactionCount=0, lastInteractionAt=0;
  let currentContext="home";
  const lang=()=>lines[document.documentElement.lang]?document.documentElement.lang:"ru";
  const currentQuestions=t=>currentContext==="door"?t.questions:t.questions.slice(0,2);
  const currentIdle=t=>currentContext==="door"?t.idle:[t.idle[0],t.idle[1],t.idle[3]];
  function askLabel(){return lang()==="en"?"Ask something else":lang()==="uk"?"Запитати ще":"Спросить ещё";}
  function showChoices(items, onBack){
    choices.replaceChildren();
    items.forEach((item)=>{
      const b=document.createElement("button"); b.type="button"; b.textContent=item[0];
      b.addEventListener("click",()=>{
        const now=Date.now();
        if(lastInteractionAt && now-lastInteractionAt>45000) interactionCount=Math.max(0,interactionCount-3);
        lastInteractionAt=now;
        interactionCount++;
        const answers=Array.isArray(item[1])?item[1]:[item[1]];
        let reply=answers[Math.floor(Math.random()*answers.length)];
        const irritation=lines[lang()].irritation;
        if(interactionCount>=12 && Math.random()<.9) reply=irritation[2][Math.floor(Math.random()*irritation[2].length)];
        else if(interactionCount>=8 && Math.random()<.7) reply=irritation[1][Math.floor(Math.random()*irritation[1].length)];
        else if(interactionCount>=5 && Math.random()<.45) reply=irritation[0][Math.floor(Math.random()*irritation[0].length)];
        line.textContent=reply; choices.replaceChildren();
        const back=document.createElement("button"); back.type="button"; back.textContent=askLabel();
        back.addEventListener("click",()=>onBack()); choices.appendChild(back);
      });
      choices.appendChild(b);
    });
  }
  function showBaseTopics(){
    activeDialogue=null;
    const t=lines[lang()];
    line.textContent=currentContext==="door"?t.idle[2]:t.hello;
    showChoices(currentQuestions(t),()=>showBaseTopics());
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
    const idle=currentIdle(t);
    line.textContent=greeted?idle[idleIndex++%idle.length]:(currentContext==="door"?t.idle[2]:t.hello);
    showChoices(currentQuestions(t),()=>showBaseTopics());
    addOtherTopicButton(t);
    greeted=true;
  }
  window.addEventListener("retoyes:visitor-location",event=>{
    currentContext=event.detail && event.detail.context==="door"?"door":"home";
    root.classList.toggle("is-door-context",currentContext==="door");
    if(root.classList.contains("is-open"))showBaseTopics();
  });
  window.addEventListener("retoyes:visitor-context",event=>{
    if(event.detail && event.detail.type==="secret-found" && root.classList.contains("is-open")){
      showSecretTopic(event.detail.id);
    }
  });
  toggle.setAttribute("aria-label",lines[lang()].aria); toggle.addEventListener("click",()=>root.classList.contains("is-open")?root.classList.remove("is-open"):open());
  root.querySelector("#retoyesVisitor__dismiss").addEventListener("click",()=>root.classList.remove("is-open"));
  window.addEventListener("languagechange",()=>{const t=lines[lang()];toggle.setAttribute("aria-label",t.aria);if(root.classList.contains("is-open")){name.textContent=t.name;line.textContent=t.hello;showChoices(currentQuestions(t),()=>showBaseTopics());}});
})();