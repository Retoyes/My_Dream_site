(() => {
  const newClasses=["is-halo-pulse","is-halo-broken","is-halo-shards","is-halo-horizon","is-flower-bud","is-flower-bell","is-flower-petal","is-flower-dusk","is-dream-frame","is-paper-boat","is-dream-arrow","is-dream-key"];
  const legacyClasses=["has-halo","halo-blue","halo-rose","halo-violet","halo-gold","halo-broken","halo-side","halo-tilted","halo-low","legacy-flower-main","legacy-flower-extra-one","legacy-flower-extra-two"];
  const classes=[...newClasses,...legacyClasses];
  const flowerAnchors=["translate(48 53)","translate(70 43)","translate(96 53)"];
  const legacyFlowerIds={"legacy-flower-main":".flower-main","legacy-flower-extra-one":".flower-extra-one","legacy-flower-extra-two":".flower-extra-two"};
  const labels={
    ru:{"is-halo-pulse":"пульсирующий нимб","is-halo-broken":"разорванный нимб","is-halo-shards":"нимб из осколков","is-halo-horizon":"нимб-горизонт","halo-blue":"голубой нимб","halo-rose":"розовый нимб","halo-violet":"фиолетовый нимб","halo-gold":"золотистый нимб","is-flower-bud":"цветочный бутон","is-flower-bell":"цветок-колокольчик","is-flower-petal":"лепесток","is-flower-dusk":"сумеречный цветок","legacy-flower-main":"розовый цветок","legacy-flower-extra-one":"сиреневый цветок","legacy-flower-extra-two":"кремовый цветок","is-dream-frame":"рамка из сна","is-paper-boat":"бумажный кораблик","is-dream-arrow":"стрелка сна","is-dream-key":"ключ из сна"},
    uk:{"is-halo-pulse":"пульсуючий німб","is-halo-broken":"розірваний німб","is-halo-shards":"німб з уламків","is-halo-horizon":"німб-горизонт","halo-blue":"блакитний німб","halo-rose":"рожевий німб","halo-violet":"фіолетовий німб","halo-gold":"золотавий німб","is-flower-bud":"квітковий бутон","is-flower-bell":"квітка-дзвіночок","is-flower-petal":"пелюстка","is-flower-dusk":"сутінкова квітка","legacy-flower-main":"рожевий квіток","legacy-flower-extra-one":"бузковий квіток","legacy-flower-extra-two":"кремовий квіток","is-dream-frame":"рамка зі сну","is-paper-boat":"паперовий кораблик","is-dream-arrow":"стрілка зі сну","is-dream-key":"ключ зі сну"},
    en:{"is-halo-pulse":"a pulsing halo","is-halo-broken":"a broken halo","is-halo-shards":"a halo of shards","is-halo-horizon":"a horizon halo","halo-blue":"a blue halo","halo-rose":"a rose halo","halo-violet":"a violet halo","halo-gold":"a golden halo","is-flower-bud":"a flower bud","is-flower-bell":"a bell-shaped flower","is-flower-petal":"a loose petal","is-flower-dusk":"a dusk flower","legacy-flower-main":"a pink flower","legacy-flower-extra-one":"a lilac flower","legacy-flower-extra-two":"a cream flower","is-dream-frame":"a dream frame","is-paper-boat":"a paper boat","is-dream-arrow":"a dream arrow","is-dream-key":"a dream key"}
  };
  const haloPool=[["is-halo-pulse"],["is-halo-broken"],["is-halo-shards"],["is-halo-horizon"],["has-halo","halo-blue"],["has-halo","halo-rose"],["has-halo","halo-violet"],["has-halo","halo-gold"]];
  const flowerPool=["is-flower-bud","is-flower-bell","is-flower-petal","is-flower-dusk","legacy-flower-main","legacy-flower-extra-one","legacy-flower-extra-two"];
  const dreamPool=["is-dream-frame","is-paper-boat","is-dream-arrow","is-dream-key"];
  const pick=items=>items[Math.floor(Math.random()*items.length)];
  function select(mood){
    const weights={halo:.30,flower:.40,dream:.30};
    if(mood==="happy"||mood==="shy")weights.flower+=.05;
    if(mood==="sleepy"||mood==="eerie")weights.dream+=.05;
    if(mood==="irritated")weights.halo+=.05;
    const roll=Math.random()*(weights.halo+weights.flower+weights.dream);
    const category=roll<weights.halo?"halo":roll<weights.halo+weights.flower?"flower":"dream";
    if(category==="halo")return pick(haloPool).slice();
    const pool=(category==="flower"?flowerPool:dreamPool).slice(),selected=[];
    for(const chance of [.45,.25,.10]){
      if(Math.random()>=chance||!pool.length)break;
      selected.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
    }
    return selected;
  }
  function apply(root){
    const selected=[...root.classList].filter(value=>value.startsWith("is-flower-")||value.startsWith("legacy-flower-"));
    root.querySelectorAll(".flower-pin").forEach(pin=>{pin.style.display="none";});
    root.querySelectorAll(".accessory-group.acc-flower").forEach(group=>{group.style.display="none";});
    selected.forEach((value,index)=>{
      const transform=flowerAnchors[index];
      if(value.startsWith("legacy-flower-")){
        const pin=root.querySelector(legacyFlowerIds[value]);
        if(pin){pin.style.display="block";pin.setAttribute("transform",transform);}
      }else{
        const group=root.querySelector("#acc-"+value.slice(3));
        if(group){group.style.display="block";group.setAttribute("transform",transform);}
      }
    });
    root.dataset.flowerCount=String(selected.length);
  }
  function describe(root,language){
    const dictionary=labels[language]||labels.en;
    const parts=classes.filter(value=>root.classList.contains(value)).map(value=>dictionary[value]).filter(Boolean);
    if(!parts.length)return null;
    const detail=parts.join(", ");
    const lines={ru:"Сегодня у меня "+detail+". Не уверен, откуда всё это взялось, но здесь оно, кажется, на своём месте.",uk:"Сьогодні в мене "+detail+". Не знаю, звідки все це взялося, але тут воно, здається, на своєму місці.",en:"I have "+detail+" today. I’m not sure where it all came from, but it seems to belong here."};
    return {detail,line:lines[language]||lines.en};
  }
  window.VisitorAccessories={classes,select,apply,describe};
})();