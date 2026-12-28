(() => {
"use strict";
if (window.RETOYES_VISITOR_ROOM) return;
const css = [
'#visitorRoomEntry{position:fixed;z-index:9998;display:none;padding:9px 14px;border:1px solid #8991a8;background:#101b38;color:#e8e1e6;font:11px ui-monospace,monospace;letter-spacing:.1em;cursor:pointer;transform:translate(-50%,-100%);box-shadow:0 0 25px #8991a855;animation:vrPulse 1.8s infinite}',
'@keyframes vrPulse{50%{box-shadow:0 0 35px #aeb7ce88}}',
'#visitorRoomChoice{position:fixed;z-index:9999;left:50%;top:50%;transform:translate(-50%,-50%);width:min(390px,calc(100vw - 30px));padding:40px 24px 24px;background:#111a2c;border:1px solid #8991a866;box-shadow:0 24px 90px #000b;color:#e8e1e6}',
'#visitorRoomChoice[hidden]{display:none}#visitorRoomChoice h2{font:normal 25px Georgia;margin:0 0 9px}#visitorRoomChoice p{font:13px/1.65 Georgia;color:#9a97ad;margin:0 0 18px}',
'#visitorRoomChoice button{display:block;width:100%;margin-top:8px;padding:11px;border:1px solid #8991a833;background:#101b38;color:#e8e1e6;text-align:left;font:12px ui-monospace;cursor:pointer}#visitorRoomChoice button:hover{border-color:#8991a8}',
'#visitorRoomChoice .choice-close{position:absolute;right:10px;top:9px;width:30px;height:30px;margin:0;padding:0;display:grid;place-items:center;border:1px solid #8991a844;background:transparent;color:#a9a5b8;text-align:center;font:19px/1 Georgia;cursor:pointer}#visitorRoomChoice .choice-close:hover{border-color:#c6b1dc99;color:#e8dff0;background:#c6b1dc10}',
'#visitorRoom{position:fixed;inset:0;z-index:10000;display:grid;place-items:center;padding:24px;background:#080e1bfa;opacity:0;visibility:hidden;transition:opacity .65s,visibility .65s}',
'#visitorRoom.is-open{opacity:1;visibility:visible}#visitorRoom *{box-sizing:border-box}',
'.vr-top{position:absolute;left:28px;top:24px;color:#9a97ad;font:10px ui-monospace;letter-spacing:.16em}.vr-close{position:absolute;right:28px;top:20px;z-index:20;padding:8px 12px;border:1px solid #8991a833;background:#101b38;color:#c1c6d5;font:10px ui-monospace;cursor:pointer}',
'.vr-stage{position:relative;width:min(800px,92vw);height:min(450px,64vh);min-height:320px;overflow:hidden;border:1px solid #53617a;background:#19243a;box-shadow:0 28px 100px #000b,inset 0 0 55px #090d1966;isolation:isolate}',
'.vr-ceiling{position:absolute;inset:0 0 auto;height:8%;background:#111a2c;border-bottom:1px solid #8991a844}.vr-wall{position:absolute;inset:8% 0 13%;background-color:#1d2940;background-image:repeating-linear-gradient(90deg,transparent 0 39px,#8991a80b 40px,#8991a80b 41px,transparent 42px 80px),repeating-linear-gradient(0deg,transparent 0 39px,#090d1910 40px,#090d1910 41px,transparent 42px 80px);box-shadow:inset 0 0 65px #090d1966}.vr-wall:before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(135deg,transparent 0 27px,#c9718f08 28px,#c9718f08 29px,transparent 30px 54px);opacity:.65;pointer-events:none}.vr-wall:after{content:"0101 0010 1100 0101\\A 0011 1010 0100 1101\\A 1001 0010 0110 1011";white-space:pre;position:absolute;right:4%;top:12%;color:#c1c6d5;opacity:.12;font:8px/2 ui-monospace,monospace;letter-spacing:.2em;pointer-events:none}',
'.vr-floor{position:absolute;left:0;right:0;bottom:0;height:14%;background:#202c43;border-top:2px solid #465570;box-shadow:none}.vr-floor:before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 159px,#35425b 160px,#35425b 161px,transparent 162px);opacity:.8}.vr-floor:after{content:"";position:absolute;left:0;right:0;top:48%;height:1px;background:#35425b;opacity:.65}',
'.vr-window{position:absolute;left:5%;top:23%;width:28%;height:43%;overflow:hidden;border:8px solid #111a2c;outline:1px solid #8991a855;background:#34435e;box-shadow:0 0 22px #8e9fbd1c,inset 0 0 20px #090d19}',
'.vr-window:after{content:"";position:absolute;left:50%;top:0;bottom:0;width:3px;background:#18233a;box-shadow:0 0 0 1px #8991a833}.vr-sill{position:absolute;left:-5px;right:-5px;bottom:-3px;height:13px;background:#46536c}',
'.vr-shard{position:absolute;width:var(--w);height:var(--h);left:var(--x);top:var(--y);background:linear-gradient(135deg,#d8e2f0cc,#8fa5c21a 65%,#aebbd18c);clip-path:polygon(50% 0,100% 35%,72% 100%,0 72%);opacity:var(--o);filter:drop-shadow(0 0 5px #aebbd155);animation:vrDrift var(--d) linear infinite;animation-delay:var(--delay)}@keyframes vrDrift{to{transform:translate(var(--dx),130px) rotate(190deg)}}',
'.vr-windowGlow{position:absolute;left:2%;top:20%;width:34%;height:51%;background:radial-gradient(ellipse,#91a8d033,transparent 68%);filter:blur(18px)}',
'.vr-bed{position:absolute;left:0;bottom:12%;width:40%;height:22%;z-index:2}.vr-bed:before{content:"";position:absolute;left:0;right:0;bottom:0;height:12%;background:#26344d;border-top:1px solid #71809a;box-shadow:0 5px 10px #090d19aa}.vr-head{position:absolute;left:0;top:0;width:12%;height:100%;background:#501c32;border:1px solid #8d5268;box-shadow:inset -4px 0 #090d1922}.vr-mattress{position:absolute;left:9%;right:0;bottom:10%;height:56%;border:1px solid #8991a8;background:#8991a8;box-shadow:0 3px 7px #090d1966;z-index:1}.vr-mattress:after{content:"";position:absolute;left:0;right:0;top:5px;height:1px;background:#e8e1e655;box-shadow:0 3px 8px #090d1922}.vr-blanket{position:absolute;left:36%;right:1%;bottom:12%;height:48%;z-index:2;background:#35445f;border-top:2px solid #c9718f;border-left:1px solid #71809a;box-shadow:inset 0 -8px #501c3228,inset 8px 0 #8991a811}.vr-blanket:before{content:"";position:absolute;left:18%;top:0;width:1px;height:100%;background:#aeb7c933;box-shadow:9px 0 #090d1922,11px 0 #aeb7c91a}.vr-blanket:after{content:"";position:absolute;left:0;right:0;top:12%;height:1px;background:#aeb7c944}.vr-pillow{position:absolute;left:13%;bottom:56%;width:21%;height:20%;z-index:4;border:1px solid #d0cbd8;border-radius:4px;background:linear-gradient(145deg,#c1bdcc 0%,#9a97ad 72%);box-shadow:0 4px 7px #090d1966,inset 0 2px #e8e1e688,inset 0 -4px #501c3228;transform:rotate(-2deg)}.vr-pillow:after{content:"";position:absolute;left:18%;right:18%;top:50%;height:1px;background:#e8e1e655;box-shadow:0 2px 3px #501c3222}',
'.vr-desk{position:absolute;right:7%;bottom:19%;width:31%;height:5%;background:#465570;border:1px solid #71809a;box-shadow:0 4px 10px #090d19}.vr-desk:before{content:"";position:absolute;left:7%;right:7%;top:100%;height:65px;border-left:6px solid #26344d;border-right:6px solid #26344d}',
'.vr-lamp{position:absolute;right:8%;bottom:24%;width:38px;height:65px;z-index:4}.vr-lamp:before{content:"";position:absolute;left:15px;bottom:0;width:7px;height:39px;background:#59647d}.vr-lamp:after{content:"";position:absolute;left:1px;top:0;width:35px;height:22px;border-radius:50% 50% 5px 5px;background:#a6adbd;box-shadow:0 0 16px 6px #c0bfd022,0 0 42px 18px #aab4d010}',
'.vr-board{position:absolute;right:7%;top:51%;width:31%;height:23%;z-index:3;background:#26344d;border:5px solid #465570;box-shadow:0 3px 9px #090d19,inset 0 0 0 1px #71809a}.vr-board:before{content:"";position:absolute;left:9%;right:9%;top:18%;height:1px;background:#8991a822;box-shadow:0 24px 0 #8991a81a,0 48px 0 #8991a81a}.vr-board-note{position:absolute;left:12%;top:27%;width:22%;height:30%;background:#9a97ad;border:1px solid #c9718f;transform:rotate(-3deg);box-shadow:2px 3px 4px #090d1966}.vr-board-note:after{content:"";position:absolute;left:18%;right:18%;top:35%;height:1px;background:#35445f;box-shadow:0 5px #35445f,0 10px #35445f}.vr-board-pin{position:absolute;left:43%;top:24%;width:7px;height:7px;border-radius:50%;background:#c9718f;box-shadow:0 1px 3px #090d19}.vr-shelves{position:absolute;right:2%;top:27%;width:9%;height:20%;z-index:3}.vr-shelf{position:absolute;right:0;width:100%;height:6px;background:#465570;border:1px solid #71809a;box-shadow:0 2px 4px #090d19}.vr-shelf.a{top:8%}.vr-shelf.b{top:66%}.vr-shelf-book{position:absolute;bottom:6px;width:13%;height:34%;background:#501c32;border:1px solid #8d5268;box-shadow:1px 1px 2px #090d1966}.vr-shelf-book.one{left:14%}.vr-shelf-book.two{left:30%;height:29%;background:#9a97ad}.vr-shelf-book.three{left:48%;height:38%;background:#35445f;border-color:#71809a}',
'',
'.vr-chair{position:absolute;right:16%;bottom:13%;width:12%;height:13%;border-radius:2px;background:#3b4962;border:1px solid #697791;z-index:4}',
'.vr-lightpool{position:absolute;right:5%;bottom:9%;width:45%;height:46%;background:radial-gradient(ellipse,#9aabc522,transparent 70%);filter:blur(15px)}.vr-ambient{position:absolute;inset:0;z-index:8;pointer-events:none;background:linear-gradient(90deg,#090d1944,transparent 36%,#090d1944),radial-gradient(ellipse at 55% 50%,transparent 43%,#05081166 100%)}',
'.vr-caption{position:absolute;left:28px;bottom:20px;z-index:15;color:#aeb7c977;font:9px ui-monospace;letter-spacing:.12em}',
'.vr-stage #retoyesVisitor{position:absolute!important;left:48%!important;top:54%!important;right:auto!important;bottom:auto!important;z-index:12!important;width:170px!important;transition:left 2.4s ease,top 2.4s ease!important}.vr-stage #retoyesVisitor.is-away{display:block!important}.vr-stage #retoyesVisitor__toggle{width:170px!important;height:190px!important}',
'@media(max-width:700px){.vr-stage{width:94vw;height:64vh;min-height:320px}.vr-window{left:4%;width:34%;height:36%;top:22%}.vr-bed{left:0;width:46%;height:19%;bottom:12%}.vr-desk{right:5%;width:34%}.vr-lamp{right:6%;bottom:24%}.vr-shelves{right:5%;width:31%;top:25%}.vr-stage #retoyesVisitor{left:48%!important;top:54%!important;width:145px!important}.vr-stage #retoyesVisitor #retoyesVisitor__toggle{width:145px!important;height:165px!important}}}',
'@media(prefers-reduced-motion:reduce){#visitorRoomEntry,.vr-shard{animation:none!important}}'
].join('\n');
const style=document.createElement("style");style.id="retoyes-visitor-room-style";style.textContent=css;
style.textContent += `
.vr-shard-float{transform-box:fill-box;transform-origin:center;animation:vrShardDrift 11s ease-in-out infinite alternate,vrShardTurn 19s linear infinite;will-change:transform}
.vr-shard-b{animation-duration:15s,27s;animation-delay:-5s,-8s}
.vr-shard-c{animation-duration:18s,31s;animation-delay:-9s,-13s}
.vr-shard-d{animation-duration:13s,23s;animation-delay:-3s,-4s}
@keyframes vrShardDrift{0%{translate:-3px 4px}50%{translate:5px -7px}100%{translate:-4px -12px}}
@keyframes vrShardTurn{from{rotate:-5deg}to{rotate:8deg}}
.vr-rift-hit{position:absolute;left:48.3%;top:31%;width:7.2%;height:14%;z-index:11;cursor:pointer;border:1px solid transparent;border-radius:50%;background:transparent;outline:none;transition:background .25s,box-shadow .25s}
.vr-rift-hit:hover,.vr-rift-hit:focus-visible{background:#c6b1dc0c;box-shadow:0 0 22px #c6b1dc35,inset 0 0 12px #d97d9c22}
.vr-rift-hit:focus-visible{outline:1px solid #d6b8e688;outline-offset:3px}
.vr-rift-wave{position:absolute;inset:0;z-index:9;pointer-events:none;opacity:0;background:radial-gradient(ellipse at 51% 37%,#c6b1dc35 0,transparent 20%),linear-gradient(100deg,transparent 42%,#c6b1dc12 50%,transparent 58%);mix-blend-mode:screen}
.vr-stage.vr-rift-active .vr-rift-wave{animation:vrRiftWave 2.25s ease-out}
.vr-stage.vr-rift-active .vr-rift-mark{animation:vrRiftMark 2.25s ease-out}
.vr-stage.vr-rift-active .vr-shard-float{animation-duration:1.1s,1.5s;filter:drop-shadow(0 0 8px #d6b8e699)}
.vr-stage.vr-rift-active .vr-shard-a{translate:-4px 3px}
.vr-stage.vr-rift-active .vr-shard-b{translate:5px -4px}
.vr-stage.vr-rift-active .vr-shard-c{translate:-3px -5px}
@keyframes vrRiftWave{0%{opacity:0;transform:scale(.94)}18%{opacity:1}70%{opacity:.5}100%{opacity:0;transform:scale(1.08)}}
@keyframes vrRiftMark{0%,100%{opacity:.42;filter:none}18%,48%{opacity:1;filter:drop-shadow(0 0 8px #d6b8e6)}}
.vr-stage.vr-rift-active #retoyesVisitor{filter:drop-shadow(0 0 12px #c6b1dc66)}
@media(prefers-reduced-motion:reduce){.vr-shard-float,.vr-stage.vr-rift-active .vr-rift-wave,.vr-stage.vr-rift-active .vr-rift-mark{animation:none!important}.vr-stage.vr-rift-active .vr-rift-wave{opacity:.2}}

.vr-stage{width:min(800px,92vw,calc(64vh * 1.7777778));height:auto;min-height:0;max-height:64vh;aspect-ratio:16/9;background:#182338;border:1px solid #53617a;box-shadow:0 28px 100px #000b,0 0 45px #53648222,inset 0 0 55px #090d1966}
.vr-art{position:absolute;inset:0;width:100%;height:100%;display:block;z-index:0}
.vr-art-vignette{position:absolute;inset:0;z-index:8;pointer-events:none;background:linear-gradient(90deg,#090d192b,transparent 35%,#090d1928),radial-gradient(ellipse at 52% 48%,transparent 48%,#05081155 100%)}
.vr-caption{left:3.5%;bottom:4%;z-index:10;color:#c1c6d588;text-shadow:0 1px 4px #080d18;font-size:clamp(6px,1.1vw,9px)}
.vr-stage #retoyesVisitor{z-index:12!important}
.vr-top{z-index:18}.vr-close{z-index:20}
@media(max-width:700px){.vr-stage{width:min(94vw,calc(64vh * 1.7777778));height:auto;min-height:0;max-height:64vh;aspect-ratio:16/9}.vr-stage #retoyesVisitor{left:48%!important;top:54%!important;width:clamp(105px,19vw,145px)!important}.vr-stage #retoyesVisitor #retoyesVisitor__toggle{width:100%!important;height:auto!important;min-height:135px}}
.vr-firefly{transform-box:fill-box;transform-origin:center;opacity:.72;filter:drop-shadow(0 0 3px #f0dfbd88);animation:vrFireflyDrift 7.8s ease-in-out infinite,vrFireflyGlow 4.6s ease-in-out infinite;will-change:transform,opacity}
.vr-firefly-b{animation-duration:9.4s,5.8s;animation-delay:-3.2s,-1.7s}
.vr-firefly-c{animation-duration:11.2s,6.4s;animation-delay:-6.1s,-4.2s}
.vr-firefly-d{animation-duration:8.7s,5.1s;animation-delay:-2.4s,-2.8s}
.vr-firefly-e{animation-duration:10.1s,7.2s;animation-delay:-7.3s,-5.5s}
@keyframes vrFireflyDrift{0%,100%{transform:translate(0,0)}25%{transform:translate(5px,-7px)}55%{transform:translate(-3px,-13px)}78%{transform:translate(-7px,-4px)}}
@keyframes vrFireflyGlow{0%,100%{opacity:.38;filter:drop-shadow(0 0 2px #f0dfbd55)}38%{opacity:.95;filter:drop-shadow(0 0 7px #ffe6b5cc)}62%{opacity:.58;filter:drop-shadow(0 0 3px #f0dfbd77)}}
@media(prefers-reduced-motion:reduce){.vr-firefly{animation:none!important;opacity:.72}}
`;
document.head.appendChild(style);
style.textContent += `
.vr-stage:after{content:"";position:absolute;inset:0;z-index:10;pointer-events:none;opacity:0;transition:opacity .5s}
.vr-stage.vr-act-window:after{opacity:1;background:radial-gradient(ellipse at 19% 42%,#a9c7ed1c,transparent 23%)}
.vr-stage.vr-act-bed:after{opacity:1;background:radial-gradient(ellipse at 18% 76%,#c6b1dc18,transparent 26%)}
.vr-stage.vr-act-board:after{opacity:1;background:radial-gradient(ellipse at 75% 48%,#c6b1dc12,transparent 23%)}
.vr-stage.vr-act-book:after,.vr-stage.vr-act-cassette:after,.vr-stage.vr-act-magnifier:after,.vr-stage.vr-act-jar:after{opacity:1;background:radial-gradient(ellipse at 86% 68%,#f0dfbd12,transparent 20%)}
.vr-stage.vr-act-window .vr-shard-float{filter:drop-shadow(0 0 8px #c8d9f0aa);animation-duration:6s,12s}
.vr-stage.vr-act-window .vr-firefly{filter:drop-shadow(0 0 8px #ffe6b5);animation-duration:4s,2.8s}
.vr-stage.vr-act-board .vr-art{filter:brightness(1.035)}
.vr-stage.vr-act-book .vr-action-target[data-action="book"],.vr-stage.vr-act-cassette .vr-action-target[data-action="cassette"],.vr-stage.vr-act-magnifier .vr-action-target[data-action="magnifier"],.vr-stage.vr-act-jar .vr-action-target[data-action="jar"]{background:#f0dfbd12;border-color:#f0dfbd55;box-shadow:0 0 20px #f0dfbd33}
.vr-stage.vr-act-bed .vr-action-target[data-action="bed"]{background:#c6b1dc10;border-color:#c6b1dc55;box-shadow:0 0 24px #c6b1dc33}
.vr-stage.vr-act-board .vr-action-target[data-action="board"]{background:#c6b1dc0d;border-color:#c6b1dc44;box-shadow:0 0 22px #c6b1dc22}
.vr-stage.vr-act-window .vr-action-target[data-action="window"]{background:#c6d9f012;border-color:#c6d9f055;box-shadow:0 0 22px #c6d9f033}
.vr-stage.vr-act-cassette .vr-art{animation:vrListenRoom 2.8s ease-in-out infinite}
.vr-stage.vr-act-book .vr-art{animation:vrReadRoom 4.5s ease-in-out infinite}
.vr-stage.vr-act-magnifier .vr-art{animation:vrInspectRoom 3.6s ease-in-out infinite}
.vr-stage.vr-act-jar .vr-art{animation:vrJarRoom 3.9s ease-in-out infinite}
@keyframes vrListenRoom{0%,100%{filter:brightness(1)}50%{filter:brightness(1.07)}}
@keyframes vrReadRoom{0%,100%{filter:brightness(1)}50%{filter:brightness(1.025)}}
@keyframes vrInspectRoom{0%,100%{filter:contrast(1)}50%{filter:contrast(1.06)}}
@keyframes vrJarRoom{0%,100%{filter:brightness(1)}50%{filter:brightness(1.06)}}
@media(prefers-reduced-motion:reduce){.vr-stage.vr-act-cassette .vr-art,.vr-stage.vr-act-book .vr-art,.vr-stage.vr-act-magnifier .vr-art,.vr-stage.vr-act-jar .vr-art{animation:none!important}}
`;

style.textContent += `
/* Rest: a brief curled hover, still suspended in the air */
.vr-stage #retoyesVisitor.scene-resting #retoyesVisitor__art .visitor-body-group,
.vr-stage #retoyesVisitor.scene-sleeping #retoyesVisitor__art .visitor-body-group{animation:vrRestDrift 5.6s ease-in-out infinite!important;transform-origin:50% 82%}
.vr-stage #retoyesVisitor.scene-resting #retoyesVisitor__art .visitor-mantle,
.vr-stage #retoyesVisitor.scene-sleeping #retoyesVisitor__art .visitor-mantle{animation:vrCloakRest 7.2s ease-in-out infinite!important;transform-origin:50% 8%}
.vr-stage #retoyesVisitor.scene-resting #retoyesVisitor__art .wing.left,
.vr-stage #retoyesVisitor.scene-sleeping #retoyesVisitor__art .wing.left{animation:vrWingRestLeft 6.5s ease-in-out infinite!important;transform-origin:90% 55%}
.vr-stage #retoyesVisitor.scene-resting #retoyesVisitor__art .wing.right,
.vr-stage #retoyesVisitor.scene-sleeping #retoyesVisitor__art .wing.right{animation:vrWingRestRight 6.5s ease-in-out infinite!important;transform-origin:10% 55%}
.vr-stage #retoyesVisitor.scene-resting #retoyesVisitor__art .ground-shadow,
.vr-stage #retoyesVisitor.scene-sleeping #retoyesVisitor__art .ground-shadow{animation:vrRestShadow 5.6s ease-in-out infinite!important}
.vr-stage #retoyesVisitor.scene-sleeping #retoyesVisitor__art .visitor-eye{animation:vrRestEye 5.8s ease-in-out infinite!important;transform-origin:center}
@keyframes vrRestDrift{0%,100%{transform:translateY(0) rotate(-4deg) scale(1)}25%{transform:translateY(5px) rotate(-7deg) scale(.97)}52%{transform:translateY(7px) rotate(-3deg) scale(.965)}78%{transform:translateY(2px) rotate(1deg) scale(.99)}}
@keyframes vrCloakRest{0%,100%{transform:rotate(0) scaleX(1)}30%{transform:rotate(-2deg) scaleX(1.025)}65%{transform:rotate(1.2deg) scaleX(.985)}}
@keyframes vrWingRestLeft{0%,100%{transform:rotate(0)}35%{transform:rotate(5deg)}70%{transform:rotate(2deg)}}
@keyframes vrWingRestRight{0%,100%{transform:rotate(0)}35%{transform:rotate(-5deg)}70%{transform:rotate(-2deg)}}
@keyframes vrRestShadow{0%,100%{transform:scaleX(1);opacity:.34}50%{transform:scaleX(.88);opacity:.22}}

@keyframes vrRestEye{0%,8%,100%{transform:scaleY(.12)}18%,72%{transform:scaleY(.055)}82%{transform:scaleY(.16)}}
@media(prefers-reduced-motion:reduce){.vr-stage #retoyesVisitor.scene-resting #retoyesVisitor__art *, .vr-stage #retoyesVisitor.scene-sleeping #retoyesVisitor__art *{animation:none!important}}
`;
style.textContent += `
.vr-action-target.is-activated{background:#f1dfc51c!important;border-color:#f1dfc588!important;box-shadow:0 0 26px #f1dfc555!important}
.vr-stage.vr-react-window .vr-shard-float{filter:drop-shadow(0 0 10px #d7e5ff);animation-duration:3.8s,8s}
.vr-stage.vr-react-window .vr-firefly{filter:drop-shadow(0 0 10px #ffe6a8);animation-duration:2.4s,1.8s}
.vr-stage.vr-react-bed:after{opacity:1;background:radial-gradient(ellipse at 18% 77%,#c6b1dc25,transparent 30%)}
.vr-stage.vr-react-board:after{opacity:1;background:radial-gradient(ellipse at 76% 46%,#c6b1dc20,transparent 25%)}
.vr-stage.vr-react-book:after,.vr-stage.vr-react-cassette:after,.vr-stage.vr-react-magnifier:after,.vr-stage.vr-react-jar:after{opacity:1;background:radial-gradient(ellipse at 84% 69%,#f0dfbd20,transparent 22%)}
#retoyesVisitor.vr-object-noticed{filter:drop-shadow(0 0 12px #d8c8ef66)}
#retoyesVisitor.vr-object-noticed #retoyesVisitor__toggle{animation:vrNoticeTilt 1.05s ease-in-out}
#retoyesVisitor.vr-object-curious .wing{animation:vrCuriousWing 1.2s ease-in-out}
@keyframes vrNoticeTilt{0%,100%{transform:translateY(0) rotate(0)}35%{transform:translateY(-5px) rotate(-3deg)}68%{transform:translateY(-2px) rotate(2deg)}}
@keyframes vrCuriousWing{0%,100%{transform:rotate(0)}35%{transform:rotate(-6deg)}70%{transform:rotate(3deg)}}
.vr-stage #retoyesVisitor.scene-resting #retoyesVisitor__toggle,.vr-stage #retoyesVisitor.scene-sleeping #retoyesVisitor__toggle{animation:vrSoftRest 6s ease-in-out infinite!important;transform-origin:50% 85%}
.vr-stage #retoyesVisitor.scene-resting #retoyesVisitor__couch,.vr-stage #retoyesVisitor.scene-sleeping #retoyesVisitor__couch{transition:opacity 1.8s ease,transform 1.8s cubic-bezier(.2,.7,.2,1)!important}
.vr-stage #retoyesVisitor.scene-sleeping .visitor-eye{animation:vrRestEye 5.8s ease-in-out infinite!important;transform-origin:center}
.vr-stage #retoyesVisitor.scene-sleeping .wing{animation:vrRestWing 7s ease-in-out infinite}
@keyframes vrSoftRest{0%,100%{transform:translateY(0) rotate(0) scale(1)}24%{transform:translateY(2px) rotate(-1.2deg) scale(.99)}52%{transform:translateY(3px) rotate(0) scale(.985)}78%{transform:translateY(1px) rotate(1deg) scale(.995)}}
@keyframes vrRestEye{0%,12%,100%{transform:scaleY(.12)}20%,75%{transform:scaleY(.08)}84%{transform:scaleY(.16)}}
@keyframes vrRestWing{0%,100%{transform:rotate(0) scaleY(1)}45%{transform:rotate(1.5deg) scaleY(.97)}}
`;
style.textContent += `
.vr-action-layer{position:absolute;inset:0;z-index:11;pointer-events:none}
.vr-action-target{position:absolute;display:block;padding:0;border:1px solid transparent;background:transparent;pointer-events:auto;cursor:pointer;border-radius:5px;transition:background .25s,border-color .25s,box-shadow .25s}
.vr-action-target:hover,.vr-action-target:focus-visible{background:#d6b8e60d;border-color:#d6b8e655;box-shadow:0 0 18px #d6b8e633;outline:none}
.vr-stage #retoyesVisitor.vr-room-moving{transition:left 2.35s cubic-bezier(.2,.72,.2,1),top 2.35s cubic-bezier(.2,.72,.2,1),filter 1s!important}
.vr-stage #retoyesVisitor.is-curious #retoyesVisitor__toggle{animation:visitor-activity-float 3.8s ease-in-out infinite}
.vr-stage #retoyesVisitor.is-listening .wing{animation:visitor-wing-life 2.7s ease-in-out infinite}
.vr-stage #retoyesVisitor.is-settling #retoyesVisitor__toggle{transform:translateY(5px) scale(.97)}
@media(max-width:700px){.vr-action-target{border-radius:3px}}
@media(prefers-reduced-motion:reduce){.vr-stage #retoyesVisitor.vr-room-moving{transition:none!important}}
`;

const entry=document.createElement("button");entry.id="visitorRoomEntry";entry.type="button";entry.textContent="РАЗЛОМ";document.body.appendChild(entry);
const travelRiftStyle=document.createElement("style");
travelRiftStyle.textContent=`
#visitorTravelRift{position:fixed;z-index:9997;width:140px;height:150px;padding:0;border:0;background:transparent;cursor:pointer;transform:translate(-50%,-50%);filter:drop-shadow(0 0 12px #9b6d9b66);animation:none}
#visitorTravelRift svg{display:block;width:100%;height:100%;overflow:visible}
#visitorTravelRift .rift-core{transform-box:fill-box;transform-origin:center;animation:visitorRiftOpen 3.2s ease-in-out both}
#visitorTravelRift .rift-seam{transform-box:fill-box;transform-origin:center;animation:visitorRiftSeam 3.2s ease-in-out both}
#visitorTravelRift .rift-flash{transform-box:fill-box;transform-origin:center;animation:visitorRiftFlash 3.2s ease-out both}
#visitorTravelRift .rift-mote{opacity:0;animation:visitorRiftMote 2.2s ease-out both}
#visitorTravelRift .rift-mote:nth-child(2){animation-delay:.08s}
#visitorTravelRift:hover{filter:drop-shadow(0 0 19px #c6a0c6aa)}
@keyframes visitorRiftOpen{0%{opacity:0;transform:scale(.04,.12)}18%{opacity:1;transform:scale(1,.94)}35%,76%{opacity:.96;transform:scale(1,1)}100%{opacity:0;transform:scale(.08,.16)}}
@keyframes visitorRiftSeam{0%,10%{opacity:0;transform:scaleY(.08)}22%,76%{opacity:.9;transform:scaleY(1)}100%{opacity:0;transform:scaleY(.08)}}
@keyframes visitorRiftFlash{0%,16%,100%{opacity:0;transform:scale(.2,.4)}24%{opacity:.95;transform:scale(1.1,1)}38%,76%{opacity:0;transform:scale(.8,.8)}}
@keyframes visitorRiftMote{0%,15%{opacity:0;transform:translate(0,0)}35%{opacity:.9}100%{opacity:0;transform:translate(var(--dx),var(--dy))}}
@media(prefers-reduced-motion:reduce){#visitorTravelRift .rift-core{animation:none;opacity:.8;transform:none}#visitorTravelRift .rift-seam{animation:none;opacity:.8;transform:none}#visitorTravelRift .rift-flash,#visitorTravelRift .rift-mote{display:none}}
`;
document.head.appendChild(travelRiftStyle);
let pendingTravelPage=null,travelRiftTimer=0;
function removeTravelRift(){window.clearTimeout(travelRiftTimer);document.getElementById("visitorTravelRift")?.remove();pendingTravelPage=null}
function showTravelRift(targetPage){
  if(!/^(index|music|works|memories|friends|guestbook)\.html$/.test(targetPage))return;
  removeTravelRift();
  pendingTravelPage=targetPage;
  const node=stranger(),rect=node?.getBoundingClientRect();
  if(!node||!rect||node.classList.contains("is-away")||rect.width<1||rect.height<1)return;
  const rift=document.createElement("button");
  rift.id="visitorTravelRift";rift.type="button";
  rift.setAttribute("aria-label","Последовать за Незнакомцем или заглянуть в его комнату");
  rift.innerHTML = '<svg viewBox="0 0 100 140" preserveAspectRatio="none" aria-hidden="true"><defs><radialGradient id="travelRiftAbyss" cx="50%" cy="50%" r="65%"><stop offset="0" stop-color="#08050d"/><stop offset=".58" stop-color="#24152e"/><stop offset=".86" stop-color="#6b4064"/><stop offset="1" stop-color="#a86d91" stop-opacity=".9"/></radialGradient><linearGradient id="travelRiftSeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c3a4cf" stop-opacity="0"/><stop offset=".5" stop-color="#faf0fc"/><stop offset="1" stop-color="#c3a4cf" stop-opacity="0"/></linearGradient><radialGradient id="travelRiftGlow"><stop stop-color="#a86d91" stop-opacity=".42"/><stop offset="1" stop-color="#0d0e16" stop-opacity="0"/></radialGradient></defs><ellipse cx="50" cy="126" rx="35" ry="5.5" fill="url(#travelRiftGlow)"/><g transform="translate(50 70) scale(2.05)"><path class="rift-core" d="M.4-26.2 5.6-18.8 3.4-14.6 10.8-9.2 7.2-4.1 12.6 1.6 6.4 7.4 9.8 14.2 4.1 20.2 .9 26-3.5 19.4-8.6 14.8-5.8 8.5-11.9 2.8-7.4-3.2-10.5-10.6-4.6-15.4-6.2-20.5Z" fill="url(#travelRiftAbyss)" stroke="#cfaed4" stroke-width="1.25" stroke-linejoin="miter"/><path d="M.1-15.5 3.6-8.2 1.1-3.8 5.2 2.4 2.2 9.8-.7 14.6-3.4 7.6-5.5 1.5-2.3-5.4-3.8-11.2Z" fill="#b77ba3" opacity=".28"/><polyline class="rift-seam" points=".4,-26.5 -2.2,-17.5 1.8,-9.5 -3.6,-1.5 2.4,6.5 -1.4,15.5 .9,26" fill="none" stroke="url(#travelRiftSeam)" stroke-width="1.35" stroke-linecap="round"/><polyline class="rift-flash" points=".2,-19 -2.5,-11.5 2.1,-4.2 -3.1,3.6 1.7,11.4 -.6,18.5" fill="none" stroke="#f7eaf9" stroke-width="2.1" stroke-linecap="round"/><circle class="rift-mote" cx="2" cy="-5" r="1" fill="#ebd2e8" style="--dx:12px;--dy:-14px"/><circle class="rift-mote" cx="-2" cy="-7" r=".9" fill="#cca9de" style="--dx:-12px;--dy:-15px"/><circle class="rift-mote" cx="2" cy="4" r=".9" fill="#deabd0" style="--dx:13px;--dy:10px"/><circle class="rift-mote" cx="-2" cy="7" r=".85" fill="#d7c4ed" style="--dx:-11px;--dy:14px"/></g></svg>';
  rift.title="Разлом ещё открыт";
  rift.style.width=Math.max(140,rect&&rect.width?rect.width*1.45:140)+"px";
  rift.style.height=Math.max(150,rect&&rect.height?rect.height*1.3:150)+"px";
  rift.style.left=(rect.left+rect.width/2)+"px";
  rift.style.top=(rect.top+rect.height/2)+"px";
  rift.addEventListener("click",()=>{
    if(!pendingTravelPage)return;
    choice.querySelector("h2").textContent="Ты заметил разлом";
    choice.querySelector("p").textContent="Незнакомец уже ушёл на другую страницу. Проход ещё держится.";
    choice.dataset.riftType="travel";
    choice.querySelector('[data-route="follow"]').textContent="Последовать за ним";
    choice.querySelector('[data-route="corner"]').textContent="Войти в его комнату";
    hideEntry();choice.hidden=false;
  });
  document.body.appendChild(rift);
  travelRiftTimer=window.setTimeout(removeTravelRift,3300);
}
window.addEventListener("retoyes:visitor-life-change",event=>{
  const detail=event.detail;
  if(detail&&detail.here===false&&detail.state&&detail.state.page)showTravelRift(detail.state.page);
});

const choice=document.createElement("section");choice.id="visitorRoomChoice";choice.hidden=true;choice.innerHTML='<button class="choice-close" type="button" aria-label="Закрыть окно" title="Закрыть">×</button><h2>Ты заметил разлом</h2><p>Незнакомец уже исчез за ним. Но проход ещё не закрылся.</p><button type="button" data-route="follow">Последовать за ним</button><button type="button" data-route="corner">Заглянуть в его уголок</button>';document.body.appendChild(choice);choice.querySelector(".choice-close").addEventListener("click",()=>{choice.hidden=true;});
const room=document.createElement("section");room.id="visitorRoom";room.setAttribute("aria-label","Личная комната Незнакомца");
room.innerHTML = `
<div class="vr-top">A QUIET PLACE // UNKNOWN SPACE</div>
<button class="vr-close" type="button">ЗАКРЫТЬ ×</button>
<div class="vr-stage" aria-label="Комната Незнакомца">
<svg class="vr-art" viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<defs>
<linearGradient id="v5wall" x2="0" y2="1"><stop stop-color="#182338"/><stop offset="1" stop-color="#22314c"/></linearGradient>
<radialGradient id="v5void" cx="42%" cy="42%" r="68%"><stop stop-color="#445d8a" stop-opacity=".9"/><stop offset=".52" stop-color="#1e2d48" stop-opacity=".96"/><stop offset="1" stop-color="#0b111e"/></radialGradient>
<linearGradient id="v5glass" x2="1" y2="1"><stop stop-color="#dce7f7" stop-opacity=".16"/><stop offset=".5" stop-color="#9fb4d6" stop-opacity=".02"/><stop offset="1" stop-color="#dce7f7" stop-opacity=".12"/></linearGradient>
<radialGradient id="v5warm" cx="78%" cy="62%" r="36%"><stop stop-color="#f2d6a2" stop-opacity=".23"/><stop offset=".55" stop-color="#d88b9b" stop-opacity=".08"/><stop offset="1" stop-color="#d88b9b" stop-opacity="0"/></radialGradient>
<linearGradient id="v5cone" x1=".5" y1="0" x2=".5" y2="1"><stop stop-color="#f6dfb2" stop-opacity=".48"/><stop offset=".55" stop-color="#e3a688" stop-opacity=".2"/><stop offset="1" stop-color="#c9718f" stop-opacity="0"/></linearGradient>
<radialGradient id="v5bulb"><stop stop-color="#fff0cf" stop-opacity=".8"/><stop offset=".55" stop-color="#f0c88b" stop-opacity=".28"/><stop offset="1" stop-color="#f0c88b" stop-opacity="0"/></radialGradient>
<pattern id="v5pattern" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M24 6 42 24 24 42 6 24Z" fill="none" stroke="#8991a8" stroke-opacity=".055" stroke-width=".8"/><circle cx="24" cy="24" r=".8" fill="#c6b1dc" fill-opacity=".08"/></pattern>
<clipPath id="v5window"><rect x="40" y="103" width="224" height="193"/></clipPath>
</defs>
<rect width="800" height="450" fill="url(#v5wall)"/><rect y="36" width="800" height="351" fill="url(#v5pattern)"/><rect y="36" width="800" height="351" fill="url(#v5warm)"/>
<rect width="800" height="36" fill="#101828"/><path d="M0 36H800" stroke="#8991a8" stroke-opacity=".35"/><rect y="387" width="800" height="63" fill="#1d283e"/><path d="M0 387H800" stroke="#5c6d8c" stroke-width="2"/>
<path d="M40 103H264L355 387H40Z" fill="#aebbd1" opacity=".12"/>
<g clip-path="url(#v5window)"><rect x="40" y="103" width="224" height="193" fill="url(#v5void)"/>
<path d="M86 151Q128 135 188 137T154 217Q108 241 82 211" fill="none" stroke="#c6b1dc" stroke-opacity=".22" stroke-dasharray="2 3"/>
<g class="vr-shard-float vr-shard-a" fill="#546a91" stroke="#e2ebf7" stroke-width="1.1"><path d="m64 139 28-12 16 22-24 22-24-12Z"/></g>
<g class="vr-shard-float vr-shard-b" fill="#5c739c" stroke="#e2ebf7" stroke-width="1.1"><path d="m134 199 32-12 16 24-24 24-30-14Z"/></g>
<g class="vr-shard-float vr-shard-c" fill="#546a91" stroke="#e2ebf7" stroke-width="1.1"><path d="m196 229 28-8 12 24-26 12-20-14Z"/></g>
<g class="vr-shard-float vr-shard-d"><path d="m176 125 26-6 10 18-22 10-18-8Z" fill="#6b7fa3" stroke="#c6b1dc"/></g><path d="m52 288 76-177h30l-76 177Z" fill="url(#v5glass)"/>
<g fill="#e2ebf7"><circle cx="124" cy="157" r="1.4"/><circle cx="216" cy="179" r="1.2"/><circle cx="108" cy="259" r="1.5"/></g></g>
<rect x="40" y="103" width="224" height="193" fill="none" stroke="#101828" stroke-width="8"/><rect x="45" y="108" width="214" height="183" fill="none" stroke="#9fb4d6" stroke-opacity=".28"/>
<path d="M152 107V292" stroke="#18233a" stroke-width="3.5"/><path d="M154 107V292" stroke="#aebbd1" stroke-opacity=".22"/><rect x="35" y="283" width="234" height="13" fill="#4d5d7a" stroke="#18233a"/>
<path d="M330 36V72" stroke="#d6b8e6" stroke-dasharray="2 2"/><path d="M330 72a8.5 8.5 0 1 0 7.5 12 6.5 6.5 0 1 1-7.5-12Z" fill="#d6b8e6" fill-opacity=".6"/>
<g class="vr-rift-mark" opacity=".42" fill="none" stroke-linecap="round"><path d="m406 154 9 11-7 11 11 11" stroke="#c6b1dc"/><path d="m415 165 9-3" stroke="#d97d9c"/><circle cx="408" cy="176" r="1.3" fill="#e8d59a" stroke="none"/></g>
<!-- bed -->
<rect y="294" width="38" height="98" fill="#5a1e38" stroke="#9e5c75" stroke-width="1.5"/><path d="M8 306V382" stroke="#9e5c75" stroke-opacity=".4"/>
<rect x="26" y="379" width="296" height="8" fill="#25324a" stroke="#536482"/><rect x="28" y="332" width="292" height="47" fill="#929bb0" stroke="#c5c9d6" stroke-width="1.2"/>
<path d="M28 339H320M28 372H320" stroke="#e8e1e6" stroke-opacity=".3"/><rect x="115" y="339" width="202" height="40" fill="#3a4b69" stroke="#7d8da8"/><path d="M115 339H317" stroke="#d97d9c" stroke-width="2.5"/>
<path d="M148 340V378M176 340V378M204 340V378" stroke="#aebbd1" stroke-opacity=".22"/><rect x="42" y="318" width="67" height="20" rx="4" transform="rotate(-2 42 318)" fill="#cfcad9" stroke="#e8e1e6"/>
<path d="m52 328 46-1" stroke="#7d8da8" stroke-opacity=".45" stroke-dasharray="2 2"/><path d="M235 358q35-4 73 2v18q-38-5-73-1Z" fill="#6f617d" stroke="#d97d9c"/>
<!-- keepsakes -->
<g transform="translate(734 88)"><path d="M0 0H66M0 54H66" stroke="#4f607d" stroke-width="5"/><rect x="8" y="-14" width="9" height="14" fill="#5a1e38" stroke="#9e5c75"/><path d="M36-10h6l2 4v6H34v-6Z" fill="#a8c3d0" fill-opacity=".25" stroke="#c6b1dc"/><circle cx="39" cy="-3" r="1.6" fill="#f0dfbd"/><rect x="28" y="38" width="9" height="16" fill="#3a4b69" stroke="#7d8da8"/></g>
<!-- memory board -->
<g transform="translate(486 178)"><rect width="236" height="84" fill="#2a3954" stroke="#536482" stroke-width="4"/><rect x="6" y="6" width="224" height="72" fill="none" stroke="#8991a8" stroke-opacity=".25"/>
<rect x="24" y="18" width="54" height="32" transform="rotate(-7 24 18)" fill="#aba8bf" stroke="#d97d9c"/><path d="m31 27 35-1m-35 8 27-1" stroke="#35445f" stroke-width="1.2"/><circle cx="49" cy="17" r="3.8" fill="#d97d9c"/>
<rect x="116" y="26" width="48" height="28" transform="rotate(6 116 26)" fill="#8b95b0" stroke="#c6b1dc"/><path d="m123 35 31 1" stroke="#25324a"/><circle cx="140" cy="26" r="3.4" fill="#d6b8e6"/><path d="m190 25 8 13-8 14-8-14Z" fill="#c6b1dc" fill-opacity=".65" stroke="#e8effa"/></g>
<!-- desk and lamp -->
<path d="M712 262H746L786 324H652Z" fill="url(#v5cone)"/><circle cx="729" cy="265" r="27" fill="url(#v5bulb)"/>
<path d="M548 324V387M754 324V387" stroke="#283650" stroke-width="7"/><rect x="530" y="302" width="242" height="22" fill="#4f607d" stroke="#8991a8" stroke-width="1.2"/><path d="M531 304H771M531 323H771" stroke="#c5d1e3" stroke-opacity=".35"/>
<g transform="translate(628 294) rotate(-6)"><rect width="28" height="8" rx="1" fill="#5a1e38" stroke="#9e5c75"/><path d="M3 4H25" stroke="#f0dfbd" stroke-opacity=".55"/></g>
<g transform="translate(666 296) rotate(5)"><rect width="22" height="6" rx="1" fill="#d8d3e3" stroke="#9aa5bd"/><path d="M3 3H18" stroke="#35445f"/></g>
<circle cx="698" cy="298" r="3" fill="none" stroke="#f0dfbd"/><path d="m703 295 10 2-3 4-6-1Z" fill="#c6b1dc" stroke="#fff0cf"/>
<rect x="720" y="297" width="18" height="5" rx="1" fill="#6b7894" stroke="#9aa5bd"/><rect x="726" y="264" width="6" height="33" fill="#6b7894"/><path d="M710 260a19 15 0 0 1 38 0v5h-38Z" fill="#cbb99e" stroke="#f6dfb2" stroke-width="1.1"/><ellipse cx="729" cy="302" rx="46" ry="5" fill="#f6dfb2" fill-opacity=".5"/>
<g transform="translate(506 332)"><rect x="4" y="34" width="88" height="21" rx="4" fill="#32415c" stroke="#697791"/><path d="M0 16q48-8 96 0l-2 21q-46-6-92 0Z" fill="#475978" stroke="#8fa1bf"/><path d="M12 19q36-5 72 0" fill="none" stroke="#c9718f" stroke-opacity=".6" stroke-width="1.4"/></g>
<g fill="#f0dfbd"><circle class="vr-firefly vr-firefly-a" cx="295" cy="175" r="2.5" fill-opacity=".8"/><circle class="vr-firefly vr-firefly-b" cx="458" cy="142" r="1.9" fill-opacity=".7"/><circle class="vr-firefly vr-firefly-c" cx="524" cy="212" r="2.4" fill-opacity=".8"/><circle class="vr-firefly vr-firefly-d" cx="245" cy="255" r="1.9" fill-opacity=".7"/><circle class="vr-firefly vr-firefly-e" cx="645" cy="148" r="2.1" fill-opacity=".75"/></g>
<rect width="800" height="450" fill="none" stroke="#53617a"/>
</svg>
<div class="vr-rift-hit" role="button" tabindex="0" aria-label="Коснуться разлома" title="Коснуться разлома"></div><div class="vr-rift-wave" aria-hidden="true"></div><div class="vr-art-vignette"></div><div class="vr-caption">СВЕТ НЕ ДОХОДИТ ДО ВСЕХ УГЛОВ</div>
</div>`;
document.body.appendChild(room);
const stage=room.querySelector(".vr-stage"),closeButton=room.querySelector(".vr-close");
const stranger=()=>document.getElementById("retoyesVisitor");
let riftBusy=false;
function touchRift(){if(!inside||riftBusy)return;riftBusy=true;stage.classList.remove("vr-rift-active");void stage.offsetWidth;stage.classList.add("vr-rift-active");const node=stranger();if(node){node.classList.add("vr-rift-noticed");window.setTimeout(()=>node.classList.remove("vr-rift-noticed"),1800)}window.setTimeout(()=>{stage.classList.remove("vr-rift-active");riftBusy=false},2350)}
const riftHit=stage.querySelector(".vr-rift-hit");
riftHit.addEventListener("click",touchRift);
riftHit.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();touchRift()}});

let offerTimer=0,cooldownUntil=0,savedParent=null,savedNext=null,savedStyle=null,savedClass=null,inside=false;
const roomActions=[
  {id:"window",label:"Посмотреть в окно",scene:"observing",left:"5%",top:"23%",width:"28%",height:"43%",x:"12%",y:"22%",hold:4300},
  {id:"bed",label:"Отдохнуть на кровати",scene:"resting",left:"0%",top:"67%",width:"40%",height:"20%",x:"8%",y:"55%",hold:16000},
  {id:"board",label:"Изучить доску воспоминаний",scene:"decoding",left:"60%",top:"37%",width:"30%",height:"20%",x:"57%",y:"29%",hold:7600},
  {id:"book",label:"Почитать книгу",scene:"reading",left:"76%",top:"62%",width:"5%",height:"5%",x:"67%",y:"53%",hold:15000},
  {id:"cassette",label:"Послушать кассету",scene:"listening",left:"82%",top:"62%",width:"4%",height:"5%",x:"74%",y:"53%",hold:3800},
  {id:"magnifier",label:"Рассмотреть лупу",scene:"inspecting",left:"86%",top:"62%",width:"4%",height:"5%",x:"79%",y:"53%",hold:4300},
  {id:"jar",label:"Проверить баночку",scene:"collecting",left:"64%",top:"73%",width:"12%",height:"8%",x:"65%",y:"57%",hold:4700}
];
const actionLayer=document.createElement("div");
actionLayer.className="vr-action-layer";
actionLayer.setAttribute("aria-label","Предметы комнаты");
roomActions.forEach(action=>{
  const button=document.createElement("button");
  button.type="button";button.className="vr-action-target";button.dataset.action=action.id;
  button.setAttribute("aria-label",action.label);button.title=action.label;
  button.style.left=action.left;button.style.top=action.top;
  button.style.width=action.width;button.style.height=action.height;
  button.addEventListener("click",()=>reactToRoomObject(action));
  actionLayer.appendChild(button);
});
stage.appendChild(actionLayer);
let lifeTimer=0,activityTimer=0,activeAction=null,lifePaused=false;
let reactionTimer=0;
function reactToRoomObject(action){
  if(!inside)return;
  const node=stranger();
  window.clearTimeout(reactionTimer);
  stage.classList.remove("vr-react-window","vr-react-bed","vr-react-board","vr-react-book","vr-react-cassette","vr-react-magnifier","vr-react-jar");
  stage.classList.add("vr-react-"+action.id);
  const target=actionLayer.querySelector('[data-action="'+action.id+'"]');
  if(target){target.classList.add("is-activated");window.setTimeout(()=>target.classList.remove("is-activated"),1300)}
  if(node){
    node.classList.remove("vr-object-noticed","vr-object-curious");
    void node.offsetWidth;
    node.classList.add("vr-object-noticed");
    if(action.id==="window"||action.id==="board"||action.id==="book"||action.id==="cassette"||action.id==="magnifier"||action.id==="jar")node.classList.add("vr-object-curious");
  }
  reactionTimer=window.setTimeout(()=>{
    stage.classList.remove("vr-react-window","vr-react-bed","vr-react-board","vr-react-book","vr-react-cassette","vr-react-magnifier","vr-react-jar");
    if(node)node.classList.remove("vr-object-noticed","vr-object-curious");
  },2400);
}

function moveStranger(action){
  const node=stranger();if(!node||!inside)return;
  activeAction=action;
  stage.dataset.activity=action.id;
  stage.classList.remove("vr-act-window","vr-act-bed","vr-act-board","vr-act-book","vr-act-cassette","vr-act-magnifier","vr-act-jar","vr-act-wander","vr-act-float");
  stage.classList.add("vr-act-"+action.id);
  node.classList.add("vr-room-moving");
  node.style.setProperty("left",action.x,"important");
  node.style.setProperty("top",action.y,"important");
  node.dataset.scene=action.scene;
  node.classList.remove("scene-floating","scene-resting","scene-sleeping","scene-observing","scene-wandering","scene-reading","scene-listening","scene-inspecting","scene-decoding","scene-collecting","is-curious","is-listening","is-settling");
  node.classList.add("scene-"+action.scene);
  if(action.scene==="listening")node.classList.add("is-listening");
  else if(action.scene==="resting")node.classList.add("is-settling");
  else node.classList.add("is-curious");
  window.clearTimeout(activityTimer);
  activityTimer=window.setTimeout(()=>{
    node.classList.remove("vr-room-moving");
    if(action.id==="bed"&&inside&&activeAction===action){
      node.dataset.scene="sleeping";
      node.classList.remove("scene-resting");
      node.classList.add("scene-sleeping");
    }
  },action.id==="bed"?3200:1700);
}
function chooseRoomAction(action,manual=false){
  if(!inside)return;
  lifePaused=manual;
  window.clearTimeout(lifeTimer);
  moveStranger(action);
  if(manual){
    window.clearTimeout(activityTimer);
    activityTimer=window.setTimeout(()=>{lifePaused=false;scheduleRoomLife(6500+Math.random()*4500)},action.hold);
  }else{
    // Let the current activity breathe, then leave a quiet pause before choosing again.
    scheduleRoomLife(action.hold+6500+Math.random()*4500);
  }
}
const roomActivities=[
  {id:"window",scene:"observing",x:"12%",y:"22%",hold:42000},
  {id:"bed",scene:"resting",x:"8%",y:"55%",hold:65000},
  {id:"board",scene:"decoding",x:"57%",y:"29%",hold:52000},
  {id:"book",scene:"reading",x:"67%",y:"53%",hold:58000},
  {id:"cassette",scene:"listening",x:"74%",y:"53%",hold:48000},
  {id:"magnifier",scene:"inspecting",x:"79%",y:"53%",hold:42000},
  {id:"jar",scene:"collecting",x:"65%",y:"57%",hold:43000},
  {id:"wander",scene:"wandering",x:"40%",y:"43%",hold:32000},
  {id:"float",scene:"floating",x:"43%",y:"34%",hold:38000}
];
function scheduleRoomLife(delay){
  window.clearTimeout(lifeTimer);
  if(!inside||lifePaused||document.hidden)return;
  lifeTimer=window.setTimeout(()=>{
    if(!inside||lifePaused)return;
    const pool=roomActivities.filter(a=>a.id!==(activeAction&&activeAction.id));
    // Rest and quiet observation are more likely than another active task.
    const weighted=pool.flatMap(a=>a.id==="bed"?[a,a,a]:a.id==="window"||a.id==="float"?[a,a]:[a]);
    const next=weighted[Math.floor(Math.random()*weighted.length)];
    chooseRoomAction(next,false);
  },delay??(15000+Math.random()*9000));
}
function startRoomLife(){
  const node=stranger();if(!node)return;
  lifePaused=false;
  scheduleRoomLife(18000+Math.random()*10000);
}
function stopRoomLife(){
  window.clearTimeout(lifeTimer);window.clearTimeout(activityTimer);window.clearTimeout(reactionTimer);
  lifePaused=true;activeAction=null;delete stage.dataset.activity;
  stage.classList.remove("vr-act-window","vr-act-bed","vr-act-board","vr-act-book","vr-act-cassette","vr-act-magnifier","vr-act-jar","vr-act-wander","vr-act-float");
  const node=stranger();if(node){node.classList.remove("vr-room-moving","is-curious","is-listening","is-settling","scene-floating","scene-resting","scene-sleeping","scene-observing","scene-wandering","scene-reading","scene-listening","scene-inspecting","scene-decoding","scene-collecting");delete node.dataset.scene}
}
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&inside&&!lifePaused)scheduleRoomLife(2500)});

function hideEntry(){entry.style.display="none";window.clearTimeout(offerTimer)}
function showEntry(){const node=stranger();if(!node||inside||Date.now()<cooldownUntil||document.hidden)return;const r=node.getBoundingClientRect();entry.style.left=Math.max(72,Math.min(innerWidth-72,r.left+r.width/2))+"px";entry.style.top=Math.max(60,r.top-12)+"px";entry.style.display="block";window.clearTimeout(offerTimer);offerTimer=window.setTimeout(hideEntry,3000)}
function openRoom(route){const node=stranger();if(!node||inside)return;hideEntry();choice.hidden=true;savedParent=node.parentNode;savedNext=node.nextSibling;savedStyle=node.getAttribute("style");savedClass=node.className;inside=true;window.dispatchEvent(new CustomEvent("retoyes:visitor-location",{detail:{context:"door"}}));stage.appendChild(node);node.classList.remove("is-away","is-open","is-whisper","is-hidden");node.style.setProperty("left",route==="follow"?"34%":"66%","important");node.style.setProperty("top",route==="follow"?"55%":"61%","important");node.style.setProperty("right","auto","important");node.style.setProperty("bottom","auto","important");node.style.setProperty("position","absolute","important");node.classList.add("is-portal-in");room.classList.add("is-open");document.body.style.overflow="hidden";startRoomLife();window.setTimeout(()=>node.classList.remove("is-portal-in"),950);cooldownUntil=Date.now()+180000}
function closeRoom(){if(!inside)return;stopRoomLife();const node=stranger();room.classList.remove("is-open");document.body.style.overflow="";if(node&&savedParent){if(savedNext&&savedNext.parentNode===savedParent)savedParent.insertBefore(node,savedNext);else savedParent.appendChild(node);if(savedStyle===null)node.removeAttribute("style");else node.setAttribute("style",savedStyle);if(savedClass!==null)node.className=savedClass}inside=false;window.dispatchEvent(new CustomEvent("retoyes:visitor-location",{detail:{context:"home"}}))}
entry.addEventListener("click",()=>{hideEntry();choice.dataset.riftType="local";choice.querySelector("h2").textContent="Ты заметил разлом";choice.querySelector("p").textContent="Незнакомец переместился через него. Можно последовать за ним на другую страницу или заглянуть в его комнату.";choice.querySelector('[data-route="follow"]').textContent="Последовать на другую страницу";choice.querySelector('[data-route="corner"]').textContent="Войти в его комнату";choice.hidden=false});choice.addEventListener("click",e=>{const b=e.target.closest("button[data-route]");if(!b)return;if(b.dataset.route==="follow"){if(pendingTravelPage){const target=pendingTravelPage;removeTravelRift();location.href=target;return}if(choice.dataset.riftType==="local"){const life=window.RETOYES_VISITOR_LIFE;const next=life&&typeof life.travel==="function"?life.travel():null;if(next&&next.page){location.href=next.page;return}}openRoom("follow");return}if(b.dataset.route==="corner"){removeTravelRift();openRoom("corner")}});closeButton.addEventListener("click",closeRoom);room.addEventListener("click",e=>{if(e.target===room)closeRoom()});document.addEventListener("keydown",e=>{if(e.key==="Escape"){if(inside)closeRoom();else if(!choice.hidden)choice.hidden=true}});
const observer=new MutationObserver(records=>{if(inside)return;const arrived=records.some(r=>r.target.classList?.contains("is-portal-in")&&!r.oldValue?.includes("is-portal-in"));if(arrived&&Math.random()<.34){window.clearTimeout(offerTimer);window.setTimeout(showEntry,520)}});
function watch(){const n=stranger();if(!n)return false;observer.observe(n,{attributes:true,attributeFilter:["class"],attributeOldValue:true});return true}
if(!watch()){const wait=new MutationObserver(()=>{if(watch())wait.disconnect()});wait.observe(document.body,{childList:true})}
window.addEventListener("resize",()=>{if(entry.style.display==="block")showEntry()});window.addEventListener("scroll",hideEntry,{passive:true});
window.RETOYES_VISITOR_ROOM=Object.freeze({open:()=>openRoom("corner"),close:closeRoom,isOpen:()=>inside,act:id=>{const action=roomActivities.find(a=>a.id===id)||roomActions.find(a=>a.id===id);if(action)chooseRoomAction(action,true)}});
})();