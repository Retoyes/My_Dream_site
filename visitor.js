(() => {
  if (document.getElementById("retoyesVisitor")) return;
  const lines = {
    ru: { name:"НЕЗНАКОМЕЦ", hello:"О. Ты меня заметил. Обычно бывает наоборот.", idle:["Я здесь не живу. Просто давно не уходил.","Не смотри так. Я тоже не знаю, почему у меня крылья.","Сегодня дверь светит чуть иначе. Или это я?","Ты пришёл куда-то или просто проверяешь, существует ли это место?"], questions:[["Ты кто?","Хороший вопрос. Я бы ответил, если бы помнил, кем был до этого места."],["Что ты здесь делаешь?","Слежу, чтобы тишина не чувствовала себя одиноко. Иногда она следит за мной."],["А что у тебя за наряд?","Он подходит этому месту. Хотя, если честно, я не помню, откуда он взялся. Но мне кажется, мы с ним давно знакомы."],["Что за дверь?","Та, которую замечают не сразу. И правильно делают."]], aria:"Поговорить с незнакомцем", other:"Может, о другом?",irritation:[["Ты часто сюда заглядываешь.","Кажется, этот разговор уже где-то звучал.","Я пытаюсь вспомнить, о чём мы говорили. Не уверен, что это было здесь."],["Давай немного помолчим.","Не торопись. Здесь редко что-то происходит быстрее, чем нужно.","Похоже, мы оба задержались здесь дольше, чем собирались."],["Мне нужно немного тишины. Хотя бы ненадолго.","Я отвечу позже. Если не забуду.","Некоторые вопросы лучше оставить на потом."]], topics:[["О тебе","Иногда мне кажется, что я здесь дольше, чем помню.","Ты всегда такой загадочный?","Нет. Иногда я просто забываю, что хотел сказать.","Ты что-нибудь помнишь о себе?","Обрывки. Запах дождя, чужой голос и лестницу, которой здесь нет."],["О месте","У этого места есть привычка притворяться обычным. Получается не очень.","Ты знаешь это место?","Достаточно, чтобы не заблудиться. Недостаточно, чтобы найти выход.","Здесь есть что-то ещё?","Есть. Но некоторые вещи появляются только тогда, когда перестаёшь их искать."],["Просто так","Скажи, ты когда-нибудь заходил в комнату и забывал зачем? Здесь это случается постоянно.","И что ты тогда делаешь?","Стою и делаю вид, что так и было задумано.","Тебе не скучно?","Скука — это когда ничего не происходит. А здесь слишком многое происходит тихо."]]},
    uk: { name:"НЕЗНАЙОМЕЦЬ", hello:"О. Ти мене помітив. Зазвичай буває навпаки.", idle:["Я тут не живу. Просто давно не йшов.","Не дивись так. Я теж не знаю, чому в мене крила.","Сьогодні двері світяться трохи інакше. Чи це я?","Ти прийшов кудись чи просто перевіряєш, чи існує це місце?"], questions:[["Хто ти?","Гарне питання. Я б відповів, якби пам’ятав, ким був до цього місця."],["Що ти тут робиш?","Стежу, щоб тиша не почувалася самотньою. Іноді вона стежить за мною."],["А що це в тебе за вбрання?","Воно пасує цьому місцю. Хоча, якщо чесно, я не пам’ятаю, звідки воно взялося. Але здається, ми давно знайомі."],["Що це за двері?","Ті, які помічають не одразу. І правильно роблять."]], aria:"Поговорити з незнайомцем", other:"Може, про інше?",irritation:[["Ти часто сюди зазираєш.","Здається, ця розмова вже десь звучала.","Намагаюся пригадати, про що ми говорили. Не певен, що це було тут."],["Давай трохи помовчимо.","Не поспішай. Тут рідко щось відбувається швидше, ніж потрібно.","Схоже, ми обоє затрималися тут довше, ніж планували."],["Мені потрібна тиша. Хоча б ненадовго.","Я відповім пізніше. Якщо не забуду.","Деякі питання краще залишити на потім."]], topics:[["Про тебе","Іноді мені здається, що я тут довше, ніж пам’ятаю.","Ти завжди такий загадковий?","Ні. Іноді я просто забуваю, що хотів сказати.","Ти щось пам’ятаєш про себе?","Уривки. Запах дощу, чужий голос і сходи, яких тут немає."],["Про це місце","Це місце має звичку вдавати звичайне. Не дуже добре виходить.","Ти знаєш це місце?","Достатньо, щоб не заблукати. Недостатньо, щоб знайти вихід.","Тут є ще щось?","Є. Але деякі речі з’являються лише тоді, коли перестаєш їх шукати."],["Просто так","Скажи, ти колись заходив до кімнати й забував навіщо? Тут таке постійно.","І що ти тоді робиш?","Стою й удаю, що так і було задумано.","Тобі не нудно?","Нудьга — це коли нічого не відбувається. А тут надто багато всього відбувається тихо."]]},
    en: { name:"THE STRANGER", hello:"Oh. You noticed me. It is usually the other way around.", idle:["I don’t live here. I simply haven’t left in a while.","Don’t look at me like that. I don’t know why I have wings either.","The door seems a little brighter today. Or is that me?","Did you come here for a reason, or just to see if this place exists?"], questions:[["Who are you?","Good question. I would answer if I remembered who I was before this place."],["What are you doing here?","Making sure the silence doesn’t feel lonely. Sometimes it watches me instead."],["What are you wearing?","It suits this place. Though, honestly, I can’t remember where it came from. Somehow, it feels familiar."],["What is that door?","The one people don’t notice right away. That’s probably for the best."]], aria:"Talk to the stranger", other:"Something else?",irritation:[["You come by here quite often.","I think this conversation has happened somewhere before.","I’m trying to remember what we discussed. I’m not sure it was here."],["Perhaps we could be quiet for a moment.","There’s no need to hurry. Things rarely happen quickly here.","It seems we have both stayed longer than we intended."],["I could use a little silence. Just for a while.","I’ll answer later. If I remember.","Some questions are better left for another time."]], topics:[["About you","Sometimes I think I have been here longer than I can remember.","Are you always this mysterious?","No. Sometimes I just forget what I was going to say.","Do you remember anything about yourself?","Fragments. The smell of rain, someone’s voice, and a staircase that isn’t here."],["About this place","This place has a habit of pretending to be ordinary. It isn’t very good at it.","Do you know this place?","Well enough not to get lost. Not well enough to find the way out.","Is there more here?","There is. But some things only appear when you stop looking for them."],["Just chatting","Tell me, have you ever walked into a room and forgotten why? It happens here all the time.","What do you do then?","I stand there and pretend that was the plan.","Don’t you get bored?","Boredom is when nothing happens. Too much happens here, very quietly."]]}
  };
  const css = [
    "#retoyesVisitor{position:absolute;left:0;top:0;right:auto;bottom:auto;z-index:35;width:94px;color:#e8e1e6;font-family:Georgia,serif}",
    "#retoyesVisitor.is-away{display:none!important}",
    "#retoyesVisitor.is-door-context{z-index:110}",
    "#retoyesVisitor.scene-resting,#retoyesVisitor.scene-sleeping{width:166px;height:150px}",
    "#retoyesVisitor .scene-prop{display:none;pointer-events:none;filter:drop-shadow(0 3px 5px rgba(0,0,0,.5));transform-box:fill-box;transform-origin:center}",
    "#retoyesVisitor.scene-reading .prop-book,#retoyesVisitor.scene-listening .prop-cassette,#retoyesVisitor.scene-inspecting .prop-magnifier{display:block}",
    "#retoyesVisitor.scene-resting .visitor-body-group{animation:visitor-rest-breathe 7.2s ease-in-out infinite}",
    "#retoyesVisitor.scene-resting .ground-shadow{animation:visitor-rest-shadow 7.2s ease-in-out infinite}",
    "#retoyesVisitor.scene-sleeping .visitor-body-group{animation:visitor-sleep-still 10.5s ease-in-out infinite}",
    "#retoyesVisitor.scene-sleeping .visitor-mantle{animation:visitor-sleep-mantle-still 10.5s ease-in-out infinite}",
    "#retoyesVisitor.scene-reading .visitor-mantle{animation:visitor-read-mantle 7.8s ease-in-out infinite}",
    "#retoyesVisitor.scene-listening .visitor-mantle{animation:visitor-listen-mantle 7s ease-in-out infinite}",
    "#retoyesVisitor.scene-collecting .mote-spark{animation:visitor-mote-glow 5.2s ease-in-out infinite}",
    "#retoyesVisitor.scene-reading .prop-book .prop-motion{animation:visitor-book-still 6.5s ease-in-out infinite;transform-box:fill-box;transform-origin:center}",
    "#retoyesVisitor.scene-listening .prop-cassette .prop-motion{animation:visitor-cassette-still 6s ease-in-out infinite;transform-box:fill-box;transform-origin:center}",
    "#retoyesVisitor.scene-inspecting .prop-magnifier .prop-motion{animation:visitor-magnifier-still 6.2s ease-in-out infinite;transform-box:fill-box;transform-origin:center}",
    "#retoyesVisitor.scene-reading #retoyesVisitor__toggle{animation:visitor-read-lean 7.8s ease-in-out infinite}",
    "#retoyesVisitor.scene-decoding #retoyesVisitor__toggle{animation:visitor-code-hover 5.4s ease-in-out infinite}",
    "#retoyesVisitor.scene-collecting #retoyesVisitor__toggle{animation:visitor-collect-hover 4.6s ease-in-out infinite}",
    "#retoyesVisitor.scene-prop.prop-code,#retoyesVisitor .scene-prop.prop-jar{display:none}",
    "#retoyesVisitor.scene-decoding .prop-code,#retoyesVisitor.scene-collecting .prop-jar{display:block}",
    "#retoyesVisitor.scene-decoding .prop-code{transform-box:fill-box;transform-origin:center;animation:visitor-code-panel 5.2s ease-in-out infinite}",
    "#retoyesVisitor.scene-collecting .prop-jar{transform-box:fill-box;transform-origin:center;animation:visitor-jar-sway 4.2s ease-in-out infinite}",
    "#retoyesVisitor.scene-decoding.gaze-right.gaze-down .visitor-eye-look{animation:visitor-code-focus 4.4s ease-in-out infinite}",
    "#retoyesVisitor.scene-collecting.gaze-right.gaze-down .visitor-eye-look{animation:visitor-mote-focus 3.8s ease-in-out infinite}",
    "#retoyesVisitor .code-scan{transform-box:fill-box;transform-origin:left center;animation:visitor-code-scan 2.4s ease-in-out infinite}",
    "#retoyesVisitor.scene-decoding .visitor-eye-look{animation:visitor-code-gaze 5.6s ease-in-out infinite}",
    "#retoyesVisitor.scene-decoding.look-right .visitor-eye-look{animation:visitor-look-right 3.8s ease-in-out infinite}",
    "#retoyesVisitor.scene-decoding.look-left .visitor-eye-look{animation:visitor-look-left 3.8s ease-in-out infinite}",
    "#retoyesVisitor.scene-collecting .visitor-eye-look{animation:visitor-mote-gaze 3.8s ease-in-out infinite}",
    "#retoyesVisitor.scene-reading .visitor-eye-look,#retoyesVisitor.scene-listening .visitor-eye-look{animation:visitor-gaze-down 3.2s ease-in-out infinite}",
    "#retoyesVisitor.gaze-left .visitor-eye-look{animation:visitor-gaze-left 2.8s ease-in-out infinite}",
    "#retoyesVisitor.gaze-right .visitor-eye-look{animation:visitor-gaze-right 2.8s ease-in-out infinite}",
    "#retoyesVisitor.gaze-up .visitor-eye-look{animation:visitor-gaze-up 3.1s ease-in-out infinite}",
    "#retoyesVisitor.gaze-down .visitor-eye-look{animation:visitor-gaze-down 3.1s ease-in-out infinite}",
    "@keyframes visitor-gaze-left{0%,100%{transform:translate(0,0)}38%,68%{transform:translate(-4px,0)}}",
    "@keyframes visitor-gaze-right{0%,100%{transform:translate(0,0)}38%,68%{transform:translate(4px,0)}}",
    "@keyframes visitor-gaze-up{0%,100%{transform:translate(0,0)}38%,68%{transform:translate(0,-3px)}}",
    "@keyframes visitor-gaze-down{0%,100%{transform:translate(0,0)}38%,68%{transform:translate(0,3px)}}",
    "#retoyesVisitor.scene-decoding .wing.left{animation:visitor-wing-code 5.8s ease-in-out infinite}",
    "#retoyesVisitor.scene-decoding .wing.right{animation:visitor-wing-code 6.3s ease-in-out -2.1s infinite}",
    "#retoyesVisitor.scene-collecting .wing{animation:visitor-wing-catch .82s ease-in-out 2}",
    "#retoyesVisitor.scene-listening #retoyesVisitor__toggle{animation:visitor-listen-tilt 7s ease-in-out infinite}",
    "#retoyesVisitor.scene-inspecting #retoyesVisitor__toggle{animation:visitor-inspect-body 7.2s ease-in-out infinite}",
    "#retoyesVisitor.scene-inspecting .prop-magnifier{animation:visitor-magnifier-still 6.2s ease-in-out infinite}",
    "@keyframes visitor-rest-breathe{0%,100%{transform:translateY(0) scaleY(1)}50%{transform:translateY(1.6px) scaleY(1.012)}}",
    "@keyframes visitor-rest-shadow{0%,100%{transform:scaleX(1);opacity:.36}50%{transform:scaleX(.96);opacity:.41}}",
    "@keyframes visitor-sleep-still{0%,100%{transform:translateY(.6px)}50%{transform:translateY(1.2px)}}",
    "@keyframes visitor-sleep-mantle-still{0%,100%{transform:rotate(0)}50%{transform:rotate(.6deg)}}",
    "@keyframes visitor-read-lean{0%,100%{transform:translate(0,0) rotate(-3deg)}50%{transform:translate(2px,1.5px) rotate(-4.5deg)}}",
    "@keyframes visitor-read-mantle{0%,100%{transform:rotate(0)}50%{transform:rotate(-.8deg)}}",
    "@keyframes visitor-book-still{0%,100%{transform:translate(0,0) rotate(0)}50%{transform:translate(0,-.6px) rotate(.4deg)}}",
    "@keyframes visitor-listen-tilt{0%,100%{transform:translate(0,0) rotate(2.5deg)}50%{transform:translate(-1px,1px) rotate(4deg)}}",
    "@keyframes visitor-listen-mantle{0%,100%{transform:rotate(0)}50%{transform:rotate(-.7deg)}}",
    "@keyframes visitor-cassette-still{0%,100%{transform:translate(0,0) rotate(0)}50%{transform:translate(.4px,-.5px) rotate(-.3deg)}}",
    "@keyframes visitor-observe-shift{0%,100%{transform:translate(0,0) rotate(0)}50%{transform:translate(2.5px,-2px) rotate(1deg)}}",
    "@keyframes visitor-inspect-body{0%,100%{transform:translate(-1px,3px) scale(.96)}50%{transform:translate(3px,5px) scale(.965)}}",
    "@keyframes visitor-magnifier-still{0%,100%{transform:translate(0,0) rotate(0)}50%{transform:translate(-.5px,.4px) rotate(.5deg)}}",
    "@keyframes visitor-mote-glow{0%,100%{transform:scale(.96);opacity:.78}50%{transform:scale(1.06);opacity:1}}",
    "@keyframes visitor-code-hover{0%,100%{transform:translateY(0) rotate(-1deg)}45%{transform:translateY(-4px) rotate(1deg)}70%{transform:translateY(-2px) rotate(0)}}",
    "@keyframes visitor-collect-hover{0%,100%{transform:translateY(0) rotate(0)}35%{transform:translateY(-5px) rotate(-3deg)}68%{transform:translateY(-1px) rotate(2deg)}}",
    "@keyframes visitor-code-panel{0%,100%{opacity:.84;translate:0 0;rotate:0deg}32%{opacity:1;translate:-1px -2px;rotate:-1.2deg}68%{opacity:.92;translate:1px 1px;rotate:.8deg}}",
    "@keyframes visitor-code-focus{0%,100%{transform:translate(4px,3px)}38%,62%{transform:translate(5px,4px)}78%{transform:translate(3px,2px)}}",
    "@keyframes visitor-mote-focus{0%,100%{transform:translate(4px,4px)}35%{transform:translate(5px,3px)}68%{transform:translate(3px,5px)}}",
    "@keyframes visitor-code-scan{0%,100%{transform:translateY(-12px);opacity:.35}50%{transform:translateY(0);opacity:1}}",
    "@keyframes visitor-jar-sway{0%,100%{rotate:-3deg}50%{rotate:3deg}}",
    "@keyframes visitor-code-gaze{0%,12%{transform:translate(1px,0)}28%,42%{transform:translate(4px,-1px)}58%,72%{transform:translate(-1px,1px)}88%,100%{transform:translate(2px,0)}}",
    "@keyframes visitor-look-right{0%,100%{transform:translate(1px,0)}45%,70%{transform:translate(4px,-1px)}}",
    "@keyframes visitor-look-left{0%,100%{transform:translate(1px,0)}45%,70%{transform:translate(-3px,-1px)}}",
    "@keyframes visitor-mote-gaze{0%,100%{transform:translate(1px,-1px)}35%{transform:translate(3px,-4px)}72%{transform:translate(2px,1px)}}",
    "@keyframes visitor-eye-drift{0%,100%{transform:translate(0,0)}32%{transform:translate(1px,-.5px)}68%{transform:translate(-.8px,.4px)}}",
    "@keyframes visitor-wing-life{0%,100%{transform:rotate(0) scaleY(1)}24%{transform:rotate(-2.5deg) scaleY(.97)}52%{transform:rotate(1.8deg) scaleY(1.035)}78%{transform:rotate(-1deg) scaleY(.985)}}",
    "@keyframes visitor-wing-code{0%,100%{transform:rotate(0) scaleY(1)}35%{transform:rotate(-3deg) scaleY(.96)}72%{transform:rotate(1.5deg) scaleY(1.02)}}",
    "@keyframes visitor-wing-catch{0%,100%{transform:rotate(0) scaleY(1)}25%{transform:rotate(-11deg) scaleY(.78)}55%{transform:rotate(8deg) scaleY(1.12)}78%{transform:rotate(-4deg) scaleY(.94)}}",
    "#retoyesVisitor.scene-small:not(.scene-resting) #retoyesVisitor__toggle{width:78px;height:84px}",



    
    "#retoyesVisitor.scene-resting #retoyesVisitor__toggle,#retoyesVisitor.scene-sleeping #retoyesVisitor__toggle{position:relative;left:auto;bottom:auto;width:100%;height:100%}",
    "#retoyesVisitor.scene-sleeping .visitor-eye{animation:visitor-sleep-eye 3.8s ease-in-out infinite}",
    "#retoyesVisitor.scene-sleeping.is-sleep-glance .visitor-eye{animation:visitor-sleep-glance 1.65s ease-in-out both}",
    "#retoyesVisitor.scene-sleeping.is-sleep-glance .visitor-eye-look{animation:visitor-sleep-look 1.65s ease-in-out both}",
    "#retoyesVisitor.scene-sleeping.is-sleep-shifting #retoyesVisitor__toggle{animation:visitor-sleep-shift 1.7s ease-in-out}",
    "@keyframes visitor-sleep-glance{0%,100%{transform:scaleY(.12)}18%,55%{transform:scaleY(.82)}72%{transform:scaleY(.48)}}",
    "@keyframes visitor-sleep-look{0%,100%{transform:translate(0,0)}24%,58%{transform:translate(5px,-1px)}78%{transform:translate(1px,0)}}",
    "@keyframes visitor-sleep-shift{0%,100%{transform:translateY(0) rotate(0)}35%{transform:translateY(-3px) rotate(-4deg)}70%{transform:translateY(1px) rotate(2deg)}}",
    "@keyframes visitor-sleep-eye{0%,70%,100%{transform:scaleY(.12)}82%{transform:scaleY(.2)}}",
    "#retoyesVisitor.scene-floating #retoyesVisitor__toggle{animation:visitor-hover 4.8s ease-in-out infinite}",
    "#retoyesVisitor.scene-observing #retoyesVisitor__toggle{animation:visitor-observe-shift 8.2s ease-in-out infinite}",
    "#retoyesVisitor.scene-wandering #retoyesVisitor__toggle{animation:visitor-drift 7s ease-in-out infinite}",
    "#retoyesVisitor.place-left{left:clamp(10px,3vw,34px);right:auto}",
    "#retoyesVisitor.place-right{right:clamp(10px,3vw,34px);left:auto}",
    "#retoyesVisitor.place-left-low{left:clamp(10px,3vw,34px);right:auto;bottom:clamp(70px,15vh,150px)}",
    "#retoyesVisitor.place-right-high{right:clamp(10px,3vw,34px);left:auto;top:clamp(80px,17vh,180px);bottom:auto}",
    "#retoyesVisitor.is-hidden{opacity:0;visibility:hidden;pointer-events:none;transition:opacity 1.2s ease,visibility 1.2s}",
    "#retoyesVisitor{will-change:left,top;transition:opacity 1.2s ease,left 3.2s cubic-bezier(.22,.72,.2,1),top 3.2s cubic-bezier(.22,.72,.2,1)}",
    "#retoyesVisitor::before{content:\"\";position:absolute;z-index:-1;left:50%;top:48%;width:30px;height:58px;border:1px solid rgba(177,157,201,.8);border-radius:48% 52% 42% 58%;opacity:0;transform:translate(-50%,-50%) scale(.35) rotate(18deg);pointer-events:none;box-shadow:0 0 12px rgba(151,121,184,.28),inset 0 0 12px rgba(151,121,184,.18)}",
    "#retoyesVisitor.is-portal-out::before{opacity:1;animation:visitor-rift-out 1.38s ease-out both}",
    "#retoyesVisitor.is-portal-in::before{opacity:1;animation:visitor-rift .72s ease-out both}",
    "#retoyesVisitor.is-portal-out #retoyesVisitor__toggle{animation:visitor-portal-out .68s ease-in both}",
    "#retoyesVisitor.is-portal-in #retoyesVisitor__toggle{animation:visitor-portal-in .82s ease-out both}",
    "#retoyesVisitor.is-flying #retoyesVisitor__toggle{transition:filter .5s ease;filter:drop-shadow(0 12px 22px rgba(125,111,164,.38))}",
    "@keyframes visitor-rift{0%{opacity:0;transform:translate(-50%,-50%) scale(.2,1.8) rotate(18deg);filter:blur(3px)}35%{opacity:1;transform:translate(-50%,-50%) scale(1.1,1.35) rotate(-8deg);filter:blur(0)}100%{opacity:0;transform:translate(-50%,-50%) scale(.18,1.5) rotate(12deg)}}",
    "@keyframes visitor-rift-out{0%{opacity:0;transform:translate(-50%,-50%) scale(.2,1.8) rotate(18deg);filter:blur(3px)}24%{opacity:1;transform:translate(-50%,-50%) scale(1.08,1.3) rotate(-7deg);filter:blur(0)}72%{opacity:1;transform:translate(-50%,-50%) scale(1,1.08) rotate(2deg);filter:blur(.2px)}100%{opacity:0;transform:translate(-50%,-50%) scale(.22,1.35) rotate(10deg);filter:blur(2px)}}",
    "@keyframes visitor-portal-out{0%{opacity:1;transform:scale(1) rotate(0);filter:blur(0)}55%{opacity:.8;transform:scale(.78,.92) rotate(-5deg);filter:blur(1px)}100%{opacity:0;transform:scale(.08,.7) rotate(12deg);filter:blur(5px)}}",
    "@keyframes visitor-portal-in{0%{opacity:0;transform:scale(.08,.7) rotate(-12deg);filter:blur(5px)}55%{opacity:.85;transform:scale(.82,.94) rotate(5deg);filter:blur(1px)}100%{opacity:1;transform:scale(1) rotate(0);filter:blur(0)}}",
    "@keyframes visitor-hover{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-12px) rotate(2deg)}}",
    "@keyframes visitor-drift{0%,100%{transform:translate(0,0) rotate(0)}35%{transform:translate(7px,-8px) rotate(4deg)}70%{transform:translate(-5px,-3px) rotate(-3deg)}}",
    "#retoyesVisitor *{box-sizing:border-box}",
    "#retoyesVisitor__toggle{display:block;width:106px;height:114px;padding:0;border:0;background:transparent;cursor:pointer;filter:drop-shadow(0 9px 20px rgba(0,0,0,.62));transition:transform .3s ease,filter .3s ease}",
    "#retoyesVisitor__toggle:hover{transform:translateY(-4px);filter:drop-shadow(0 10px 22px rgba(112,48,72,.24))}",
    "#retoyesVisitor__toggle:focus-visible{outline:2px solid #c58a9e;outline-offset:4px;border-radius:50%}",
    "#retoyesVisitor__art{width:100%;height:100%;overflow:visible}",
    "#retoyesVisitor .wing{transform-box:fill-box;transform-origin:center;animation:visitor-wing 3.4s ease-in-out infinite}",
    "#retoyesVisitor .wing{animation-duration:2.9s}",
    "#retoyesVisitor .wing.right{animation-delay:-1.45s}",
    "#retoyesVisitor__feathers{position:absolute;inset:0;overflow:visible;pointer-events:none;z-index:4}",
    "#retoyesVisitor__feathers .falling-feather{position:absolute;top:43%;width:3px;height:17px;border-radius:100% 0 100% 0;background:linear-gradient(180deg,rgba(198,185,207,.9),rgba(103,94,124,.22));box-shadow:0 0 5px rgba(183,166,205,.22);transform-origin:50% 10%;animation:visitor-feather-fall 3.8s ease-in forwards}",
    "#retoyesVisitor__feathers .falling-feather::after{content:\"\";position:absolute;left:50%;top:2px;width:1px;height:13px;background:rgba(224,214,229,.45);transform:rotate(-12deg)}",
    "@keyframes visitor-feather-fall{0%{opacity:0;transform:translate(0,-4px) rotate(-18deg)}12%{opacity:.8}45%{transform:translate(12px,38px) rotate(24deg)}100%{opacity:0;transform:translate(25px,94px) rotate(68deg)}}",

    "#retoyesVisitor .wing.right{animation-delay:-1.7s}",
    "#retoyesVisitor.has-fast-flap .wing{animation-duration:1.15s}",
    "#retoyesVisitor.has-slow-flap .wing{animation-duration:5.8s}",
    "#retoyesVisitor .visitor-eye{transform-box:fill-box;transform-origin:center;animation:visitor-blink 7s infinite}",
    "#retoyesVisitor .visitor-eye-look{transform-box:fill-box;transform-origin:center;animation:visitor-eye-drift 11s ease-in-out infinite}",
    "#retoyesVisitor .wing{animation:visitor-wing-life 6.4s ease-in-out infinite}",
    "#retoyesVisitor .wing.right{animation-delay:-2.2s}",
    "#retoyesVisitor.scene-sleeping .wing{animation:visitor-wing-life 11s ease-in-out infinite}",
    "#retoyesVisitor.scene-resting .wing{animation:visitor-wing-life 8.4s ease-in-out infinite}",
    "#retoyesVisitor .visitor-accessory{display:none;pointer-events:none}",
    "#retoyesVisitor.has-halo .accessory-halo{display:block}",
    "#retoyesVisitor.has-flower .flower-main{display:block}",
    "#retoyesVisitor[data-flower-count=\"2\"] .flower-extra-one{display:block}",
    "#retoyesVisitor[data-flower-count=\"3\"] .flower-extra-one,#retoyesVisitor[data-flower-count=\"3\"] .flower-extra-two{display:block}",
    "#retoyesVisitor.halo-blue .accessory-halo{color:#9db9d5}",
    "#retoyesVisitor.halo-rose .accessory-halo{color:#d6a2bd}",
    "#retoyesVisitor.halo-violet .accessory-halo{color:#b9a6df}",
    "#retoyesVisitor.halo-gold .accessory-halo{color:#dfc995}",
    "#retoyesVisitor.halo-broken .halo-ring{stroke-dasharray:20 5 7 8;stroke-dashoffset:4}",
    "#retoyesVisitor.halo-side .accessory-halo{transform:translate(-31px,39px) rotate(-28deg)}",
    "#retoyesVisitor.halo-tilted .accessory-halo{transform:translate(8px,5px) rotate(24deg)}",
    "#retoyesVisitor.halo-low .accessory-halo{transform:translate(0,24px) scale(.86)}",
    "#retoyesVisitor.is-avoiding #retoyesVisitor__toggle{animation:visitor-avoid .8s ease-in-out}",
    "#retoyesVisitor.is-avoiding::after{content:\"…\";position:absolute;left:50%;top:-13px;color:#b7a6b7;font:16px Georgia,serif;opacity:0;animation:visitor-reluctant 1.1s ease-out}",
    "@keyframes visitor-reluctant{0%{opacity:0;transform:translateY(5px)}25%{opacity:.85}100%{opacity:0;transform:translateY(-8px)}}",
    "@keyframes visitor-avoid{0%,100%{transform:translateX(0) rotate(0)}35%{transform:translateX(12px) rotate(13deg)}70%{transform:translateX(-5px) rotate(-6deg)}}",
    "#retoyesVisitor.mood-happy #retoyesVisitor__toggle{animation:visitor-happy 1.9s ease-in-out infinite}",
    "#retoyesVisitor.mood-sleepy #retoyesVisitor__toggle{animation:visitor-sleepy 6s ease-in-out infinite}",
    "#retoyesVisitor.mood-irritated .wing{animation:visitor-irritated 1.1s ease-in-out infinite}",
    "#retoyesVisitor.mood-eerie .visitor-eye{animation:visitor-eerie 4s ease-in-out infinite}",
    "#retoyesVisitor.mood-shy .wing{animation:visitor-shy 3s ease-in-out infinite}",
    "#retoyesVisitor.is-startled #retoyesVisitor__toggle{animation:visitor-startle .48s ease-out}",
    "#retoyesVisitor.is-cursor-annoyed .wing{animation:visitor-cursor-annoyed .42s ease-in-out 2}",
    "#retoyesVisitor.is-petted #retoyesVisitor__toggle{animation:visitor-petted .72s ease-in-out}",
    "#retoyesVisitor.is-petted .visitor-eye{animation:visitor-petted-eye .72s ease-in-out}",
    "#retoyesVisitor .visitor-blush{opacity:0;transform-box:fill-box;transform-origin:center;pointer-events:none}",
    "#retoyesVisitor.is-embarrassed .visitor-blush{animation:visitor-blush-in 2.4s ease-in-out both;filter:drop-shadow(0 0 2px rgba(226,111,151,.28))}",
    "@keyframes visitor-blush-in{0%,10%{opacity:0}24%,72%{opacity:.92}100%{opacity:0}}",
    "@keyframes visitor-embarrassed-bow{0%,100%{transform:translateY(0) rotate(0)}18%{transform:translateY(7px) rotate(-10deg)}38%,72%{transform:translateY(5px) rotate(-8deg)}88%{transform:translateY(-1px) rotate(2deg)}}",
    "@keyframes visitor-embarrassed-turn{0%,100%{transform:translateX(0) rotate(0)}24%{transform:translateX(7px) rotate(9deg)}52%{transform:translateX(9px) rotate(11deg)}72%{transform:translateX(4px) rotate(5deg)}}",
    "@keyframes visitor-embarrassed-cover{0%,100%{transform:translate(0,0) rotate(0)}28%,68%{transform:translate(-27px,-7px) rotate(-54deg) scale(1.08)}84%{transform:translate(-12px,-3px) rotate(-22deg)}}",
    "@keyframes visitor-embarrassed-eye{0%,18%,100%{transform:scaleY(1)}30%,78%{transform:scaleY(.06)}88%{transform:scaleY(.2)}}",
    "@keyframes visitor-embarrassed-wing{0%,100%{transform:rotate(0)}25%,65%{transform:rotate(-34deg) translate(-3px,-2px)}82%{transform:rotate(-8deg)}}",
    "@keyframes visitor-petted{0%,100%{transform:translateY(0) rotate(0) scale(1)}28%{transform:translateY(-8px) rotate(-5deg) scale(1.04)}58%{transform:translateY(-3px) rotate(4deg) scale(1.02)}}",
    "@keyframes visitor-petted-eye{0%,100%{transform:scaleY(1)}35%{transform:scaleY(.12)}55%{transform:scaleY(1.08)}70%{transform:scaleY(.9)}}",
    "#retoyesVisitor.is-cursor-noticed #retoyesVisitor__toggle{animation:visitor-cursor-noticed .7s ease-out}",
    "@keyframes visitor-cursor-annoyed{0%,100%{transform:rotate(0)}25%{transform:rotate(-12deg) translateX(-3px)}75%{transform:rotate(10deg) translateX(3px)}}",
    "@keyframes visitor-cursor-noticed{0%,100%{transform:translateY(0)}35%{transform:translateY(-10px) rotate(5deg)}70%{transform:translateY(2px) rotate(-3deg)}}",
    "#retoyesVisitor.is-startled .wing{animation:visitor-startle-wing .48s ease-out}",
    "@keyframes visitor-happy{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-9px) rotate(3deg)}}",
    "@keyframes visitor-sleepy{0%,100%{transform:translateY(0) rotate(2deg)}50%{transform:translateY(4px) rotate(-2deg)}}",
    "@keyframes visitor-irritated{0%,100%{transform:rotate(0)}35%{transform:rotate(-7deg)}70%{transform:rotate(5deg)}}",
    "@keyframes visitor-eerie{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.82)}}",
    "@keyframes visitor-shy{0%,100%{transform:rotate(0)}50%{transform:rotate(-5deg)}}",
    "@keyframes visitor-startle{0%{transform:translate(0,0) scale(1)}35%{transform:translate(-9px,-12px) scale(1.08)}65%{transform:translate(5px,-4px) scale(.98)}100%{transform:translate(0,0) scale(1)}}",
    "@keyframes visitor-startle-wing{0%,100%{transform:rotate(0)}35%{transform:rotate(18deg)}70%{transform:rotate(-8deg)}}",
    "#retoyesVisitor__bubble{position:fixed;left:12px;top:12px;right:auto;bottom:auto;width:min(340px,calc(100vw - 24px));max-width:calc(100vw - 24px);max-height:min(78vh,680px);overflow-y:auto;padding:15px 16px 13px;border:1px solid rgba(154,151,173,.22);background:linear-gradient(145deg,rgba(16,27,56,.96),rgba(8,12,25,.96));box-shadow:0 15px 50px rgba(0,0,0,.34),inset 0 1px rgba(232,225,230,.04);backdrop-filter:blur(9px);opacity:0;visibility:hidden;transform:translateY(8px);transition:opacity .25s ease,transform .25s ease,visibility .25s}",

    "#retoyesVisitor.is-open #retoyesVisitor__bubble{opacity:1;visibility:visible;transform:translateY(0)}",
    "#retoyesVisitor.is-whisper #retoyesVisitor__choices{display:none}",
    "#retoyesVisitor__bubble::after{content:none}",
    "#retoyesVisitor__name{display:block;margin-bottom:8px;color:#9a97ad;font:9px/1.4 ui-monospace,Consolas,monospace;letter-spacing:.2em}",
    "#retoyesVisitor__line{min-height:54px;color:#e8e1e6;font:italic 15px/1.5 Georgia,serif}",
    "#retoyesVisitor__choices{display:grid;gap:5px;margin-top:12px}",
    "#retoyesVisitor__choices button{padding:6px 0;border:0;border-top:1px solid rgba(154,151,173,.12);background:transparent;color:#c58a9e;text-align:left;font:11px/1.4 ui-monospace,Consolas,monospace;cursor:pointer}",
    "#retoyesVisitor__choices button:hover{color:#f0c0cf}",
    "#retoyesVisitor__dismiss{position:absolute;right:8px;top:7px;padding:2px 5px;border:0;background:transparent;color:#777f99;font-size:15px;cursor:pointer}",
    "@keyframes visitor-wing{0%,100%{transform:rotate(0) scaleY(1)}22%{transform:rotate(-7deg) scaleY(.84)}48%{transform:rotate(5deg) scaleY(1.1)}72%{transform:rotate(-3deg) scaleY(.93)}}",
    "@keyframes visitor-blink{0%,46%,50%,100%{transform:scaleY(1)}48%{transform:scaleY(.08)}}",
    "@media(max-width:620px){#retoyesVisitor{right:10px;bottom:10px;width:78px}#retoyesVisitor__toggle{width:88px;height:95px}#retoyesVisitor__bubble{width:min(270px,calc(100vw - 24px));max-width:calc(100vw - 24px)}#retoyesVisitor.place-left,#retoyesVisitor.place-left-low{left:8px;right:auto;bottom:10px;top:auto}#retoyesVisitor.place-right-high{right:8px;top:auto;bottom:10px}#retoyesVisitor.scene-resting,#retoyesVisitor.scene-sleeping{width:142px;height:130px}#retoyesVisitor.scene-resting #retoyesVisitor__toggle,#retoyesVisitor.scene-sleeping #retoyesVisitor__toggle{left:auto;bottom:auto;width:100%;height:100%}}",
    "@media(prefers-reduced-motion:reduce){#retoyesVisitor__toggle,#retoyesVisitor__bubble{transition:none}#retoyesVisitor .wing,#retoyesVisitor .visitor-eye,#retoyesVisitor.scene-resting .visitor-body-group,#retoyesVisitor.scene-resting .ground-shadow,#retoyesVisitor.scene-sleeping .visitor-body-group,#retoyesVisitor.scene-sleeping .visitor-mantle,#retoyesVisitor.scene-reading #retoyesVisitor__toggle,#retoyesVisitor.scene-reading .visitor-mantle,#retoyesVisitor.scene-reading .prop-book,#retoyesVisitor.scene-listening #retoyesVisitor__toggle,#retoyesVisitor.scene-listening .visitor-mantle,#retoyesVisitor.scene-listening .prop-cassette,#retoyesVisitor.scene-observing #retoyesVisitor__toggle,#retoyesVisitor.scene-inspecting #retoyesVisitor__toggle,#retoyesVisitor.scene-inspecting .prop-magnifier,#retoyesVisitor.scene-decoding #retoyesVisitor__toggle,#retoyesVisitor.scene-collecting #retoyesVisitor__toggle,#retoyesVisitor.scene-collecting .mote-spark{animation:none!important}}"
  ].join("");
  const style=document.createElement("style"); style.textContent=css; document.head.appendChild(style);
  const root=document.createElement("aside"); root.id="retoyesVisitor";
 root.innerHTML = '<div id="retoyesVisitor__bubble" role="dialog" aria-live="polite"><button id="retoyesVisitor__dismiss" type="button" aria-label="Close">×</button><span id="retoyesVisitor__name"></span><p id="retoyesVisitor__line"></p><div id="retoyesVisitor__choices"></div></div><button id="retoyesVisitor__toggle" type="button"><svg id="retoyesVisitor__art" viewBox="0 0 140 150" aria-hidden="true"> <style> .visitor-accessory,.scene-prop{display:none} .visitor-halo{display:none;transform-box:fill-box;transform-origin:center} .is-halo-active .visitor-halo,.visitor-halo.is-active,[data-halo="true"] .visitor-halo,.visitor-halo[data-active="true"]{display:block} .wing,.visitor-eye-look,.visitor-body-group,.visitor-mantle,.tendril,.visitor-blush-lines,.ground-shadow{transform-box:fill-box;transform-origin:center} .visitor-body-group{animation:visitorFloat 3.6s ease-in-out infinite} .ground-shadow{animation:shadowPulse 3.6s ease-in-out infinite} .wing.left{transform-origin:90% 55%;animation:wingLeft var(--visitor-wing-left-duration,3.4s) ease-in-out var(--visitor-wing-left-delay,0s) infinite} .wing.right{transform-origin:10% 55%;animation:wingRight var(--visitor-wing-right-duration,3.7s) ease-in-out var(--visitor-wing-right-delay,0s) infinite} .visitor-mantle{transform-origin:50% 0%;animation:mantleSway 3.2s ease-in-out infinite} .tendril{transform-origin:50% 0%;animation:tendrilSway 3.6s ease-in-out infinite} .visitor-eye-look{animation:eyeLook 5.2s ease-in-out infinite} .visitor-blush-lines{animation:blushPulse 3.6s ease-in-out infinite} .visitor-halo{animation:haloFloat 3.6s ease-in-out infinite;color:#d6b8e6} @keyframes visitorFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-3.5px)}} @keyframes shadowPulse{0%,100%{transform:scaleX(1);opacity:.38}50%{transform:scaleX(.86);opacity:.25}} @keyframes wingLeft{0%,100%{transform:rotate(0) scaleY(1)}27%{transform:rotate(-7deg) scaleY(.94)}56%{transform:rotate(2.5deg) scaleY(1.035)}82%{transform:rotate(-2deg) scaleY(.98)}} @keyframes wingRight{0%,100%{transform:rotate(0) scaleY(1)}31%{transform:rotate(6deg) scaleY(.95)}62%{transform:rotate(-2.5deg) scaleY(1.025)}84%{transform:rotate(1.5deg) scaleY(.985)}} @keyframes mantleSway{0%,100%{transform:rotate(0) scaleX(1)}35%{transform:rotate(-1.8deg) scaleX(1.02)}70%{transform:rotate(1.8deg) scaleX(.99)}} @keyframes tendrilSway{0%,100%{transform:rotate(0)}50%{transform:rotate(2.2deg)}} @keyframes eyeLook{0%,20%,100%{transform:translate(0,0)}35%,50%{transform:translate(-1.6px,-.8px)}65%,80%{transform:translate(1.5px,.7px)}} @keyframes blushPulse{0%,100%{opacity:.88}50%{opacity:1}} @keyframes haloFloat{0%,100%{transform:translateY(0) rotate(-2deg);opacity:.92}50%{transform:translateY(-2.5px) rotate(2deg);opacity:1}} @media(prefers-reduced-motion:reduce){.visitor-body-group,.ground-shadow,.wing,.visitor-mantle,.tendril,.visitor-eye-look,.visitor-blush-lines,.visitor-halo{animation:none!important}} </style><style>\n.accessory-group{display:none;pointer-events:none;transform-box:fill-box;transform-origin:center}\n.is-halo-pulse #acc-halo-pulse,.is-halo-broken #acc-halo-broken,.is-halo-shards #acc-halo-shards,.is-halo-horizon #acc-halo-horizon,.is-flower-bud #acc-flower-bud,.is-flower-bell #acc-flower-bell,.is-flower-petal #acc-flower-petal,.is-flower-dusk #acc-flower-dusk,.is-dream-frame #acc-dream-frame,.is-paper-boat #acc-paper-boat,.is-dream-arrow #acc-dream-arrow,.is-dream-key #acc-dream-key{display:block}\n.acc-halo{color:#d8bce8}.acc-flower{color:#d9a7be}.acc-dream{color:#b7c2df}\n#acc-halo-pulse{animation:haloPulseFloat 4.4s ease-in-out infinite}#acc-halo-pulse .pulse-ring{animation:haloPulseGlow 4.4s ease-in-out infinite}\n#acc-halo-broken{animation:haloBrokenDrift 5.2s ease-in-out infinite}#acc-halo-broken .shard-bit{animation:haloShardFloat 3.8s ease-in-out infinite}\n#acc-halo-shards{animation:haloShardsOrbit 6s ease-in-out infinite}#acc-halo-shards .orbit-1{animation:shardBob 3.4s ease-in-out infinite}#acc-halo-shards .orbit-2{animation:shardBob 4.1s ease-in-out -1.2s infinite}#acc-halo-shards .orbit-3{animation:shardBob 3.7s ease-in-out -2.1s infinite}\n#acc-halo-horizon{animation:haloHorizonSway 5.6s ease-in-out infinite}\n#acc-flower-bud .acc-motion{animation:flowerSway 4.8s ease-in-out infinite}#acc-flower-bell .acc-motion{animation:flowerBellNod 5.2s ease-in-out infinite}#acc-flower-petal .acc-motion{animation:flowerSway 5s ease-in-out infinite}#acc-flower-petal .loose-petal{animation:petalDrift 4.6s ease-in-out infinite}#acc-flower-dusk .acc-motion{animation:flowerDuskGlow 5.4s ease-in-out infinite}\n#acc-dream-frame .acc-motion{animation:dreamFrameFloat 6.2s ease-in-out infinite}#acc-paper-boat .acc-motion{animation:paperBoatRock 5.8s ease-in-out infinite}#acc-dream-arrow .acc-motion{animation:dreamArrowHover 4.9s ease-in-out infinite}#acc-dream-key .acc-motion{animation:dreamKeyPendulum 5.5s ease-in-out infinite}\n@keyframes haloPulseFloat{0%,100%{transform:translateY(0) rotate(-1.5deg)}50%{transform:translateY(-2.4px) rotate(1.5deg)}}\n@keyframes haloPulseGlow{0%,100%{opacity:.78}50%{opacity:1}}\n@keyframes haloBrokenDrift{0%,100%{transform:translate(0,0) rotate(-4deg)}50%{transform:translate(1px,-2px) rotate(-1.5deg)}}\n@keyframes haloShardFloat{0%,100%{transform:translate(0,0) rotate(0)}50%{transform:translate(1.4px,-2.2px) rotate(8deg)}}\n@keyframes haloShardsOrbit{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}\n@keyframes shardBob{0%,100%{transform:translateY(0) rotate(0);opacity:.85}50%{transform:translateY(-2.5px) rotate(-6deg);opacity:1}}\n@keyframes haloHorizonSway{0%,100%{transform:translateY(0) scaleX(1)}50%{transform:translateY(-1.8px) scaleX(1.03)}}\n@keyframes flowerSway{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2.5deg)}}\n@keyframes flowerBellNod{0%,100%{transform:rotate(0) translateY(0)}50%{transform:rotate(4deg) translateY(1px)}}\n@keyframes petalDrift{0%,100%{transform:translate(0,0) rotate(0);opacity:.9}50%{transform:translate(2px,3px) rotate(14deg);opacity:.65}}\n@keyframes flowerDuskGlow{0%,100%{transform:scale(1);opacity:.88}50%{transform:scale(1.04);opacity:1}}\n@keyframes dreamFrameFloat{0%,100%{transform:translate(0,0) rotate(-1.2deg)}50%{transform:translate(-1.5px,-2.5px) rotate(1.2deg)}}\n@keyframes paperBoatRock{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-2.2px) rotate(3.2deg)}}\n@keyframes dreamArrowHover{0%,100%{transform:translate(0,0)}50%{transform:translate(2px,-1.6px)}}\n@keyframes dreamKeyPendulum{0%,100%{transform:rotate(-3.5deg)}50%{transform:rotate(3.5deg)}}\n@media(prefers-reduced-motion:reduce){.accessory-group,.accessory-group *{animation:none!important}}\n</style> <defs> <linearGradient id="visitorBodyFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c5b3c1" stop-opacity=".82"/><stop offset=".42" stop-color="#aa96a8" stop-opacity=".62"/><stop offset="1" stop-color="#9b8796" stop-opacity=".16"/></linearGradient> <linearGradient id="visitorMantleGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#353345" stop-opacity=".95"/><stop offset=".45" stop-color="#534d63" stop-opacity=".75"/><stop offset=".8" stop-color="#7c7087" stop-opacity=".42"/><stop offset="1" stop-color="#9b8c9f" stop-opacity=".12"/></linearGradient> <linearGradient id="visitorMantleFold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#222130" stop-opacity=".65"/><stop offset="1" stop-color="#6b5f75" stop-opacity=".08"/></linearGradient> <linearGradient id="visitorFeather" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#777183"/><stop offset=".55" stop-color="#343343"/><stop offset="1" stop-color="#111521"/></linearGradient> <linearGradient id="visitorRagged" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#656174"/><stop offset="1" stop-color="#171a29"/></linearGradient> <radialGradient id="visitorIris"><stop stop-color="#d0a7b6"/><stop offset=".42" stop-color="#8d526d"/><stop offset="1" stop-color="#321e35"/></radialGradient> <radialGradient id="haloGlowGrad"><stop offset="0" stop-color="#e5c9f2" stop-opacity=".45"/><stop offset=".65" stop-color="#b48bc9" stop-opacity=".14"/><stop offset="1" stop-color="#b48bc9" stop-opacity="0"/></radialGradient> <filter id="visitorGlow"><feGaussianBlur stdDeviation="5"/></filter><radialGradient id="accHaloSoftGlow"><stop offset="0%" stop-color="#ebd4f7" stop-opacity=".42"/><stop offset="65%" stop-color="#b58eca" stop-opacity=".14"/><stop offset="100%" stop-color="#b58eca" stop-opacity="0"/></radialGradient><linearGradient id="accPaperGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e5dce8"/><stop offset="100%" stop-color="#a89bb3"/></linearGradient><linearGradient id="accKeyMetal" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#dfd0e6"/><stop offset="55%" stop-color="#9e8ea9"/><stop offset="100%" stop-color="#5d5269"/></linearGradient> </defs> <ellipse class="ground-shadow" cx="70" cy="139" rx="27" ry="3" fill="#050812" opacity=".38"/> <g class="visitor-accessory accessory-halo"><ellipse class="halo-ring" cx="71" cy="20" rx="18" ry="5.5" fill="none" stroke="currentColor" stroke-width="2" opacity=".9"/><path d="M54 20Q71 12 88 20" fill="none" stroke="currentColor" stroke-width="1" opacity=".6"/></g> <g class="visitor-accessory flower-pin flower-main" transform="translate(93 54)"><g fill="#d6a6ba" stroke="#7f5c78" stroke-width=".7"><ellipse cy="-3.4" rx="2.1" ry="3.2"/><ellipse cy="3.4" rx="2.1" ry="3.2"/><ellipse cx="-3.4" rx="3.2" ry="2.1"/><ellipse cx="3.4" rx="3.2" ry="2.1"/></g><circle r="1.5" fill="#e8d59a"/></g> <g class="visitor-accessory flower-pin flower-extra-one" transform="translate(48 56)"><g fill="#c6b1dc" stroke="#756487" stroke-width=".8"><ellipse cy="-3.4" rx="2.1" ry="3.2"/><ellipse cy="3.4" rx="2.1" ry="3.2"/><ellipse cx="-3.4" rx="3.2" ry="2.1"/><ellipse cx="3.4" rx="3.2" ry="2.1"/></g><circle r="1.5" fill="#e8d59a"/></g> <g class="visitor-accessory flower-pin flower-extra-two" transform="translate(70 43)"><g fill="#d9c18e" stroke="#897653" stroke-width=".8"><ellipse cy="-3.4" rx="2.1" ry="3.2"/><ellipse cy="3.4" rx="2.1" ry="3.2"/><ellipse cx="-3.4" rx="3.2" ry="2.1"/><ellipse cx="3.4" rx="3.2" ry="2.1"/></g><circle r="1.5" fill="#f1e5bb"/></g> <g class="visitor-body-group"> <g class="visitor-halo"><ellipse cx="71" cy="34" rx="22" ry="6.5" fill="url(#haloGlowGrad)"/><ellipse cx="71" cy="34" rx="17" ry="4.6" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".88"/><path d="M55 34Q71 27.5 87 34" fill="none" stroke="#f3e4fa" stroke-width=".85" stroke-linecap="round" opacity=".65"/><circle cx="54" cy="34" r="1.1" fill="#f3e4fa" opacity=".85"/><circle cx="88" cy="34" r="1.1" fill="#f3e4fa" opacity=".85"/></g> <g class="wing left" fill="url(#visitorFeather)" stroke="#6c687a" stroke-width="1"><path d="M61 67C43 46 28 14 14 13C11 29 24 43 31 52C14 41 5 43 4 54C15 65 28 66 40 67C20 70 13 81 19 89C34 91 48 80 59 75Z"/><path d="M56 70C38 56 21 33 14 17M47 70C28 63 14 56 6 54M48 75C32 83 25 87 20 88" fill="none" opacity=".65"/><path d="M53 65C41 39 39 19 46 5C57 17 60 39 61 61Z" opacity=".75"/></g> <g class="wing right" fill="url(#visitorRagged)" stroke="#858093" stroke-width=".9"><path d="M82 66C99 43 112 37 130 42C126 56 115 63 106 68C123 65 135 72 132 82C118 89 103 82 92 77C108 91 108 103 98 107C85 102 80 88 78 77Z"/><path d="M87 69C104 57 118 47 128 44M93 75C111 75 123 78 131 82M88 80C98 92 101 101 98 106" fill="none" opacity=".7"/></g> <g id="acc-halo-pulse" class="accessory-group acc-halo"><ellipse cx="71" cy="31" rx="24" ry="7.2" fill="url(#accHaloSoftGlow)"/><ellipse class="pulse-ring" cx="71" cy="31" rx="18" ry="4.8" fill="none" stroke="currentColor" stroke-width="1.35"/><ellipse cx="71" cy="31" rx="12.5" ry="3.1" fill="none" stroke="#f4e6fb" stroke-width=".7" opacity=".55"/><circle cx="53" cy="31" r="1.1" fill="#f4e6fb" opacity=".85"/><circle cx="89" cy="31" r="1.1" fill="#f4e6fb" opacity=".85"/></g>\n<g id="acc-halo-broken" class="accessory-group acc-halo"><ellipse cx="71" cy="32" rx="22" ry="6.4" fill="url(#accHaloSoftGlow)" opacity=".75"/><path d="M54 32 A17 4.7 0 1 1 83 28.4" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round"/><path d="M55.5 33.4 A15.5 4.2 0 0 0 79 35.6" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" opacity=".82"/><g class="shard-bit"><path d="M85.5 27.2L89.2 28.8L87.6 31.1Z" fill="currentColor" opacity=".9"/><circle cx="91.5" cy="26.5" r=".9" fill="#f4e6fb" opacity=".8"/></g></g>\n<g id="acc-halo-shards" class="accessory-group acc-halo"><ellipse cx="71" cy="31" rx="23" ry="6.5" fill="url(#accHaloSoftGlow)" opacity=".65"/><polygon class="orbit-1" points="54,32 58,29.5 59.5,32.5 55.5,34" fill="currentColor" opacity=".88"/><polygon class="orbit-2" points="65,27 71,25.5 76,27.2 70.5,28.8" fill="#f4e6fb" opacity=".92"/><polygon class="orbit-3" points="82,29.5 87.5,31.5 85.5,34 81,32.2" fill="currentColor" opacity=".86"/><polygon class="orbit-1" points="61,35.2 66.5,36.2 65.5,37.8 60.5,36.6" fill="currentColor" opacity=".72"/><polygon class="orbit-2" points="75,36 80.5,34.8 79.5,36.8 74.5,37.5" fill="currentColor" opacity=".75"/></g>\n<g id="acc-halo-horizon" class="accessory-group acc-halo"><ellipse cx="71" cy="33" rx="25" ry="5" fill="url(#accHaloSoftGlow)" opacity=".7"/><path d="M48 33 Q71 29.5 94 33" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"/><path d="M55 34.8 Q71 32.8 87 34.8" fill="none" stroke="#f4e6fb" stroke-width=".65" stroke-linecap="round" opacity=".55"/><path d="M71 26.5L72 30.2L75.7 31.2L72 32.2L71 35.9L70 32.2L66.3 31.2L70 30.2Z" fill="#f7ecfc" opacity=".95"/></g>\n<g id="acc-flower-bud" class="accessory-group acc-flower" transform="translate(96 53)"><g class="acc-motion"><path d="M-2 5Q1 1 3 -3" fill="none" stroke="#7d8f7e" stroke-width="1.1" stroke-linecap="round"/><path d="M0 3Q-4 1 -5 -2Q-1 -2 0 3Z" fill="#6f8273"/><path d="M1 2Q5 0 6 -3Q2 -3 1 2Z" fill="#829685"/><path d="M0 1C-3 -3 -2 -8 2 -10C5 -7 5 -2 1 1Z" fill="currentColor" stroke="#7c566d" stroke-width=".75"/><path d="M1 0C3 -3 3 -7 1 -9" fill="none" stroke="#f2d8e4" stroke-width=".65" opacity=".75"/></g></g>\n<g id="acc-flower-bell" class="accessory-group acc-flower" transform="translate(47 53)"><g class="acc-motion"><path d="M3 -5Q-2 -5 -3 1" fill="none" stroke="#7d8f7e" stroke-width="1" stroke-linecap="round"/><path d="M-3 0C-7 3 -8 8 -9 10Q-5 9 -3 11Q-1 9 3 10C2 8 1 3 -3 0Z" fill="#c7b2df" stroke="#6f5c87" stroke-width=".75"/><circle cx="-3" cy="10.5" r="1.1" fill="#ead69c"/></g></g>\n<g id="acc-flower-petal" class="accessory-group acc-flower" transform="translate(96 56)"><g class="acc-motion"><g fill="currentColor" stroke="#7c566d" stroke-width=".7"><ellipse cx="0" cy="-3.8" rx="2.1" ry="3.4"/><ellipse cx="-3.6" cy=".4" rx="3.4" ry="2.1"/><ellipse cx="0" cy="4" rx="2.1" ry="3.2"/></g><circle cx="0" cy=".2" r="1.5" fill="#ebd69b"/><ellipse class="loose-petal" cx="6.2" cy="4.8" rx="2.8" ry="1.7" transform="rotate(24 6.2 4.8)" fill="#e4b8cc" stroke="#7c566d" stroke-width=".6"/></g></g>\n<g id="acc-flower-dusk" class="accessory-group acc-flower" transform="translate(45 57)"><g class="acc-motion"><circle cx="0" cy="0" r="7.5" fill="#d9a7be" opacity=".18"/><g fill="#9e7ca6" stroke="#5d4669" stroke-width=".75"><path d="M0 0C-2.8 -3 -2.2 -7.5 0 -7.5C2.2 -7 2.8 -3 0 0Z"/><path d="M0 0C3 -2.8 7.5 -2.2 7.5 0C7 2.2 3 2.8 0 0Z"/><path d="M0 0C2.8 3 2.2 7.5 0 7.5C-2.2 7 -2.8 3 0 0Z"/><path d="M0 0C-3 2.8 -7.5 2.2 -7.5 0C-7 -2.2 -3 -2.8 0 0Z"/></g><circle r="1.8" fill="#f3e5bc"/></g></g>\n<g id="acc-dream-frame" class="accessory-group acc-dream" transform="translate(106 44)"><g class="acc-motion"><rect x="-10" y="-8" width="20" height="16" rx="1.8" fill="#171d30" fill-opacity=".35" stroke="currentColor" stroke-width="1"/><path d="M-10 -4V-8H-6M6 -8H10V-4M10 4V8H6M-6 8H-10V4" fill="none" stroke="#eef2ff" stroke-width="1.2"/><circle r="1.2" fill="#e6d3f5" opacity=".85"/></g></g>\n<g id="acc-paper-boat" class="accessory-group acc-dream" transform="translate(34 47)"><g class="acc-motion"><path d="M-11 2H11L6.5 7.5H-6.5Z" fill="url(#accPaperGrad)" stroke="#69627a" stroke-width=".75" stroke-linejoin="round"/><path d="M-7 2L0 -6.5L7 2Z" fill="#ede6f0" stroke="#69627a" stroke-width=".75" stroke-linejoin="round"/><path d="M0 -6.5V2" stroke="#857b96" stroke-width=".7"/></g></g>\n<g id="acc-dream-arrow" class="accessory-group acc-dream" transform="translate(108 80) rotate(-18)"><g class="acc-motion"><line x1="-11" y1="0" x2="9" y2="0" stroke="currentColor" stroke-width="1.15" stroke-linecap="round"/><path d="M4.5 -3.5L10 0L4.5 3.5" fill="none" stroke="#f0e4f7" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-11 -2.5L-8 0L-11 2.5M-8.5 -2.5L-5.5 0L-8.5 2.5" fill="none" stroke="currentColor" stroke-width=".9" stroke-linecap="round"/></g></g>\n<g id="acc-dream-key" class="accessory-group acc-dream" transform="translate(34 83)"><g class="acc-motion"><line x1="0" y1="-10" x2="0" y2="-4.5" stroke="#998ea8" stroke-width=".8" stroke-dasharray="1.5 1.5"/><circle cx="0" cy="-1.5" r="3.4" fill="none" stroke="url(#accKeyMetal)" stroke-width="1.4"/><line x1="0" y1="2" x2="0" y2="12.5" stroke="url(#accKeyMetal)" stroke-width="1.4" stroke-linecap="round"/><path d="M0 8.5H3.5M0 11.5H2.8" stroke="url(#accKeyMetal)" stroke-width="1.3" stroke-linecap="round"/></g></g> <g class="tendril"><path d="M61 83C49 102 54 116 42 129M83 84C97 102 91 117 104 128" fill="none" stroke="#4d495d" stroke-width="2"/><circle cx="41" cy="131" r="2" fill="#9b8291"/><circle cx="105" cy="130" r="2" fill="#9b8291"/></g> <g class="visitor-mantle"><path d="M63 77L54 121Q71 117 89 122L80 77Z" fill="url(#visitorMantleFold)"/><path d="M62 76C52 88 37 103 21 108C26 117 33 121 41 118C47 124 58 128 67 126C65 110 66 92 69 78Z" fill="url(#visitorMantleGrad)" stroke="#7c7085" stroke-width="1" stroke-linejoin="round"/><path d="M81 76C91 88 106 104 121 109C116 118 109 122 101 119C95 125 85 129 76 127C78 111 77 92 74 78Z" fill="url(#visitorMantleGrad)" stroke="#7c7085" stroke-width="1" stroke-linejoin="round"/><path d="M64 78C56 93 46 108 38 118M67 79C61 96 56 112 52 124M79 78C87 93 97 109 104 119M76 79C82 96 87 113 90 125" fill="none" stroke="#897b92" stroke-width=".85" stroke-linecap="round" opacity=".65"/></g> <circle cx="71" cy="69" r="34" fill="#a66d88" opacity=".13" filter="url(#visitorGlow)"/> <path d="M49 66C59 51 83 48 94 66C84 83 59 86 49 66Z" fill="url(#visitorBodyFade)" stroke="#56495b" stroke-width="1.2"/> <g class="visitor-blush"><path class="visitor-blush-lines" d="M42 79l-2 5M47 78l-2 7M53 79l-2 5M87 79l-2 5M93 78l-2 7M99 79l-2 5" fill="none" stroke="#efb0c2" stroke-width="1.8" stroke-linecap="round" opacity=".96"/></g> <g class="visitor-eye"><g class="visitor-eye-look"><ellipse cx="72" cy="67" rx="14" ry="15" fill="url(#visitorIris)"/><ellipse cx="74" cy="67" rx="4.3" ry="12" fill="#080911"/><circle cx="78" cy="60" r="2.2" fill="#f0dce3" opacity=".7"/></g></g> <path d="M62 43Q73 37 85 43" fill="none" stroke="#c2a7b7" stroke-opacity=".25"/><path d="M38 106l-7 8 11-2M103 111l8 6-2-10" fill="none" stroke="#746c81" stroke-width="1.2"/> </g><g class="scene-prop prop-book" transform="translate(78 96)"><g class="prop-motion"><path d="M0 0Q11 -5 22 2V20Q11 13 0 19Z" fill="#9b7890" stroke="#d1b5c5" stroke-width="1"/><path d="M22 2Q33 -5 44 0V19Q33 13 22 20Z" fill="#51445e" stroke="#c1a8bd" stroke-width="1"/><path d="M5 5L17 4M5 9L17 8M27 5L39 4M27 9L39 8" stroke="#e6d9df" stroke-width=".8" opacity=".7"/></g></g><g class="scene-prop prop-cassette" transform="translate(48 124)"><g class="prop-motion"><rect width="42" height="25" rx="4" fill="#292a3b" stroke="#b29aaf" stroke-width="1.2"/><rect x="5" y="5" width="32" height="14" rx="2" fill="#151827" stroke="#76677e"/><circle cx="13" cy="12" r="4" fill="none" stroke="#c2a5b8"/><circle cx="29" cy="12" r="4" fill="none" stroke="#c2a5b8"/><path d="M17 12H25" stroke="#c2a5b8"/><path d="M10 22H32" stroke="#8c778d"/></g></g><g class="scene-prop prop-magnifier" transform="translate(27 125)"><g class="prop-motion"><circle cx="0" cy="0" r="9" fill="#a9c0ca" fill-opacity=".12" stroke="#c6b4c4" stroke-width="2"/><path d="M6 7L15 17" stroke="#c6b4c4" stroke-width="3" stroke-linecap="round"/><circle cx="-2" cy="-2" r="2" fill="#e8dce5" opacity=".5"/></g></g><g class="scene-prop prop-code" transform="translate(89 119)"><rect x="0" y="0" width="43" height="29" rx="3" fill="#111827" stroke="#9c8ba7" stroke-width="1.1"/><path d="M5 7H13M5 12H25M5 17H18M22 7H37M28 17H38" stroke="#a9a0bd" stroke-width="1.2" stroke-linecap="round" opacity=".78"/><path class="code-scan" d="M4 22H39" stroke="#c6a9d2" stroke-width="1.4" opacity=".9"/><path d="M4 3H39" stroke="#756a83" stroke-width=".8"/></g><g class="scene-prop prop-jar" transform="translate(106 128)"><path d="M-7 -13H7V-9L10 -5V15Q10 19 6 19H-6Q-10 19 -10 15V-5L-7 -9Z" fill="#a8c3d0" fill-opacity=".12" stroke="#b9a9c4" stroke-width="1.5"/><path d="M-7 -13H7M-8 -7H8" stroke="#c9b8ce" stroke-width="1.4" stroke-linecap="round"/><path d="M-7 7Q0 4 7 7V15H-7Z" fill="#9bb8c7" fill-opacity=".13"/><g class="mote-spark"><circle cy="-2" r="4.2" fill="#e5d6a8" opacity=".92"/><circle cy="-2" r="8" fill="#d8c7a2" opacity=".2"/><path d="M0 -12V-8M-10 -2H-6M7 -2H11" stroke="#f0dfbd" stroke-width="1" stroke-linecap="round"/></g></g></svg></button>';
;
  document.body.appendChild(root);

  // Small, independent timing shifts keep the wing rhythm from feeling mechanical.
  (() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;
    root.style.setProperty("--visitor-wing-left-delay", "-" + (Math.random() * 3.4).toFixed(2) + "s");
    root.style.setProperty("--visitor-wing-right-delay", "-" + (Math.random() * 3.7).toFixed(2) + "s");
    const varyWingRhythm = () => {
      root.style.setProperty("--visitor-wing-left-duration", (3.2 + Math.random() * 0.55).toFixed(2) + "s");
      root.style.setProperty("--visitor-wing-right-duration", (3.45 + Math.random() * 0.6).toFixed(2) + "s");
      window.setTimeout(varyWingRhythm, 9500 + Math.random() * 8500);
    };
    varyWingRhythm();
  })();

  // RETOYES_LIVING_IDLE_V1 — rare, small gestures between the larger scene changes.
  (() => {
    const motionStyle = document.createElement("style");
    motionStyle.textContent = `
      #retoyesVisitor.is-curious .visitor-body-group{animation:strangerCurious 1.55s ease-in-out both!important}
      #retoyesVisitor.is-curious .visitor-mantle{animation:strangerMantle 1.55s ease-in-out both!important}
      #retoyesVisitor.is-listening .wing.left{animation:strangerWingLeft 1.35s ease-in-out both!important}
      #retoyesVisitor.is-listening .wing.right{animation:strangerWingRight 1.35s ease-in-out both!important}
      #retoyesVisitor.is-settling .visitor-body-group{animation:strangerSettle 1.7s ease-in-out both!important}
      #retoyesVisitor.is-noticed .wing.right{animation:strangerNoticed 1.1s ease-out both!important}
      @keyframes strangerCurious{0%,100%{transform:translateY(0) rotate(0)}22%{transform:translateY(-1px) rotate(-2deg)}48%{transform:translateY(-2px) rotate(1.2deg)}72%{transform:translateY(0) rotate(.4deg)}}
      @keyframes strangerMantle{0%,100%{transform:rotate(0) scaleX(1)}38%{transform:rotate(-2.8deg) scaleX(1.025)}72%{transform:rotate(1.6deg) scaleX(.99)}}
      @keyframes strangerWingLeft{0%,100%{transform:rotate(0)}35%{transform:rotate(-10deg)}68%{transform:rotate(3deg)}}
      @keyframes strangerWingRight{0%,100%{transform:rotate(0)}35%{transform:rotate(8deg)}68%{transform:rotate(-2deg)}}
      @keyframes strangerSettle{0%,100%{transform:translateY(0) scale(1)}35%{transform:translateY(2px) scale(.985, .99)}72%{transform:translateY(-1px) scale(1.006,1.01)}}
      @keyframes strangerNoticed{0%,100%{transform:rotate(0)}30%{transform:rotate(9deg)}65%{transform:rotate(-3deg)}}
      @media(prefers-reduced-motion:reduce){#retoyesVisitor.is-curious .visitor-body-group,#retoyesVisitor.is-curious .visitor-mantle,#retoyesVisitor.is-listening .wing,#retoyesVisitor.is-settling .visitor-body-group,#retoyesVisitor.is-noticed .wing{animation:none!important}}
    `;
    document.head.appendChild(motionStyle);
    const gestures = ["is-curious","is-listening","is-settling"];
    let gestureTimer = 0, releaseTimer = 0, noticeTimer = 0;
    function scheduleGesture(){
      window.clearTimeout(gestureTimer);
      gestureTimer=window.setTimeout(()=>{
        if(document.hidden){scheduleGesture();return;}
        const gesture=gestures[Math.floor(Math.random()*gestures.length)];
        root.classList.remove(...gestures);
        root.classList.add(gesture);
        window.clearTimeout(releaseTimer);
        releaseTimer=window.setTimeout(()=>{
          root.classList.remove(gesture);
          scheduleGesture();
        },1150+Math.random()*850);
      },7200+Math.random()*9800);
    }
    root.addEventListener("pointerenter",()=>{
      root.classList.add("is-noticed");
      window.clearTimeout(noticeTimer);
      noticeTimer=window.setTimeout(()=>root.classList.remove("is-noticed"),1150);
    });
    root.addEventListener("pointerleave",()=>{
      window.clearTimeout(noticeTimer);
      noticeTimer=window.setTimeout(()=>root.classList.remove("is-noticed"),500);
    });
    document.addEventListener("visibilitychange",()=>{if(!document.hidden)scheduleGesture();});
    scheduleGesture();
  })();


  // RETOYES_EYE_MIND_V1 — subtle, autonomous gaze controller.
  // It controls the existing eye only; character movement and scene logic stay untouched.
  (() => {
    const eye = root.querySelector(".visitor-eye");
    const look = root.querySelector(".visitor-eye-look");
    if (!eye || !look) return;

    const eyeStyle = document.createElement("style");
    eyeStyle.textContent = [
      "#retoyesVisitor.eye-controller-active .visitor-eye-look{animation:none!important}",
      "#retoyesVisitor.eye-controller-active .visitor-eye{animation:none!important}"
    ].join("");
    document.head.appendChild(eyeStyle);
    root.classList.add("eye-controller-active");

    // Clip the moving iris to the eye opening so it can never slide outside the eyelids.
    const svg = eye.ownerSVGElement;
    const ns = "http://www.w3.org/2000/svg";
    const defs = svg && svg.querySelector("defs");
    if (!svg || !defs) return;
    const shellClip = document.createElementNS(ns, "clipPath");
    shellClip.setAttribute("id", "retoyesEyeShellClip");
    shellClip.setAttribute("clipPathUnits", "userSpaceOnUse");
    const shellShape = document.createElementNS(ns, "path");
    shellShape.setAttribute("d", "M49 66C59 51 83 48 94 66C84 83 59 86 49 66Z");
    shellClip.appendChild(shellShape);
    defs.appendChild(shellClip);
    eye.setAttribute("clip-path", "url(#retoyesEyeShellClip)");

    const apertureClip = document.createElementNS(ns, "clipPath");
    apertureClip.setAttribute("id", "retoyesEyeApertureClip");
    apertureClip.setAttribute("clipPathUnits", "userSpaceOnUse");
    const aperture = document.createElementNS(ns, "rect");
    aperture.setAttribute("x", "49");
    aperture.setAttribute("y", "51");
    aperture.setAttribute("width", "46");
    aperture.setAttribute("height", "32");
    apertureClip.appendChild(aperture);
    defs.appendChild(apertureClip);
    look.setAttribute("clip-path", "url(#retoyesEyeApertureClip)");

    const upperLid = document.createElementNS(ns, "path");
    const lowerLid = document.createElementNS(ns, "path");
    [upperLid, lowerLid].forEach(lid => {
      lid.setAttribute("fill", "none");
      lid.setAttribute("stroke", "#56495b");
      lid.setAttribute("stroke-width", "1.8");
      lid.setAttribute("stroke-linecap", "round");
      lid.setAttribute("opacity", "0");
      eye.appendChild(lid);
    });

    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = {
      pointerX: -10000, pointerY: -10000, pointerAt: 0,
      rect: null, rectAt: 0,
      x: 0, y: 0, targetX: 0, targetY: 0, glanceX: 0, glanceY: 0,
      driftX: 0, driftY: 0, targetDriftX: 0, targetDriftY: 0,
      blink: 1, blinkAt: 0, blinkStart: 0, blinkDuration: 145,
      nextGlance: performance.now() + 1100 + Math.random() * 1900,
      glanceUntil: 0, lastFrame: 0
    };

    const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
    const randomGlance = (now) => {
      state.glanceX = (Math.random() - 0.5) * 2.2;
      state.glanceY = (Math.random() - 0.5) * 1.8;
      state.glanceUntil = now + 550 + Math.random() * 950;
      state.nextGlance = now + 2200 + Math.random() * 3900;
    };
    const scheduleBlink = (now) => {
      state.blinkAt = now + 3600 + Math.random() * 5200;
    };
    scheduleBlink(performance.now());

    window.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") return;
      state.pointerX = event.clientX;
      state.pointerY = event.clientY;
      state.pointerAt = performance.now();
    }, { passive: true });

    const refreshEyeRect = (now) => {
      if (!state.rect || now - state.rectAt > 260) {
        state.rect = eye.getBoundingClientRect();
        state.rectAt = now;
      }
    };
    window.addEventListener("resize", () => { state.rect = null; }, { passive: true });
    window.addEventListener("scroll", () => { state.rect = null; }, { passive: true, capture: true });

    const animate = (now) => {
      if (document.hidden) {
        state.lastFrame = now;
        requestAnimationFrame(animate);
        return;
      }
      if (reducedMotion) {
        look.setAttribute("transform", "translate(0 0)");
        eye.setAttribute("transform", "translate(0 0)");
        return;
      }

      refreshEyeRect(now);
      const rect = state.rect;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = state.pointerX - cx;
      const dy = state.pointerY - cy;
      const distance = Math.hypot(dx, dy);
      const pointerIsNear = now - state.pointerAt < 4200 && distance < 230;
      const sceneFocus = {
        reading: [1.75, 2.1],         // looks toward the book held close against the mantle
        listening: [-0.8, 2.5],       // glances down toward the cassette
        inspecting: [-2.6, 2.4],     // looks down-left toward the magnifier at the lower edge
        decoding: [2.4, 2.5],          // studies the code panel at the lower edge
        collecting: [2.5, 2.5],        // watches the jar at the lower edge
        observing: [0.15, -0.65],
        wandering: [-0.35, 0.65],
        floating: [0, 0],
        resting: [-0.35, 1.5],
        sleeping: [0, 2.1],
        door: [0, 0.35]
      }[root.dataset.scene] || [0, 0];

      if (pointerIsNear) {
        // Nearby cursor briefly wins over whatever the Stranger is doing.
        const influence = clamp(1 - distance / 280, 0.18, 0.82);
        state.targetX = clamp((dx / Math.max(1, rect.width)) * 5.2, -2.7, 2.7) * influence;
        state.targetY = clamp((dy / Math.max(1, rect.height)) * 4.8, -2.3, 2.3) * influence;
        state.glanceX = 0;
        state.glanceY = 0;
        state.glanceUntil = now + 700;
      } else {
        if (now >= state.nextGlance && now >= state.glanceUntil) randomGlance(now);
        if (now >= state.glanceUntil) {
          state.glanceX *= 0.88;
          state.glanceY *= 0.88;
        }
        // Return attention to the current activity after a brief, independent glance.
        state.targetX = sceneFocus[0] + state.glanceX;
        state.targetY = sceneFocus[1] + state.glanceY;
      }

      const smoothing = 1 - Math.exp(-Math.min(48, now - (state.lastFrame || now)) / 175);
      state.x += (state.targetX - state.x) * smoothing;
      state.y += (state.targetY - state.y) * smoothing;
      state.driftX += (state.targetDriftX - state.driftX) * smoothing * 0.35;
      state.driftY += (state.targetDriftY - state.driftY) * smoothing * 0.35;

      if (now >= state.nextGlance - 500 && Math.random() < 0.006) {
        state.targetDriftX = (Math.random() - 0.5) * 0.55;
        state.targetDriftY = (Math.random() - 0.5) * 0.45;
      }

      if (now >= state.blinkAt && !state.blinkStart) {
        state.blinkStart = now;
        state.blinkDuration = 130 + Math.random() * 55;
      }
      if (state.blinkStart) {
        const progress = (now - state.blinkStart) / state.blinkDuration;
        // The iris is clipped by a narrowing eyelid aperture, not squashed.
        state.blink = progress < 0.5
          ? 1 - progress * 2
          : (progress - 0.5) * 2;
        if (progress >= 1) {
          state.blink = 1;
          state.blinkStart = 0;
          scheduleBlink(now);
          if (Math.random() < 0.16) state.blinkAt = now + 180;
        }
      }

      const apertureHeight = Math.max(0.8, 32 * state.blink);
      aperture.setAttribute("y", (67 - apertureHeight / 2).toFixed(2));
      aperture.setAttribute("height", apertureHeight.toFixed(2));
      const lidOpacity = (1 - state.blink) * 0.9;
      upperLid.setAttribute("d", "M50 66 Q72 " + (66 - 15 * state.blink).toFixed(2) + " 93 66");
      lowerLid.setAttribute("d", "M50 66 Q72 " + (66 + 15 * state.blink).toFixed(2) + " 93 66");
      upperLid.setAttribute("opacity", lidOpacity.toFixed(2));
      lowerLid.setAttribute("opacity", lidOpacity.toFixed(2));
      look.setAttribute("transform", "translate(" + state.x.toFixed(2) + " " + state.y.toFixed(2) + ")");
      eye.setAttribute("transform", "translate(" + state.driftX.toFixed(2) + " " + state.driftY.toFixed(2) + ")");
      state.lastFrame = now;
      requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  })();


  // Small handwritten notes left behind when the Stranger leaves a room.
  (() => {
    const pageName = location.pathname.split("/").pop().toLowerCase() || "index.html";
    const noteKey = "retoyes_visitor_notes_v1";
    const notes = {
      "index.html": [
        ["Свет под дверью сегодня был тише. Странно.", "Світло під дверима сьогодні було тихішим. Дивно.", "The light beneath the door was quieter today. Strange."],
        ["Кажется, здесь кто-то недавно стоял. Не я.", "Здається, тут хтось нещодавно стояв. Не я.", "It feels like someone stood here recently. Not me."],
        ["Я опять забыл, зачем пришёл.", "Я знову забув, навіщо прийшов.", "I forgot why I came here again."]
      ],
      "music.html": [
        ["Мелодия закончилась, а тишина ещё нет.", "Мелодія закінчилася, а тиша — ще ні.", "The melody ended. The silence hasn't."],
        ["У этой записи будто есть обратная сторона.", "У цього запису ніби є зворотний бік.", "This recording seems to have a side B."],
        ["Я слушал. Кажется, музыка тоже.", "Я слухав. Здається, музика теж.", "I was listening. I think the music was too."]
      ],
      "works.html": [
        ["Не всё незавершённое хочет быть законченным.", "Не все незавершене хоче бути завершеним.", "Not everything unfinished wants to be finished."],
        ["На полях осталось место для чего-то.", "На полях залишилося місце для чогось.", "There is still room for something in the margins."],
        ["Я не понял, что это. Поэтому оставил.", "Я не зрозумів, що це. Тому й залишив.", "I couldn't understand it. So I left it."]
      ],
      "memories.html": [
        ["Некоторые воспоминания пахнут дождём.", "Деякі спогади пахнуть дощем.", "Some memories smell like rain."],
        ["Здесь время лежит не по порядку.", "Тут час лежить не за порядком.", "Time is scattered out of order here."],
        ["Мне показалось, что я уже видел это место.", "Мені здалося, що я вже бачив це місце.", "I thought I had seen this place before."]
      ],
      "friends.html": [
        ["Иногда достаточно знать, что кто-то был рядом.", "Іноді достатньо знати, що хтось був поруч.", "Sometimes it is enough to know someone was nearby."],
        ["Нити тянутся дальше, чем кажется.", "Нитки тягнуться далі, ніж здається.", "Threads reach farther than they seem to."],
        ["Я не стал спрашивать. Они выглядели занятыми.", "Я не став питати. Вони мали заклопотаний вигляд.", "I didn't ask. They seemed busy."]
      ],
      "guestbook.html": [
        ["Чужой почерк иногда кажется знакомым.", "Чужий почерк іноді здається знайомим.", "Someone else's handwriting can feel familiar."],
        ["Здесь остаются слова. Даже когда люди уходят.", "Тут залишаються слова. Навіть коли люди йдуть.", "Words stay here, even after people leave."],
        ["Я хотел что-то написать. Уже забыл что.", "Я хотів щось написати. Уже забув що.", "I wanted to write something. I've forgotten what."]
      ]
    };
    if (!document.getElementById("retoyes-note-code-style")) {
      const style = document.createElement("style");
      style.id = "retoyes-note-code-style";
      style.textContent = "@keyframes retoyes-note-code{0%{opacity:0;transform:translateY(5px);clip-path:inset(0 100% 0 0)}35%{opacity:.9;clip-path:inset(0 0 0 0)}100%{opacity:0;transform:translateY(-13px);clip-path:inset(0 0 100% 0)}}";
      document.head.appendChild(style);
    }
    const languageIndex = () => document.documentElement.lang === "uk" ? 1 : document.documentElement.lang === "en" ? 2 : 0;
    const readNotes = () => { try { return JSON.parse(localStorage.getItem(noteKey) || "{}"); } catch (error) { return {}; } };
    const drawNote = (entry, animate = false) => {
      if (!entry || document.getElementById("retoyesVisitorNote")) return;
      const paper = document.createElement("aside");
      paper.id = "retoyesVisitorNote";
      paper.setAttribute("aria-label", "A handwritten note");
      paper.setAttribute("role", "button");
      paper.setAttribute("tabindex", "0");
      paper.setAttribute("title", "Tap or hover to let the note dissolve");
      paper.style.cssText = "position:fixed;z-index:24;left:"+Math.max(4,Math.min(82,entry.x ?? 68))+"%;top:"+Math.max(8,Math.min(78,entry.y ?? 28))+"%;width:clamp(126px,15vw,174px);min-height:76px;padding:15px 13px 12px;background:linear-gradient(138deg,#e6ddc7 0%,#d5cbb5 72%,#c9bea8 100%);color:#393342;box-shadow:2px 5px 13px rgba(0,0,0,.34),inset 0 0 17px rgba(94,75,66,.12);border:1px solid rgba(83,70,65,.28);transform:rotate(-2.4deg);font:13px/1.45 'Segoe Print','Comic Sans MS',cursive;opacity:0;transition:opacity .7s ease;pointer-events:auto;overflow-wrap:anywhere";
      paper.innerHTML = '<span aria-hidden="true" style="position:absolute;left:50%;top:-5px;width:35px;height:9px;transform:translateX(-50%) rotate(-3deg);background:rgba(157,139,119,.42);box-shadow:0 1px 2px rgba(0,0,0,.12)"></span><span class="retoyes-note-text"></span>';
      document.body.appendChild(paper);
      let dissolveTimer = null;
      let dissolved = false;
      const startDissolve = () => {
        if (dissolved || dissolveTimer) return;
        dissolveTimer = window.setTimeout(() => {
          if (dissolved || !paper.isConnected) return;
          dissolved = true;
          const remainingNotes = readNotes();
          delete remainingNotes[pageName];
          try { localStorage.setItem(noteKey, JSON.stringify(remainingNotes)); } catch (error) {}
          window.RETOYES_VISITOR_LIFE?.remember("note:"+pageName);
          paper.style.pointerEvents = "none";
          paper.style.transition = "opacity 1.25s ease,transform 1.25s ease,filter 1.25s ease";
          paper.style.opacity = "0";
          paper.style.transform = "translateY(-12px) rotate(-5deg) scale(.94)";
          paper.style.filter = "blur(3px)";
          const code = document.createElement("span");
          code.setAttribute("aria-hidden", "true");
          code.textContent = Array.from({length: 34}, () => "01<>/[]{}*"[Math.floor(Math.random() * 9)]).join(" ");
          code.style.cssText = "position:absolute;inset:5px;overflow:hidden;color:#5b667b;font:10px/1.7 monospace;letter-spacing:2px;opacity:.85;pointer-events:none;animation:retoyes-note-code 1.25s ease forwards";
          paper.appendChild(code);
          window.setTimeout(() => paper.remove(), 1350);
        }, 3500);
      };
      paper.addEventListener("pointerenter", startDissolve);
      // Touch and click users can activate the note without relying on hover.
      paper.addEventListener("click", startDissolve);
      paper.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          startDissolve();
        }
      });
      paper.addEventListener("pointerleave", () => {
        if (!dissolved && dissolveTimer) {
          window.clearTimeout(dissolveTimer);
          dissolveTimer = null;
        }
      });
      const target = paper.querySelector(".retoyes-note-text");
      const full = entry.text || "";
      if (!animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        target.textContent = full;
        requestAnimationFrame(() => { paper.style.opacity = ".94"; });
        return;
      }
      paper.style.opacity = ".94";
      let index = 0;
      const writeNext = () => {
        target.textContent = full.slice(0, index++);
        if (index <= full.length) window.setTimeout(writeNext, 38 + Math.random() * 42);
      };
      writeNext();
    };
    const saved = readNotes()[pageName];
    if (saved) drawNote(saved, false);
    window.addEventListener("retoyes:visitor-life-change", event => {
      if (!event.detail || event.detail.here || !notes[pageName] || readNotes()[pageName]) return;
      // Notes are occasional and independent from room traces.
      if (Math.random() > 0.14) return;
      const choices = notes[pageName];
      const text = choices[Math.floor(Math.random() * choices.length)][languageIndex()];
      const entry = {
        text,
        x: 12 + Math.random() * 72,
        y: 16 + Math.random() * 58,
        at: Date.now()
      };
      const all = readNotes();
      all[pageName] = entry;
      try { localStorage.setItem(noteKey, JSON.stringify(all)); } catch (error) {}
      window.setTimeout(() => drawNote(entry, true), 420);
    });
  })();
  root.insertAdjacentHTML("beforeend", '<div id="retoyesVisitor__feathers" aria-hidden="true"></div>');
  const toggle=root.querySelector("#retoyesVisitor__toggle"), bubble=root.querySelector("#retoyesVisitor__bubble"), name=root.querySelector("#retoyesVisitor__name"), line=root.querySelector("#retoyesVisitor__line"), choices=root.querySelector("#retoyesVisitor__choices");
  const featherLayer=root.querySelector("#retoyesVisitor__feathers");
  let featherTimer=null;
  function scheduleFallingFeather(){
    window.clearTimeout(featherTimer);
    featherTimer=window.setTimeout(()=>{
      if(!document.hidden&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&!root.classList.contains("is-hidden")){
        const feather=document.createElement("span");
        feather.className="falling-feather";
        feather.style.left=(Math.random()<.5?"12%":"82%");
        feather.style.animationDuration=(3.2+Math.random()*1.4)+"s";
        feather.style.animationDelay=(Math.random()*.35)+"s";
        featherLayer.appendChild(feather);
        feather.addEventListener("animationend",()=>feather.remove(),{once:true});
      }
      scheduleFallingFeather();
    },75000+Math.random()*75000);
  }
  scheduleFallingFeather();

  const memory = window.RETOYES_VISITOR_MEMORY;
  const life = window.RETOYES_VISITOR_LIFE;
  const dialogueLibrary = window.RETOYES_VISITOR_DIALOGUES || {};
  const secretDialogueIds = {
    "home-rhombus": "secret-home-rhombus",
    "second-floor": "secret-second-floor"
  };
  let greeted=Boolean(memory && memory.hasMet()), idleIndex=0, activeDialogue=null, interactionCount=0, lastInteractionAt=0;
  let selfTalkTimer=null,lastVisitorInteraction=Date.now(),selfTalkVisibleTimer=null;
  let currentContext="home";
  const lang=()=>lines[document.documentElement.lang]?document.documentElement.lang:"ru";
  const roomTrace = life && life.getTrace();
  if (roomTrace) {
    const traceCopy = {
      feather: ["Здесь лежит одно из его перьев — оставлено удивительно бережно.", "Тут лежить одне з його пір’їн — залишене напрочуд дбайливо.", "One of his feathers rests here, left with surprising care."],
      "music-note": ["Небольшой знак, похожий на часть знакомой мелодии.", "Невеликий знак, схожий на частину знайомої мелодії.", "A small mark, like a fragment of a familiar melody."],
      paper: ["Аккуратно сложенный листок. Бумага выглядит необычно знакомой.", "Охайно складений аркуш. Папір здається незвично знайомим.", "A neatly folded note. The paper feels strangely familiar."],
      flower: ["Засушенный цветок, сохранённый очень бережно.", "Засушена квітка, збережена дуже дбайливо.", "A pressed flower, carefully preserved."],
      thread: ["Тонкая нить с маленьким аккуратным узелком.", "Тонка нитка з маленьким охайним вузликом.", "A thin thread with a small, careful knot."],
      ink: ["Чернильный знак, слишком ровный для случайной кляксы.", "Чорнильний знак, надто рівний для випадкової плями.", "An ink mark, too deliberate to be an accidental blot."]
    };
    const glyphs = { feather: "✧", "music-note": "♫", paper: "▱", flower: "✿", thread: "⌁", ink: "·" };
    const trace = document.createElement("span");
    trace.id = "retoyesVisitorTrace";
    trace.textContent = glyphs[roomTrace.id] || "✧";
    trace.setAttribute("aria-label", (traceCopy[roomTrace.id] || traceCopy.feather)[langIndex()]);
    trace.title = trace.getAttribute("aria-label");
    const tracePosition = [roomTrace.x ?? 50, roomTrace.y ?? 50];
    const traceX = document.documentElement.clientWidth * tracePosition[0] / 100;
    const traceY = window.scrollY + window.innerHeight * tracePosition[1] / 100;
    trace.style.cssText = "position:absolute;left:"+traceX+"px;top:"+traceY+"px;z-index:8;width:24px;height:24px;display:grid;place-items:center;color:rgba(201,184,205,.28);font:18px Georgia,serif;opacity:.72;cursor:pointer;transition:color .8s ease,opacity .8s ease,text-shadow .8s ease;user-select:none";
    trace.setAttribute("role","button");
    trace.setAttribute("tabindex","0");
    trace.addEventListener("pointerenter",()=>{trace.style.color="rgba(220,202,222,.78)";trace.style.opacity="1";trace.style.textShadow="0 0 12px rgba(183,150,196,.32)";});
    trace.addEventListener("pointerleave",()=>{trace.style.color="rgba(201,184,205,.28)";trace.style.opacity=".72";trace.style.textShadow="none";});
    const discoverTrace = () => {
      if(trace.dataset.discovered==="1")return;
      trace.dataset.discovered="1";
      const rect=trace.getBoundingClientRect();
      const pageX=window.scrollX+rect.left+rect.width/2;
      const pageY=window.scrollY+rect.top+rect.height/2;
      const rift=document.createElement("div");
      rift.setAttribute("aria-hidden","true");
      rift.style.cssText="position:absolute;left:"+(pageX-32)+"px;top:"+(pageY+4)+"px;width:64px;height:24px;z-index:7;pointer-events:none;border:1px solid rgba(181,157,207,.82);border-radius:50%;background:radial-gradient(ellipse,rgba(151,116,190,.42),rgba(37,29,56,.18) 52%,transparent 74%);box-shadow:0 0 20px rgba(147,117,185,.5),inset 0 0 14px rgba(181,157,207,.35);transform:scaleX(.08) scaleY(.25);animation:retoyes-trace-rift 2.25s ease-in-out forwards";
      document.body.appendChild(rift);
      if(!document.getElementById("retoyes-trace-rift-style")){
        const style=document.createElement("style");
        style.id="retoyes-trace-rift-style";
        style.textContent="@keyframes retoyes-trace-rift{0%{opacity:0;transform:scaleX(.08) scaleY(.25)}18%{opacity:1;transform:scaleX(1.12) scaleY(1.15)}42%{opacity:.95;transform:scaleX(1) scaleY(.8)}76%{opacity:.8;transform:scaleX(.82) scaleY(.5)}100%{opacity:0;transform:scaleX(.05) scaleY(.12)}}@keyframes retoyes-trace-vanish{0%{opacity:1;transform:translateY(0) scale(1) rotate(0)}45%{opacity:.9;transform:translateY(5px) scale(.55) rotate(18deg)}100%{opacity:0;transform:translateY(12px) scale(.04) rotate(75deg)}}@keyframes retoyes-trace-whisper{0%{opacity:0;transform:translate(-50%,5px);filter:blur(3px)}25%{opacity:.82;transform:translate(-50%,0);filter:blur(0)}75%{opacity:.72}100%{opacity:0;transform:translate(-50%,-8px);filter:blur(2px)}}";
        document.head.appendChild(style);
      }
      const thanks={
        ru:["Тихое «спасибо»…","Я рад, что ты заметил.","О, ты нашёл. Спасибо.","Я сохраню это. Спасибо тебе.","До следующей встречи… спасибо."],
        uk:["Тихе «дякую»…","Я радий, що ти помітив.","О, ти знайшов. Дякую.","Я збережу це. Дякую тобі.","До наступної зустрічі… дякую."],
        en:["A quiet “thank you”…","I’m glad you noticed.","Oh, you found it. Thank you.","I’ll keep this. Thank you.","Until we meet again… thank you."]
      };
      const whisper=document.createElement("span");
      whisper.setAttribute("aria-hidden","true");
      whisper.textContent=thanks[lang()][Math.floor(Math.random()*thanks[lang()].length)];
      whisper.style.cssText="position:absolute;left:"+pageX+"px;top:"+(pageY-22)+"px;z-index:9;pointer-events:none;white-space:nowrap;color:rgba(216,202,226,.78);font:italic 11px Georgia,serif;letter-spacing:.4px;text-shadow:0 0 10px rgba(163,132,190,.45);animation:retoyes-trace-whisper 2.2s ease-out forwards";
      document.body.appendChild(whisper);
      if(life&&typeof life.remember==="function")life.remember("trace:"+roomTrace.id);
      trace.style.pointerEvents="none";
      trace.style.animation="retoyes-trace-vanish .72s cubic-bezier(.3,.7,.2,1) forwards";
      if(life&&typeof life.clearTrace==="function")life.clearTrace();
      window.setTimeout(()=>trace.remove(),760);
      window.setTimeout(()=>{rift.remove();whisper.remove();},2300);
    };
    trace.addEventListener("click",discoverTrace);
    trace.addEventListener("keydown",event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();discoverTrace();}});
    document.body.appendChild(trace);
  }
  function langIndex(){return document.documentElement.lang==="uk"?1:document.documentElement.lang==="en"?2:0;}

  const currentQuestions=t=>currentContext==="door"?t.questions:t.questions.slice(0,3);
  const currentIdle=t=>currentContext==="door"?t.idle:[t.idle[0],t.idle[1],t.idle[3]];
  function askLabel(){return lang()==="en"?"Ask something else":lang()==="uk"?"Запитати ще":"Спросить ещё";}
  function updateBubblePosition(){
    if(!root.classList.contains("is-open"))return;
    const anchor=toggle.getBoundingClientRect();
    const box=bubble.getBoundingClientRect();
    const gap=12, edge=12, vw=document.documentElement.clientWidth, vh=document.documentElement.clientHeight;
    const width=Math.min(box.width,vw-edge*2);
    let left=root.classList.contains("place-left")||root.classList.contains("place-left-low")?anchor.right+gap:anchor.left-width-gap;
    left=Math.max(edge,Math.min(left,vw-width-edge));
    const height=Math.min(box.height,vh-edge*2);
    const above=anchor.top-gap-height;
    const below=anchor.bottom+gap;
    let top=above>=edge?above:(below+height<=vh-edge?below:Math.max(edge,Math.min(above, vh-height-edge)));
    bubble.style.left=Math.round(left)+"px";
    bubble.style.top=Math.round(top)+"px";
    bubble.style.maxHeight=Math.max(120,Math.min(560,vh-edge*2))+"px";
  }
  function refreshBubblePosition(){window.requestAnimationFrame(updateBubblePosition);}
  function showOutfitFollowup(language,outfit){
    const copy={
      ru:{
        choices:["Мне нравится этот образ.","Почему ты выбрал именно его?","А что было до этого?"],
        replies:[
          ["Тогда хорошо. Я иногда сомневаюсь, замечают ли здесь такие мелочи.","Забавно, что ты обратил внимание. Обычно люди смотрят совсем не туда.","Значит, сегодня я угадал."],
          ["Не знаю. Увидел его и почему-то решил, что он должен быть со мной.","Наверное, он просто оказался рядом. Здесь вещи иногда сами находят владельцев.","Мне показалось, что "+outfit.detail+" напоминает о чём-то. О чём — пока не вспомнил."],
          ["Кажется, что-то более простое. Или это было вчера?","Не уверен. Время здесь не очень помогает вести учёт.","Был другой вариант. Но этот почему-то захотелось оставить."]
        ],
        next:["Расскажешь ещё что-нибудь?","Давай о другом."]
      },
      uk:{
        choices:["Мені подобається цей образ.","Чому ти обрав саме його?","А що було до цього?"],
        replies:[
          ["Тоді добре. Я іноді сумніваюся, чи помічає тут хтось такі дрібниці.","Цікаво, що ти звернув увагу. Зазвичай дивляться зовсім не туди.","Отже, сьогодні я вгадав."],
          ["Не знаю. Побачив його й чомусь вирішив, що він має бути зі мною.","Мабуть, він просто опинився поруч. Тут речі іноді самі знаходять власників.","Мені здалося, що "+outfit.detail+" щось нагадує. Що саме — поки не згадав."],
          ["Здається, щось простіше. Чи це було вчора?","Не впевнений. Час тут не дуже допомагає вести рахунок.","Був інший варіант. Але цей чомусь захотілося залишити."]
        ],
        next:["Розкажеш ще щось?","Поговорімо про інше."]
      },
      en:{
        choices:["I like this look.","Why did you choose it?","What did you wear before?"],
        replies:[
          ["Good. I sometimes wonder whether anyone here notices little things.","Funny that you noticed. People usually look somewhere else.","Then I got it right today."],
          ["I don’t know. I saw it and somehow decided it belonged with me.","Perhaps it was simply nearby. Things sometimes find their owners here.","The "+outfit.detail+" reminded me of something. I just can’t remember what."],
          ["Something simpler, I think. Or was that yesterday?","I’m not sure. Time isn’t very helpful with keeping track here.","There was another look. But for some reason I wanted to keep this one."]
        ],
        next:["Tell me something else.","Let’s talk about something else."]
      }
    }[language];
    choices.replaceChildren();
    copy.choices.forEach((label,index)=>{
      const b=document.createElement("button");b.type="button";b.textContent=label;
      b.addEventListener("click",()=>{
        line.textContent=pickOutfitLine(copy.replies[index]);
        choices.replaceChildren();
        const continueButton=document.createElement("button");continueButton.type="button";continueButton.textContent=copy.next[0];
        continueButton.addEventListener("click",()=>{
          line.textContent=language==="ru"?"Иногда мне кажется, что у этого места есть собственная память. Жаль, что она не всегда делится ею со мной.":language==="uk"?"Іноді мені здається, що це місце має власну пам’ять. Шкода, що воно не завжди ділиться нею зі мною.":"Sometimes I think this place has a memory of its own. I wish it would share a little more of it with me.";
          choices.replaceChildren();
          const back=document.createElement("button");back.type="button";back.textContent=askLabel();back.addEventListener("click",()=>showBaseTopics());choices.appendChild(back);
        });
        const other=document.createElement("button");other.type="button";other.textContent=copy.next[1];other.addEventListener("click",()=>showBaseTopics());
        choices.append(continueButton,other);refreshBubblePosition();
      });
      choices.appendChild(b);
    });
    const back=document.createElement("button");back.type="button";back.textContent=askLabel();back.addEventListener("click",()=>showBaseTopics());choices.appendChild(back);
    refreshBubblePosition();
  }

  const continuationDialogue = {
    ru:{
      who:{choices:["Ты помнишь, кем был?","Тебе нравится это имя?","Ты хочешь отсюда уйти?"],replies:[
        ["Иногда. Но воспоминания приходят без начала и заканчиваются раньше, чем я успеваю понять.","Был один голос… кажется, он знал меня лучше, чем я сам.","Помню ощущение, будто однажды очень долго кого-то ждал."],
        ["Оно ничего не требует от меня. Это уже неплохо.","Не уверен. Оно просто осталось, когда остальные слова исчезли.","Может, настоящее имя звучало бы слишком знакомо."],
        ["Иногда. А иногда мне кажется, что я уже вышел, просто не заметил.","Не знаю, что находится снаружи. Здесь хотя бы знакомая тишина.","Если найду дорогу, возможно, сначала просто постою у порога."]
      ]},
      doing:{choices:["Ты часто так занимаешься?","Тебе не одиноко?","Можно к тебе присоединиться?"],replies:[
        ["Когда вспоминаю. А вспоминаю я не всегда вовремя.","Достаточно часто, чтобы это стало привычкой.","Здесь время не очень подходит для расписаний."],
        ["Бывает. Но тишина неплохой собеседник.","Не всегда. Иногда кто-то появляется именно тогда, когда нужно.","Одиночество здесь странное: вокруг никого, но пусто не бывает."],
        ["Можно. Только не обещаю, что мы будем делать что-то понятное.","Конечно. Но если я внезапно исчезну, не принимай на свой счёт.","Можешь. Только смотри под ноги — некоторые места здесь ненадёжны."]
      ]},
      door:{choices:["Ты сам проходил через неё?","Что будет, если открыть её?","Почему ты её опасаешься?"],replies:[
        ["Однажды. Или мне приснилось, что проходил.","Я помню ручку. А вот что было за ней — нет.","Не уверен, что это был именно этот раз."],
        ["Зависит от того, кто спрашивает. И от того, что он оставил позади.","Может быть, другая комната. Может, ответ. Может, ничего.","Двери редко обещают то, что действительно находится за ними."],
        ["Я не боюсь. Просто стараюсь не тревожить то, что умеет ждать.","Она иногда открывается не в ту сторону.","Некоторые двери лучше сначала выслушать."]
      ]},
      about:{choices:["Ты давно здесь?","Что тебе здесь нравится?","Чего тебе не хватает?"],replies:[
        ["Достаточно давно, чтобы перестать считать. Недостаточно, чтобы привыкнуть.","Кажется, я пришёл ещё до того, как здесь стало тихо.","Время здесь оставляет следы, но не даты."],
        ["Моменты, когда всё замирает. Даже пыль будто слушает.","Свет из-под двери. Он никогда не стоит на месте.","То, что это место не пытается казаться уютным."],
        ["Наверное, обычного разговора. Без загадок хотя бы пару минут.","Чьего-нибудь голоса, который я смог бы узнать.","Я бы сказал — памяти. Но не уверен, что это правда."]
      ]},
      place:{choices:["Почему место кажется пустым?","Здесь кто-нибудь ещё бывает?","Ты знаешь, что находится дальше?"],replies:[
        ["Может, оно просто ждёт, пока кто-нибудь вернёт сюда звуки.","Пустота — это не всегда отсутствие. Иногда это ожидание.","Здесь вещи исчезают тише, чем появляются."],
        ["Иногда мне кажется, что кто-то только что вышел из соседней комнаты.","Бывает. Но мы редко встречаемся одновременно.","Я слышал шаги. Они не всегда принадлежат тем, у кого есть ноги."],
        ["Есть несколько направлений. Ни одно не хочет называться выходом.","Дальше — понятие относительное.","Я бы показал, но маршрут каждый раз немного другой."]
      ]},
      casual:{choices:["О чём ты думаешь?","Ты умеешь шутить?","Что-нибудь необычное сегодня случилось?"],replies:[
        ["Пытался вспомнить мелодию. Остался только последний звук.","О том, почему люди всегда ищут выключатель в незнакомой комнате.","Сейчас — о том, сколько времени ты уже со мной разговариваешь."],
        ["Конечно. Просто мои шутки обычно приходят без объяснения.","Однажды я рассмешил стену. Она до сих пор трескается.","Могу, но боюсь, здесь смех слишком хорошо слышно."],
        ["Один коридор сегодня оказался короче, чем вчера.","Я видел тень, которая опоздала за своим человеком.","Кто-то оставил здесь запах дождя. Хотя дождя не было."]
      ]}
    },
    uk:{
      who:{choices:["Ти пам’ятаєш, ким був?","Тобі подобається це ім’я?","Ти хочеш звідси піти?"],replies:[
        ["Іноді. Але спогади приходять без початку й закінчуються раніше, ніж я встигаю щось зрозуміти.","Був один голос… здається, він знав мене краще, ніж я сам.","Пам’ятаю відчуття, ніби колись дуже довго на когось чекав."],
        ["Воно нічого від мене не вимагає. Це вже непогано.","Не впевнений. Воно просто залишилося, коли інші слова зникли.","Можливо, справжнє ім’я звучало б надто знайомо."],
        ["Іноді. А іноді мені здається, що я вже вийшов, просто не помітив.","Не знаю, що знаходиться зовні. Тут хоча б знайома тиша.","Якщо знайду дорогу, можливо, спершу просто постою на порозі."]
      ]},
      doing:{choices:["Ти часто цим займаєшся?","Тобі не самотньо?","Можна до тебе приєднатися?"],replies:[
        ["Коли згадую. А згадую я не завжди вчасно.","Досить часто, щоб це стало звичкою.","Тут час не дуже підходить для розкладів."],
        ["Буває. Але тиша — непоганий співрозмовник.","Не завжди. Іноді хтось з’являється саме тоді, коли потрібно.","Самотність тут дивна: навколо нікого, але порожньо не буває."],
        ["Можна. Тільки не обіцяю, що ми робитимемо щось зрозуміле.","Звісно. Але якщо я раптом зникну, не сприймай це на свій рахунок.","Можеш. Тільки дивись під ноги — деякі місця тут ненадійні."]
      ]},
      door:{choices:["Ти сам проходив крізь неї?","Що буде, якщо її відчинити?","Чому ти її остерігаєшся?"],replies:[
        ["Одного разу. Або мені наснилося, що проходив.","Я пам’ятаю ручку. А ось що було за нею — ні.","Не впевнений, що це був саме цей раз."],
        ["Залежить від того, хто питає. І від того, що він залишив позаду.","Можливо, інша кімната. Можливо, відповідь. А може, нічого.","Двері рідко обіцяють те, що насправді за ними знаходиться."],
        ["Я не боюся. Просто намагаюся не турбувати те, що вміє чекати.","Іноді вона відчиняється не в той бік.","Деякі двері краще спершу вислухати."]
      ]},
      about:{choices:["Ти давно тут?","Що тобі тут подобається?","Чого тобі бракує?"],replies:[
        ["Достатньо давно, щоб перестати рахувати. Недостатньо, щоб звикнути.","Здається, я прийшов ще до того, як тут стало тихо.","Час тут залишає сліди, але не дати."],
        ["Моменти, коли все завмирає. Навіть пил ніби слухає.","Світло з-під дверей. Воно ніколи не стоїть на місці.","Те, що це місце не намагається здаватися затишним."],
        ["Мабуть, звичайної розмови. Без загадок хоча б кілька хвилин.","Чийогось голосу, який я зміг би впізнати.","Я б сказав — пам’яті. Але не впевнений, що це правда."]
      ]},
      place:{choices:["Чому це місце здається порожнім?","Тут буває ще хтось?","Ти знаєш, що знаходиться далі?"],replies:[
        ["Можливо, воно просто чекає, поки хтось поверне сюди звуки.","Порожнеча — це не завжди відсутність. Іноді це очікування.","Тут речі зникають тихіше, ніж з’являються."],
        ["Іноді мені здається, що хтось щойно вийшов із сусідньої кімнати.","Буває. Але ми рідко зустрічаємося одночасно.","Я чув кроки. Вони не завжди належать тим, у кого є ноги."],
        ["Є кілька напрямків. Жоден не хоче називатися виходом.","Далі — поняття відносне.","Я б показав, але маршрут щоразу трохи інший."]
      ]},
      casual:{choices:["Про що ти думаєш?","Ти вмієш жартувати?","Сьогодні сталося щось незвичайне?"],replies:[
        ["Намагався згадати мелодію. Залишився лише останній звук.","Про те, чому люди завжди шукають вимикач у незнайомій кімнаті.","Зараз — про те, скільки часу ти вже зі мною розмовляєш."],
        ["Звісно. Просто мої жарти зазвичай приходять без пояснень.","Одного разу я розсмішив стіну. Вона досі тріскається.","Можу, але боюся, тут сміх надто добре чути."],
        ["Один коридор сьогодні виявився коротшим, ніж учора.","Я бачив тінь, яка запізнилася за своєю людиною.","Хтось залишив тут запах дощу. Хоча дощу не було."]
      ]}
    },
    en:{
      who:{choices:["Do you remember who you were?","Do you like that name?","Do you want to leave this place?"],replies:[
        ["Sometimes. But memories arrive without beginnings and end before I can understand them.","There was a voice… I think it knew me better than I knew myself.","I remember feeling as if I had waited for someone for a very long time."],
        ["It asks nothing of me. That is already something.","I’m not sure. It simply stayed after the other words disappeared.","Perhaps my real name would sound too familiar."],
        ["Sometimes. Other times I think I already left and simply didn’t notice.","I don’t know what’s outside. At least the silence here is familiar.","If I find the way, perhaps I’ll just stand at the threshold for a while."]
      ]},
      doing:{choices:["Do you do this often?","Don’t you get lonely?","Can I join you?"],replies:[
        ["Whenever I remember. I don’t always remember at the right time.","Often enough for it to become a habit.","Time here isn’t very good for keeping schedules."],
        ["Sometimes. But silence makes decent company.","Not always. Someone tends to appear just when they’re needed.","Loneliness is strange here: nobody around, yet it never feels empty."],
        ["You can. I can’t promise we’ll do anything sensible, though.","Of course. Just don’t take it personally if I suddenly disappear.","You may. Watch your step — some places here are unreliable."]
      ]},
      door:{choices:["Have you ever gone through it?","What happens if it opens?","Why are you wary of it?"],replies:[
        ["Once. Or perhaps I dreamed that I did.","I remember the handle. What was beyond it, not so much.","I’m not sure it was this particular time."],
        ["Depends on who is asking. And what they left behind.","Another room, perhaps. An answer. Or nothing at all.","Doors rarely promise what is actually waiting behind them."],
        ["I’m not afraid. I simply try not to disturb things that know how to wait.","Sometimes it opens the wrong way.","Some doors are better listened to before they’re opened."]
      ]},
      about:{choices:["Have you been here long?","What do you like about this place?","What do you miss?"],replies:[
        ["Long enough to stop counting. Not long enough to get used to it.","I think I arrived before this place became quiet.","Time leaves traces here, but never dates."],
        ["The moments when everything goes still. Even the dust seems to listen.","The light beneath the door. It never stays quite the same.","That this place doesn’t try too hard to feel welcoming."],
        ["An ordinary conversation, perhaps. A few minutes without riddles.","A voice I could recognise.","I would say my memories. But I’m not sure that’s true."]
      ]},
      place:{choices:["Why does this place feel empty?","Does anyone else come here?","Do you know what lies further on?"],replies:[
        ["Perhaps it’s waiting for someone to bring the sounds back.","Empty doesn’t always mean absent. Sometimes it means waiting.","Things disappear here more quietly than they arrive."],
        ["Sometimes I think someone has just left the room next door.","Occasionally. We rarely seem to arrive at the same time.","I’ve heard footsteps. They don’t always belong to things with feet."],
        ["There are several directions. None of them wants to be called an exit.","Further is a rather relative idea here.","I would show you, but the route changes a little each time."]
      ]},
      casual:{choices:["What are you thinking about?","Can you tell a joke?","Has anything unusual happened today?"],replies:[
        ["I was trying to remember a melody. Only the last note remains.","Why people always look for a light switch in an unfamiliar room.","Right now? How long you’ve been talking to me."],
        ["Of course. My jokes simply tend to arrive without explanations.","I once made a wall laugh. It’s still cracking up.","I can, but laughter carries rather well here."],
        ["One corridor was shorter today than it was yesterday.","I saw a shadow arrive late to meet its person.","Someone left the smell of rain here. It never rained."]
      ]}
    }
  };
  const activityContinuationDialogue={
    ru:{
      decoding:{choices:["Что именно ты пытаешься понять?","Строки правда меняются?","Ты умеешь читать этот код?"],replies:[["Пока только то, что видно. У каждой страницы свои привычки.","Кажется, здесь есть порядок. Просто он не хочет, чтобы его нашли."],["Не сами строки. Скорее, расстояние между ними.","Я моргнул — и одна из них уже стала другой."],["Немного. Но этот язык не любит, когда его торопят.","Узнаю отдельные знаки. Они похожи на чьи-то следы."]]},
      collecting:{choices:["Что это за искорка?","Можно посмотреть поближе?","Ты собираешь их? Зачем?"],replies:[["Не знаю. Будто выпала из чьей-то мысли.","Может, кусочек света, который забыл, чем должен быть."],["Конечно. Только не дыши на неё слишком сильно.","Смотри, она ярче, когда на неё не смотришь прямо."],["Если нахожу одну, стараюсь не оставлять её одну.","Может, однажды они сложатся во что-то целое."]]}
    },
    uk:{
      decoding:{choices:["Що саме ти намагаєшся зрозуміти?","Рядки справді змінюються?","Ти вмієш читати цей код?"],replies:[["Поки лише те, що видно. Кожна сторінка має свої звички.","Тут ніби є порядок. Просто він не хоче, щоб його знайшли."],["Не самі рядки. Радше відстань між ними.","Я кліпнув — і один із них уже змінився."],["Трохи. Але ця мова не любить поспіху.","Я впізнаю окремі знаки. Вони схожі на чиїсь сліди."]]},
      collecting:{choices:["Що це за іскорка?","Можна роздивитися ближче?","Ти збираєш їх? Навіщо?"],replies:[["Не знаю. Ніби випала з чиєїсь думки.","Можливо, шматочок світла, який забув, чим мав бути."],["Звісно. Тільки не дихай на неї надто сильно.","Дивись, вона яскравішає, коли не дивишся прямо."],["Якщо знаходжу одну, намагаюся не залишати її саму.","Можливо, колись вони складуться в щось ціле."]]}
    },
    en:{
      decoding:{choices:["What are you trying to understand?","Do the lines really change?","Can you read this code?"],replies:[["Only what I can see. Every page has its own habits.","There’s a pattern here. It simply doesn’t want to be found."],["Not the lines. More the space between them.","I blinked, and one of them had changed."],["A little. This language doesn’t like being rushed.","I recognize a few symbols. They look like traces."]]},
      collecting:{choices:["What is that little spark?","Can I have a closer look?","Are you collecting them? Why?"],replies:[["I don’t know. It seemed to fall out of someone’s thought.","Maybe a piece of light that forgot what it was meant to be."],["Of course. Just don’t breathe on it too hard.","Look, it gets brighter when you aren’t looking straight at it."],["If I find one, I try not to leave it alone.","Perhaps one day they’ll become something whole."]]}
    }
  };
  function showDialogueContinuation(language,kind,onBack){
    const data=activityContinuationDialogue[language][kind]||continuationDialogue[language][kind];
    if(!data)return false;
    choices.replaceChildren();
    data.choices.forEach((label,index)=>{
      const b=document.createElement("button");b.type="button";b.textContent=label;
      b.addEventListener("click",()=>{
        line.textContent=pickOutfitLine(data.replies[index]);
        choices.replaceChildren();
        const again=document.createElement("button");again.type="button";
        again.textContent=language==="en"?"Keep talking":language==="uk"?"Ще поговоримо":"Ещё поговорим";
        again.addEventListener("click",()=>showDialogueContinuation(language,kind,onBack));
        const back=document.createElement("button");back.type="button";
        back.textContent=language==="en"?"Back to topics":language==="uk"?"До тем":"К темам";
        back.addEventListener("click",onBack);
        choices.append(again,back);refreshBubblePosition();
      });
      choices.appendChild(b);
    });
    const back=document.createElement("button");back.type="button";
    back.textContent=language==="en"?"Back":"Назад";
    back.addEventListener("click",onBack);choices.appendChild(back);
    refreshBubblePosition();return true;
  }

  function showChoices(items, onBack, continuationKind){
    choices.replaceChildren();
    items.forEach((item)=>{
      const b=document.createElement("button"); b.type="button"; b.textContent=item[0];
      b.addEventListener("click",()=>{
        const now=Date.now();
        if(lastInteractionAt && now-lastInteractionAt>45000) interactionCount=Math.max(0,interactionCount-3);
        lastInteractionAt=now;
        lastVisitorInteraction=now;
        interactionCount++;
        const answers=Array.isArray(item[1])?item[1]:[item[1]];
        let reply=answers[Math.floor(Math.random()*answers.length)];
        const language=lang();
        const scene=root.dataset.scene||"floating";
        const outfitQuestion=lines[language].questions[2][0];
        let outfit=null;
        if(item[0]===outfitQuestion){
          outfit=getOutfitDialogue(language);
          reply=outfit.line;
        }
        const whoQuestion=lines[language].questions[0][0];
        const doorQuestion=lines[language].questions[3][0];
        const extraReplies={
          ru:{
            who:["Я называю себя Незнакомцем. Удобно: никто не спрашивает, откуда я взял это имя.","Кажется, раньше у меня было другое имя. Но оно не хочет вспоминаться.","Я не совсем уверен, что когда-то был кем-то определённым. Но сейчас я здесь."],
            door:["Она ведёт туда, куда ты уже однажды смотрел. Хотя, возможно, это была другая дверь.","Я бы рассказал, что за ней, но не хочу портить ей репутацию.","Иногда мне кажется, что дверь ждёт не того, кто сможет её открыть, а того, кто вспомнит зачем."]
          },
          uk:{
            who:["Я називаю себе Незнайомцем. Зручно: ніхто не питає, звідки взялося це ім’я.","Здається, раніше в мене було інше ім’я. Але воно не хоче згадуватися.","Я не зовсім певен, що колись був кимось конкретним. Але зараз я тут."],
            door:["Вона веде туди, куди ти вже колись дивився. Хоча, можливо, то були інші двері.","Я б розповів, що за ними, але не хочу псувати їм репутацію.","Іноді мені здається, що двері чекають не того, хто зможе їх відчинити, а того, хто згадає навіщо." ]
          },
          en:{
            who:["I call myself the Stranger. Convenient. Nobody asks where I got the name.","I think I had another name once. It doesn’t seem interested in coming back.","I’m not sure I was ever anyone in particular. But I’m here now."],
            door:["It leads somewhere you have looked before. Though perhaps that was another door.","I could tell you what’s behind it, but I wouldn’t want to ruin its reputation.","Sometimes I think the door is waiting not for someone who can open it, but for someone who remembers why."]
          }
        };
        if(item[0]===whoQuestion){reply=pickOutfitLine(extraReplies[language].who);}
        if(item[0]===doorQuestion)reply=pickOutfitLine(extraReplies[language].door);
        const doingQuestion=language==="en"?"What are you doing here?":language==="uk"?"Що ти тут робиш?":"Что ты здесь делаешь?";
        if(item[0]===doingQuestion){
          const contextualReplies={
            ru:{floating:["Просто проверяю, насколько далеко отсюда можно улететь.","Смотрю, не изменилось ли расстояние до потолка."],resting:["Немного отдыхаю. Даже здесь иногда нужно остановиться.","Пытаюсь вспомнить, когда в последний раз никуда не спешил."],sleeping:["Я не сплю. Просто на минуту перестал следить за происходящим.","Закрыл глаз, чтобы лучше услышать тишину."],observing:["Смотрю, что изменилось с тех пор, как ты отвёл взгляд.","Наблюдаю. У этого места есть привычка меняться, когда на него не смотрят."],wandering:["Ищу место, которого на этой странице вроде бы нет.","Проверяю, не появилась ли здесь новая тропинка."],reading:["Пытаюсь дочитать. Но страницы здесь иногда ведут себя странно.","Ищу конец главы. Кажется, его кто-то переставил."],listening:["Слушаю. Здесь иногда можно поймать очень тихую мелодию.","Пытаюсь понять, откуда доносится этот звук."],inspecting:["Проверяю, не спрятано ли здесь что-нибудь интересное.","Кажется, я что-то заметил. Теперь пытаюсь вспомнить где."]},
            uk:{floating:["Просто перевіряю, як далеко звідси можна злетіти.","Дивлюся, чи не змінилася відстань до стелі."],resting:["Трохи відпочиваю. Навіть тут іноді треба зупинитися.","Намагаюся згадати, коли востаннє нікуди не поспішав."],sleeping:["Я не сплю. Просто на хвилину перестав стежити за всім.","Заплющив око, щоб краще почути тишу."],observing:["Дивлюся, що змінилося, відколи ти відвів погляд.","Спостерігаю. Це місце любить змінюватися, коли на нього не дивляться."],wandering:["Шукаю місце, якого на цій сторінці начебто немає.","Перевіряю, чи не з’явилася тут нова стежка."],reading:["Намагаюся дочитати. Але сторінки тут іноді поводяться дивно.","Шукаю кінець розділу. Здається, хтось його переставив."],listening:["Слухаю. Тут часом можна вловити дуже тиху мелодію.","Намагаюся зрозуміти, звідки долинає цей звук."],inspecting:["Перевіряю, чи не сховано тут чогось цікавого.","Здається, я щось помітив. Тепер намагаюся згадати де."]},
            en:{floating:["Just seeing how far I can fly from here.","Checking whether the ceiling has moved."],resting:["Taking a little rest. Even here, one has to stop sometimes.","Trying to remember the last time I wasn’t in a hurry."],sleeping:["I’m not asleep. I just stopped keeping watch for a moment.","Closed my eye to listen to the silence better."],observing:["Watching what changes when you look away.","Observing. This place likes to change when nobody is watching."],wandering:["Looking for a place that doesn’t seem to exist on this page.","Checking whether a new path has appeared."],reading:["Trying to finish this. The pages behave strangely here.","Looking for the end of the chapter. Someone seems to have moved it."],listening:["Listening. Sometimes there’s a very quiet melody here.","Trying to work out where that sound is coming from."],inspecting:["Checking whether something interesting is hidden here.","I think I noticed something. Now I’m trying to remember where."]}
          };
          const variants=contextualReplies[language][scene]||contextualReplies[language].floating;
          reply=pickOutfitLine(variants);
        }
        const irritation=lines[lang()].irritation;
        if(interactionCount>=12 && Math.random()<.55) reply=irritation[2][Math.floor(Math.random()*irritation[2].length)];
        else if(interactionCount>=8 && Math.random()<.42) reply=irritation[1][Math.floor(Math.random()*irritation[1].length)];
        else if(interactionCount>=5 && Math.random()<.28) reply=irritation[0][Math.floor(Math.random()*irritation[0].length)];
        line.textContent=reply; choices.replaceChildren();
        if(outfit){showOutfitFollowup(language,outfit);return;}
        const mainKind=item[0]===whoQuestion?"who":item[0]===doingQuestion?(continuationKind||"doing"):item[0]===doorQuestion?"door":continuationKind;
        if(mainKind && showDialogueContinuation(language,mainKind,onBack))return;
        const back=document.createElement("button"); back.type="button"; back.textContent=askLabel();
        back.addEventListener("click",()=>onBack()); choices.appendChild(back);
      });
      choices.appendChild(b);
    });
    refreshBubblePosition();
  }
  function showBaseTopics(){
    activeDialogue=null;
    const t=lines[lang()];
    line.textContent=currentContext==="door"?t.idle[2]:t.hello;
    showChoices(currentQuestions(t),()=>showBaseTopics());
    addOtherTopicButton(t);
    refreshBubblePosition();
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
        showChoices([[topic[2],topic[3]],[topic[4],topic[5]]],()=>showAlternativeTopics(),["about","place","casual"][t.topics.indexOf(topic)]);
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
    refreshBubblePosition();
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
    refreshBubblePosition();
    return true;
  }
  function nextSecretTopic(){
    if(!memory)return null;
    return Object.keys(secretDialogueIds).find(id=>memory.hasSecret(id)&&!memory.hasConversation(id)) || null;
  }
  const sceneOpenings = {
    ru:{decoding:"Я пытаюсь понять, как устроено это место. Пока оно не очень разговорчивое.",collecting:"Нашёл маленькую искру. Не знаю, откуда она взялась.",floating:"Я просто проверял, насколько высоко здесь можно подняться.",resting:"Не обращай внимания. Я занял это место всего на минуту.",sleeping:"Я не сплю. Просто… закрыл глаз, чтобы подумать.",observing:"Я смотрел на тебя. Нет, это не так странно, как звучит.",wandering:"Пытался найти комнату, которой здесь, кажется, никогда не было.",reading:"Я не прячусь. Просто дочитаю страницу.",listening:"Эта мелодия звучит здесь уже давно. Хотя я не помню, когда впервые её услышал.",inspecting:"Тут что-то было. Клянусь, только что было."},
    uk:{decoding:"Я намагаюся зрозуміти, як влаштоване це місце. Поки воно не дуже балакуче.",collecting:"Знайшов маленьку іскру. Не знаю, звідки вона взялася.",floating:"Я просто перевіряв, наскільки високо тут можна піднятися.",resting:"Не зважай. Я зайняв це місце лише на хвилину.",sleeping:"Я не сплю. Просто… заплющив око, щоб подумати.",observing:"Я дивився на тебе. Ні, це не так дивно, як звучить.",wandering:"Намагався знайти кімнату, якої тут, здається, ніколи не було.",reading:"Я не ховаюся. Просто дочитаю сторінку.",listening:"Ця мелодія звучить тут уже давно. Хоча я не пам’ятаю, коли почув її вперше.",inspecting:"Тут щось було. Присягаюся, щойно було."},
    en:{decoding:"I’m trying to understand how this place is put together. It isn’t very talkative.",collecting:"I found a tiny spark. I don’t know where it came from.",floating:"I was only checking how high one can go around here.",resting:"Don't mind me. I borrowed this place for a minute.",sleeping:"I’m not asleep. Just… thinking with my eye closed.",observing:"I was watching you. No, it isn't as strange as it sounds.",wandering:"I was looking for a room that, I suspect, has never been here.",reading:"I’m not hiding. I’m just finishing this page.",listening:"This melody has been here for a long time. Though I can’t remember when I first heard it.",inspecting:"There was something here. I swear there was."}
  };
  function open(){
    const t=lines[lang()];
    root.classList.add("is-open"); name.textContent=t.name;
    if(memory)memory.markMet();
    const secret=nextSecretTopic();
    if(secret && showSecretTopic(secret))return;
    const idle=currentIdle(t);
    const caught=sceneOpenings[lang()][root.dataset.scene];
    const pageKey=location.pathname.split("/").pop().toLowerCase()||"index.html";
    const located=dialogueLibrary.encounters?.[pageKey]?.[lang()]?.[root.dataset.scene];
    line.textContent=currentContext==="door"?(greeted?idle[idleIndex++%idle.length]:t.idle[2]):(located||caught|| (greeted?idle[idleIndex++%idle.length]:t.hello));
    showChoices(currentQuestions(t),()=>showBaseTopics(),root.dataset.scene==="decoding"||root.dataset.scene==="collecting"?root.dataset.scene:null);
    addOtherTopicButton(t);
    greeted=true;
    refreshBubblePosition();
  }
  const homeScenes=["floating","resting","sleeping","observing","wandering","reading","listening","inspecting","decoding","collecting"];
  let sceneTimer=null, movementTimer=null, movementBusy=false;
  function updateBubbleSide(){
    const leftSide=root.classList.contains("place-left")||root.classList.contains("place-left-low");
    root.classList.toggle("bubble-to-right",leftSide);
    root.classList.toggle("bubble-to-left",!leftSide);
  }
  let hasPlacedPosition=false;
  let lastAnchor={side:"right",level:"low"};
  function moveToAnchor(side,level,animate=true){
    const vw=document.documentElement.clientWidth;
    const vh=document.documentElement.clientHeight;
    const pageWidth=Math.max(document.documentElement.scrollWidth,document.body.scrollWidth,vw);
    const pageHeight=Math.max(document.documentElement.scrollHeight,document.body.scrollHeight,vh);
    const width=root.offsetWidth||94;
    const height=root.offsetHeight||114;
    const marginX=Math.max(10,Math.min(34,vw*.03));
    let x=side==="left"?marginX:pageWidth-width-marginX;
    let y=(level==="high"?vh*.16:level==="mid"?vh*.40:vh-height-Math.max(18,vh*.055))+window.scrollY;
    x+=Math.random()*12-6;
    y+=Math.random()*16-8;
    x=Math.max(8,Math.min(x,pageWidth-width-8));
    y=Math.max(8,Math.min(y,pageHeight-height-8));
    root.style.right="auto";
    root.style.bottom="auto";
    if(!hasPlacedPosition){
      root.style.transition="none";
      root.style.left=Math.round(x)+"px";
      root.style.top=Math.round(y)+"px";
      hasPlacedPosition=true;
      window.requestAnimationFrame(()=>{root.style.transition="";});
    }else{
      root.style.transition=animate?"":"none";
      root.style.left=Math.round(x)+"px";
      root.style.top=Math.round(y)+"px";
      if(!animate)window.requestAnimationFrame(()=>{root.style.transition="";});
    }
    lastAnchor={side,level};
    if(root.classList.contains("is-open"))refreshBubblePosition();
  }
  function placeScene(scene){
    window.clearTimeout(movementTimer);
    movementBusy=false;
    root.classList.remove("is-portal-out","is-portal-in","is-flying");
    root.classList.remove("scene-floating","scene-resting","scene-sleeping","scene-observing","scene-wandering","scene-reading","scene-listening","scene-inspecting","scene-decoding","scene-collecting","scene-small","place-left","place-right","place-left-low","place-right-high","is-hidden","bubble-to-right","bubble-to-left","look-left","look-right","gaze-left","gaze-right","gaze-up","gaze-down");
    root.dataset.scene=scene;
    root.classList.add("scene-"+scene);
    let side=Math.random()<.5?"left":"right";
    let level="low";
    if(scene==="resting"||scene==="sleeping"||scene==="reading"||scene==="listening"||scene==="collecting"){
      root.classList.add(side==="left"?"place-left":"place-right");
    }else if(scene==="observing"||scene==="inspecting"||scene==="decoding"){
      level=side==="left"?"mid":"high";
      root.classList.add(side==="left"?"place-left-low":"place-right-high");
    }else if(scene==="wandering"){
      side="left";
      level="mid";
      root.classList.add("place-left");
    }else{
      level=Math.random()<.5?"mid":"high";
      root.classList.add(side==="left"?"place-left":"place-right");
    }
    updateBubbleSide();
    if(scene!=="resting"&&scene!=="sleeping"&&Math.random()<.28)root.classList.add("scene-small");
    moveToAnchor(side,level,hasPlacedPosition);
    if(memory)memory.setLastScene(scene);
    if(life)life.setScene(scene);
  }
  function chooseScene(){
    const previous=memory&&memory.getLastScene();
    const available=life?life.getScenes():homeScenes;
    const choices=available.filter(scene=>scene!==previous);
    return choices[Math.floor(Math.random()*choices.length)]||available[0]||"floating";
  }
  function scheduleScene(){
    window.clearTimeout(sceneTimer);
    sceneTimer=window.setTimeout(()=>{
      if(currentContext==="door"||document.hidden||root.classList.contains("is-open")){scheduleScene();return;}
      if(root.dataset.scene==="sleeping"){placeScene("resting");scheduleScene();return;}
      if(Math.random()<.13){
        root.classList.add("is-hidden");
        sceneTimer=window.setTimeout(()=>{placeScene(chooseScene());scheduleScene();},18000+Math.random()*16000);
      }else{
        placeScene(chooseScene());
        scheduleScene();
      }
    },35000+Math.random()*25000);
  }
  const selfTalkLines={
    ru:{
      decoding:["Здесь всё держится на маленьких знаках. Я пытаюсь понять, кто их расставил.","Странно. Я смотрю на строки, а они будто смотрят в ответ."],
      collecting:["Он почти не светится. Наверное, поэтому я его заметил.","Тише. Кажется, эта маленькая искра решила остаться."],
      floating:["Иногда мне кажется, что если подняться достаточно высоко, можно увидеть край этой страницы.","Я сегодня уже дважды пытался долететь до потолка. Потолок пока побеждает."],
      resting:["Я ненадолго прилёг. Не спрашивай, сколько прошло времени.","Здесь удивительно удобно ничего не делать."],
      sleeping:["Я не сплю. Просто слушаю, как тишина меняется, когда никто не говорит.","Кажется, мне что-то снилось. Но сон забыл оставить записку."],
      observing:["Ты иногда смотришь на это место так, будто уже бывал здесь.","Я заметил кое-что. Нет, пока не скажу. Хочу убедиться."],
      wandering:["Я опять забыл, куда направлялся. Впрочем, это уже почти маршрут.","Кажется, я нашёл путь. Он закончился там же, где начался."],
      reading:["В этой книге страницы иногда повторяются. Или это я читаю одну и ту же страницу?","Я дошёл до интересного места. Жаль, что оно исчезло, когда я моргнул."],
      listening:["Там снова что-то звучало. Очень тихо. Будто кто-то напевал из соседней комнаты.","Иногда тишина звучит как старая кассета. С шорохом и небольшими провалами."],
      inspecting:["Тут была маленькая царапина. Теперь её нет. Мне это не нравится.","Я проверяю одну странность. Пока она проверяет меня."]
    },
    uk:{
      decoding:["Тут усе тримається на маленьких знаках. Я намагаюся зрозуміти, хто їх розставив.","Дивно. Я дивлюся на рядки, а вони ніби дивляться у відповідь."],
      collecting:["Вона майже не світиться. Мабуть, тому я її й помітив.","Тихіше. Здається, ця маленька іскра вирішила залишитися."],
      floating:["Іноді мені здається, що якщо піднятися достатньо високо, можна побачити край цієї сторінки.","Сьогодні я вже двічі намагався долетіти до стелі. Поки що перемагає стеля."],
      resting:["Я ненадовго приліг. Не питай, скільки часу минуло.","Тут дивовижно зручно нічого не робити."],
      sleeping:["Я не сплю. Просто слухаю, як змінюється тиша, коли ніхто не говорить.","Здається, мені щось снилося. Але сон забув залишити записку."],
      observing:["Ти іноді дивишся на це місце так, ніби вже тут бував.","Я дещо помітив. Ні, поки не скажу. Хочу переконатися."],
      wandering:["Я знову забув, куди прямував. Утім, це вже майже маршрут.","Здається, я знайшов шлях. Він закінчився там само, де й почався."],
      reading:["У цій книжці сторінки іноді повторюються. Чи це я читаю ту саму сторінку?","Я дійшов до цікавого місця. Шкода, що воно зникло, коли я кліпнув."],
      listening:["Там знову щось звучало. Дуже тихо. Ніби хтось наспівував із сусідньої кімнати.","Іноді тиша звучить як стара касета. Із шурхотом і невеликими провалами."],
      inspecting:["Тут була маленька подряпина. Тепер її немає. Мені це не подобається.","Я перевіряю одну дивину. Поки що вона перевіряє мене."]
    },
    en:{
      decoding:["Everything here seems to depend on tiny marks. I wonder who placed them.","Strange. I look at the lines, and they almost seem to look back."],
      collecting:["It barely glows. Perhaps that is why I noticed it.","Quietly. I think this little spark has decided to stay."],
      floating:["Sometimes I think that if I fly high enough, I might find the edge of this page.","I tried reaching the ceiling twice today. The ceiling is still winning."],
      resting:["I only lay down for a moment. Don’t ask how long it has been.","It is surprisingly comfortable doing absolutely nothing here."],
      sleeping:["I’m not asleep. I’m listening to how silence changes when nobody speaks.","I think I was dreaming. The dream forgot to leave a note."],
      observing:["Sometimes you look at this place as if you have been here before.","I noticed something. No, I won’t say yet. I want to be sure."],
      wandering:["I forgot where I was going again. At this point, it almost counts as a route.","I think I found a way. It ended exactly where it began."],
      reading:["The pages in this book sometimes repeat. Or perhaps I keep reading the same one.","I reached an interesting part. It vanished when I blinked."],
      listening:["There was a sound again. Very quiet, as if someone was humming in the next room.","Sometimes silence sounds like an old cassette. A little hiss, a few missing parts."],
      inspecting:["There was a tiny scratch here. Now it’s gone. I don’t like that.","I’m investigating something strange. So far, it seems to be investigating me."]
    }
  };
  const keepsakeThoughts={
    ru:{
      feather:["Это перо… Я помню, почему оно мне дорого. Странно видеть его здесь.","Кто-то заметил мою маленькую вещь. Надеюсь, она не показалась ему случайной."],
      "music-note":["Этот знак напоминает мне мелодию, которую я давно не слышал.","Я оставил здесь часть одной мелодии. Не всякую вещь нужно забирать с собой."],
      paper:["Сложенный листок. Я всегда складываю их именно так.","На этой бумаге мой почерк. Значит, я бывал здесь раньше."],
      flower:["Засушенный цветок. Я храню такие вещи бережно.","Он не завял. Я просто решил оставить его здесь на время."],
      thread:["Эта нить с моей вещи. Хорошо, что она нашлась.","Я завязал на ней узел не просто так. Надо будет вспомнить зачем."],
      ink:["Чернила легли знакомым узором. Кажется, я уже видел его.","Это не случайная клякса. По крайней мере, мне так кажется."]
    },
    uk:{
      feather:["Це перо… Я пам’ятаю, чому воно мені дороге. Дивно бачити його тут.","Хтось помітив мою маленьку річ. Сподіваюся, вона не здалася йому випадковою."],
      "music-note":["Цей знак нагадує мелодію, якої я давно не чув.","Я залишив тут частину однієї мелодії. Не кожну річ треба забирати із собою."],
      paper:["Складений аркуш. Я завжди складаю їх саме так.","На цьому папері мій почерк. Отже, я вже бував тут."],
      flower:["Засушена квітка. Я дбайливо зберігаю такі речі.","Вона не зів’яла. Я просто вирішив ненадовго залишити її тут."],
      thread:["Ця нитка з моєї речі. Добре, що вона знайшлася.","Я зав’язав на ній вузлик не просто так. Треба згадати навіщо."],
      ink:["Чорнило лягло знайомим візерунком. Здається, я вже бачив його.","Це не випадкова пляма. Принаймні, мені так здається."]
    },
    en:{
      feather:["This feather… I remember why it matters to me. Strange to see it here.","Someone noticed one of my little things. I hope it didn’t seem accidental."],
      "music-note":["This mark reminds me of a melody I haven’t heard in a long time.","I left a piece of a melody here. Not everything needs to be carried away."],
      paper:["A folded note. I always fold them this way.","That is my handwriting. So I have been here before."],
      flower:["A pressed flower. I tend to keep such things carefully.","It hasn’t withered. I simply chose to leave it here for a while."],
      thread:["This thread came from something of mine. I’m glad it turned up.","I tied that little knot for a reason. I should remember why."],
      ink:["The ink settled into a familiar pattern. I think I have seen it before.","That isn’t a random blot. At least, I don’t think so."]
    }
  };
  const memoryThoughts={
    ru:{
      2:["Я начинаю узнавать эти вещи. У каждой будто есть своё место.","Некоторые мелочи я храню дольше, чем помню почему."],
      4:["Теперь я узнаю не только сами вещи, но и то, где они должны быть.","Забавно. Кажется, у моих маленьких привычек есть собственная карта."],
      6:["Я вспомнил, почему оставил некоторые вещи именно там. Но не уверен, что хочу объяснять.","Похоже, эти комнаты помнят мои привычки лучше меня."]
    },
    uk:{
      2:["Я починаю впізнавати ці речі. У кожної ніби є своє місце.","Деякі дрібниці я зберігаю довше, ніж пам’ятаю чому."],
      4:["Тепер я впізнаю не лише самі речі, а й місця, де вони мають бути.","Кумедно. Здається, мої маленькі звички мають власну мапу."],
      6:["Я згадав, чому залишив деякі речі саме там. Але не певен, що хочу пояснювати.","Схоже, ці кімнати пам’ятають мої звички краще за мене."]
    },
    en:{
      2:["I’m beginning to recognize these things. Each seems to have its own place.","Some little things stay with me longer than I remember why."],
      4:["Now I recognize not only the objects, but the places where they belong.","Funny. My little habits seem to have a map of their own."],
      6:["I remember why I left certain things there. I’m not sure I want to explain.","It seems these rooms remember my habits better than I do."]
    }
  };
  function scheduleSelfTalk(){
    window.clearTimeout(selfTalkTimer);
    selfTalkTimer=window.setTimeout(()=>{
      const unavailable=currentContext==="door"||document.hidden||!greeted||root.dataset.scene==="sleeping"||root.classList.contains("is-open")||Date.now()-lastVisitorInteraction<65000;
      if(unavailable){scheduleSelfTalk();return;}
      const scene=root.dataset.scene||"floating";
      const ordinary=selfTalkLines[lang()][scene]||selfTalkLines[lang()].floating;
      const traceThoughts=roomTrace&&keepsakeThoughts[lang()][roomTrace.id];
      const foundMemories=life&&typeof life.getMemories==="function"?life.getMemories().length:0;
      const milestone=foundMemories>=6?6:foundMemories>=4?4:foundMemories>=2?2:0;
      const rememberedThoughts=milestone?memoryThoughts[lang()][milestone]:null;
      const roll=Math.random();
      const options=rememberedThoughts&&roll<.12?rememberedThoughts:traceThoughts&&roll<.22?traceThoughts:ordinary;
      name.textContent=lines[lang()].name;
      line.textContent=options[Math.floor(Math.random()*options.length)];
      choices.replaceChildren();
      root.classList.add("is-open","is-whisper");
      refreshBubblePosition();
      window.clearTimeout(selfTalkVisibleTimer);
      selfTalkVisibleTimer=window.setTimeout(()=>{
        root.classList.remove("is-open","is-whisper");
        scheduleSelfTalk();
      },6500);
    },90000+Math.random()*90000);
  }
  function setGazeAt(targetX,targetY,visitorX,visitorY){
    root.classList.remove("gaze-left","gaze-right","gaze-up","gaze-down");
    const dx=targetX-(visitorX+(root.offsetWidth||94)*.52);
    const dy=targetY-(visitorY+(root.offsetHeight||114)*.48);
    if(Math.abs(dx)>24)root.classList.add(dx<0?"gaze-left":"gaze-right");
    if(Math.abs(dy)>34)root.classList.add(dy<0?"gaze-up":"gaze-down");
  }
  function visibleInteractiveElements(){
    return Array.from(document.querySelectorAll("button,a,[role='button'],input[type='button'],input[type='submit']"))
      .filter(el=>{
        if(root.contains(el)||el.disabled||el.getAttribute("aria-hidden")==="true")return false;
        const r=el.getBoundingClientRect(),s=getComputedStyle(el);
        return r.width>34&&r.height>22&&s.display!=="none"&&s.visibility!=="hidden"&&Number(s.opacity)>.15;
      });
  }
  function moveToPoint(x,y,mode="flight"){
    const width=root.offsetWidth||94,height=root.offsetHeight||114;
    const pageWidth=Math.max(document.documentElement.scrollWidth,document.body.scrollWidth,innerWidth);
    const pageHeight=Math.max(document.documentElement.scrollHeight,document.body.scrollHeight,innerHeight);
    x=Math.max(8,Math.min(x,pageWidth-width-8));
    y=Math.max(8,Math.min(y,pageHeight-height-8));
    root.classList.remove("place-left","place-right","place-left-low","place-right-high","is-hidden");
    root.style.right="auto";root.style.bottom="auto";
    if(mode==="portal"){
      movementBusy=true;
      root.classList.remove("is-flying","is-portal-in");
      root.classList.add("is-portal-out");
      window.setTimeout(()=>{
        root.style.transition="none";
        root.style.left=Math.round(x)+"px";root.style.top=Math.round(y)+"px";
        window.requestAnimationFrame(()=>{
          root.style.transition="";
          root.classList.remove("is-portal-out");
          root.classList.add("is-portal-in");
          window.setTimeout(()=>{root.classList.remove("is-portal-in");movementBusy=false;},900);
        });
      },1400);
    }else if(mode==="dodge"){
      movementBusy=true;
      root.classList.remove("is-portal-out","is-portal-in","is-flying");
      root.style.transition="left 1.65s cubic-bezier(.2,.8,.25,1),top 1.65s cubic-bezier(.2,.8,.25,1)";
      root.style.left=Math.round(x)+"px";root.style.top=Math.round(y)+"px";
      window.setTimeout(()=>{root.style.transition="";movementBusy=false;},1750);
    }else{
      movementBusy=true;
      root.classList.remove("is-portal-out","is-portal-in");
      root.classList.add("is-flying");
      root.style.transition="left 4.6s cubic-bezier(.18,.72,.22,1),top 4.6s cubic-bezier(.18,.72,.22,1)";
      root.style.left=Math.round(x)+"px";root.style.top=Math.round(y)+"px";
      window.setTimeout(()=>{root.classList.remove("is-flying");root.style.transition="";movementBusy=false;},4800);
    }
    lastAnchor={side:x<innerWidth/2?"left":"right",level:y<innerHeight*.32?"high":y<innerHeight*.68?"mid":"low"};
    if(root.classList.contains("is-open"))refreshBubblePosition();
  }
  function inspectInterface(){
    const elements=visibleInteractiveElements();
    if(!elements.length)return false;
    const el=elements[Math.floor(Math.random()*elements.length)];
    const r=el.getBoundingClientRect(),w=root.offsetWidth||94,h=root.offsetHeight||114;
    const side=Math.random()<.5?-1:1;
    const x=window.scrollX+(side<0?r.left-w*.72-12:r.right-w*.28+12);
    const y=window.scrollY+r.top+(Math.random()-.5)*Math.min(34,r.height*.45)-h*.35;
    moveToPoint(x,y,"flight");
    setGazeAt(window.scrollX+r.left+r.width/2,window.scrollY+r.top+r.height/2,x,y);
    root.classList.add("scene-inspecting");
    window.setTimeout(()=>root.classList.remove("scene-inspecting"),5600);
    return true;
  }
  function inspectPageContent(){
    const candidates=Array.from(document.querySelectorAll("h1,h2,h3,p,li,pre,code"))
      .filter(el=>!root.contains(el)&&!el.closest("[hidden]"))
      .map(el=>({el,r:el.getBoundingClientRect(),style:getComputedStyle(el)}))
      .filter(item=>item.r.width>48&&item.r.height>12&&item.r.bottom>0&&item.r.top<innerHeight&&item.style.display!=="none"&&item.style.visibility!=="hidden"&&Number(item.style.opacity)>.15);
    if(!candidates.length)return false;
    const target=candidates[Math.floor(Math.random()*candidates.length)];
    const r=target.r,w=root.offsetWidth||94,h=root.offsetHeight||114;
    const side=r.left+r.width/2<innerWidth/2?1:-1;
    placeScene("decoding");
    const x=window.scrollX+(side>0?r.right+10:r.left-w-10);
    const y=window.scrollY+r.top+Math.max(0,(r.height-h)*.35);
    moveToPoint(x,y,"flight");
    setGazeAt(x+112,y+108,x,y);
    window.setTimeout(()=>root.classList.remove("gaze-left","gaze-right","gaze-up","gaze-down"),8500);
    scheduleScene();
    return true;
  }
  function startCollecting(){
    placeScene("collecting");
    root.classList.remove("look-left","look-right");
    const visitorX=parseFloat(root.style.left)||0;
    const visitorY=parseFloat(root.style.top)||0;
    setGazeAt(visitorX+101,visitorY+101,visitorX,visitorY);
    scheduleScene();
    return true;
  }
  function scheduleIndependentMove(){
    window.clearTimeout(movementTimer);
    movementTimer=window.setTimeout(()=>{
      if(currentContext==="door"||document.hidden||root.classList.contains("is-away")||root.dataset.scene==="sleeping"||root.dataset.scene==="collecting"||root.classList.contains("is-open")||movementBusy||window.matchMedia("(prefers-reduced-motion: reduce)").matches){
        scheduleIndependentMove();return;
      }
      const roll=Math.random();
      if(roll<.22){
        if(!inspectPageContent())inspectInterface();
      }else if(roll<.43){
        inspectInterface();
      }else if(roll<.54){
        startCollecting();
      }else{
        const pageWidth=Math.max(document.documentElement.scrollWidth,document.body.scrollWidth,innerWidth);
        const pageHeight=Math.max(document.documentElement.scrollHeight,document.body.scrollHeight,innerHeight);
        const x=12+Math.random()*(pageWidth-(root.offsetWidth||94)-24);
        const y=12+Math.random()*(pageHeight-(root.offsetHeight||114)-24);
        moveToPoint(x,y,roll>.91?"portal":"flight");
      }
      scheduleIndependentMove();
    },16000+Math.random()*15000);
  }
  if(!life||life.isHere()){
    const saved=life&&life.getState();
    placeScene(saved&&saved.scene?saved.scene:chooseScene());
    scheduleScene();
    scheduleIndependentMove();
    scheduleSelfTalk();
  }else{
    root.classList.add("is-away");
    root.dataset.scene="away";
  }
  const moods=["happy","sleepy","irritated","eerie","shy"];
  let lastOutfitSignature=null, outfitQuestionPending=false;
  function pickOutfitLine(items){return items[Math.floor(Math.random()*items.length)];}
  const newAccessoryClasses=["is-halo-pulse","is-halo-broken","is-halo-shards","is-halo-horizon","is-flower-bud","is-flower-bell","is-flower-petal","is-flower-dusk","is-dream-frame","is-paper-boat","is-dream-arrow","is-dream-key"];
  function getOutfitDialogue(language){
    const newOutfitLabels={
      ru:{"is-halo-pulse":"пульсирующий нимб","is-halo-broken":"разорванный нимб","is-halo-shards":"нимб из осколков","is-halo-horizon":"нимб-горизонт","is-flower-bud":"цветочный бутон","is-flower-bell":"цветок-колокольчик","is-flower-petal":"лепесток","is-flower-dusk":"сумеречный цветок","is-dream-frame":"рамка из сна","is-paper-boat":"бумажный кораблик","is-dream-arrow":"стрелка сна","is-dream-key":"ключ из сна"},
      uk:{"is-halo-pulse":"пульсуючий німб","is-halo-broken":"розірваний німб","is-halo-shards":"німб з уламків","is-halo-horizon":"німб-горизонт","is-flower-bud":"квітковий бутон","is-flower-bell":"квітка-дзвіночок","is-flower-petal":"пелюстка","is-flower-dusk":"сутінкова квітка","is-dream-frame":"рамка зі сну","is-paper-boat":"паперовий кораблик","is-dream-arrow":"стрілка зі сну","is-dream-key":"ключ зі сну"},
      en:{"is-halo-pulse":"a pulsing halo","is-halo-broken":"a broken halo","is-halo-shards":"a halo of shards","is-halo-horizon":"a horizon halo","is-flower-bud":"a flower bud","is-flower-bell":"a bell-shaped flower","is-flower-petal":"a loose petal","is-flower-dusk":"a dusk flower","is-dream-frame":"a dream frame","is-paper-boat":"a paper boat","is-dream-arrow":"a dream arrow","is-dream-key":"a dream key"}
    };
    const activeNewAccessory=newAccessoryClasses.find(value=>root.classList.contains(value));
    if(activeNewAccessory){
      const detail=newOutfitLabels[language][activeNewAccessory];
      const linesByLanguage={
        ru:"Сегодня у меня "+detail+". Не уверен, откуда она взялась, но здесь ей самое место.",
        uk:"Сьогодні в мене "+detail+". Не знаю, звідки вона взялася, але тут їй саме місце.",
        en:"I have "+detail+" today. I’m not sure where it came from, but it belongs here."
      };
      return {detail,line:linesByLanguage[language]};
    }
    const haloColor=root.classList.contains("halo-blue")?"blue":root.classList.contains("halo-rose")?"rose":root.classList.contains("halo-violet")?"violet":"gold";
    const haloPosition=root.classList.contains("halo-broken")?"broken":root.classList.contains("halo-side")?"side":root.classList.contains("halo-tilted")?"tilted":root.classList.contains("halo-low")?"low":"normal";
    const flowerCount=Number(root.dataset.flowerCount)||1;
    const kind=root.classList.contains("has-halo")?"halo":root.classList.contains("has-flower")?"flower":"plain";
    const data={
      ru:{
        halo:{
          gold:["золотистый нимб","Сегодня выбрал золотистый нимб. Он будто немного светится сам по себе.","Золотистый нимб сегодня показался мне правильным выбором.","Мне нравится, как золотистый нимб выделяется на фоне всего остального."],
          blue:["голубой нимб","Сегодня решил надеть голубой нимб. Он напоминает свет в далёком окне.","Голубой нимб выглядит холодным, но почему-то с ним уютно.","Я остановился на голубом нимбе. Кажется, он подходит моему настроению."],
          rose:["розовый нимб","Сегодня у меня розовый нимб. Не уверен, что он вписывается сюда, но мне нравится.","Выбрал розовый нимб — пусть хоть что-то здесь будет немного мягче.","Этот розовый оттенок неожиданно хорошо смотрится в темноте."],
          violet:["фиолетовый нимб","Сегодня решил попробовать фиолетовый нимб. Он почти как маленькая ошибка в реальности.","Мне нравится этот фиолетовый нимб: немного странный, как и положено.","Фиолетовый нимб сегодня показался мне самым подходящим."]
        },
        flower:{
          1:["один розовый цветок","На мне один розовый цветок. Маленький, зато заметный.","Сегодня оставил только розовый цветок. Остальные, кажется, решили отдохнуть.","Один розовый цветок — иногда одной детали вполне достаточно."],
          2:["розовый и сиреневый цветы","На мне два цветка: розовый и сиреневый. Второй будто случайно присоединился.","Розовый и сиреневый — неплохая пара, правда?","Сегодня их двое: один розовый, другой сиреневый. Не стал выбирать между ними."],
          3:["розовый, сиреневый и кремовый цветы","На мне целых три цветка: розовый, сиреневый и кремовый. Почти маленький сад.","Розовый, сиреневый и кремовый. Кажется, я немного увлёкся украшениями.","Три цветка разных оттенков. Самый маленький, кремовый, почему-то выглядит самым важным."]
        },
        plain:["отсутствие украшений","Сегодня без украшений. Иногда мне нравится ничего не добавлять к своему обычному виду.","В этот раз оставил всё как есть — ни нимба, ни цветов. Как тебе?","Сегодняшний наряд совсем простой. Может, в этом и есть его особенность."]
      },
      uk:{
        halo:{
          gold:["золотавий німб","Сьогодні я обрав золотавий німб. Він ніби трохи світиться сам по собі.","Золотавий німб сьогодні здався мені правильним вибором.","Мені подобається, як золотавий німб виділяється на тлі всього іншого."],
          blue:["блакитний німб","Сьогодні вирішив одягнути блакитний німб. Він нагадує світло у далекому вікні.","Блакитний німб здається холодним, але з ним чомусь затишно.","Я зупинився на блакитному німбі. Здається, він пасує моєму настрою."],
          rose:["рожевий німб","Сьогодні в мене рожевий німб. Не знаю, чи пасує він цьому місцю, але мені подобається.","Обрав рожевий німб — нехай хоч щось тут буде трохи м’якшим.","Цей рожевий відтінок несподівано добре виглядає в темряві."],
          violet:["фіолетовий німб","Сьогодні вирішив спробувати фіолетовий німб. Він майже схожий на маленьку помилку реальності.","Мені подобається цей фіолетовий німб: трохи дивний, як і має бути.","Фіолетовий німб сьогодні здався мені найкращим вибором."]
        },
        flower:{
          1:["одну рожеву квітку","На мені одна рожева квітка. Маленька, зате помітна.","Сьогодні залишив лише рожеву квітку. Інші, здається, вирішили відпочити.","Одна рожева квітка — іноді однієї деталі цілком достатньо."],
          2:["рожеву та бузкову квітки","На мені дві квітки: рожева та бузкова. Друга ніби випадково приєдналася.","Рожева й бузкова — непогана пара, правда?","Сьогодні їх дві: одна рожева, інша бузкова. Не став обирати між ними."],
          3:["рожеву, бузкову й кремову квітки","На мені аж три квітки: рожева, бузкова й кремова. Майже маленький сад.","Рожева, бузкова й кремова. Здається, я трохи захопився прикрасами.","Три квітки різних відтінків. Найменша, кремова, чомусь здається найважливішою."]
        },
        plain:["відсутність прикрас","Сьогодні без прикрас. Іноді мені подобається нічого не додавати до свого звичного вигляду.","Цього разу залишив усе як є — ні німба, ні квітів. Як тобі?","Сьогоднішнє вбрання зовсім просте. Можливо, у цьому і є його особливість."]
      },
      en:{
        halo:{
          gold:["golden halo","I went with the golden halo today. It almost seems to glow on its own.","The golden halo felt like the right choice today.","I like how the golden halo stands out against everything here."],
          blue:["blue halo","I chose the blue halo today. It reminds me of a light in a distant window.","The blue halo looks cold, but somehow it makes me feel at home.","I settled on the blue halo. It seems to fit my mood."],
          rose:["rose-colored halo","I’m wearing the rose-colored halo today. I’m not sure it belongs here, but I like it.","I picked the rose-colored halo. Something here could use a softer touch.","That rose shade looks surprisingly good in the dark."],
          violet:["violet halo","I tried the violet halo today. It looks almost like a tiny mistake in reality.","I like this violet halo. A little strange, as it should be.","The violet halo seemed like the right choice today."]
        },
        flower:{
          1:["one pink flower","I’m wearing one pink flower. Small, but hard to miss.","I kept only the pink flower today. The others seem to be taking the day off.","One pink flower — sometimes one detail is quite enough."],
          2:["a pink and a lilac flower","I’m wearing two flowers: one pink, one lilac. The second seems to have joined by accident.","Pink and lilac make a rather nice pair, don’t they?","There are two today: a pink one and a lilac one. I couldn’t choose between them."],
          3:["pink, lilac, and cream flowers","I’m wearing three flowers: pink, lilac, and cream. Almost a tiny garden.","Pink, lilac, and cream. I may have got a little carried away with the decorations.","Three flowers in different shades. Somehow the smallest, the cream one, feels the most important."]
        },
        plain:["no accessories","No accessories today. Sometimes I like leaving my usual look untouched.","I left everything as it was this time — no halo, no flowers. What do you think?","A very simple look today. Perhaps that’s what makes it interesting."]
      }
    };
    const entry=kind==="halo"?data[language].halo[haloColor]:kind==="flower"?data[language].flower[flowerCount]:data[language].plain;
    let openings=entry.slice(1);
    if(kind==="halo"&&haloPosition!=="normal"){
      const suffix={
        ru:{broken:"Кстати, на нём даже есть трещины.",side:"Я ещё и сдвинул его набок.",tilted:"Он немного наклонён — так интереснее.",low:"Сегодня он сидит ниже обычного."},
        uk:{broken:"До речі, на ньому навіть є тріщини.",side:"Я ще й зсунув його набік.",tilted:"Він трохи нахилений — так цікавіше.",low:"Сьогодні він сидить нижче, ніж зазвичай."},
        en:{broken:"It even has a few cracks.",side:"I’ve tilted it to one side, too.",tilted:"It’s slightly crooked — I like it that way.",low:"It’s sitting lower than usual today."}
      }[language][haloPosition];
      openings=openings.map(line=>line+" "+suffix);
    }
    return {detail:entry[0],line:pickOutfitLine(openings)};
  }
  function askOutfit(){
    if(currentContext==="door"||document.hidden||root.classList.contains("is-open")||!greeted)return;
    outfitQuestionPending=false;
    const t=lang();
    const outfit=getOutfitDialogue(t);
    const replies={
      ru:[
        ["Тебе идёт.",["Мне нравится, что ты заметил именно "+outfit.detail+".","Тогда, пожалуй, оставлю "+outfit.detail+" ещё на какое-то время.","Хорошо. Значит, мой выбор сегодня не был случайным."]],
        ["Необычно выглядит.",["Я и хотел, чтобы "+outfit.detail+" немного выделялся.","Да, эта деталь полностью меняет мой вид.","Необычно — это лучше, чем незаметно, верно?"]],
        ["Предыдущий был лучше.",["Похоже, "+outfit.detail+" тебя не убедил.","Ладно, в следующий раз попробую что-нибудь другое.","Запомню. Хотя мне этот вариант нравился."]]
      ],
      uk:[
        ["Тобі пасує.",["Мені подобається, що ти помітив саме "+outfit.detail+".","Тоді, мабуть, залишу "+outfit.detail+" ще на деякий час.","Добре. Отже, мій сьогоднішній вибір був не випадковим."]],
        ["Виглядає незвично.",["Я саме й хотів, щоб "+outfit.detail+" трохи вирізнявся.","Так, ця деталь повністю змінила мій вигляд.","Незвично — це краще, ніж непомітно, правда?"]],
        ["Попереднє було краще.",["Схоже, "+outfit.detail+" тебе не переконав.","Гаразд, наступного разу спробую щось інше.","Запам’ятаю. Хоча мені цей варіант подобався."]]
      ],
      en:[
        ["It suits you.",["I’m glad you noticed the "+outfit.detail+".","Then I might keep the "+outfit.detail+" a little longer.","Good. So today’s choice wasn’t entirely random."]],
        ["It looks unusual.",["I wanted the "+outfit.detail+" to stand out a little.","Yes, that detail changes the whole look.","Unusual is better than unnoticed, don’t you think?"]],
        ["The previous one was better.",["I guess the "+outfit.detail+" didn’t convince you.","All right. I’ll try something else next time.","I’ll remember that. I rather liked this look, though."]]
      ]
    };
    root.classList.add("is-open");
    name.textContent=lines[t].name;
    line.textContent=outfit.line;
    showChoices(replies[t],()=>showBaseTopics());
    refreshBubblePosition();
  }
  function setMood(restoreSaved=false){
    const outfitKey="retoyes_visitor_outfit_v1";

    const outfitClasses=["mood-happy","mood-sleepy","mood-irritated","mood-eerie","mood-shy","has-halo","has-flower","flower-two","flower-three","halo-blue","halo-rose","halo-violet","halo-gold","halo-broken","halo-side","halo-tilted","halo-low","has-fast-flap","has-slow-flap",...newAccessoryClasses];
    const restore=()=>{
      try{
        const saved=JSON.parse(localStorage.getItem(outfitKey)||"null");
        if(!saved||!Array.isArray(saved.classes)||!Array.isArray(saved.pins))return false;
        root.classList.remove(...outfitClasses);
        saved.classes.filter(value=>outfitClasses.includes(value)).forEach(value=>root.classList.add(value));
        if(!newAccessoryClasses.some(value=>root.classList.contains(value)))return false;
        root.dataset.flowerCount=["0","1","2","3"].includes(String(saved.flowerCount))?String(saved.flowerCount):"0";
        const pins=[...root.querySelectorAll(".flower-pin")];
        saved.pins.forEach((value,index)=>{if(pins[index]&&typeof value==="string"&&/^translate\\([-\\d.]+ [-\\d.]+\\) rotate\\([-\\d.]+\\) scale\\([\\d.]+\\)$/.test(value))pins[index].setAttribute("transform",value);});
        return true;
      }catch(error){return false;}
    };
    const save=()=>{
      try{
        localStorage.setItem(outfitKey,JSON.stringify({
          classes:outfitClasses.filter(value=>root.classList.contains(value)),
          flowerCount:root.dataset.flowerCount||"0",
          pins:[...root.querySelectorAll(".flower-pin")].map(pin=>pin.getAttribute("transform")||"")
        }));
      }catch(error){}
    };
    if(restoreSaved&&restore()){
      const signature=outfitClasses.filter(cls=>root.classList.contains(cls)&&!cls.startsWith("mood-")&&!cls.startsWith("has-fast")&&!cls.startsWith("has-slow")).join("|")||"plain";
      lastOutfitSignature=signature;
      window.clearTimeout(moodTimer);
      moodTimer=window.setTimeout(setMood,55000+Math.random()*35000);
      return;
    }
    root.classList.remove("mood-happy","mood-sleepy","mood-irritated","mood-eerie","mood-shy");
    const roll=Math.random();
    const mood=roll<.22?"happy":roll<.43?"sleepy":roll<.60?"irritated":roll<.78?"eerie":"shy";
    root.classList.add("mood-"+mood);
    root.classList.remove("has-halo","has-flower","flower-two","flower-three","halo-blue","halo-rose","halo-violet","halo-gold","halo-broken","halo-side","halo-tilted","halo-low","has-fast-flap","has-slow-flap",...newAccessoryClasses);
    root.dataset.flowerCount="0";
    const categoryRoll=Math.random();
    const category=categoryRoll<1/3?"halo":categoryRoll<2/3?"flower":"dream";
    const categoryClasses=newAccessoryClasses.filter(value=>value.startsWith("is-"+category+"-"));
    const selected=categoryClasses[Math.floor(Math.random()*categoryClasses.length)];
    root.classList.add(selected);
    const flap=Math.random();
    if(flap<.22)root.classList.add("has-fast-flap");
    else if(flap>.78)root.classList.add("has-slow-flap");
    const outfitSignature=newAccessoryClasses.filter(cls=>root.classList.contains(cls)).join("|")||"plain";
    const outfitChanged=lastOutfitSignature!==null&&outfitSignature!==lastOutfitSignature;
    lastOutfitSignature=outfitSignature;
    save();
    window.clearTimeout(moodTimer);
    moodTimer=window.setTimeout(setMood,55000+Math.random()*35000);
    if(outfitChanged&&outfitSignature!=="plain"){
      outfitQuestionPending=true;
      if(Math.random()<.48)window.setTimeout(askOutfit,1400+Math.random()*1800);
    }
  }
  let moodTimer=null;
  setMood(true);
  let cursorHoverTimer=null,cursorPetTimer=null,cursorHoverTriggered=false,cursorX=0,cursorY=0,lastPointerActivity=Date.now(),lastOutsidePointerActivity=Date.now(),petStartX=0,petStartY=0;
  let visitorClickTimes=[];
  document.addEventListener("pointermove",event=>{
    cursorX=event.clientX;cursorY=event.clientY;lastPointerActivity=Date.now();
    if(!root.contains(event.target))lastOutsidePointerActivity=Date.now();
    if(root.contains(event.target)&&Math.hypot(cursorX-petStartX,cursorY-petStartY)>34)window.clearTimeout(cursorPetTimer);
  },{passive:true});
  toggle.addEventListener("pointerenter",(event)=>{
    if(root.dataset.scene==="sleeping"&&currentContext!=="door"){
      window.clearTimeout(cursorHoverTimer);
      window.clearTimeout(cursorPetTimer);
      cursorHoverTriggered=false;
      const glanceDelay=520+Math.random()*680;
      window.setTimeout(()=>{
        if(root.dataset.scene!=="sleeping"||document.hidden||root.classList.contains("is-open"))return;
        const rect=root.getBoundingClientRect();
        const near=cursorX>=rect.left-26&&cursorX<=rect.right+26&&cursorY>=rect.top-26&&cursorY<=rect.bottom+26;
        if(!near||Math.random()>.68)return;
        root.classList.remove("is-sleep-glance","gaze-left","gaze-right");
        root.classList.add(cursorX<(rect.left+rect.right)/2?"gaze-left":"gaze-right");
        void root.offsetWidth;
        root.classList.add("is-sleep-glance");
        window.setTimeout(()=>root.classList.remove("is-sleep-glance","gaze-left","gaze-right"),1900);
        if(Math.random()<.28){
          window.setTimeout(()=>{
            if(root.dataset.scene!=="sleeping"||document.hidden||root.classList.contains("is-open"))return;
            const currentRect=root.getBoundingClientRect();
            const away=cursorX<(currentRect.left+currentRect.right)/2?1:-1;
            const x=window.scrollX+currentRect.left+away*34;
            const y=window.scrollY+currentRect.top+5;
            root.classList.add("is-sleep-shifting");
            moveToPoint(x,y,"dodge");
            window.setTimeout(()=>root.classList.remove("is-sleep-shifting"),1800);
          },1050);
        }
      },glanceDelay);
      return;
    }
    if(Date.now()-lastOutsidePointerActivity>45000){
      root.classList.add("is-cursor-noticed");
      window.setTimeout(()=>root.classList.remove("is-cursor-noticed"),800);
    }
    cursorHoverTriggered=false;
    window.clearTimeout(cursorHoverTimer);
    window.clearTimeout(cursorPetTimer);
    petStartX=cursorX;petStartY=cursorY;
    if(!root.classList.contains("is-open")&&!document.hidden&&currentContext!=="door"){
      cursorPetTimer=window.setTimeout(()=>{
        if(!root.classList.contains("is-open")&&!document.hidden&&toggle.matches(":hover")){
          root.classList.add("is-petted");
          const blushVariant=1+Math.floor(Math.random()*3);
          root.classList.remove("embarrassed-1","embarrassed-2","embarrassed-3");
          root.classList.add("is-embarrassed","embarrassed-"+blushVariant);
          window.setTimeout(()=>root.classList.remove("is-petted"),780);
          window.setTimeout(()=>root.classList.remove("is-embarrassed","embarrassed-1","embarrassed-2","embarrassed-3"),2050);
        }
      },420);
    }
    if(root.classList.contains("is-startled")||root.classList.contains("is-open"))return;
    const scene=root.dataset.scene;
    const chance=scene==="observing"?.38:scene==="inspecting"?.42:scene==="reading"?.18:scene==="listening"?.16:scene==="wandering"?.18:scene==="floating"?.1:0;
    if(Math.random()<chance){
      root.classList.add("is-startled");
      window.setTimeout(()=>root.classList.remove("is-startled"),560);
    }
    cursorHoverTimer=window.setTimeout(()=>{
      if(cursorHoverTriggered||root.classList.contains("is-open")||root.classList.contains("is-embarrassed")||root.classList.contains("is-petted")||document.hidden||currentContext==="door")return;
      cursorHoverTriggered=true;
      const rect=root.getBoundingClientRect(),width=root.offsetWidth||94,height=root.offsetHeight||114;
      const moveRight=cursorX<(rect.left+rect.right)/2;
      const x=window.scrollX+(moveRight?rect.right+42:rect.left-width-42);
      const y=window.scrollY+rect.top+(cursorY<(rect.top+rect.bottom)/2?22:-22);
      root.classList.add("is-avoiding-cursor");
      moveToPoint(x,y,"dodge");
      window.setTimeout(()=>root.classList.remove("is-avoiding-cursor"),1000);
    },5200);
  });
  toggle.addEventListener("pointerleave",()=>{
    window.clearTimeout(cursorHoverTimer);
    window.clearTimeout(cursorPetTimer);
    cursorHoverTriggered=false;
  });

  window.addEventListener("retoyes:visitor-location",event=>{
    currentContext=event.detail && event.detail.context==="door"?"door":"home";
    root.classList.toggle("is-door-context",currentContext==="door");
    if(currentContext==="door"){
      window.clearTimeout(sceneTimer);
      window.clearTimeout(movementTimer);
      movementBusy=false;
      root.classList.remove("is-portal-out","is-portal-in","is-flying");
      root.classList.remove("scene-floating","scene-resting","scene-sleeping","scene-observing","scene-wandering","scene-reading","scene-listening","scene-inspecting","scene-small","place-left","place-right","place-left-low","place-right-high","is-hidden");
      root.dataset.scene="door";
      root.classList.add("bubble-to-left");
    }else{
      placeScene(chooseScene());
      scheduleScene();
      scheduleIndependentMove();
    }
    if(root.classList.contains("is-open"))showBaseTopics();
  });
  let lifeTransitionTimer=null;
  window.addEventListener("retoyes:visitor-life-change",event=>{
    const here=event.detail?event.detail.here:life&&life.isHere();
    const wasAway=root.classList.contains("is-away");
    window.clearTimeout(lifeTransitionTimer);
    if(here){
      root.classList.remove("is-away","is-portal-out");
      const nextScene=event.detail&&event.detail.state&&event.detail.state.scene;
      if(nextScene)placeScene(nextScene);
      else placeScene(chooseScene());
      if(wasAway){
        root.classList.add("is-portal-in");
        lifeTransitionTimer=window.setTimeout(()=>root.classList.remove("is-portal-in"),900);
      }
      scheduleScene();
      scheduleIndependentMove();
      scheduleSelfTalk();
    }else{
      window.clearTimeout(sceneTimer);
      window.clearTimeout(movementTimer);
      window.clearTimeout(selfTalkTimer);
      window.clearTimeout(selfTalkVisibleTimer);
      root.classList.remove("is-open","is-whisper","is-portal-in");
      if(!wasAway){
        root.classList.add("is-portal-out");
        lifeTransitionTimer=window.setTimeout(()=>{
          root.classList.add("is-away");
          root.classList.remove("is-portal-out");
        },1420);
      }else{
        root.classList.add("is-away");
      }
    }
  });
  window.addEventListener("retoyes:broadcast",event=>{
    if(!event.detail||!event.detail.isNew||root.classList.contains("is-away")||currentContext==="door"||document.hidden||root.dataset.scene==="sleeping"||root.classList.contains("is-open")||Math.random()>.76)return;
    const previousScene=root.dataset.scene||"floating";
    placeScene("listening");
    const banner=document.getElementById("retoyesBroadcast");
    if(banner){
      const rect=banner.getBoundingClientRect();
      window.setTimeout(()=>moveToPoint(window.scrollX+Math.min(innerWidth-110,Math.max(18,rect.left+rect.width*.72)),window.scrollY+rect.bottom+18,"flight"),420);
    }
    if(Math.random()<.58){
      const thoughts={ru:["Кажется, здесь что-то передали.","Я слышал. Даже отсюда.","Интересно, кто оставил это сообщение."],uk:["Здається, тут щось передали.","Я почув. Навіть звідси.","Цікаво, хто залишив це повідомлення."],en:["Something came through, I think.","I heard that. Even from here.","I wonder who left that message."]};
      const options=thoughts[lang()]||thoughts.ru;
      name.textContent=lines[lang()].name;
      line.textContent=options[Math.floor(Math.random()*options.length)];
      root.classList.add("is-whisper");
      refreshBubblePosition();
      window.clearTimeout(selfTalkVisibleTimer);
      selfTalkVisibleTimer=window.setTimeout(()=>root.classList.remove("is-whisper"),4800);
    }
    window.setTimeout(()=>{
      if(!root.classList.contains("is-away")&&root.dataset.scene==="listening"&&!root.classList.contains("is-open")){
        placeScene(previousScene);
        scheduleScene();
      }
    },10500+Math.random()*4500);
  });
  window.addEventListener("retoyes:visitor-context",event=>{
    if(event.detail && event.detail.type==="secret-found" && root.classList.contains("is-open")){
      showSecretTopic(event.detail.id);
    }
  });
  toggle.setAttribute("aria-label",lines[lang()].aria); toggle.addEventListener("click",()=>{
    const now=Date.now();
    visitorClickTimes=visitorClickTimes.filter(time=>now-time<5000);
    visitorClickTimes.push(now);
    if(visitorClickTimes.length>=3){
      root.classList.add("is-cursor-annoyed");
      window.setTimeout(()=>root.classList.remove("is-cursor-annoyed"),1100);
      visitorClickTimes=[];
    }
    lastVisitorInteraction=now;
    if(root.classList.contains("is-open")){root.classList.remove("is-open","is-whisper");window.clearTimeout(selfTalkVisibleTimer);return;}
    if(outfitQuestionPending&&currentContext!=="door"&&greeted){askOutfit();return;}
    const hasNewSecret=Boolean(nextSecretTopic());
    const reluctance=root.dataset.scene==="resting"?.58:root.dataset.scene==="reading"?.52:root.dataset.scene==="listening"?.48:root.classList.contains("mood-eerie")?.48:root.classList.contains("mood-shy")?.44:root.classList.contains("mood-irritated")?.42:.34;
    if(!hasNewSecret && Math.random()<reluctance){
      root.classList.add("is-avoiding");
      window.setTimeout(()=>root.classList.remove("is-avoiding"),900);
      return;
    }
    open();refreshBubblePosition();
  });
  window.addEventListener("resize",()=>{
    refreshBubblePosition();
  });
  root.addEventListener("transitionend",event=>{
    if(event.propertyName==="left"||event.propertyName==="top")refreshBubblePosition();
  });
  root.querySelector("#retoyesVisitor__dismiss").addEventListener("click",()=>{lastVisitorInteraction=Date.now();root.classList.remove("is-open","is-whisper");window.clearTimeout(selfTalkVisibleTimer);});
  window.addEventListener("languagechange",()=>{const t=lines[lang()];toggle.setAttribute("aria-label",t.aria);if(root.classList.contains("is-open")){name.textContent=t.name;line.textContent=t.hello;showChoices(currentQuestions(t),()=>showBaseTopics());}});
})();