<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ConnectChain</title>
 <h2><a href="http://127.0.0.1:5501/index.html" target="_blank">PLEASE READ! Rules Page</a> </h2>
 <body>
 <h4> Quick reminder i use my freetime for this game, and i have been studying this type of code (HTML/CSS/Javscript), and it does take a while for typing code, so if you could please tell others too play it would be much appreciated!</h4>
 </body>
<link href="https://fonts.googleapis.com/css2?family=Fredoka+One&display=swap" rel="stylesheet">
<style>
:root{--bg:#b7f5c3;--t1:#16a34a;--t2:#15803d;--t3:#22c55e;--t4:#dcfce7;--t5:#f0fdf4;--t6:#bbf7d0;--tx:#14301c}
#rbtn,#rpts{background:#15803d}
#thb{background:linear-gradient(90deg,#ef4444,#f97316,#facc15,#22c55e,#06b6d4,#3b82f6,#a855f7,#ec4899,#ef4444);background-size:300% 100%;animation:thflow 4s linear infinite;color:#000;text-shadow:0 0 4px #fff8}@keyframes thflow{to{background-position:300% 0}}
.thsw{display:inline-flex;align-items:center;gap:8px;width:46%;margin:4px 1.5%;padding:10px;border-radius:12px;border:3px solid transparent;font-size:20px;color:#fff;cursor:pointer}.thsw.on{border-color:#000}
*{font-family:'Fredoka One',sans-serif;box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--tx);min-height:100vh}
header{display:flex;gap:10px;align-items:center;padding:12px 20px;background:var(--t1);color:#fff;flex-wrap:wrap;position:relative;z-index:20}
header b{font-size:28px}#out{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
input,select{font-size:18px;padding:10px 14px;border-radius:12px;border:2px solid #fff;background:#fff;color:var(--tx);outline:none}
button{font-size:18px;padding:10px 16px;border-radius:12px;border:0;background:var(--t2);color:#fff;cursor:pointer;transition:scale .22s cubic-bezier(.34,1.9,.5,1),filter .15s}
@media (hover:hover){button:hover:not(:disabled){scale:1.13;filter:brightness(1.1) drop-shadow(0 4px 6px rgba(0,0,0,.25));animation:btninflate .38s cubic-bezier(.34,1.6,.5,1)}}
button:active:not(:disabled){scale:.95}
@media (hover:hover){#thb:hover:not(:disabled){animation:thflow 4s linear infinite,btninflate .38s cubic-bezier(.34,1.6,.5,1)}}
@keyframes btninflate{0%{scale:1}45%{scale:1.22}75%{scale:1.08}100%{scale:1.13}}
@media (prefers-reduced-motion:reduce){button,button:hover{transition:none;animation:none;scale:1}}
button.go{background:var(--t3)}button.no{background:#ef4444}
main{display:grid;grid-template-columns:1fr 360px;gap:20px;padding:20px;width:100%}@media(max-width:800px){main{grid-template-columns:1fr}}
.panel{background:#fff;border-radius:18px;padding:20px;box-shadow:0 4px 14px #0002;margin-bottom:20px}
#game{text-align:center;min-height:70vh}#vs{font-size:30px;margin:10px 0}#turn{font-size:24px;margin:12px}
#chain{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:center;font-size:38px;min-height:80px;margin:20px 0}
.chip{background:var(--t4);padding:8px 20px;border-radius:14px;text-transform:capitalize}.chip:last-of-type{background:var(--t3);color:#fff}
#word{font-size:32px;width:min(700px,92%);text-align:center;border:3px solid var(--t1);margin:10px 0}
#oppbox{font-size:26px;margin-top:20px;padding:14px;background:var(--t5);border-radius:14px;min-height:60px}#opp{color:var(--t2)}
.row{display:flex;justify-content:space-between;align-items:center;margin:8px 0;gap:8px;font-size:20px}
#flash{position:fixed;top:80px;left:50%;transform:translateX(-50%);font-size:28px;pointer-events:none;opacity:0;transition:opacity 2s;z-index:60;background:#fff;padding:8px 20px;border-radius:14px}
#flash.show{opacity:1;transition:none}.bad{color:#dc2626}.warn{color:#d97706}.ok{color:var(--t2)}
#req{position:fixed;top:90px;right:20px;background:#fff;padding:18px;border-radius:16px;box-shadow:0 6px 24px #0004;display:none;z-index:40;font-size:22px;width:320px}
#bar{height:8px;background:var(--t3);border-radius:4px;margin-top:12px}@keyframes drain{from{width:100%}to{width:0}}
#ov{pointer-events:none;position:fixed;inset:0;background:#000b;display:none;align-items:center;justify-content:center;z-index:50;color:#fff;font-size:180px}
#menu{position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);width:min(460px,92vw);max-height:90vh;overflow:auto;background:#fff;padding:18px;border-radius:16px;display:none;z-index:80;box-shadow:0 8px 40px #0007}
.sw{display:inline-block;width:30px;height:30px;border-radius:8px;margin:3px;cursor:pointer;border:2px solid #0003;vertical-align:middle}
.stage{container-type:inline-size;aspect-ratio:16/9;width:100%;max-width:1200px;margin:0 auto;background:var(--t5);border-radius:24px;overflow:hidden}
.sin{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.4cqw;padding:2cqw;text-align:center}
.sh{font-size:3cqw}.sv{font-size:4cqw}.sc{display:flex;flex-wrap:nowrap;gap:1.2cqw;justify-content:center;align-items:center;font-size:4cqw;height:7cqw;max-width:96cqw;overflow:hidden}.sc .chip{padding:.8cqw 2cqw;border-radius:1.6cqw}
.st{font-size:3cqw}.sy{font-size:2.8cqw;background:#fff;border-radius:2cqw;padding:1.4cqw 3cqw;min-width:50cqw}.sf{font-size:2.2cqw;height:5cqw;overflow:hidden}.sb{font-size:2.4cqw;padding:1cqw 3cqw;border-radius:1.6cqw}
#pgc{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:center;font-size:38px;min-height:80px;margin:20px 0}#pgw{font-size:32px;width:min(700px,92%);text-align:center;border:3px solid var(--t1);margin:10px 0}#pgp,#ptpub,#ptmem{max-width:520px;margin:0 auto;text-align:left}#party button:disabled{opacity:.5;cursor:not-allowed}
#rdbtn{position:fixed;right:16px;bottom:80px;z-index:25;background:#2563eb;box-shadow:0 4px 14px #0004}
@keyframes limpulse{0%,100%{filter:brightness(.85) drop-shadow(0 0 1px var(--g))}50%{filter:brightness(1.45) drop-shadow(0 0 7px var(--g))}}@keyframes limflick{0%,100%{filter:brightness(1) drop-shadow(0 0 3px var(--g))}12%{filter:brightness(1.55) drop-shadow(0 0 8px var(--g))}27%{filter:brightness(.8) drop-shadow(0 0 2px var(--g))}41%{filter:brightness(1.4) drop-shadow(0 0 6px var(--g))}58%{filter:brightness(.9) drop-shadow(0 0 3px var(--g))}73%{filter:brightness(1.6) drop-shadow(0 0 9px var(--g))}88%{filter:brightness(1) drop-shadow(0 0 3px var(--g))}}@keyframes limhue{to{filter:hue-rotate(360deg)}}
@keyframes limcane{to{background-position:1.15em 0}}@keyframes limdrip{from{background-position:0 0,-100% 0,0 0}to{background-position:-200% 0,-300% 0,-1.15em 1.15em}}@keyframes limglow{50%{filter:drop-shadow(0 0 3px var(--g)) drop-shadow(0 0 9px var(--g))}}@keyframes limflow{to{background-position:150% 0}}@keyframes limshine{to{background-position:166.67% 0}}.rfc{background:#fefce8;border:2px solid #facc15;border-radius:12px;padding:10px;margin:8px 0}
.nm{cursor:pointer}.pen{height:24px;width:auto;vertical-align:middle;image-rendering:pixelated;cursor:pointer}.c-white{color:#1f2937}.c-blue{color:#2563eb}.c-red{color:#dc2626}.c-yellow{color:#ca8a04}.c-green{color:var(--t1)}.c-orange{color:#ea580c}
.c-blueg,.c-redorangeg,.c-greenhaze,.c-purplehaze,.c-rainbow,.owner{-webkit-background-clip:text;background-clip:text;color:transparent;background-size:300% 100%;animation:mv 4s linear infinite}
.c-blueg{background-image:linear-gradient(90deg,#2563eb,#06b6d4,#2563eb)}.c-redorangeg{background-image:linear-gradient(90deg,#dc2626,#fb923c,#dc2626)}
.c-greenhaze{background-image:linear-gradient(90deg,#14532d,#4ade80,#166534,var(--t6),#14532d)}
.c-purplehaze{background-image:linear-gradient(90deg,#5b21b6 0%,#7c3aed 35%,#a78bfa 42%,#bae6fd 50%,#38bdf8 54%,#7c3aed 62%,#5b21b6 100%)}
.c-rainbow,.owner{background-image:linear-gradient(90deg,red,orange,#eab308,lime,cyan,blue,violet,red)}
.owner{filter:drop-shadow(0 0 6px #ff0)}@keyframes mv{to{background-position:300% 0}}
.ctag{cursor:pointer;font-weight:bold;font-size:.75em;color:var(--t1);margin-right:4px;vertical-align:middle}.ctag:hover{text-decoration:underline}
.tag{font-size:13px;padding:2px 8px;border-radius:6px;margin-left:6px;color:#000;background-size:200% 100%;animation:mv2 3s linear infinite alternate}@keyframes mv2{to{background-position:100% 0}}
#banner{position:fixed;top:12px;left:50%;transform:translateX(-50%);z-index:90;max-width:92vw;padding:16px 28px;border-radius:16px;font-size:26px;display:none;box-shadow:0 8px 30px #0006;text-align:center}
.ann{background:#2563eb;color:#fff}.wrn{background:#f59e0b;color:#111}.red{background:#b91c1c;color:#fff;font-size:34px}
html.redalert{transition:filter 2s;filter:sepia(1) saturate(7) hue-rotate(-45deg) brightness(.95)}
#sd{position:fixed;inset:0;z-index:200;display:none;align-items:center;justify-content:center;flex-direction:column;color:#fff;font-size:min(7vw,64px);text-align:center;text-shadow:0 0 20px #000;background:rgba(220,38,38,.3)}
#fb{position:fixed;inset:0;z-index:210;display:none;background:#fff}
#scare{position:fixed;inset:0;background:#000;z-index:100;display:none;align-items:center;justify-content:center}#scare img{max-width:100%;max-height:100%}
#hkw{margin-top:16px;text-align:center}
#hkban{display:inline-block;transform:rotate(-7deg);font-weight:900;font-size:21px;letter-spacing:1px;color:#1d4ed8;background:#fff;border:3px solid #2563eb;border-radius:10px;padding:2px 12px;margin:0 0 -8px;position:relative;z-index:2;animation:hkalarm .8s ease-in-out infinite;text-shadow:0 0 6px #93c5fd}
@keyframes hkalarm{0%,100%{transform:rotate(-7deg) scale(1);box-shadow:0 0 0 0 #2563eb88}50%{transform:rotate(-7deg) scale(1.1);box-shadow:0 0 18px 6px #3b82f6aa}}
#hkb{width:100%;display:flex;align-items:center;gap:12px;justify-content:center;background:linear-gradient(135deg,#0b1d5e,#1d4ed8);color:#fff;border:3px solid #93c5fd;box-shadow:0 0 14px #3b82f688;padding:8px 12px;font-size:22px;font-weight:bold}
#hkb img{height:70px;width:auto;object-fit:contain}
#hkb .hkt{display:flex;flex-direction:column;align-items:flex-start;gap:8px}
.hkc{display:inline-flex;gap:4px;align-items:flex-end;height:26px;padding-top:10px}
.hkc i{display:block;width:6px;height:14px;background:#cbd5e1;border-radius:1px;position:relative;opacity:.55}
.hkc i.sh{height:19px}.hkc i.on{opacity:1;background:#fff}
.hkc i.on::before{content:'';position:absolute;left:50%;bottom:100%;margin:0 0 1px -3px;width:6px;height:10px;border-radius:50% 50% 50% 50%/65% 65% 35% 35%;background:radial-gradient(circle at 50% 70%,#fff,#fde047 45%,#f97316);animation:hkfl .35s ease-in-out infinite alternate;box-shadow:0 0 6px 2px #fbbf24}
@keyframes hkfl{from{transform:scale(1,1) rotate(-4deg)}to{transform:scale(.85,1.2) rotate(4deg)}}
.hkc.big{height:auto;gap:9px;padding:26px 20px 8px;width:max-content;margin:10px auto 4px;background:linear-gradient(135deg,#0b1d5e,#1d4ed8);border-radius:12px;box-shadow:0 0 14px #3b82f666}.hkc.big i{width:13px;height:32px}.hkc.big i.sh{height:42px}.hkc.big i.on::before{width:13px;height:20px;margin:0 0 2px -6.5px}
#hkm .hkwh{position:relative;width:300px;max-width:100%;margin:16px auto 8px}
#hkm .hkptr{position:absolute;left:50%;top:-12px;margin-left:-14px;width:0;height:0;border-left:14px solid transparent;border-right:14px solid transparent;border-top:28px solid #facc15;filter:drop-shadow(0 2px 2px #0006);z-index:3}
#hkcv{width:100%;height:auto;border-radius:50%;box-shadow:0 0 0 6px #1d4ed8,0 6px 20px #0006;display:block}
#hkm .hkit{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid #e5e7eb;text-align:left}
#pollbox{position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);width:min(560px,92vw);background:#fff;border-radius:18px;padding:22px;box-shadow:0 8px 40px #0007;z-index:80;display:none}
.po{position:relative;display:block;width:100%;text-align:left;margin:8px 0;padding:12px 16px;border-radius:12px;background:#e5e7eb;color:var(--tx);overflow:hidden;font-size:20px}
.po i{position:absolute;left:0;top:0;bottom:0;background:var(--t6);z-index:0;transition:width .3s}.po span{position:relative;z-index:1}.po.me{outline:3px solid var(--t1)}
.bdg{position:absolute;top:-6px;right:-8px;background:#ef4444;color:#fff;border-radius:999px;font-size:13px;padding:1px 7px}
#bl{position:fixed;left:16px;bottom:16px;z-index:25;display:flex;flex-direction:column;gap:10px;align-items:flex-start}.blr{display:flex;gap:10px}#bl button{box-shadow:0 4px 14px #0004;position:relative}
#chat{position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);width:min(640px,94vw);height:min(82vh,680px);background:#fff;border-radius:18px;box-shadow:0 8px 40px #0007;z-index:75;display:none;flex-direction:column;padding:16px}
#chm{flex:1;overflow:auto;background:var(--t5);border-radius:12px;padding:10px;margin:10px 0}.cm{margin:8px 0;font-size:18px;word-break:break-word}.cm small{color:#6b7280}.cm.me{text-align:right}
.glow{filter:drop-shadow(0 0 6px #ff0)}
#enchain{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:center;font-size:38px;min-height:80px;margin:20px 0}
#enw{font-size:32px;width:min(700px,92%);text-align:center;border:3px solid var(--t1);margin:10px 0}
#mnd{display:none;position:absolute;top:calc(100% + 6px);left:0;min-width:170px;background:#fff;border-radius:14px;padding:8px;box-shadow:0 8px 24px rgba(0,0,0,.3);z-index:300}#mnd button{display:block;width:100%;margin:4px 0;text-align:left;position:relative}
#ptip{position:fixed;z-index:500;background:#111827;color:#fff;border-radius:12px;padding:10px 12px;font-size:15px;line-height:1.55;pointer-events:none;display:none;box-shadow:0 8px 24px rgba(0,0,0,.35);max-width:270px}#ptip b{color:#fde68a}#ptip .sm{color:#9ca3af;font-size:13px}
#coins{position:fixed;inset:0;z-index:150;pointer-events:none}
#stlayer{position:fixed;inset:0;z-index:140;pointer-events:none;display:none;overflow:hidden;contain:layout paint}
.mus{position:absolute;left:0;top:0;will-change:transform}.mus>.g{position:relative;height:100%;animation:musgal .3s ease-in-out infinite}.mus img,.mus span{display:block;height:100%;width:auto}.mus .gh{position:absolute;top:0;height:100%;width:auto}
@keyframes musgal{0%,100%{transform:translateY(0) rotate(-1.6deg)}50%{transform:translateY(-7%) rotate(1.6deg)}}
.dust{position:absolute;border-radius:50%;background:radial-gradient(circle,rgba(205,165,115,.8),rgba(150,110,70,.4) 55%,transparent 72%);animation:dustp var(--d,1s) ease-out forwards}
@keyframes dustp{from{transform:translate(0,0) scale(.3);opacity:.9}to{transform:translate(var(--dx),var(--dy)) scale(2);opacity:0}}
.dbit{position:absolute;border-radius:50%;background:#8b6b45;animation:dbit .75s cubic-bezier(.25,.6,.5,1) forwards}
@keyframes dbit{0%{transform:translate(0,0);opacity:1}40%{transform:translate(calc(var(--dx)*.6),calc(var(--h)*-1));opacity:1}100%{transform:translate(var(--dx),calc(var(--h)*.3));opacity:0}}
.sthaze{position:absolute;left:0;right:0;bottom:0;height:45%;background:linear-gradient(to top,rgba(170,120,70,.32),transparent);animation:sthz 25s linear forwards}@keyframes sthz{0%{opacity:0}8%{opacity:1}90%{opacity:1}100%{opacity:0}}
.stlab{position:absolute;top:14px;left:0;right:0;text-align:center;color:#fde68a;text-shadow:0 0 16px #b45309,0 3px 0 #451a03,0 0 6px #000;z-index:9999;animation:tedrop .5s ease-out}.stlab .t1{font-size:min(8vw,64px);letter-spacing:5px}.stlab .t2{font-size:min(4vw,28px)}

#telayer{position:fixed;inset:0;z-index:160;pointer-events:none;display:none;overflow:hidden}
.tesub{display:block;width:max-content;max-width:94vw;margin-left:auto;margin-right:auto;font-size:.45em;letter-spacing:2px;color:#fff;background:rgba(0,0,0,.72);border:3px solid #fde047;border-radius:99px;padding:2px 22px;margin-top:6px;text-shadow:none;font-weight:900}
#tebar{position:fixed;top:14px;left:0;right:0;text-align:center;z-index:170;display:none;font-size:min(8vw,72px);color:#fde047;text-shadow:0 0 18px #f59e0b,0 4px 0 #92400e;letter-spacing:4px;animation:tedrop .5s ease-out;pointer-events:none;white-space:nowrap}
@keyframes tedrop{from{transform:translateY(-150%);opacity:0}}
.coin{position:absolute;pointer-events:auto;cursor:pointer;display:flex;align-items:center;justify-content:center;user-select:none;animation:cpop .25s ease-out,cbob 1s .25s ease-in-out infinite}
.coin::before{content:'';position:absolute;inset:-22%;border-radius:50%;background:radial-gradient(circle,rgba(255,215,0,.5),rgba(255,215,0,0) 66%);pointer-events:none;z-index:-1}
.coin.big::before{background:radial-gradient(circle,rgba(255,255,255,.8),rgba(255,215,0,.5) 40%,rgba(255,215,0,0) 68%)}
.coin.inv{filter:invert(1) hue-rotate(170deg);animation:cpop .25s ease-out,invg .5s steps(1) infinite}
.coin.inv::before{background:radial-gradient(circle,rgba(0,255,255,.6),rgba(255,0,255,.4) 45%,transparent 68%)}
.coin.mega::before{inset:-32%;background:radial-gradient(circle,rgba(255,255,255,.95),rgba(255,80,220,.6) 38%,rgba(120,80,255,.3) 56%,transparent 70%)}
.coin .mb{position:absolute;bottom:2%;left:50%;transform:translateX(-50%);font-weight:900;color:#fff;background:#be185d;border:3px solid #fff;border-radius:99px;padding:0 .5em;pointer-events:none;font-size:min(5vw,34px);white-space:nowrap}
@keyframes invg{0%{translate:0 0;skew:0deg}20%{translate:5px -3px;transform:skewX(8deg)}40%{translate:-6px 2px;transform:skewX(-6deg)}60%{translate:3px 4px;transform:none}80%{translate:-4px -4px;transform:skewX(5deg)}100%{translate:0 0}}
.mus.glt>.g{animation:musgal .3s ease-in-out infinite,musglt .5s steps(1) infinite}
@keyframes musglt{0%{filter:invert(1) hue-rotate(180deg) drop-shadow(5px 0 #f0f) drop-shadow(-5px 0 #0ff);translate:0 0;clip-path:none}18%{filter:invert(1) hue-rotate(120deg) contrast(2) drop-shadow(-7px 0 #f0f) drop-shadow(7px 0 #0f0);translate:10px 0;clip-path:inset(0 0 55% 0)}34%{filter:invert(1) hue-rotate(180deg) drop-shadow(4px 0 #0ff) drop-shadow(-4px 0 #f0f);translate:-12px 0;clip-path:inset(45% 0 0 0)}52%{filter:invert(1) hue-rotate(240deg) saturate(3) drop-shadow(6px 2px #ff0) drop-shadow(-6px -2px #0ff);translate:6px -4px;clip-path:none}70%{filter:invert(1) hue-rotate(180deg) brightness(1.6) drop-shadow(-5px 0 #f0f) drop-shadow(5px 0 #0ff);translate:-8px 3px;clip-path:inset(20% 0 30% 0)}86%{filter:invert(1) hue-rotate(160deg) drop-shadow(5px 0 #f0f) drop-shadow(-5px 0 #0ff);translate:0 0;clip-path:none}}
@keyframes cpop{from{transform:scale(0)}to{transform:scale(1)}}@keyframes cbob{50%{transform:translateY(-8px)}}
.cf{position:absolute;color:#fde047;font-weight:bold;text-shadow:0 0 6px #000,0 0 3px #000;animation:cup 1s forwards;pointer-events:none}@keyframes cup{to{transform:translateY(-60px);opacity:0}}
#rbtn{position:fixed;right:16px;bottom:26px;z-index:25;background:#dc2626;box-shadow:0 4px 14px #0004}.rflag{cursor:pointer;opacity:.5;margin-left:6px}.rflag:hover{opacity:1}
#bhdim{position:fixed;inset:0;background:radial-gradient(circle at center,#0b0614 0%,#000 75%);opacity:0;pointer-events:none;z-index:138;display:none;transition:opacity 1.5s}
#bhblock{position:fixed;inset:0;z-index:139;display:none}
#bhlayer{position:fixed;inset:0;z-index:145;pointer-events:none;display:none;overflow:hidden}
#bhg{position:absolute;left:50%;top:50%;width:min(62vmin,560px);height:min(62vmin,560px);opacity:0;transform:translate(-50%,-50%) scale(.2)}
#bh{width:100%;height:100%;animation:bhbob 3.2s ease-in-out infinite}
#bh img,#bh .bhfb{width:100%;height:100%;object-fit:contain;animation:bhpulse 2.1s ease-in-out infinite;display:block}
.bhfb{border-radius:50%;background:radial-gradient(circle,#000 0 34%,#1b0b3a 48%,#6d28d9 56%,rgba(147,51,234,.4) 64%,transparent 72%);box-shadow:0 0 80px #7c3aed}
@keyframes bhbob{0%,100%{transform:translate(0,0) rotate(0)}25%{transform:translate(5px,-9px) rotate(.8deg)}50%{transform:translate(0,-4px) rotate(0)}75%{transform:translate(-5px,-9px) rotate(-.8deg)}}
@keyframes bhpulse{0%,100%{transform:scale(1)}50%{transform:scale(1.035)}}
#bhlabel{position:absolute;top:14px;left:0;right:0;text-align:center;color:#e9d5ff;text-shadow:0 0 18px #7c3aed,0 0 6px #000;opacity:0;transition:opacity 1s}#bhlabel .t1{font-size:min(8vw,64px);letter-spacing:6px}#bhlabel .t2{font-size:min(4vw,28px)}
.bhw{position:fixed;margin:0;white-space:nowrap;pointer-events:none;will-change:transform,opacity}
@keyframes suck{0%{transform:translate(0,0) rotate(0) scale(1);opacity:1}55%{transform:translate(calc(var(--dx)*.55 + var(--px)),calc(var(--dy)*.55 + var(--py))) rotate(calc(var(--r)*.5)) scale(.55);opacity:.85}100%{transform:translate(var(--dx),var(--dy)) rotate(var(--r)) scale(.02);opacity:0}}
@keyframes spew{0%{transform:translate(var(--dx),var(--dy)) rotate(var(--r)) scale(.02);opacity:0}65%{transform:translate(calc(var(--dx)*-.06),calc(var(--dy)*-.06)) rotate(calc(var(--r)*-.12)) scale(1.18);opacity:1}100%{transform:translate(0,0) rotate(0) scale(1);opacity:1}}
html.bh-hide{overflow:hidden}
html.bh-hide body>*:not(#bhlayer):not(#bhdim):not(#bhblock):not(#coins):not(#telayer):not(#tebar):not(#sd):not(#fb):not(#scare){visibility:hidden}

.drpw{position:absolute;left:0;right:0;top:80%;height:0;pointer-events:none}.drp{position:absolute;top:0;width:.07em;margin-left:-.035em;border-radius:.04em .04em 0 0;background:linear-gradient(90deg,#9f1239,#ef4444 50%,#b91c1c);transform-origin:top;opacity:0;animation:drpfall 3.4s linear infinite;filter:drop-shadow(0 0 2px #ff2d2d)}.drp::after{content:'';position:absolute;left:50%;bottom:-.07em;width:.17em;height:.2em;margin-left:-.085em;border-radius:50% 50% 55% 55%/40% 40% 60% 60%;background:radial-gradient(circle at 36% 30%,#fecaca,#ef4444 42%,#b91c1c)}
@keyframes drpfall{0%{transform:translateY(0) scaleY(.12);opacity:0}8%{opacity:1}55%{transform:translateY(0) scaleY(1);opacity:1}70%{transform:translateY(.1em) scaleY(.96);opacity:1}100%{transform:translateY(1.05em) scaleY(.5);opacity:0}}
#dsrb{position:fixed;inset:0;z-index:120;pointer-events:none;mix-blend-mode:color;background:linear-gradient(100deg,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00,#ff0,#0f0);background-size:300% 100%;animation:dsflow 3s linear infinite}@keyframes dsflow{to{background-position:-300% 0}}
#dsbeams{position:fixed;left:50%;top:0;width:150vmax;height:150vmax;margin:-75vmax 0 0 -75vmax;z-index:121;pointer-events:none;background:repeating-conic-gradient(from 0deg,rgba(255,255,255,.22) 0 5deg,transparent 5deg 22deg);mix-blend-mode:overlay;animation:dsspin 9s linear infinite}@keyframes dsspin{to{transform:rotate(360deg)}}
#dsball{position:fixed;top:0;left:0;right:0;display:flex;justify-content:center;z-index:145;pointer-events:none;transform-origin:50% 0}
.stlab.ds .t1{background:linear-gradient(90deg,#f00,#ff0,#0f0,#0ff,#f0f,#f00);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;text-shadow:none;filter:drop-shadow(0 0 10px #fff) drop-shadow(0 3px 0 #000);animation:dsflow 1.5s linear infinite}.stlab.ds .t2{color:#fff;text-shadow:0 0 8px #f0f,0 2px 0 #000}
.coin.code::before{inset:-30%;background:radial-gradient(circle,rgba(255,255,255,.95),rgba(255,215,0,.6) 36%,rgba(255,0,200,.35) 55%,transparent 70%)}.coin.code img{animation:dshue 1.2s linear infinite}@keyframes dshue{to{filter:hue-rotate(360deg) drop-shadow(0 0 8px #fff)}}
.cndl{position:absolute;left:0;right:0;bottom:calc(100% - .5em);height:1.25em;background-repeat:repeat-x;background-position:center bottom;background-size:auto 100%;pointer-events:none;animation:cdlfl 1.3s ease-in-out infinite alternate}@keyframes cdlfl{from{filter:brightness(1)}to{filter:brightness(1.35) drop-shadow(0 0 2px #fbbf24)}}
.fxp.fxs{top:-9px;font-size:.5em;color:#bfdbfe;animation-duration:3.1s}.fxp.fxs img{display:block;width:.9em;max-width:none;height:auto;filter:drop-shadow(0 0 1px #3b82f6) drop-shadow(0 0 2px #93c5fd)}.fxw{position:relative;display:inline-block}.fxp{position:absolute;top:-5px;pointer-events:none;font-style:normal;font-size:.68em;opacity:0;animation:fxfall 2.6s linear infinite}
@keyframes fxfall{0%{transform:translate(0,-4px) rotate(0);opacity:0}15%{opacity:1}100%{transform:translate(var(--dx,6px),26px) rotate(280deg);opacity:0}}
.thx{position:relative;overflow:hidden;border-radius:14px;padding:12px;margin:8px 0;color:#3b1d0a;background:linear-gradient(135deg,#fff3dc,#ffd9a0,#fff3dc);background-size:200% 200%;animation:thxbg 6s ease-in-out infinite;border:2px solid #e67e22;box-shadow:0 0 14px rgba(230,126,34,.7)}@keyframes thxbg{50%{background-position:100% 100%}}
.thx .lto{display:inline-block;background:#dc2626;color:#fff;font-weight:900;letter-spacing:1px;padding:3px 10px;border-radius:8px;animation:thxlto 1s ease-in-out infinite}@keyframes thxlto{50%{transform:scale(1.08);box-shadow:0 0 12px #fde047}}
.thx .lf{position:absolute;top:-20px;font-style:normal;pointer-events:none;animation:thxlf 5s linear infinite}@keyframes thxlf{to{transform:translate(var(--dx,20px),230px) rotate(360deg);opacity:.2}}
.thsw.rb{background:linear-gradient(90deg,#f43f5e,#f59e0b,#84cc16,#06b6d4,#8b5cf6,#f43f5e);background-size:300% 100%;animation:limflow 4s linear infinite}
.shi{border-bottom:1px solid #e5e7eb;padding:8px 0}

.rbw{--rbs:linear-gradient(90deg,#e11d48,#d97706,#16a34a,#0891b2,#4f46e5,#9333ea,#e11d48);--rbp:linear-gradient(90deg,#fecdd3,#fde68a,#bbf7d0,#a5f3fc,#c7d2fe,#e9d5ff,#fecdd3)}
.rbw body{background:var(--rbp) fixed;background-size:200% 100%;animation:rbflow 12s linear infinite}
.rbw header,.rbw button:not(.no),.rbw #bar{background:var(--rbs) fixed;background-size:200% 100%;animation:rbflow 12s linear infinite}
@keyframes rbflow{from{background-position:200% 0}to{background-position:0 0}}

#tklayer{position:fixed;inset:0;z-index:145;pointer-events:none;overflow:hidden}#tktop{position:fixed;inset:0;z-index:9990;pointer-events:none}
.tkflash{position:absolute;inset:0;background:#fff}
.tkdark{position:absolute;inset:0;background:radial-gradient(circle at 50% 50%,rgba(0,0,0,0) 14%,rgba(20,8,0,.55))}
.tkglow{position:absolute;left:50%;top:50%;width:70vmin;height:70vmin;border-radius:50%;background:radial-gradient(circle,rgba(255,200,90,.95),rgba(255,120,20,.45) 40%,transparent 68%);opacity:0;transform:translate(-50%,-50%) scale(.1)}
.tkcrack{position:absolute;inset:0;width:100%;height:100%}
.tkbig{position:absolute;left:50%;top:50%;height:24vmin;width:auto;transform:translate(-50%,-50%) scale(.05);will-change:transform}
.tkpuff{position:absolute;border-radius:50%;background:radial-gradient(circle,rgba(255,240,215,.9),rgba(205,150,90,.5) 55%,transparent 72%)}
.tk{position:absolute;left:0;top:0;will-change:transform}.tk>.g{height:100%;animation:tkbob .22s ease-in-out infinite}.tk img,.tk span{display:block;height:100%;width:auto}
@keyframes tkbob{0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-14%) rotate(4deg)}}
.tkbonk{position:absolute;font-size:min(9vw,70px);font-weight:900;color:#fff;-webkit-text-stroke:2px #7c2d12;text-shadow:0 4px 0 #7c2d12,0 0 18px #f59e0b;z-index:9999;white-space:nowrap}
.tkpulse{position:fixed;inset:0;pointer-events:none;z-index:120;background:radial-gradient(circle at 50% 50%,rgba(150,80,20,.1),rgba(90,40,5,.5));animation:tkpul 1.1s ease-in-out infinite}@keyframes tkpul{0%,100%{opacity:.1}50%{opacity:1}}
html.tkbrown{transition:filter 1.2s;filter:sepia(1) saturate(1.8) hue-rotate(-12deg)}
#evreqs{position:fixed;top:70px;left:50%;transform:translateX(-50%);z-index:260;display:flex;flex-direction:column;gap:8px}.evreq{background:#fff;color:#111;border:3px solid #f59e0b;border-radius:14px;padding:12px 16px;box-shadow:0 8px 30px #0006;font-size:20px}

#pfacts{position:relative;margin-top:22px;padding:20px 22px 22px;border-radius:20px;color:#e5e7eb;text-align:left;overflow:hidden;border:2px solid #7c3aed;
 background:radial-gradient(1.5px 1.5px at 12% 22%,#fff,transparent),radial-gradient(1.5px 1.5px at 78% 14%,#c4b5fd,transparent),radial-gradient(1px 1px at 38% 70%,#fff,transparent),radial-gradient(1.5px 1.5px at 90% 78%,#67e8f9,transparent),radial-gradient(1px 1px at 58% 38%,#fff,transparent),radial-gradient(1px 1px at 24% 88%,#f0abfc,transparent),
 radial-gradient(ellipse at 0% 0%,rgba(124,58,237,.35),transparent 55%),radial-gradient(ellipse at 100% 100%,rgba(6,182,212,.28),transparent 55%),#000;
 box-shadow:0 0 28px rgba(124,58,237,.55),inset 0 0 40px rgba(0,0,0,.8);animation:pfglow 4s ease-in-out infinite alternate}
@keyframes pfglow{from{box-shadow:0 0 18px rgba(124,58,237,.4),inset 0 0 40px #000}to{box-shadow:0 0 38px rgba(6,182,212,.65),inset 0 0 40px #000}}
#pfacts h2{margin:0 0 4px;font-size:32px;letter-spacing:3px;text-transform:uppercase}#pfacts .pfg{background:linear-gradient(90deg,#c4b5fd,#67e8f9,#f0abfc,#c4b5fd);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:pfflow 5s linear infinite}
@keyframes pfflow{to{background-position:300% 0}}
#pfacts .pfs{color:#9ca3af;font-size:15px;margin-bottom:12px}
#pfacts .pfl{display:flex;flex-wrap:wrap;gap:10px}
#pfacts .pfc{display:flex;align-items:center;gap:8px;background:rgba(255,255,255,.06);border:1px solid rgba(196,181,253,.45);border-radius:14px;padding:6px 8px 6px 14px;font-weight:bold;color:#fff}
#pfacts .pfc button{background:linear-gradient(90deg,#7c3aed,#06b6d4);color:#fff;font-size:15px;padding:6px 12px;border-radius:10px}
#pfacts .pfc .pfx{background:#7f1d1d;padding:6px 9px}#pfacts .pfc .pfe{background:#374151;padding:6px 9px}
#pfacts .pfadd{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px;padding-top:14px;border-top:1px dashed rgba(196,181,253,.4)}
#pfacts input{background:#0b0b14;color:#fff;border:2px solid #4c1d95;border-radius:10px;padding:8px 10px;font-size:16px}
#factmod{position:fixed;inset:0;z-index:600;background:rgba(0,0,0,.75);display:none;align-items:center;justify-content:center;padding:16px}
#factmod .fm{max-width:520px;width:100%;background:#000;color:#fff;border:2px solid #7c3aed;border-radius:20px;padding:24px;box-shadow:0 0 40px rgba(124,58,237,.7);animation:cpop .3s ease-out}
#factmod .fm h3{margin:0 0 10px;color:#67e8f9;font-size:26px}#factmod .fm p{font-size:22px;line-height:1.45;margin:0 0 16px;word-break:break-word}
@keyframes pulse{50%{filter:brightness(1.35)}}
@keyframes mgpop{from{transform:scale(.3);opacity:0}to{transform:scale(1);opacity:1}}
</style></head><body>
<header><b>ConnectChain</b>
<div id="out"><input id="gname" placeholder="type username here" maxlength="16" autocomplete="off"><button class="go" onclick="guest()">Enter</button>
<span>or</span><input id="an" placeholder="account name" size="12" autocomplete="off"><input id="ap" type="password" placeholder="password" size="10">
<button onclick="acct('signup')">Sign up</button><button onclick="acct('login')">Log in</button><button id="past" onclick="past()" style="display:none">Log in from past</button></div>
<span id="me"></span><span id="mnw" style="display:none;position:relative"><button id="mnb" onclick="event.stopPropagation();mnToggle()">☰ Menu<span id="mnn"></span></button><div id="mnd"><button id="inb" style="display:none;position:relative" onclick="event.stopPropagation();openInbox()">Inbox<span id="inbn"></span></button><button id="lgbtn" onclick="event.stopPropagation();openLogs()">🗒️ Logs</button><button id="mtg" style="display:none" onclick="event.stopPropagation();openModTag()">🏷️ My tag color</button><button id="cmb" style="display:none" onclick="event.stopPropagation();openColorMaker()">🎨 Color Maker</button><button id="frb" style="display:none;position:relative" onclick="event.stopPropagation();openFriends()">Friends<span id="frn"></span></button></div></span><button id="clb" style="display:none" onclick="event.stopPropagation();openClanMenu()">⚔️ Clan</button><button id="lob" style="display:none" onclick="event.stopPropagation();doLogout()">Log out</button><button id="thb" style="display:none" onclick="event.stopPropagation();openThemes()">🌈 Themes</button><button id="calb" style="display:none" onclick="event.stopPropagation();openCal()">📅 Events</button><label id="colbox" style="display:none;align-items:center;gap:4px;color:#fff;font-size:16px;margin-left:4px" title="Name color">🎨 <select id="col" onchange="send({t:'color',color:this.value})" style="font-size:16px;padding:6px 8px;border-radius:10px;max-width:170px"></select></label><span id="conn" style="margin-left:auto">● connecting…</span><button id="env" style="display:none;position:relative;font-size:22px" onclick="event.stopPropagation();openReqs()" title="Mod requests">✉️<span id="envn"></span></button><button id="tools" style="display:none;font-size:22px" onclick="event.stopPropagation();openTools()" title="Owner tools">🛠️</button><button id="lev" style="display:none" onclick="event.stopPropagation();openLive()" title="Mod Live Event">🎬 Mod Live Event</button><button id="cdb" style="display:none" onclick="event.stopPropagation();openCodes()" title="Make codes">🎟️ Codes</button><button id="rpts" style="display:none;position:relative;font-size:22px" onclick="event.stopPropagation();openReports()" title="Reports">🚩<span id="rptn"></span></button></header>
<div id="exnotice" style="background:#b91c1c;color:#fff;border-bottom:4px solid #7f1d1d;padding:12px 18px;font-size:18px;font-weight:700;line-height:1.4;text-align:center">⚠️ <b>NOTICE (PLEASE READ):</b> People are using exploits on this game and gaining a lot of XP if you are one of them it is an ip ban and a hardware ban where you cannot play at all forvever stop exploiting it comes with very serious consequences, a lot of you got some XP removed.</div>
<main><div><div class="panel" id="game">
<div id="welcome"><h1>Word chain battles</h1><p style="font-size:22px">Make a username up top, then press <b>Battle!</b> next to a player. <b>Guests lose their XP when they leave — sign up to keep it.</b> Say a word that connects to the last one — cat → mouse → trap → door. 3 lives each!</p><div id="pfacts"><h2><span>🔮</span> <span class="pfg">Player Facts</span></h2><div class="pfs">Secrets about players. Click <b>View fact</b> to reveal one.</div><div class="pfl" id="pfl"></div><div class="pfadd" id="pfadd" style="display:none"><input id="pfn" maxlength="24" placeholder="username" style="width:160px"><input id="pft" maxlength="300" placeholder="fact about them" style="flex:1;min-width:200px"><button class="go" onclick="factSave()">Save fact</button></div></div></div>
<div id="factmod" onclick="if(event.target===this)this.style.display='none'"><div class="fm"><h3 id="fmh"></h3><p id="fmt"></p><button class="go" onclick="$('factmod').style.display='none'">Close</button></div></div>
<div id="spectate" class="stage" style="display:none"><div class="sin"><div class="sh">👁 Watching a match</div><div id="svs" class="sv"></div><div id="slife" style="font-size:2cqw"></div><div id="schain" class="sc"></div><div id="sturn" class="st"></div><div id="styp" class="sy"></div><div id="sfeed" class="sf"></div><button class="sb" onclick="stopWatch()">Back to lobby</button></div></div>
<div id="endless" style="display:none"><h2 style="margin-top:0">♾️ Endless Mode</h2><div id="enst" style="font-size:22px"></div><div id="enchain"></div><div id="enmsg" style="font-size:24px;min-height:36px"></div>
<input id="enw" placeholder="your word..." autocomplete="off" disabled><br><button class="go" onclick="endSub()">Go</button> <button class="no" onclick="endStop()">⏹ Stop</button> <button id="endback" style="display:none" onclick="endBack()">Back to lobby</button></div>
<div id="party" style="display:none"><div id="ptl"></div><div id="ptr" style="display:none"></div><div id="ptg" style="display:none"><h2 style="margin-top:0">🎉 Multiplayer Game</h2><div id="pgp"></div><div id="pgc"></div><div id="pgt" style="font-size:24px"></div><div id="pgturn" style="font-size:24px;margin:12px"></div><div id="hklf2"></div><div id="pgmsg" class="bad" style="font-size:20px;min-height:28px"></div><input id="pgw" placeholder="wait for your turn..." autocomplete="off" disabled><br><button class="go" onclick="ptSub()">Go</button> <button class="no" onclick="ptLeaveBtn()">Leave game</button><div style="font-size:26px;margin-top:16px;padding:14px;background:var(--t5);border-radius:14px;min-height:60px">Typing: <span id="pgopp" style="color:var(--t2)"></span></div></div></div>
<div id="arena" style="display:none"><div id="vs"></div><div id="alife"></div><div id="hklf"></div><div id="chain"></div><div id="turn"></div>
<input id="word" placeholder="type your word..." autocomplete="off" disabled><br><button class="go" onclick="sub()">Go</button> <button class="no" onclick="forfeit()">Forfeit</button> <button id="back" style="display:none" onclick="back()">Back to lobby</button>
<div id="oppbox">Opponent typing: <span id="opp"></span></div></div></div></div>
<div><div class="panel" id="endp"><button class="go" onclick="endStart()" style="width:100%">♾️ Endless Mode</button><small>Play against a bot, then press Stop to collect your XP.</small><button id="rfb" class="go" onclick="event.stopPropagation();openRaffle()" style="width:100%;margin-top:16px;background:#facc15;color:#000">🎟️ Raffle</button><small>Enter raffles to win prizes.</small><button class="go" onclick="partyOpen()" style="width:100%;margin-top:16px">🎉 Multiplayer Mode</button><small>Play with up to 6 players.</small><button id="mgb" onclick="event.stopPropagation();openMg()" style="width:100%;margin-top:8px;background:linear-gradient(#3b8cff,#1d5fd6);color:#fff;border:2px solid #0f3f96">🎮 Live Minigames</button><div id="hkw" style="display:none"><div id="hkban"></div><button id="hkb" onclick="event.stopPropagation();hkOpen()"><img src="/Untitled%20design%20(13).png" alt=""><span class="hkt"><span id="hkbt">HANUKKAH EVENT</span><span class="hkc" id="hkcd"></span></span></button><small id="hksm"></small></div></div>
<div class="panel"><h2 style="margin-top:0">Online</h2><div id="list">Nobody yet…</div></div>
<div class="panel" id="shopb" style="display:none"><button class="go" onclick="event.stopPropagation();openShop()" style="width:100%">🛍️ Item Shop</button><small>Nameplates, XP multipliers, limited colors &amp; themes.</small></div>
<div class="panel" id="lbp" style="display:none"><h2 style="margin-top:0">🏆 Leaderboard</h2><div style="display:flex;gap:6px;margin-bottom:6px"><input id="lbq" maxlength="16" size="1" placeholder="🔎 Search a player…" onkeydown="if(event.key=='Enter')lbSearch()" style="flex:1;min-width:0"><button onclick="lbSearch()">Search</button></div><div id="lbr"></div><div id="lbs" style="margin:4px 0"></div><div id="lbt"></div><div id="lbl" style="margin-top:8px"></div></div>
<div class="panel" id="shop" style="display:none">
<p><b>Live events</b></p><button onclick="send({t:'buyevent'})">💥 Token Explosion (10000 XP)</button>
<div id="own" style="display:none"><p><b>Owner tag</b></p><button onclick="openMenu('__me')">Edit my tag colors</button></div>
<div id="pollp" style="display:none"><p><b>Start a poll</b></p><input id="pq" maxlength="120" placeholder="Question" style="width:100%"><input class="pop" maxlength="40" placeholder="Option 1" style="width:100%"><input class="pop" maxlength="40" placeholder="Option 2" style="width:100%"><input class="pop" maxlength="40" placeholder="Option 3 (optional)" style="width:100%"><input class="pop" maxlength="40" placeholder="Option 4 (optional)" style="width:100%"><br><select id="ps"><option value="30">30 seconds</option><option value="60" selected>1 minute</option><option value="120">2 minutes</option><option value="300">5 minutes</option></select> <button class="go" onclick="startPoll()">Start poll</button></div>
<div id="modp" style="display:none"><p><b>Staff tools</b></p><input id="gmsg" maxlength="140" placeholder="global message" style="width:100%"><br><button onclick="sendAnn()">📢 Send to everyone</button> <button id="blb" onclick="send({t:'banlist'})">Ban list</button></div></div></div></main>
<div id="req"><b id="reqname"></b> wants to battle you!<br><br><button class="go" onclick="reply('accept')">Accept</button> <button class="no" onclick="reply('deny')">Deny</button><div id="bar"></div></div>
<div id="ov"></div><div id="bl"><button id="srbtn" onclick="event.stopPropagation();openRooms()">💬 Saved chatrooms<span id="srn"></span></button><button id="nrbtn" onclick="event.stopPropagation();newRoom()">➕ New Chatroom</button><button id="qbtn" onclick="event.stopPropagation();openQuests()">📜 Daily Quests<span id="qn"></span></button><div class="blr"><button id="mrbtn" onclick="reqBtn()">📝 Mod request</button><button id="idbtn" onclick="event.stopPropagation();ideaBtn()">💡 Update Ideas</button></div></div>
<div id="chat"><div id="chh"></div><div id="chm"></div><div id="chadd"></div><div style="display:flex;gap:8px"><input id="chi" maxlength="300" placeholder="Type a message..." style="flex:1;border:2px solid var(--t1)" onkeydown="if(event.key=='Enter')roomSend()"><button class="go" onclick="roomSend()">Send</button></div></div><div style="position:fixed;right:10px;bottom:4px;font-size:12px;color:#166534;opacity:.8;z-index:5">build v22</div><button id="rdbtn" onclick="event.stopPropagation();openRedeem()">🎟️ Redeem</button><button id="rbtn" onclick="event.stopPropagation();openReport()">🚩 Report</button><div id="bhdim"></div><div id="bhblock"></div><div id="bhlayer"><div id="bhwords"></div><div id="bhg"><div id="bh"><img id="bhimg" alt="" src="black-hole-loop-animation-on-black-background-isolated-transparent-alpha-png.webp" onerror="bhFallback(this)"></div></div><div id="bhlabel"></div></div><div id="telayer"></div><div id="stlayer"></div><div id="coins"></div><div id="tebar">TOKEN EXPLOSION</div><div id="banner"></div><div id="sd"></div><div id="fb"></div><div id="pollbox"></div><div id="scare"><img id="scimg"></div><div id="flash"></div><div id="menu"></div>
<script>
const $=id=>document.getElementById(id);let limDefs={},liveData={on:false,limit:0,left:0},liveOpen=false,reportsData=[],rptCtx=null,showRpt=false,autoGuest=false,teBusy=false,teT=[],coinPos={},friendsData={friends:[],inc:[],out:[]},isBanned=false,bT,scareData='',lastList=[],ws,you,ot={c1:'#ff0080',c2:'#00d4ff'},colors=[],reqT,myTurn=false,live=false;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function toast(t,k){const f=$('flash');f.textContent=t;f.className='show '+(k||'bad');clearTimeout(toast.t);toast.t=setTimeout(()=>f.className='',3000)}
function send(o){if(o.t=='guest'||o.t=='signup'||o.t=='login'||o.t=='resume'){o.dev=devId();try{o.pt=document.querySelector('meta[name=cc-pt]').content}catch(e){o.pt=''}}if(ws&&ws.readyState==1){ws.send(JSON.stringify(o));return true}toast('Still connecting… the server may be waking up, wait about 30 seconds.','warn');return false}
function conn(){ws=new WebSocket(location.origin.replace('http','ws'));
 ws.onopen=()=>{$('conn').textContent='● online';if(localStorage.cctk){$('past').style.display='';ws.send(JSON.stringify({t:'resume',tk:localStorage.cctk}))}else if(localStorage.ccguest){autoGuest=true;ws.send(JSON.stringify({t:'guest',name:localStorage.ccguest}))}};
 ws.onmessage=e=>on(JSON.parse(e.data));ws.onclose=()=>{if(isBanned)return;you=null;live=false;myTurn=false;ptReset();$('ov').style.display='none';$('arena').style.display='none';$('spectate').style.display='none';$('welcome').style.display='';$('env').style.display='none';$('inb').style.display='none';$('mnw').style.display='none';$('lob').style.display='none';$('thb').style.display='none';$('calb').style.display='none';$('colbox').style.display='none';$('frb').style.display='none';$('clb').style.display='none';$('tools').style.display='none';$('rpts').style.display='none';$('lev').style.display='none';$('cdb').style.display='none';teAbort();inUnread=0;curRoom=null;$('chat').style.display='none';$('endless').style.display='none';$('out').style.display='';$('me').innerHTML='';$('conn').textContent='● reconnecting…';setTimeout(conn,2000)}}conn();
const guest=()=>send({t:'guest',name:$('gname').value.trim()}),acct=t=>send({t,name:$('an').value.trim(),pass:$('ap').value}),past=()=>send({t:'resume',tk:localStorage.cctk});
$('gname').onkeydown=e=>{if(e.key=='Enter')guest()};
function nm(u){const o=u.owner,L=typeof u.color=='string'&&u.color.startsWith('l_')&&limDefs[u.color],t=u.tag?`<span class="tag" style="background-image:linear-gradient(90deg,${o?ot.c1:(u.tc1||'#ddd')},${o?ot.c2:(u.tc2||'#aaa')},${o?ot.c1:(u.tc1||'#ddd')})">${esc(u.tag)}</span>`:'';
 return (u.mod?'🛡️':'')+(u.clan?`<span class="ctag" onclick="event.stopPropagation();openClan('${esc(u.clan)}')" title="View clan">[${esc(u.clan)}]</span>`:'')+nmFx(`<span class="nm ${L?'':o?((u.color&&u.color!='white'&&u.color!='ownerrainbow')?'c-'+u.color+' glow':'owner'):'c-'+u.color}" ${L?'style="'+limCss(L)+'" ':''}data-n="${esc(u.name)}">${esc(u.dn||u.name)}</span>`,L,u.np)+t}
const FXG=[['🍂','-8px','0s','4%'],['🍁','7px','.7s','32%'],['🌰','-5px','1.4s','60%'],['🍂','9px','2s','88%']];
const FXSNOW=[['-5px','0s','3%'],['6px','.5s','17%'],['-7px','1.1s','31%'],['5px','1.7s','46%'],['-4px','.3s','60%'],['8px','2.2s','74%'],['-6px','1.4s','88%'],['4px','2.6s','96%']];
const FXIMG={snow:['Clipart-Snowflake-Transparent-Image.png','❄'],star:['Star_of_David.svg.webp','✡']};
const snowI=k=>{const f=FXIMG[k]||FXIMG.snow;return `<img src="${f[0]}" alt="" onerror="this.replaceWith(document.createTextNode('${f[1]}'))">`};
const DRIPS=[['4%','0s','.5em'],['17%','1.3s','.62em'],['30%','2.4s','.45em'],['44%','.7s','.58em'],['58%','1.9s','.5em'],['71%','2.9s','.6em'],['84%','.2s','.46em'],['95%','1.6s','.55em']];
const CANDLE='pngtree-happy-hanukkah-gold-december-jewish-celebration-png-image_8669762.png';
function nmFx(h,L,np){if(L&&FXIMG[L.fx])h=`<span class="fxw">${L.candles?`<span class="cndl" style="background-image:url('${CANDLE}')"></span>`:''}${h}${L.drip?`<span class="drpw">${DRIPS.map(g=>`<i class="drp" style="left:${g[0]};animation-delay:${g[1]};height:${g[2]}"></i>`).join('')}</span>`:''}${FXSNOW.map(g=>`<i class="fxp fxs" style="left:${g[2]};--dx:${g[0]};animation-delay:${g[1]}">${snowI(L.fx)}</i>`).join('')}</span>`;else if(L&&L.fx)h=`<span class="fxw">${h}${FXG.map(g=>`<i class="fxp" style="left:${g[3]};--dx:${g[1]};animation-delay:${g[2]}">${g[0]}</i>`).join('')}</span>`;return h}
const xpOf=u=>u.owner?'∞':u.xp;
function chall(n){if(partyOn)return toast('Leave Multiplayer first','warn');if(send({t:'challenge',to:n}))toast('Request sent to '+((lastList.find(x=>x.name==n)||{}).dn||n)+' — waiting up to 20 seconds…','ok')}
function showReq(from,d){$('reqname').textContent=d||from;$('req').dataset.from=from;$('req').style.display='block';const b=$('bar');b.style.animation='none';void b.offsetWidth;b.style.animation='drain 20s linear forwards';clearTimeout(reqT);reqT=setTimeout(hideReq,20000)}
function hideReq(){$('req').style.display='none';clearTimeout(reqT)}
function reply(t){send({t,from:$('req').dataset.from});hideReq()}
function countdown(opp){$('spectate').style.display='none';$('endless').style.display='none';$('welcome').style.display='none';$('arena').style.display='';$('back').style.display='none';$('vs').innerHTML='You vs '+nm(opp);$('chain').innerHTML='';$('turn').textContent='Get ready!';$('word').value='';$('word').disabled=true;$('opp').textContent='';
 const ov=$('ov');ov.style.display='flex';let n=3;ov.textContent=n;const iv=setInterval(()=>{n--;ov.textContent=n>0?n:'GO!';if(n<0){clearInterval(iv);ov.style.display='none'}},1000)}
function watch(n){if(partyOn)return toast('Leave Multiplayer first','warn');$('sfeed').innerHTML='';send({t:'watch',who:n})}
function stopWatch(){send({t:'unwatch'});$('spectate').style.display='none';$('welcome').style.display=''}
function specRender(m){const[a,b]=m.p;$('svs').innerHTML=`${nm(a)} ${'❤️'.repeat(m.lives[0])} &nbsp; vs &nbsp; ${nm(b)} ${'❤️'.repeat(m.lives[1])}`;
 $('schain').innerHTML=m.chain.slice(-4).map(w=>`<span class="chip">${esc(w)}</span>`).join('<span>→</span>');
 $('sturn').textContent=m.live?(m.turn==0?(a.dn||a.name):(b.dn||b.name))+"'s turn":'Match is starting…';
 $('slife').innerHTML=you&&you.owner?`<button class="sb" onclick="addLife(0)">+1 ❤️ ${esc(a.dn||a.name)}</button> <button class="sb" onclick="addLife(1)">+1 ❤️ ${esc(b.dn||b.name)}</button>`:'';
 $('styp').innerHTML=`<div>${nm(a)}: <span id="styp0"></span></div><div>${nm(b)}: <span id="styp1"></span></div>`}
function back(){$('arena').style.display='none';$('welcome').style.display=''}
function forfeit(){if(send({t:'forfeit'}))$('turn').textContent='Forfeiting…'}

/* ===== Redeem codes ===== */
let codesData=[],codesInfo={owner:true,limit:0,left:0};
const cdForm=()=>`<hr>${you.owner?'<button class="go" style="background:#f59e0b;width:100%;margin-bottom:8px" onclick="openCoinCodes()">🪙 Code Coins</button>':''}<b>🎟️ Codes</b> <small>${you.owner?'(no XP limit)':'(max 1000 XP per code)'}</small><input id="cdn" maxlength="20" placeholder="code (3-20 letters/numbers)" autocomplete="off" style="width:100%;border:2px solid var(--t1);margin:6px 0"><div style="display:flex;gap:8px"><label style="flex:1"><small>People who can redeem</small><input id="cdp" type="number" min="1" max="100000" value="1" style="width:100%;border:2px solid var(--t1)"></label><label style="flex:1"><small>XP each</small><input id="cdx" type="number" min="${you.owner?0:1}" ${you.owner?'':'max="1000"'} value="100" style="width:100%;border:2px solid var(--t1)"></label></div>${you.owner?`<label style="display:block;margin-top:6px"><small>Limited color reward (optional, owner only)</small><select id="cdc" style="width:100%;border:2px solid var(--t1)"><option value="">None</option>${Object.values(limDefs).map(d=>`<option value="${esc(d.id)}">${esc(d.name)}</option>`).join('')}</select></label>`:''}<button class="go" style="margin-top:8px" onclick="makeCode()">Create code</button><div id="cdi" style="margin-top:6px"></div><div id="cdl" style="margin-top:10px"></div>`;
let cdOpen={};
function renderCdl(){const i=$('cdi');if(i)i.innerHTML=codesInfo.owner?'':`<small>Codes left today: <b>${codesInfo.left}</b> of <b>${codesInfo.limit}</b> (resets at midnight Eastern)</small>`;const e=$('cdl');if(!e)return;e.innerHTML=codesData.length?codesData.map(x=>`<div style="background:var(--t5);border-radius:10px;padding:6px 10px;margin:6px 0"><div class="row" style="margin:0"><span><b>${esc(x.code)}</b><br><small>${x.xp} XP${x.color?' + 🎨 '+esc(x.color):''} · ${x.used}/${x.max} redeemed${x.used>=x.max?' · expired':''}${you.owner?' · by '+esc(x.by):''}</small></span><span>${you.owner&&x.used?`<button style="font-size:14px;padding:6px 10px" onclick="cdOpen['${esc(x.code)}']=!cdOpen['${esc(x.code)}'];renderCdl()">👥 ${x.used}</button> `:''}<button class="no" style="font-size:14px;padding:6px 10px" onclick="delCode('${esc(x.code)}')">✕</button></span></div>${you.owner&&cdOpen[x.code]&&x.who?`<div style="margin-top:6px;border-top:1px solid var(--t6);padding-top:6px">${x.who.map(w=>`<div style="font-size:16px"><b>${esc(w.dn)}</b> <small>@${esc(w.name)}${w.at?' · '+ago(w.at):''}</small></div>`).join('')}${x.used>x.who.length?`<small>…and ${x.used-x.who.length} more</small>`:''}</div>`:''}</div>`).join(''):'<small>No codes yet.</small>'}
function makeCode(){send({t:'codemake',code:$('cdn').value,max:$('cdp').value,xp:$('cdx').value,color:$('cdc')?$('cdc').value:''})}
const delCode=c=>send({t:'codedel',code:c});
function openCodes(){showReqs=false;const mm=$('menu');mm.style.display='block';mm.innerHTML=`<div style="text-align:right"><button class="no" onclick="closeMenu()">✕</button></div><h3 style="margin:0 0 4px">🎟️ Make codes</h3>`+cdForm();codesData=[];renderCdl();send({t:'codeslist'})}
function openRedeem(){if(!you)return toast('Log in or pick a username first','warn');if(!you.account)return toast('Sign up for an account to redeem codes','warn');showReqs=false;const mm=$('menu');mm.style.display='block';
 mm.innerHTML=`<div style="text-align:right"><button class="no" onclick="closeMenu()">✕</button></div><h3 style="margin:0 0 10px">🎟️ Redeem a code</h3><input id="rdc" maxlength="20" placeholder="enter code" autocomplete="off" style="width:100%;border:2px solid var(--t1)" onkeydown="if(event.key=='Enter')doRedeem()"><p><button class="go" onclick="doRedeem()">Redeem</button></p><div id="rdm"></div>`;$('rdc').focus();send({t:'coinmine'})}
function doRedeem(){const v=$('rdc').value.trim();if(!v)return toast('Type a code first','warn');send({t:'redeem',code:v})}
const setCodes=(n,on)=>{send({t:'setcodes',to:n,on,limit:$('cml')?+$('cml').value:5});closeMenu()};
/* ===== Limited colors, Mega Lobby, Raffles ===== */
const lt=h=>{const n=parseInt(h.slice(1),16),m=v=>Math.round(v+(255-v)*.55).toString(16).padStart(2,'0');return'#'+m(n>>16)+m(n>>8&255)+m(n&255)};
const LIMDUR={flow:3,shine:2.6,pulse:2,flicker:1.3,hue:6,cane:1.6,wshine:2.4,drip:3};
function limNorm(d){let k=d.kind,a=d.anim||'none';if(k=='animated'){k='gradient';a='flow'}else if(k=='shine'){k='gradient';a='shine'}return{k,a,sp:Math.min(4,Math.max(.4,+d.speed||1)),s:d.stops}}
const limCss=d=>{if(!d)return'';const{k,a,sp,s}=limNorm(d),clip='-webkit-background-clip:text;background-clip:text;color:transparent;',dur=a in LIMDUR?(LIMDUR[a]/sp).toFixed(2)+'s':'',v=`--g:${d.glow||s[Math.floor(s.length/2)]};`;
 if(a=='flow')return v+clip+`background-image:linear-gradient(90deg,${s.concat(s[0]).join(',')});background-size:300% 100%;animation:limflow ${dur} linear infinite${d.glow?',limglow 1.8s ease-in-out infinite':''};filter:drop-shadow(0 0 3px var(--g))`;
 if(a=='drip'){const r=s[0]||'#e11d2a',w=s[1]||'#ffffff';return `--g:${d.glow||'#ff2d2d'};`+clip+`background-image:linear-gradient(105deg,transparent 0 40%,rgba(255,255,255,.95) 48% 52%,transparent 60% 100%),linear-gradient(105deg,transparent 0 44%,rgba(255,255,255,.8) 49% 51%,transparent 56% 100%),linear-gradient(45deg,${r} 0 37%,${w} 37% 50%,${r} 50% 87%,${w} 87% 100%);background-size:200% 100%,200% 100%,1.15em 1.15em;background-repeat:repeat-x,repeat-x,repeat;animation:limdrip ${dur} linear infinite;filter:drop-shadow(0 0 1.5px var(--g))`}
 if(a=='cane'){const r=s[0]||'#ff3434',w=s[1]||'#ffe6e6';return `--g:${d.glow||'#ff2d2d'};`+clip+`background-image:linear-gradient(45deg,${r} 0 37%,${w} 37% 50%,${r} 50% 87%,${w} 87% 100%);background-size:1.15em 1.15em;animation:limcane ${dur} linear infinite;filter:drop-shadow(0 0 1.5px var(--g))`}
 if(a=='wshine'){const c0=s[0]||'#1d4ed8',c1=s[1]||'#3b82f6';return `--g:${d.glow||'#60a5fa'};`+clip+`background-image:linear-gradient(110deg,${c0} 0%,${c1} 36%,#fff 50%,${c1} 64%,${c0} 100%);background-size:250% 100%;animation:limshine ${dur} linear infinite;filter:drop-shadow(0 0 3px var(--g))`}
 if(a=='shine'){const c0=s[0],c1=s[1]||lt(s[0]);return `--g:${c1};`+clip+`background-image:linear-gradient(110deg,${c0} 0%,${c1} 40%,${lt(c1)} 50%,${c1} 60%,${c0} 100%);background-size:250% 100%;animation:limshine ${dur} linear infinite;filter:drop-shadow(0 0 3px var(--g))`}
 const base=k=='solid'?'color:'+s[0]:clip+`background-image:linear-gradient(90deg,${s.join(',')})`;
 if(a=='pulse')return v+base+`;animation:limpulse ${dur} ease-in-out infinite`;
 if(a=='flicker')return v+base+`;animation:limflick ${dur} ease-in-out infinite`;
 if(a=='hue')return v+base+`;animation:limhue ${dur} linear infinite`;
 return base};
const rwHtml=r=>!r?'':[r.xp?`<b>${(+r.xp).toLocaleString('en-US')} XP</b>`:'',r.color&&limDefs[r.color]?`<b><span style="${limCss(limDefs[r.color])}">${esc(limDefs[r.color].name)}</span></b>`:'',r.mult?`<b>${r.mult}x multiplier</b>`:''].filter(Boolean).join(' + ');
function buildCol(){const e=$('col');if(!you||!e)return;
 const base=[...(you.owner?[['ownerrainbow',0]]:[]),...colors.filter(c=>(you.owner||you.xp>=c[1])&&!(you.owner&&c[0]=='white'))].map(c=>`<option value="${c[0]}" ${(c[0]==you.color||(you.owner&&c[0]=='ownerrainbow'&&you.color=='white'))?'selected':''}>${CN[c[0]]||c[0]}</option>`).join('');
 const lim=Object.values(limDefs).filter(d=>you.owner||(you.lim||[]).includes(d.id));
 e.innerHTML=base+(lim.length?`<optgroup label="✨ Limited colors">${lim.map(d=>`<option value="${esc(d.id)}" ${you.color==d.id?'selected':''}>${esc(d.name)}</option>`).join('')}</optgroup>`:'')}
/* reward editor (shared by Mega Lobby + Raffles) */
const lcForm=()=>`<input id="lcn" maxlength="20" placeholder="Color name (e.g. Ruby Haze)" oninput="lcPrev()" style="width:100%;border:2px solid var(--t1);margin:6px 0">
<small>Style · Animation · Speed</small><div style="display:flex;gap:6px;margin-bottom:6px"><select id="lck" onchange="lcPrev()" style="flex:1"><option value="gradient">Gradient</option><option value="solid">Solid color</option></select><select id="lca" onchange="lcPrev()" style="flex:2"><option value="none">No animation</option><option value="flow">🌊 Flow (colors move)</option><option value="shine">✨ Shine (gleam sweeps)</option><option value="pulse">💓 Pulse (breathing glow)</option><option value="flicker">🔥 Flicker (fire)</option><option value="hue">🌈 Rainbow cycle</option></select><select id="lcs" onchange="lcPrev()" style="flex:1"><option value="0.5">Slow</option><option value="1" selected>Normal</option><option value="2">Fast</option><option value="3">Turbo</option></select></div>
<div style="display:flex;gap:8px;align-items:center"><input id="lc1" type="color" value="#ff0000" oninput="lcPrev()" style="width:56px;height:40px;padding:2px"><span id="lcrow" style="display:flex;gap:8px;align-items:center"><input id="lc2" type="color" value="#ffff00" oninput="lcPrev()" style="width:56px;height:40px;padding:2px"><label style="font-size:16px;white-space:nowrap"><input id="lc3on" type="checkbox" onchange="lcPrev()"> 3rd</label><input id="lc3" type="color" value="#ff8800" oninput="lcPrev()" style="width:56px;height:40px;padding:2px"></span></div>
<div id="lcprev" style="font-size:28px;margin:8px 0"></div><small>🛍️ Sell in Item Shop for (XP, 0 = not for sale)</small><input id="lcp" type="number" min="0" value="0" style="width:100%;margin:4px 0 8px"><button class="go" type="button" onclick="lcCreate()">Create color</button>`;
const rwEditor=()=>`<div style="background:var(--t5);border-radius:12px;padding:10px;margin:8px 0"><b>🏆 Reward</b>
<div style="display:flex;gap:8px;margin-top:6px"><label style="flex:1"><small>XP</small><input id="rwxp" type="number" min="0" value="0" style="width:100%;border:2px solid var(--t1)"></label><label style="flex:1"><small>XP multiplier</small><select id="rwmult" style="width:100%"><option value="0">None</option><option value="1.5">1.5x</option><option value="2">2x</option></select></label></div>
<small>Limited color</small><div style="display:flex;gap:6px"><select id="rwcol" onchange="rwPrev()" style="flex:1"></select><button type="button" onclick="rwNewToggle()">➕ Custom</button></div>
<div id="rwprev" style="font-size:26px;min-height:36px;margin:4px 0"></div>
<div id="rwnew" style="display:none;border-top:1px solid var(--t6);padding-top:8px;margin-top:6px"><b>🎨 New limited color</b>
${lcForm()}</div></div>`;
function rwFill(sel){const e=$('rwcol');if(!e)return;const v=sel!==undefined?sel:e.value;e.innerHTML='<option value="">No limited color</option>'+Object.values(limDefs).map(d=>`<option value="${esc(d.id)}">${esc(d.name)}</option>`).join('');e.value=limDefs[v]?v:'';rwPrev()}
function rwPrev(){const e=$('rwprev'),c=$('rwcol');if(!e||!c)return;const d=limDefs[c.value];e.innerHTML=d?`<span style="${limCss(d)}">${esc(d.name)}</span>`:''}
const rwRead=()=>({xp:Math.max(0,Math.floor(+$('rwxp').value)||0),color:$('rwcol').value,mult:+$('rwmult').value||0});
function rwNewToggle(){const n=$('rwnew');n.style.display=n.style.display=='none'?'block':'none';lcPrev()}
function lcRead(){const k=$('lck').value,st=[$('lc1').value];if(k!='solid'){st.push($('lc2').value);if($('lc3on').checked)st.push($('lc3').value)}return{name:$('lcn').value,kind:k,anim:$('lca').value,speed:+$('lcs').value,stops:st,price:Math.max(0,Math.floor(+$('lcp').value)||0)}}
function lcPrev(){const e=$('lcprev');if(!e)return;const fl=[...$('lca').options].find(o=>o.value=='flow');fl.disabled=$('lck').value=='solid';if(fl.disabled&&$('lca').value=='flow')$('lca').value='none';const d=lcRead();$('lcrow').style.display=d.kind=='solid'?'none':'flex';e.innerHTML=`<span style="${limCss(d)}">${esc(d.name||'Sample Name')}</span>`}
const lcCreate=()=>send({t:'limcreate',...lcRead()});
function openColorMaker(){showReqs=false;const mm=$('menu');mm.style.display='block';mm.innerHTML=`<div style="text-align:right"><button class="no" onclick="closeMenu()">✕</button></div><h3 style="margin:0 0 4px">🎨 Color Maker</h3><small>Design a limited color and put it in the Item Shop. Players buy it with XP.${you.owner?'':' You can set the price and delete colors you made (if nobody owns them yet).'}</small>`+lcForm()+`<hr><b>🎨 ${you.owner?'All limited colors':'Your colors'}</b><div id="lcl"></div>`;lcPrev();lcList()}
function setCMK(n,on){send({t:'setcmk',to:n,on});closeMenu()}
function lcList(){const e=$('lcl');if(!e)return;e.innerHTML=Object.values(limDefs).filter(d=>you&&(you.owner||(d.by&&d.by.toLowerCase()==you.name.toLowerCase()))).map(d=>`<div class="row"><span style="font-size:20px"><span style="${limCss(d)}">${esc(d.name)}</span> <small>${(n=>n.k+(n.a!='none'?' · '+n.a:''))(limNorm(d))}${d.by?' · by '+esc(d.by):''}</small></span><span style="white-space:nowrap">${d.id=='l_harvestfeast'?'':`<input id="lp_${esc(d.id)}" type="number" min="0" value="${d.price||0}" title="Shop price (0 = not sold)" style="width:80px;font-size:14px"> <button style="font-size:14px;padding:6px 8px" onclick="send({t:'limprice',id:'${esc(d.id)}',price:$('lp_${esc(d.id)}').value})">🛍️ Set</button> `}<button class="no" style="font-size:14px;padding:6px 10px" onclick="if(confirm('Delete ${esc(d.name)}? Players who own it will lose it.'))send({t:'limdel',id:'${esc(d.id)}'})">✕</button></span></div>`).join('')||'<small>None yet.</small>'}
/* Mega Lobby (owner) */
function openMega(){showReqs=false;const mm=$('menu');mm.style.display='block';
 mm.innerHTML=`<div style="text-align:right"><button class="no" onclick="closeMenu()">✕</button></div><h3 style="margin:0 0 6px">🏟️ Create Mega Lobby</h3><small>Up to 30 players. You host and watch; the last player standing wins the reward.</small>
<input id="mgn" maxlength="30" placeholder="Lobby name (optional)" style="width:100%;border:2px solid var(--t1);margin:8px 0">
<div style="display:flex;gap:10px;align-items:end"><label style="flex:1"><small>Max players (2-30)</small><input id="mgm" type="number" min="2" max="30" value="30" style="width:100%;border:2px solid var(--t1)"></label><label style="flex:1"><small>Lives each (1-10)</small><input id="mgl2" type="number" min="1" max="10" value="3" style="width:100%;border:2px solid var(--t1)"></label><label style="flex:1;font-size:18px;cursor:pointer"><input id="mgp" type="checkbox" style="width:20px;height:20px;vertical-align:middle"> 🔒 Private</label></div>
${rwEditor()}<button class="go" style="width:100%;font-size:20px;background:#7c3aed" onclick="megaMake()">🏟️ Create Mega Lobby</button><hr><b>🎨 Limited colors</b><div id="lcl"></div>`;rwFill('');lcList()}
function megaMake(){ptWant=true;setTimeout(()=>{ptWant=false},4000);send({t:'megacreate',name:$('mgn').value,max:$('mgm').value,lives:$('mgl2').value,priv:$('mgp').checked,reward:rwRead()})}
/* Raffles */
let raffles=[];
const fmtMs=ms=>{const s=Math.max(0,Math.ceil(ms/1000)),d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60),x=s%60;return d?`${d}d ${h}h`:h?`${h}h ${m}m`:m?`${m}m ${String(x).padStart(2,'0')}s`:`${x}s`};
function rfBadge(){const b=$('rfb'),n=raffles.filter(r=>!r.done).length;if(b)b.textContent='🎟️ Raffle'+(n?` (${n} live)`:'')}
function openRaffle(){if(!you)return toast('Log in or pick a username first','warn');showReqs=false;const mm=$('menu');mm.style.display='block';
 mm.innerHTML=`<div style="text-align:right"><button class="no" onclick="closeMenu()">✕</button></div><h3 style="margin:0 0 6px">🎟️ Raffles</h3>`+(you.owner?`<details style="margin:8px 0"><summary style="cursor:pointer;font-size:20px"><b>➕ Create a raffle</b> <small>(only you can)</small></summary>
<input id="rft" maxlength="30" placeholder="Raffle name (optional)" style="width:100%;border:2px solid var(--t1);margin:8px 0">${rwEditor()}
<div style="display:flex;gap:8px"><label style="flex:1"><small>Number of winners</small><input id="rfw" type="number" min="1" max="100" value="1" style="width:100%;border:2px solid var(--t1)"></label><label style="flex:1"><small>Duration</small><div style="display:flex;gap:4px"><input id="rfn" type="number" min="1" value="10" style="width:55%;border:2px solid var(--t1)"><select id="rfu" style="width:45%"><option value="1">min</option><option value="60">hours</option><option value="1440">days</option></select></div></label></div>
<button class="go" style="margin-top:8px;width:100%" onclick="raffleMake()">🎟️ Start raffle</button></details>`:'')+`<div id="rfl"></div>`;
 if(you.owner)rwFill('');send({t:'raffles'});renderRaffles()}
function raffleMake(){send({t:'rafflenew',title:$('rft').value,reward:rwRead(),winners:$('rfw').value,mins:Math.round((+$('rfn').value||0)*(+$('rfu').value))})}
const raffleEnter=id=>send({t:'raffleenter',id,dev:devId()});const raffleDel=id=>{if(confirm('Cancel this raffle?'))send({t:'raffledel',id})};
function renderRaffles(){const e=$('rfl');if(!e)return;const act=raffles.filter(r=>!r.done),done=raffles.filter(r=>r.done).reverse().slice(0,6);
 e.innerHTML=(act.length?act.map(r=>`<div class="rfc"><div style="font-size:20px"><b>${esc(r.title||'Raffle')}</b></div><div>🏆 ${rwHtml(r.rw)}</div><div><small>${r.winners} winner${r.winners>1?'s':''}</small></div><div>⏱ <b class="rft" data-e="${r.end}">${fmtMs(r.end-Date.now())}</b> · 👥 <b>${r.count}</b> entered</div><div style="margin-top:6px">${r.mine?'<b style="color:var(--t2)">✅ You are entered</b>':(you.owner?'':`<button class="go" onclick="raffleEnter(${r.id})">Enter raffle</button>`)}${you.owner?` <button class="no" style="font-size:14px;padding:6px 10px" onclick="raffleDel(${r.id})">🗑 Cancel</button>`:''}</div></div>`).join(''):'<p>No raffles running right now.</p>')+
 (done.length?`<h4 style="margin:12px 0 4px">Recent results</h4>`+done.map(r=>`<div class="rfc" style="background:var(--t5);border-color:var(--t6)"><b>${esc(r.title||'Raffle')}</b> <small>ended · ${r.count} entered</small><div>🏆 ${rwHtml(r.rw)}</div><div>${r.win.length?'Winners: '+r.win.map(w=>nm(w)).join(', '):'<small>Nobody entered.</small>'}</div></div>`).join(''):'')}
setInterval(()=>{for(const e of document.querySelectorAll('.rft')){const ms=+e.dataset.e-Date.now();e.textContent=ms>0?fmtMs(ms):'Drawing winners…'}},1000);
function rfReveal(m){if(!(m.entered||(you&&you.owner))){banner('🎟️ Raffle'+(m.title?' "'+m.title+'"':'')+' ended! Winners: '+(m.win.map(w=>w.dn||w.name).join(', ')||'nobody entered'),'ann',7000);return}
 const old=$('rfpop');if(old)old.remove();const mine=you&&m.win.some(w=>w.name==you.name),d=document.createElement('div');d.id='rfpop';d.style.cssText='position:fixed;inset:0;background:#000b;z-index:95;display:flex;align-items:center;justify-content:center';
 d.innerHTML=`<div style="background:#fff;border-radius:20px;padding:24px;width:min(460px,92vw);text-align:center;max-height:90vh;overflow:auto"><div style="font-size:30px;font-weight:bold">🎟️ ${esc(m.title||'Raffle')} ended!</div><div style="margin:8px 0">🏆 ${rwHtml(m.rw)}</div><div id="rfdr" style="font-size:22px;margin:14px 0">🥁 Drawing winners…</div><div id="rfwl" style="font-size:26px"></div><div id="rfme" style="font-size:24px;margin-top:10px;min-height:30px"></div><button class="go" onclick="document.getElementById('rfpop').remove()" style="margin-top:10px">Close</button></div>`;
 document.body.appendChild(d);
 if(!m.win.length){setTimeout(()=>{const x=$('rfdr');if(x)x.textContent='Nobody entered this raffle.'},800);return}
 const gap=Math.min(900,8000/m.win.length);
 m.win.forEach((w,i)=>setTimeout(()=>{const l=$('rfwl');if(!l)return;$('rfdr').textContent=i==m.win.length-1?'🎉 Winners!':'🥁 …';l.insertAdjacentHTML('beforeend',`<div style="margin:6px 0">🥇 ${nm(w)}</div>`);if(i==m.win.length-1&&mine)$('rfme').textContent='🎉🎉 YOU WON! The prize is in your account!'},1200+i*gap))}
/* ===== Multiplayer mode ===== */
let partyOn=false,ptWant=false,pst=null,pEnd=0,plist=[],pCreate=false;
function partyOpen(){if(!you)return toast('Log in or pick a username first','warn');if(live)return toast('Finish your battle first','warn');
 if($('endless').style.display!='none')return toast('Stop endless mode first','warn');
 if($('spectate').style.display!='none')stopWatch();
 if($('req').style.display=='block')reply('deny');
 if(partyOn)return;ptWant=true;if(!send({t:'plobby',on:true}))ptWant=false}
function ptOpenView(){closeMenu();partyOn=true;pst=null;pCreate=false;['welcome','arena','spectate','endless'].forEach(i=>$(i).style.display='none');$('party').style.display='';ptRender()}
function partyClose(){send({t:'plobby',on:false});partyOn=false;pst=null;$('party').style.display='none';$('welcome').style.display=''}
function ptReset(){partyOn=false;ptWant=false;pst=null;$('party').style.display='none'}
function ptRender(){const L=$('ptl'),R=$('ptr'),G=$('ptg');
 if(!pst){L.style.display='';R.style.display='none';G.style.display='none';renderPtl();return}
 L.style.display='none';
 if(pst.state=='lobby'){R.style.display='';G.style.display='none';renderPtr()}else{R.style.display='none';G.style.display='';renderPtg()}}
function renderPtl(){const L=$('ptl');
 if(!L.dataset.init){L.dataset.init=1;L.innerHTML=`<h2 style="margin-top:0">🎉 Multiplayer Lobby</h2><p style="font-size:20px">Word chain with up to 6 players — last one standing wins. Create a game or join one!</p><div id="ptcr"></div><div style="margin:16px 0"><input id="ptcode" maxlength="5" placeholder="private code" autocomplete="off" style="width:190px;text-transform:uppercase;text-align:center" onkeydown="if(event.key=='Enter')ptJoinCode()"> <button class="go" onclick="ptJoinCode()">Join with code</button></div><h3 style="margin:10px 0">Public games</h3><div id="ptpub"></div><br><button onclick="partyClose()">⬅ Back</button>`}
 renderCr();renderPub()}
function renderCr(){const e=$('ptcr');if(!e)return;e.innerHTML=pCreate?`<div style="background:var(--t5);border-radius:14px;padding:12px;margin:10px auto;max-width:520px"><label style="font-size:20px;cursor:pointer"><input type="checkbox" id="ptpriv" style="width:22px;height:22px;vertical-align:middle"> 🔒 Private (join by code only)</label><p style="margin:8px 0"><small>Leave this off and your game will show in the public list for everyone.</small></p><button class="go" onclick="ptCreate()">Create game</button> <button onclick="pCreate=false;renderCr()">Cancel</button></div>`:`<button class="go" onclick="pCreate=true;renderCr()">➕ Create a Multiplayer Game</button>`}
function renderPub(){const e=$('ptpub');if(!e)return;e.innerHTML=plist.length?plist.map(g=>`<div class="row"${g.mega?' style="background:linear-gradient(90deg,#fef3c7,#fde68a);border-radius:12px;padding:6px 10px"':''}><span>${g.mega?'🏟️ <b>MEGA</b> '+(g.name?esc(g.name):nm(g.host)+"'s Mega Lobby"):nm(g.host)+"'s game"} <small>${g.count}/${g.max} players</small>${g.mega?'<br><small>🏆 '+rwHtml(g.rw)+'</small>':''}</span><button class="go" ${g.count>=g.max?'disabled':''} onclick="send({t:'pjoin',id:'${esc(g.id)}'})">${g.count>=g.max?'Full':'Join'}</button></div>`).join(''):'<small>No public games right now. Create one!</small>'}
function ptCreate(){const c=$('ptpriv');send({t:'pcreate',priv:!!(c&&c.checked)})}
function ptJoinCode(){const v=$('ptcode').value.trim();if(!v)return toast('Type the code first','warn');send({t:'pjoin',code:v})}
function ptLeaveBtn(){if(pst&&pst.state=='playing'&&!confirm('Leave the game? You will be eliminated.'))return;send({t:'pleave'})}
function renderPtr(){const p=pst,host=p.host==you.name,n=p.members.filter(x=>!x.spec).length,r=p.result;
 $('ptr').innerHTML=`<h2 style="margin-top:0">${p.mega?'🏟️ '+esc(p.mname||'Mega Lobby'):'🎉 Multiplayer Game'}</h2>`+(p.mega?`<div style="font-size:20px">${'❤️'.repeat(Math.min(p.plives||3,10))} <b>${p.plives||3}</b> li${(p.plives||3)==1?'fe':'ves'} each</div>`:'')+(p.mega&&p.reward?`<div style="background:linear-gradient(90deg,#fef3c7,#fde68a);border-radius:14px;padding:10px;margin:8px auto;max-width:520px;font-size:22px">🏆 Winner gets: ${rwHtml(p.reward)}</div>`:'')+
 (r?`<div style="background:#fef9c3;border-radius:14px;padding:12px;margin:10px auto;max-width:520px;font-size:22px">${r.winner?`🏆 <b>${esc(r.winner)}</b> won ${r.reward?rwHtml(r.reward)+'!':'the last game!'}${r.name==you.name&&r.xp?` +${r.xp} XP`:''}`:'Game over'}${r.msg?`<br><small>${esc(r.msg)}</small>`:''}</div>`:'')+
 (p.priv?`<p style="font-size:20px;margin:6px">🔒 Private game — share this code:</p><div style="font-size:46px;letter-spacing:8px;background:var(--t5);border-radius:14px;padding:6px 20px;display:inline-block;user-select:all">${esc(p.code)}</div>`:`<p style="font-size:20px">🌐 Public game — anyone can join from the lobby</p>`)+
 `<h3 style="margin:14px 0 6px">Players ${n}/${p.max}</h3><div id="ptmem">${p.members.map(x=>`<div class="row"><span>${x.name==p.host?'👑 ':''}${nm(x)}${x.spec?' <small>(host)</small>':''}</span></div>`).join('')}</div><br>`+
 (p.done?'<p style="font-size:20px">🏁 This Mega Lobby has ended.</p>':host?`<button class="go" ${n<2?'disabled':''} onclick="send({t:'pstart'})">▶ Start game</button>${n<2?'<br><small>You need at least 2 players to start.</small>':''}`:'<p style="font-size:20px">⏳ Waiting for the host to start…</p>')+
 `<br><br><button class="no" onclick="ptLeaveBtn()">Leave</button>`}
function renderPtg(){const p=pst,me=p.members.find(x=>x.name==you.name)||{},cur=p.members.find(x=>x.name==p.turn)||{},mine=p.turn==you.name&&!me.out,w=$('pgw'),was=!w.disabled;
 $('pgp').innerHTML=p.members.map(x=>`<div class="row" style="${x.out?'opacity:.4;':''}${x.name==p.turn?'background:var(--t4);border-radius:10px;padding:4px 8px':''}"><span>${x.name==p.turn?'👉 ':''}${nm(x)}${x.left?' <small>(left)</small>':''}</span><span>${x.spec?'👁':x.out?'☠':'❤️'.repeat(x.lives)}</span></div>`).join('');
 $('pgc').innerHTML=p.chain.slice(-6).map(x=>`<span class="chip">${esc(x)}</span>`).join('<span>→</span>');
 $('pgturn').textContent=me.spec?'👁 You are hosting — watching the game':me.out?'☠ You are out — watching the rest':mine?'YOUR TURN — type a word that connects!':(cur.dn||cur.name||'')+"'s turn…";
 $('pgmsg').textContent=p.msg||'';w.disabled=!mine;w.placeholder=mine?'type your word...':'wait for your turn...';
 if(!mine)$('pgopp').textContent='';if(mine&&!was)w.focus()}
function ptSub(){const w=$('pgw');if(!pst||pst.state!='playing'||w.disabled)return;const v=w.value.trim();if(!v)return;send({t:'psubmit',word:v});w.value='';send({t:'ptype',text:''})}
$('pgw').oninput=e=>send({t:'ptype',text:e.target.value});$('pgw').onkeydown=e=>{if(e.key=='Enter')ptSub()};
setInterval(()=>{if(partyOn&&pst&&pst.state=='playing'){const s=Math.max(0,Math.ceil((pEnd-Date.now())/1000)),t=$('pgt');t.textContent='⏱ '+s+'s';t.style.color=s<=10?'#dc2626':''}},250);
/* ---- Live Minigames ---- */
let mgS=null,mgOff=0,mgG=null,mgTick=0,mgOpen=false;
const mgSrv=()=>Date.now()+mgOff;
function mgBadge(){const b=$('mgb');if(!b)return;const l=mgS&&mgS.live;b.textContent='🎮 Live Minigames'+(l?' (LIVE)':'');b.style.animation=l?'pulse 1s infinite':''}
function openMg(){if(!you)return toast('Log in or pick a username first','warn');showReqs=false;mgOpen=true;const mm=$('menu');mm.style.display='block';
 const dsc={easy:'Mostly green. Red tokens appear slowly.',normal:'The default mix of green and red.',hard:'More red, and it respawns fast.',hardcore:'Mostly red and very quick!'};
 mm.innerHTML=`<div style="text-align:right"><button class="no" onclick="closeMenu()">✕</button></div><h3 style="margin:0 0 6px">🎮 Live Minigames</h3>`+(you.owner?`<details style="margin:8px 0"><summary style="cursor:pointer;font-size:20px"><b>➕ Create a minigame</b> <small>(only you can)</small></summary>
<label><small>Minigame mode</small><select id="mgm" style="width:100%;margin:4px 0 8px"><option value="green">🟢 Green Tokens: click green, avoid red</option></select></label>
<label><small>Difficulty</small><select id="mgd" onchange="$('mgdd').textContent=window.__mgdsc[this.value]" style="width:100%;margin:4px 0"><option value="easy">Easy</option><option value="normal" selected>Normal</option><option value="hard">Hard</option><option value="hardcore">Hardcore</option></select></label><small id="mgdd">${dsc.normal}</small>
<label style="display:block;margin-top:8px"><small>Minigame duration</small><div style="display:flex;gap:4px"><input id="mgn" type="number" min="1" value="60" style="width:55%;border:2px solid var(--t1)"><select id="mgu" style="width:45%"><option value="1">seconds</option><option value="60">minutes</option></select></div></label>
<div style="margin-top:8px"><small>Winner's reward</small>${rwEditor()}</div>
<button class="go" style="margin-top:8px;width:100%" onclick="mgMake()">🎮 Start minigame</button><small>Players get 15 seconds to join before it begins.</small></details>`:'')+`<div id="mgcard"></div><div id="mgh"></div>`;
 window.__mgdsc=dsc;if(you.owner)rwFill('');send({t:'mgget'});mgRender()}
function mgMake(){send({t:'mgcreate',mode:$('mgm').value,diff:$('mgd').value,secs:Math.round((+$('mgn').value||0)*(+$('mgu').value)),reward:rwRead()})}
function mgRender(){const c=$('mgcard'),h=$('mgh');if(!c||!mgOpen)return;const L=mgS&&mgS.live,now=mgSrv();
 if(!L)c.innerHTML='<p style="opacity:.75">No minigame is live right now.</p>';
 else{const st=now<L.t0?`Starts in <b>${Math.ceil((L.t0-now)/1000)}s</b>`:`Ends in <b>${fmtMs(L.endsAt-now)}</b>`;
  c.innerHTML=`<div style="border:3px solid #3b8cff;border-radius:14px;padding:10px;margin:8px 0;background:rgba(59,140,255,.1)"><b style="font-size:20px">🟢 ${L.modeName}</b> <span style="background:#1d5fd6;color:#fff;border-radius:8px;padding:1px 8px">${L.diffName}</span><div>Prize: <b>${L.rw}</b></div><div>${st} · ${L.n} playing</div>`+(you.owner?`<button class="no" style="margin-top:6px" onclick="send({t:'mgcancel'})">Cancel minigame</button>`:`<button class="go" style="margin-top:6px;width:100%" onclick="mgJoin()">${L.joined?'▶ Resume':'🎮 Join & Play'}</button>`)+`</div>`}
 h.innerHTML=mgS&&mgS.hist&&mgS.hist.length?'<h4 style="margin:10px 0 4px">🏆 Recent winners</h4>'+mgS.hist.map(x=>`<div style="font-size:14px;padding:2px 0">${x.winner?`<b>${esc(x.winner)}</b> (${x.pts} pts)`:'<i>no winner</i>'} · ${x.modeName} ${x.diffName}${x.rw?' · '+esc(x.rw):''}</div>`).join(''):''}
setInterval(()=>{if(mgOpen&&$('menu').style.display==='block'&&$('mgcard')&&mgS&&mgS.live)mgRender();else if(!($('menu').style.display==='block'))mgOpen=false},500);
function mgJoin(){send({t:'mgjoin'})}
function mgStop(){clearInterval(mgTick);mgTick=0;const l=$('mgl');if(l)l.remove();mgG=null}
function mgBegin(m){mgOff=m.now-Date.now();mgStop();closeMenu();
 const l=document.createElement('div');l.id='mgl';l.style.cssText='position:fixed;inset:0;z-index:170;background:radial-gradient(#10213f,#050a16);overflow:hidden;touch-action:manipulation;user-select:none;-webkit-user-select:none';
 l.innerHTML=`<div id="mgh2" style="position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:center;padding:8px 12px;color:#fff;font-weight:800;z-index:2;background:rgba(0,0,0,.45)"><span>${m.modeName} · ${m.diffName}</span><span id="mgtm">--</span><span>Points: <b id="mgpt" style="font-size:24px">${m.pts}</b></span><button class="no" onclick="mgLeave()">Leave</button></div><div id="mgcd" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:120px;font-weight:900;color:#fff;pointer-events:none;z-index:3"></div>`;
 document.body.appendChild(l);
 mgG={id:m.id,t0:m.t0,endsAt:m.endsAt,life:m.life,sz:m.sz,toks:m.toks,done:new Set(m.done),els:new Map(),pts:m.pts};
 mgTick=setInterval(mgLoop,40);mgLoop()}
function mgLeave(){mgStop()}
function mgLoop(){const g=mgG;if(!g)return;const now=mgSrv(),el=now-g.t0,l=$('mgl');if(!l)return;
 const cd=$('mgcd');if(el<0){cd.textContent=Math.ceil(-el/1000)}else cd.textContent=el<700?'GO!':'';
 $('mgtm').textContent=el<0?'Get ready':fmtMs(g.endsAt-now);
 if(el>=0&&now<g.endsAt){for(let i=0;i<g.toks.length;i++){const k=g.toks[i];if(k[0]>el)break;if(el>k[0]+g.life||g.done.has(i)||g.els.has(i))continue;mgSpawn(i,k)}}
 for(const[i,d]of g.els){const k=g.toks[i];if(el>k[0]+g.life||now>=g.endsAt){d.remove();g.els.delete(i)}}}
function mgSpawn(i,k){const g=mgG,d=document.createElement('div'),s=Math.min(g.sz,innerWidth*.28),red=k[3];
 d.style.cssText=`position:absolute;left:calc(${k[1]}% - ${s*k[1]/100}px);top:calc(${k[2]}% - ${s*k[2]/100}px);width:${s}px;height:${s}px;border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:${s*.5}px;font-weight:900;color:#fff;z-index:1;background:radial-gradient(circle at 35% 30%,${red?'#ff8a8a,#e11d1d 55%,#7a0a0a':'#9dffa8,#18c93a 55%,#0a6b1b'});border:4px solid ${red?'#ffd0d0':'#d6ffdb'};box-shadow:0 0 22px ${red?'#ff2a2a':'#2aff55'};animation:mgpop .18s ease-out`;
 d.textContent=red?'−':'+';const hit=e=>{e.preventDefault();if(!mgG||mgG.done.has(i))return;mgG.done.add(i);mgG.els.delete(i);d.remove();send({t:'mgclick',id:i});mgFloat(e.clientX,e.clientY,red)};
 d.addEventListener('pointerdown',hit);$('mgl').appendChild(d);g.els.set(i,d)}
function mgFloat(x,y,red){const f=document.createElement('div');f.textContent=red?'−1':'+1';f.style.cssText=`position:fixed;left:${x}px;top:${y}px;z-index:175;font-weight:900;font-size:34px;color:${red?'#ff5a5a':'#5aff7a'};pointer-events:none;text-shadow:0 2px 6px #000;transition:all .7s ease-out`;document.body.appendChild(f);requestAnimationFrame(()=>{f.style.transform='translateY(-70px)';f.style.opacity='0'});setTimeout(()=>f.remove(),750)}
function mgWinner(m){mgStop();mgOpen=false;const o=document.createElement('div');o.style.cssText='position:fixed;inset:0;z-index:180;background:rgba(0,0,0,.85);display:flex;align-items:center;justify-content:center;color:#fff;text-align:center;padding:16px';
 const body=m.cancel?'<h2>Minigame cancelled</h2>':`<div style="font-size:26px">${m.modeName} · ${m.diffName}</div><div id="mgw" style="font-size:36px;font-weight:900;margin:14px 0;min-height:90px">And the winner is…</div><div id="mgx" style="opacity:0;transition:opacity .6s"></div>`;
 o.innerHTML=`<div style="max-width:420px;width:100%;background:#13264a;border:3px solid #3b8cff;border-radius:18px;padding:18px">${body}<button class="go" style="margin-top:12px" onclick="this.closest('div[style*=fixed]').remove()">Close</button></div>`;document.body.appendChild(o);
 if(m.cancel)return;setTimeout(()=>{const w=m.winner;$('mgw')&&($('mgw').innerHTML=w?`🏆 ${esc(w.dn)}<br><small>${w.pts} points</small>`:'Nobody scored this time');if(w)try{confetti&&confetti()}catch(e){}
  const x=$('mgx');if(x){x.innerHTML=(m.rw&&w?`<div>Prize: <b>${esc(m.rw)}</b></div>`:'')+m.top.map((r,i)=>`<div style="font-size:18px">${i+1}. ${esc(r.dn)}: ${r.pts}</div>`).join('')+(m.yours?`<div style="margin-top:8px;color:#9dffa8">You: ${m.yours.pts} pts (rank ${m.yours.rank} of ${m.n})</div>`:'');x.style.opacity=1}},3200)}
function on(m){
 if(m.t=='me'){you=m.me;autoGuest=false;if(you.account)localStorage.removeItem('ccguest');else{localStorage.ccguest=you.name;localStorage.removeItem('cctk')}if(m.colors)colors=m.colors;$('out').style.display='none';$('shop').style.display='';$('shopb').style.display='';$('lbp').style.display='';themeSync();if($('shpb'))shopRender();lbAsk();envUpdate();send({t:'quests'});$('inb').style.display='';$('mnw').style.display='inline-block';$('lob').style.display='';$('thb').style.display='';$('calb').style.display='';$('colbox').style.display='inline-flex';$('frb').style.display=you.account?'':'none';$('clb').style.display=you.account?'':'none';inbUpdate();$('own').style.display=you.owner?'':'none';const pw=you.owner||you.mod||you.alpha;$('modp').style.display=pw?'':'none';$('pollp').style.display=pw?'':'none';$('blb').style.display=(you.owner||you.mod)?'':'none';$('rpts').style.display=(you.owner||you.mod)?'':'none';rptUpdate();$('lev').style.display=(you.lev&&!you.owner)?'':'none';$('cdb').style.display=(you.codes&&!you.owner)?'':'none';$('cmb').style.display=(you.account&&(you.cmk||you.owner))?'':'none';$('colbox').style.display='';
  $('me').innerHTML=nm(you)+` <span class="nm" data-n="${esc(you.name)}" title="Edit display name"><img class="pen" data-n="${esc(you.name)}" src="pixil-frame-0.png" alt="Edit" onerror="this.replaceWith(document.createTextNode('✏️'))"></span>`+` · ${xpOf(you)} XP · ${you.mult}x`;
  buildCol()}
 if(m.t=='badtoken'){localStorage.removeItem('cctk');$('past').style.display='none';if(localStorage.ccguest)send({t:'guest',name:localStorage.ccguest})}
 if(m.t=='token')localStorage.cctk=m.tk;
 if(m.t=='lobby'){ot=m.ownerTag;lastList=m.list;$('list').innerHTML=m.list.map(u=>`<div class="row"><span>${nm(u)} <small>${xpOf(u)}</small>${u.away?' <small style="color:#6b7280">(Not Active)</small>':''}</span>${you&&u.name!=you.name?(u.endless?'<small>♾️ endless</small>':u.party?'<small>🎉 multiplayer</small>':u.busy?`<small>in battle</small> <button onclick="watch('${esc(u.name)}')">👁 Watch</button>`:`<button class="go" onclick="chall('${esc(u.name)}')">Battle!</button>`):''}</div>`).join('')}
 if(m.t=='flash'){toast(m.text,m.kind);if(autoGuest&&!you&&m.kind=='bad'){localStorage.removeItem('ccguest');autoGuest=false}}
 if(m.t=='challenge')showReq(m.from,m.dn);
 if(m.t=='chalgone'&&$('req').dataset.from==m.from)hideReq();
 if(m.t=='noresp')toast(m.name+' did not respond','bad');
 if(m.t=='denied')toast(m.name+' denied your battle request','bad');
 if(m.t=='countdown'){hideReq();countdown(m.opp)}
 if(m.t=='battle'){live=true;myTurn=m.turn==m.you;$('word').disabled=false;
  $('chain').innerHTML=m.chain.map(w=>`<span class="chip">${esc(w)}</span>`).join('<span>→</span>');
  $('vs').innerHTML=`${nm(you)} ${'❤️'.repeat(m.lives[m.you])} &nbsp; vs &nbsp; ${nm(m.opp)} ${'❤️'.repeat(m.lives[1-m.you])}`;
  $('alife').innerHTML=you&&you.owner?`<button onclick="addLife(${m.you})">+1 ❤️ me</button> <button onclick="addLife(${1-m.you})">+1 ❤️ opponent</button>`:'';$('turn').textContent=myTurn?'YOUR TURN — type a word that connects!':'Their turn…';$('opp').textContent='';if(myTurn)$('word').focus()}
 if(m.t=='end')endRender(m);
 if(m.t=='endover')endOver(m);
 if(m.t=='rooms'){rooms=m.list;srUpdate();if(roomsPending){roomsPending=false;renderRooms()}}
 if(m.t=='room'){showRoom(m.room);if(m.bad&&m.bad.length)toast("Couldn't find: "+m.bad.join(', '),'warn')}
 if(m.t=='rmsg'){if(curRoom&&curRoom.id==m.id){curRoom.msgs.push(m.msg);chatMsgs();if(m.msg.u!=you.name)send({t:'roomread',id:m.id})}else{const r=rooms.find(x=>x.id==m.id);if(r){r.unread++;r.last={dn:m.msg.dn,text:m.msg.text.slice(0,50),at:m.msg.at};srUpdate()}else send({t:'rooms'})}}
 if(m.t=='roommem'){const r=rooms.find(x=>x.id==m.id);if(r)r.members=m.members;if(curRoom&&curRoom.id==m.id){curRoom.members=m.members;chatHead()}}
 if(m.t=='roomadded'){if(m.added.length)toast('Added: '+m.added.join(', '),'ok');if(m.bad.length)toast("Couldn't find: "+m.bad.join(', '),'warn')}
 if(m.t=='inbox'){if(m.list){renderInbox(m.list);inUnread=0}else inUnread=m.unread;inbUpdate();if(m.new)banner(m.new,'ann',6000)}
 if(m.t=='ideas'){ideas=m.list;envUpdate();if(showReqs&&!$('menu').contains(document.activeElement))renderReqs()}
 if(m.t=='modreqs'){reqs=m.list;envUpdate();if(showReqs&&!$('menu').contains(document.activeElement))renderReqs()}
 if(m.t=='mymodreq')renderMyReq(m);
 if(m.t=='modnote')banner(m.text,'ann',8000);
 if(m.t=='lb'){lbData=m;lbRender()}
 if(m.t=='lbfind'){lbFound=m;lbFoundRender()}
 if(m.t=='logs'){logData=m;logsRender()}
 if(m.t=='questwho'){qWhoD=m;qWhoRender()}
 if(m.t=='quests'){qData=m;qBadge();if(!qEdit&&!qWhoD)qRender()}
 if(m.t=='pstats'){ptipC[m.name.toLowerCase()]={at:Date.now(),d:m};if(ptipN&&ptipN.toLowerCase()==m.name.toLowerCase()){ptip.innerHTML=ptipHTML(m)}}
 if(m.t=='cal'){calData=m.list||[];if(!calEdit)calRender()}
 if(m.t=='clanview'){if(clanShown&&String(m.name).toLowerCase()!=String(clanShown).toLowerCase())return;if(!m.gone&&you&&you.clan&&!clanShown)clanShown=m.name;clanRender(m)}
 if(m.t=='clanlist')clanListRender(m.list)
 if(m.t=='clanme'){if(you){you.clan=m.clan;you.creq=m.creq}if($('clb2')){if(you.clan)openClan(you.clan);else if(clanShown){openClan(clanShown)}else{clanBrowse();send({t:'clanlist',q:''})}}}
 if(m.t=='acctlist'){amData=m;amList()}
 if(m.t=='acctview'){amView=m;amRender()}
 if(m.t=='acctdone'&&amView&&amView.name==m.name)amOpen(m.name)
 if(m.t=='acctfound'){const r=$('afr');if(r)r.innerHTML=m.list.length?m.list.map(a=>`<div class="row"><span><b>${esc(a.dn)}</b> <small>@${esc(a.name)} · ${a.xp} XP${a.online?' · online':''}</small></span><button class="no" onclick="resetPw('${esc(a.name)}')">🔑 Reset</button></div>`).join(''):'<small>No account found with that name.</small>'}
 if(m.t=='pwreset'){showReqs=false;const mm=$('menu');mm.style.display='block';mm.innerHTML=`<div style="text-align:right"><button class="no" onclick="closeMenu()">✕</button></div><h3 style="margin:0 0 10px">🔑 Password reset</h3><p>New temporary password for <b>${esc(m.name)}</b>:</p><p style="font-size:30px;background:var(--t5);border-radius:12px;padding:12px;text-align:center;user-select:all">${esc(m.pw)}</p><small>Send it to them privately. They were logged out. After they log in, they can change it by clicking their own name. This won't be shown again.</small>`}
 if(m.t=='liveev'){liveData=m;if(liveOpen)renderLive()}
 if(m.t=='reports'){reportsData=m.list;rptUpdate();if(showRpt&&!$('menu').contains(document.activeElement))renderReports()}
 if(m.t=='friends'){friendsData=m;frUpdate()}
 if(m.t=='tevent'){if(m.kind=='blackhole')blackHole(m);else if(m.kind=='stampede')stampede(m);else if(m.kind=='turkey')turkeyEvent(m);else if(m.kind=='disco')discoParty(m);else tokenEvent(m)}
 if(m.t=='evreq')evReq(m);if(m.t=='evreqgone')evGone(m.id);
 if(m.t=='coinok')coinFloat(m);
 if(m.t=='codecoin')codeCoinPopup(m);
 if(m.t=='codelate')toast('Someone else grabbed that Code Coin first! 😅','warn');
 if(m.t=='coincodes'){coinData=m.list;coinTotal=m.total;renderCoinCodes()}
 if(m.t=='coinmine'){const e=$('rdm');if(e)e.innerHTML=m.list.length?'<hr><b>🪙 My Code Coins</b>'+m.list.map(x=>`<div class="row"><span><b>${esc(x.code)}</b><br><small>🎨 ${esc(x.color)}</small></span><button class="go" style="font-size:14px;padding:6px 10px" onclick="send({t:'redeem',code:'${esc(x.code)}'})">Redeem</button></div>`).join(''):''}
 if(m.t=='facts'){factList=m.list;renderFacts()}
 if(m.t=='me'){renderFacts();$('mtg').style.display=you&&you.mod&&!you.owner&&you.tag?'':'none'}
 if(m.t=='factis'&&m.edit){$('pfn').value=m.name;$('pft').value=m.text;$('pft').focus();$('pfadd').scrollIntoView({block:'center',behavior:'smooth'});toast('Editing '+m.dn+' — change it and press Save fact','ok')}
 else if(m.t=='factis'){$('fmh').textContent='🔮 '+m.dn;$('fmt').textContent=m.text;$('factmod').style.display='flex'}
 if(m.t=='loggedout')loggedOut();
 if(m.t=='selfdestruct')selfDestruct();
 if(m.t=='poll')showPoll(m.poll,m.mine);
 if(m.t=='announce')banner('📢 '+m.from+': '+m.text,'ann',5000);
 if(m.t=='warned')banner('⚠️ Warning from '+m.by+' (#'+m.count+'): '+m.text,'wrn',8000);
 if(m.t=='scare'){const s=$('scare');$('scimg').src=m.free?hkFaceImg():m.img;s.style.display='flex';setTimeout(()=>s.style.display='none',1000)}
 if(m.t=='me'&&m.me&&hkFor!==m.me.name){hkFor=m.me.name;hk=null;hkLast='';send({t:'hkget'})}
 if(m.t=='hk'){hk=m;hkBtn();hkLifeUi();hkRender()}
 if(m.t=='hkspin')hkAnim(m.idx,m.prize);
 if(m.t=='banlist'){const mm=$('menu');mm.style.display='block';mm.innerHTML=`<div style="text-align:right"><button class="no" onclick="closeMenu()">✕</button></div><h3 style="margin:0 0 10px">Ban list</h3>`+(m.list.length?m.list.map(b=>`<div class="row"><span>${esc(b.name)} <small>${b.until?'until '+new Date(b.until).toLocaleString():'forever'}${b.reason?' — '+esc(b.reason):''}</small><br><small style="opacity:.8">🔨 Banned by <b>${b.by?esc(b.by):'unknown (older ban)'}</b>${b.at?' on '+new Date(b.at).toLocaleString():''}</small></span><button onclick="send({t:'unban',name:'${esc(b.name)}'})">Unban</button></div>`).join(''):'Nobody is banned.')}
 if(m.t=='spec'){hideReq();$('welcome').style.display='none';$('arena').style.display='none';$('spectate').style.display='';specRender(m)}
 if(m.t=='spectype'){const e=$('styp'+m.who);if(e)e.textContent=m.text}
 if(m.t=='specmsg'){const f=$('sfeed');f.insertAdjacentHTML('afterbegin',`<div class="bad">${esc(m.text)}</div>`);while(f.children.length>3)f.lastChild.remove()}
 if(m.t=='specover')$('sturn').textContent='🏁 '+m.winner+' won the match!';
 if(m.t=='opptype')$('opp').textContent=m.text;
 if(m.t=='plist'){plist=m.list;if(ptWant){ptWant=false;ptOpenView()}else if(partyOn&&!pst)renderPub()}
 if(m.t=='party'&&partyOn){pst=m;pEnd=Date.now()+m.ms;ptRender()}
 if(m.t=='pgone'&&partyOn){pst=null;ptRender()}
 if(m.t=='ptyping'){const e=$('pgopp');if(e)e.textContent=m.text}
 if(m.t=='codes'){codesData=m.list;codesInfo=m;renderCdl()}
 if(m.t=='redeemed'){closeMenu();toast('🎉 Code redeemed!'+(m.xp?' +'+m.xp+' XP':'')+(m.color?' 🎨 '+m.color+' unlocked':''),'ok')}
 if(m.t=='shop'){shopD=m;shopRender()}
 if(m.t=='limdefs'){limDefs=m.defs;if($('shpb'))shopRender();buildCol();if($('rwcol'))rwFill();if($('lcl'))lcList()}
 if(m.t=='limmade'){rwFill(m.id);const n=$('rwnew');if(n)n.style.display='none'}
 if(m.t=='mg'){mgS=m;mgOff=m.now-Date.now();mgBadge();mgRender()}
 if(m.t=='mgstart')mgBegin(m);
 if(m.t=='mgpts'&&mgG){mgG.pts=m.pts;const e=$('mgpt');if(e)e.textContent=m.pts}
 if(m.t=='mgend')mgWinner(m);
 if(m.t=='raffles'){raffles=m.list.map(r=>({...r,end:Date.now()+r.ms}));rfBadge();renderRaffles()}
 if(m.t=='rafflewin')rfReveal(m)
 if(m.t=='nobattle'){live=false;myTurn=false;$('alife').innerHTML='';$('word').disabled=true;$('ov').style.display='none';back();toast('That match is no longer running','warn')}
 if(m.t=='over'){live=false;$('alife').innerHTML='';$('word').disabled=true;$('turn').textContent=m.win?'🎉 You win! +100 XP':'You lost. Try again!';$('back').style.display=''}
 if(m.t=='badpage'){try{const L=+sessionStorage.getItem('ccbp')||0;if(Date.now()-L>60000){sessionStorage.setItem('ccbp',Date.now());location.reload();return}}catch(e){}isBanned=true;document.body.innerHTML='<h1 style="padding:40px">⚠️ We could not verify your connection.<br><small>Please reload the page. If it keeps happening, open the game directly from the official website link.</small><br><br><button onclick="location.reload()" style="font-size:22px;padding:10px 18px">Reload</button></h1>';return}
 if(m.t=='banned'&&m.proxy){isBanned=true;document.body.innerHTML='<h1 style="padding:40px">⛔ Proxies and VPNs are not allowed.<br><small>Turn yours off and reload the page to play.</small></h1>';return}
 if(m.t=='banned'){isBanned=true;document.body.innerHTML=`<h1 style="padding:40px">⛔ You are banned${m.manual?(m.until?' until '+new Date(m.until).toLocaleString():' permanently'):' for 10 minutes for using bad words'}.${m.reason?'<br>Reason: '+esc(m.reason):''}</h1>`}}
function sub(){if(!live)return;if(!myTurn)return toast("Wait for your turn!",'warn');send({t:'submit',word:$('word').value});$('word').value='';send({t:'typing',text:''})}
$('word').oninput=e=>send({t:'typing',text:e.target.value});$('word').onkeydown=e=>{if(e.key=='Enter')sub()};
let tagSel=['#dddddd','#aaaaaa'],tagTo='';
const SW=['#ef4444','#f97316','#facc15','#22c55e','#06b6d4','#3b82f6','#8b5cf6','#ec4899','#ffffff','#111827','#dddddd','#aaaaaa'];
const swRow=i=>SW.map(c=>`<span class="sw" style="background:${c}" onclick="pickC(${i},'${c}')"></span>`).join('')+`<input type="color" value="${tagSel[i]}" oninput="pickC(${i},this.value)">`;
function prev(){const p=$('pv'),t=$('tg');p.style.backgroundImage=`linear-gradient(90deg,${tagSel[0]},${tagSel[1]},${tagSel[0]})`;p.textContent=(t&&t.value)||(tagTo=='__me'?'OWNER':tagTo=='__modme'&&you?you.tag:'TAG')}
function pickC(i,c){tagSel[i]=c;prev()}
let poll=null,mine=null,pollEnd=0,pollIv,pollHidden=0;
function showPoll(p,mi){poll=p;mine=mi;pollEnd=Date.now()+p.ms;if(p.id==pollHidden)return;renderPoll();clearInterval(pollIv);if(!p.done)pollIv=setInterval(tickPoll,500)}
function tickPoll(){const e=$('ptime');if(!e||!poll)return;const l=Math.max(0,Math.ceil((pollEnd-Date.now())/1000));e.textContent=l+'s left'}
function renderPoll(){const p=poll,b=$('pollbox'),done=p.done||Date.now()>pollEnd+1500,pc=i=>p.total?Math.round(p.counts[i]*100/p.total):0;b.style.display='block';
 b.innerHTML=`<div style="text-align:right"><button class="no" onclick="closePoll()">✕</button></div><h2 style="margin:0 0 6px">📊 ${esc(p.q)}</h2><small>${done?'Final results':'Poll by '+esc(p.by)+' · <span id="ptime"></span>'} · ${p.total} vote${p.total==1?'':'s'}</small>`+
 p.opts.map((o,i)=>`<button class="po${mine===i?' me':''}" ${done?'disabled':''} onclick="castVote(${i})"><i style="width:${pc(i)}%"></i><span>${esc(o)} — ${p.counts[i]} (${pc(i)}%)</span></button>`).join('')+(you&&(you.owner||you.mod||you.alpha)&&!done?`<button class="no" onclick="send({t:'endpoll'})">End poll now</button>`:'')+(you&&you.owner&&done&&p.endedBy!==undefined?`<div style="margin-top:6px;font-size:15px">${p.endedBy?`🛑 Ended early by <b>${esc(p.endedBy)}</b>`:'⏱ Ended automatically (timer ran out)'}</div>`:'');
 if(done)clearInterval(pollIv);else tickPoll()}
function closePoll(){pollHidden=poll?poll.id:0;$('pollbox').style.display='none';clearInterval(pollIv)}
function castVote(i){if(!poll)return;send({t:'vote',id:poll.id,i});mine=i;renderPoll()}
function startPoll(){send({t:'startpoll',q:$('pq').value,opts:[...document.querySelectorAll('.pop')].map(x=>x.value),secs:+$('ps').value});toast('Poll sent to everyone','ok')}
let lbData=null,lbTab='day',lbScope='all_p',lbAt=0,lastAct=0,lbFound=null;
const LBT=[['day','Today'],['week','This Week'],['month','This Month'],['all','All Time'],['time','Time']];
const fmtT=s=>{const h=Math.floor(s/3600),m=Math.floor(s%3600/60);return h?h+'h '+m+'m':m+'m'};
const raw=o=>{if(ws&&ws.readyState==1&&you)ws.send(JSON.stringify(o))};
const lbV=(k,v)=>k=='time'?fmtT(v):(k=='all'?'':'+')+v+' XP';
function lbSearch(){const q=$('lbq').value.trim();if(!q){lbFound=null;$('lbr').innerHTML='';return}raw({t:'lbfind',q})}
function lbPick(n){$('lbq').value=n;lbSearch()}
function lbFoundRender(){const f=lbFound,e=$('lbr');if(!f||!f.q){e.innerHTML='';return}
 if(f.exact){const u=f.exact;e.innerHTML=`<div style="background:var(--t5);border-radius:12px;padding:10px;margin-bottom:8px"><div style="font-size:20px">${nm(u)}</div>`+LBT.map(([k,l])=>{const r=u.ranks[k];return `<div class="row"><span>${l}</span><b>${r.rank?'#'+r.rank+' · '+lbV(k,r.v):'Unranked'}</b></div>`}).join('')+'</div>';return}
 e.innerHTML=f.matches.length?'<small>Did you mean:</small>'+f.matches.map(u=>`<div class="row"><span>${nm(u)}</span><button onclick="lbPick('${esc(u.name)}')">View</button></div>`).join(''):'<small>No player found with that name.</small>'}
function lbRender(){lbFoundRender();$('lbs').innerHTML=[['all_p','🌍 Everyone'],['fr','👥 Friends'],['clans','⚔️ Clans']].map(([k,l])=>`<button onclick="lbScope='${k}';lbAt=0;lbRender();lbAsk()" style="margin:2px;font-size:15px;padding:6px 10px;${k==lbScope?'background:#3b82f6;color:#fff':''}">${l}</button>`).join('');$('lbt').innerHTML=LBT.map(([k,l])=>`<button onclick="lbTab='${k}';lbRender();lbAsk()" style="margin:2px;font-size:15px;padding:6px 10px;${k==lbTab?'background:var(--t3)':''}">${l}</button>`).join('');
 if(lbScope=='clans'){const C=lbData&&lbData.clans?lbData.clans[lbTab]:null;$('lbl').innerHTML=!C?'<small>Loading…</small>':C.length?C.map((c,i)=>`<div class="row" style="cursor:pointer" onclick="openClan('${esc(c.name)}')"><span>${['🥇','🥈','🥉'][i]||(i+1)+'.'} <b>[${esc(c.name)}]</b> <small>${c.n}/5</small></span><b>${lbV(lbTab,c.v)}</b></div>`).join(''):'<small>No clans yet. Create one with the ⚔️ Clan button!</small>';return}
 if(lbScope=='fr'){if(!lbData||!lbData.fr){$('lbl').innerHTML=you&&!you.account?'<small>Sign up for an account to add friends and see them here.</small>':'<small>Loading…</small>';return}const F=lbData&&lbData.fr?lbData.fr[lbTab]:[];$('lbl').innerHTML=(F.length<2?'<small>Add friends from their name menu to compete with them here.</small>':'')+F.map((u,i)=>`<div class="row"><span>${['🥇','🥈','🥉'][i]||(i+1)+'.'} ${nm(u)}${u.name==you.name?' <small>(you)</small>':''}</span><b>${lbV(lbTab,u.v)}</b></div>`).join('');return}
 const L=lbData?lbData[lbTab]:[];$('lbl').innerHTML=L.length?L.map((u,i)=>`<div class="row"><span>${['🥇','🥈','🥉'][i]||(i+1)+'.'} ${nm(u)}</span><b>${lbTab=='time'?fmtT(u.v):(lbTab=='all'?'':'+')+u.v+' XP'}</b></div>`).join(''):'<small>Nobody yet. Play to get on the board!</small>'}
function lbAsk(){const n=Date.now();if(n-lbAt>8000){lbAt=n;raw({t:'lb'})}if(!$('lbt').innerHTML)lbRender()}
setInterval(lbAsk,30000);
function act(){const n=Date.now();if(n-lastAct<3000)return;lastAct=n;raw({t:'active'})}
['click','keydown','mousemove','touchstart','wheel','scroll'].forEach(e=>addEventListener(e,act,{passive:true,capture:true}));
document.addEventListener('visibilitychange',()=>{lastAct=0;raw({t:'vis',hidden:document.hidden})});
const CN={white:'white (plain)',blueg:'blue gradient',redorangeg:'red-orange gradient',greenhaze:'green haze',purplehaze:'purple haze',ownerrainbow:'glowing rainbow (owner)'};
let rooms=[],curRoom=null,roomsPending=false,reqs=[],showReqs=false,ideas=[],reqTab='req',inUnread=0;
function envUpdate(){const v=you&&(you.owner||you.rv||you.re);$('env').style.display=v?'':'none';$('tools').style.display=you&&you.owner?'':'none';const n=reqs.filter(r=>r.status=='pending').length+(you&&you.owner?ideas.filter(i=>!i.handled).length:0);$('envn').innerHTML=n?`<span class="bdg">${n}</span>`:''}
const ago=t=>{const s=(Date.now()-t)/1000;return s<60?'just now':s<3600?Math.floor(s/60)+'m ago':s<86400?Math.floor(s/3600)+'h ago':Math.floor(s/86400)+'d ago'};
const replyHtml=r=>(r.replies||[]).map(x=>`<p style="background:var(--t5);padding:8px;border-radius:10px;margin:6px 0"><b>${esc(x.by)}:</b> ${esc(x.text)}</p>`).join('');
function renderMyReq(m){showReqs=false;const r=m.req,mm=$('menu');mm.style.display='block';
 mm.innerHTML=`<div style="text-align:right"><button class="no" onclick="closeMenu()">✕</button></div><h3 style="margin:0 0 10px">📝 Request Mod</h3>`+
 (r?`<p><b>Your latest request</b> <small>(${esc(r.status)})</small><br>${esc(r.reason)}</p>${replyHtml(r)}`:'')+
 (m.can?`<textarea id="mrr" maxlength="300" rows="4" placeholder="Why should you be a mod? (10+ characters)" style="width:100%;font-size:18px;border:2px solid var(--t1);border-radius:12px;padding:10px"></textarea><br><button class="go" onclick="sendReq()">Send request</button>`:`<p>${esc(m.why||'')}</p>`)}
function sendReq(){send({t:'modreq',reason:$('mrr').value});closeMenu()}
function openReqs(){showReqs=true;send({t:'modreqs'});if(you.owner)send({t:'ideas'});renderReqs()}
function renderReqs(){const mm=$('menu'),own=you.owner||you.re;mm.style.display='block';
 const bx='border:2px solid #d1fae5;border-radius:12px;padding:10px;margin:8px 0';
 const tabs=you.owner?`<div style="margin-bottom:8px"><button onclick="reqTab='req';renderReqs()" style="${reqTab=='req'?'background:var(--t3)':''}">Mod requests</button> <button onclick="reqTab='idea';renderReqs()" style="${reqTab=='idea'?'background:var(--t3)':''}">Update ideas</button></div>`:'';
 let body;
 if(reqTab=='idea'&&you.owner){const L=[...ideas].sort((a,b)=>(a.handled?1:0)-(b.handled?1:0)||b.at-a.at);
  body=L.length?L.map(r=>`<div style="${bx}"><b>${esc(r.dn)}</b> <small>@${esc(r.name)} · ${ago(r.at)}${r.acked?' · acknowledged':''}</small><p style="margin:6px 0">${esc(r.text)}</p>${replyHtml(r)}<div id="ib${r.id}">${r.acked?'':`<button class="go" onclick="ideaAct(${r.id},'ack')">👍 Acknowledge</button> `}<button onclick="ideaResp(${r.id})">Respond</button></div></div>`).join(''):'No ideas yet.'}
 else{const L=[...reqs].sort((a,b)=>(a.status=='pending'?0:1)-(b.status=='pending'?0:1)||b.at-a.at);
  body=L.length?L.map(r=>`<div style="${bx}"><b>${esc(r.dn)}</b> <small>@${esc(r.name)} · ${ago(r.at)} · ${esc(r.status)}</small><p style="margin:6px 0">${esc(r.reason)}</p>${replyHtml(r)}`+
   (own&&r.status=='pending'?`<div id="rb${r.id}"><button class="go" onclick="reqAct(${r.id},'accept')">Accept</button> <button class="no" onclick="reqAct(${r.id},'deny')">Deny</button> <button onclick="respBox(${r.id})">Respond</button></div>`:'')+`</div>`).join(''):'No requests yet.'}
 mm.innerHTML=`<div style="text-align:right"><button class="no" onclick="closeMenu()">✕</button></div><h3 style="margin:0 0 10px">✉️ ${reqTab=='idea'&&you.owner?'Update ideas':'Mod requests'}</h3>${tabs}${body}`}
function ideaResp(id){$('ib'+id).innerHTML=`<input id="it${id}" maxlength="300" placeholder="Your response" style="width:100%;border:2px solid var(--t1)"><button class="go" onclick="ideaAct(${id},'reply',$('it${id}').value)">Send</button> <button onclick="renderReqs()">Cancel</button>`;$('it'+id).focus()}
function ideaAct(id,act,text){send({t:'ideaact',id,act,text})}
/* ---- header Menu dropdown (Inbox + Friends) ---- */
function mnBadge(){const n=(typeof inUnread=='number'?inUnread:0)+((typeof friendsData!='undefined'&&friendsData&&friendsData.inc)?friendsData.inc.length:0);const e=$('mnn');if(e)e.innerHTML=n?`<span class="bdg">${n}</span>`:''}
function mnToggle(){const d=$('mnd');d.style.display=d.style.display=='block'?'none':'block'}
document.addEventListener('click',e=>{const d=$('mnd');if(d&&d.style.display=='block'&&!e.target.closest('#mnw'))d.style.display='none'});
$('mnd').addEventListener('click',()=>setTimeout(()=>{$('mnd').style.display='none'},0),true);

/* ---- Player Facts ---- */
let factList=[];const factHas=n=>factList.some(f=>f.name.toLowerCase()==String(n).toLowerCase());
const canEditFact=f=>!!you&&(you.owner||(you.fm&&f.by===you.name));
function renderFacts(){const l=$('pfl');if(!l)return;l.innerHTML=factList.length?factList.map(f=>`<div class="pfc"><span>${esc(f.dn||f.name)}</span><button onclick="send({t:'factget',name:'${esc(f.name)}'})">🔒 View fact</button>${canEditFact(f)?`<button class="pfe" title="Edit" onclick="factEdit('${esc(f.name)}')">✎</button><button class="pfx" title="Remove" onclick="if(confirm('Remove the fact about ${esc(f.name)}?'))send({t:'factset',to:'${esc(f.name)}',text:''})">✕</button>`:''}</div>`).join(''):'<span style="color:#9ca3af">No facts revealed yet…</span>';const a=$('pfadd');if(a)a.style.display=you&&(you.owner||you.fm)?'flex':'none'}
function setFM(n,on){send({t:'setfm',to:n,on});closeMenu()}
function factEdit(n){send({t:'factget',name:n,edit:true})}
function factSave(){const n=$('pfn').value.trim(),t=$('pft').value.trim();if(!n)return toast('Type a username','warn');send({t:'factset',to:n,text:t});$('pfn').value='';$('pft').value=''}
/* ---- hover stats tooltip ---- */
const ptipC={};let ptipN=null,ptipT=0;const ptip=document.createElement('div');ptip.id='ptip';document.body.appendChild(ptip);
const ptipHTML=d=>{if(!d)return '<span class="sm">Loading…</span>';const dt=d.since?new Date(d.since).toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'}):'';
 const head=`<div><b>${esc(d.dn)}</b>${d.clan?` <span class="sm">[${esc(d.clan)}]</span>`:''}</div><div class="sm">${d.owner?'👑 Owner · ':''}${esc(d.status)}${d.acct?'':' · guest'}</div>`;
 const ft=d.fact?'<div style="color:#c4b5fd">🔮 Has a fact — see Player Facts</div>':'';if(!d.acct)return head+`<div>⭐ ${d.xp} XP · ${d.mult}x</div><div class="sm">Guests have no saved stats</div>`+ft;
 return head+`<div>⭐ ${d.owner?'∞':d.xp+' XP'} · ${d.mult}x multiplier${d.rank?' · rank #'+d.rank:''}</div>${d.owner?'':`<div>📅 Today <b>+${d.today}</b> · Week <b>+${d.week}</b> · Month <b>+${d.month}</b></div>`}<div>⏱ Played ${fmtT(d.secs)}${d.friends?' · 👥 '+d.friends+' friends':''}</div>${dt?`<div class="sm">Joined ${dt}</div>`:''}`+ft};
function ptipPlace(e){const w=ptip.offsetWidth,h=ptip.offsetHeight;ptip.style.left=Math.max(6,Math.min(innerWidth-w-6,e.clientX+14))+'px';ptip.style.top=Math.max(6,Math.min(innerHeight-h-6,e.clientY+18))+'px'}
function ptipHide(){ptipN=null;clearTimeout(ptipT);ptip.style.display='none'}
if(matchMedia('(hover:hover)').matches){
 document.addEventListener('mouseover',e=>{const el=e.target.closest&&e.target.closest('.nm[data-n]');if(!el||!you)return;const n=el.dataset.n;if(n==ptipN)return;ptipN=n;const c=ptipC[n.toLowerCase()];ptip.innerHTML=ptipHTML(c&&Date.now()-c.at<15000?c.d:null);ptip.style.display='block';ptipPlace(e);
  clearTimeout(ptipT);if(!(c&&Date.now()-c.at<15000))ptipT=setTimeout(()=>{if(ptipN==n)send({t:'pstats',name:n})},180)});
 document.addEventListener('mousemove',e=>{if(ptipN)ptipPlace(e)});
 document.addEventListener('mouseout',e=>{const el=e.target.closest&&e.target.closest('.nm[data-n]');if(el&&!(e.relatedTarget&&el.contains(e.relatedTarget)))ptipHide()});
 document.addEventListener('mousedown',ptipHide);document.addEventListener('scroll',ptipHide,true)}
/* ---- Daily Quests ---- */
let qData=null,qEdit=null;
const QL={stump:'🤖 Stump the Endless bot',win:'⚔️ Beat players in battle',mpwin:'🎉 Win Multiplayer games',mega:'👑 Play in Mega Lobbies',raffle:'🎟️ Enter raffles',event:'🪙 Collect live-event tokens',abuse:'😈 Participate in admin abuse (Mega Lobby, raffle or live event)',xp:'⭐ Earn XP today'};
function qBadge(){const n=qData?qData.list.filter(q=>q.done&&!q.claimed).length:0,e=$('qn');if(e)e.innerHTML=n?`<span class="bdg">${n}</span>`:''}
function openQuests(){qEdit=null;const mm=$('menu');mm.style.display='block';mm.innerHTML='<div id="qb2"></div>';qRender();send({t:'quests'})}
function qRender(){const e=$('qb2');if(!e)return;const d=qData;
 let h=`<div style="text-align:right"><button class="no" onclick="closeMenu()">✕</button></div><h3 style="margin:0 0 4px">📜 Daily Quests</h3><small>Finish quests for rewards. Progress and claims reset every day.</small>`;
 if(!d){e.innerHTML=h+'<p>Loading…</p>';return}
 if(!d.play&&!d.edit)h+='<p><small>Sign up for an account to track quests and claim rewards.</small></p>';
 if(qEdit){h+=qForm();e.innerHTML=h;qFormInit();return}
 if(d.edit)h+=`<button class="go" style="width:100%;margin:8px 0" onclick="qNew()">➕ Add a quest</button>`;
 h+=d.list.length?d.list.map(q=>{const pct=Math.round(q.prog/q.target*100),cd=q.reward&&q.reward.color&&limDefs[q.reward.color];
  return `<div style="background:#f9fafb;border-radius:12px;padding:10px;margin:8px 0;${q.on?'':'opacity:.6'}"><b>${esc(q.title)}</b>${q.on?'':' <small>(hidden from players)</small>'}
  <div>🎁 ${esc(q.rt)}${cd?` <span style="font-size:18px;${limCss(cd)}">${esc(cd.name)}</span>`:''}</div>
  ${d.play&&q.mine?'<small>🚫 You made this quest, so you can\'t complete or claim it.</small>':''}${d.play&&!q.mine?`<div style="background:#e5e7eb;border-radius:99px;height:14px;overflow:hidden;margin:6px 0"><div style="width:${pct}%;height:100%;background:var(--t3)"></div></div><div class="row" style="margin:0"><small>${q.prog} / ${q.target}</small>${q.claimed?'<b>✅ Claimed</b>':q.done?`<button class="go" onclick="send({t:'questclaim',id:${q.id}})">🎁 Claim reward</button>`:''}</div>`:''}
  ${d.edit?`<div style="margin-top:6px"><button style="font-size:14px;padding:4px 10px" onclick="qWho(${q.id})">👥 Who (${q.n||0})</button> <button style="font-size:14px;padding:4px 10px" onclick="qEditId(${q.id})">Edit</button> <button style="font-size:14px;padding:4px 10px" onclick="qToggle(${q.id})">${q.on?'Hide':'Show'}</button> <button class="no" style="font-size:14px;padding:4px 10px" onclick="qDel(${q.id})">Delete</button></div>`:''}</div>`}).join(''):'<p><small>No quests right now. Check back soon!</small></p>';
 e.innerHTML=h}
function qForm(){return `<div style="background:var(--t5);border-radius:12px;padding:10px;margin:8px 0"><b>${qEdit.id?'✏️ Edit quest':'➕ New quest'}</b>
 <label style="display:block;margin-top:6px"><small>Objective</small><select id="qft" style="width:100%">${Object.keys(QL).map(k=>`<option value="${k}"${k==qEdit.type?' selected':''}>${QL[k]}</option>`).join('')}</select></label>
 <label style="display:block;margin-top:6px"><small>How many? (XP quests: how much XP)</small><input id="qfn" type="number" min="1" max="100000" value="${qEdit.target}" style="width:100%;border:2px solid var(--t1)"></label>
 <label style="display:block;margin-top:6px"><small>Custom title (optional, otherwise made from the objective)</small><input id="qfl" maxlength="60" value="${esc(qEdit.title||'')}" style="width:100%;border:2px solid var(--t1)"></label>
 ${rwEditor()}${you&&you.owner?'':'<small>Quest mods can give up to 5,000 XP or a limited color per quest.</small>'}
 <div style="display:flex;gap:6px;margin-top:8px"><button class="go" style="flex:1" onclick="qSave()">Save quest</button><button style="flex:1" onclick="qEdit=null;qRender()">Cancel</button></div></div>`}
function qFormInit(){rwFill(qEdit.reward&&qEdit.reward.color||'');const r=qEdit.reward||{};$('rwxp').value=r.xp||0;$('rwmult').value=r.mult||0;rwPrev();
 if(!(you&&you.owner)){const b=document.querySelector('#qb2 button[onclick="rwNewToggle()"]');if(b)b.remove();$('rwmult').parentElement.style.display='none'}}
const qNew=()=>{qEdit={type:'win',target:1,title:'',reward:{xp:100,color:'',mult:0}};qRender()};
const qEditId=id=>{const q=qData.list.find(x=>x.id==id);if(!q)return;qEdit={id:q.id,type:q.type,target:q.target,title:q.custom,reward:q.reward,on:q.on};qRender()};
function qSave(){const o={t:'questsave',type:$('qft').value,target:+$('qfn').value,title:$('qfl').value,reward:rwRead(),on:qEdit.on!==false};if(qEdit.id)o.id=qEdit.id;send(o);qEdit=null}
const qToggle=id=>{const q=qData.list.find(x=>x.id==id);if(q)send({t:'questsave',id:q.id,type:q.type,target:q.target,title:q.custom,reward:q.reward,on:!q.on})};
const qDel=id=>{if(confirm('Delete this quest?'))send({t:'questdel',id})};
const setQm=(n,on)=>{send({t:'setqmod',to:n,on});closeMenu()};
/* ---- Logs + quest completions ---- */
let logData=null,logTab='all',qWhoD=null;
function openLogs(){const mm=$('menu');mm.style.display='block';mm.innerHTML='<div id="lgb2"><p>Loading…</p></div>';send({t:'logs'})}
function logTime(t){return new Date(t).toLocaleString([],{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})}
function logsRender(){const e=$('lgb2');if(!e||!logData)return;const L=logData.list,b=L.filter(x=>x.k=='battle'),w=b.filter(x=>x.res=='win').length,
 F=L.filter(x=>logTab=='all'||x.k==logTab);
 const row=x=>{let h;if(x.k=='battle')h=`${x.res=='win'?'🏆':'💀'} <b>Battle</b> vs <b>${esc(x.opp)}</b> — ${x.res=='win'?'Won':'Lost'}${x.why?(x.res=='win'?' <small>(opponent '+(x.why=='forfeit'?'forfeited':'was kicked for inactivity')+')</small>':' <small>('+(x.why=='forfeit'?'you forfeited':'you were kicked for inactivity')+')</small>'):''}<br><small>${x.words} word${x.words==1?'':'s'} · ${Math.floor(x.secs/60)}:${String(x.secs%60).padStart(2,'0')}${x.xp?' · +'+x.xp+' XP':''}</small>`;
  else if(x.k=='endless')h=`♾️ <b>Endless</b> — ${x.words} word${x.words==1?'':'s'}<br><small>Best streak ${x.best}${x.xp?' · +'+x.xp+' XP':''}</small>`;
  else h=`${x.res=='win'?'🏆':x.res=='draw'?'🤝':'💀'} <b>${x.mega?'👑 Mega Lobby':'🎉 Multiplayer'}</b>${x.name?' "'+esc(x.name)+'"':''} — ${x.res=='win'?'Won':x.res=='draw'?'No winner':'Lost'}<br><small>${x.players} players${x.xp?' · +'+x.xp+' XP':''}${x.rw?' · '+esc(x.rw):''}</small>`;
  const v=x.hist&&x.hist.length>1;return `<div ${v?`onclick="logView(${L.indexOf(x)})" `:''}style="border-bottom:1px solid #e5e7eb;padding:8px 2px;${v?'cursor:pointer':''}"><div class="row" style="margin:0;align-items:flex-start"><span>${h}</span><small style="white-space:nowrap">${logTime(x.at)}${v?'<br><b style="color:var(--t2)">👁 View</b>':''}</small></div></div>`};
 e.innerHTML=`<div style="text-align:right"><button class="no" onclick="closeMenu()">✕</button></div><h3 style="margin:0 0 6px">🗒️ Game Logs</h3>${logData.acct?'':'<small>Guest logs disappear when you leave. Sign up to keep your history.</small>'}
 <div style="margin:6px 0">${[['all','All'],['battle','⚔️ Battles'],['endless','♾️ Endless'],['party','🎉 Multiplayer']].map(([k,l])=>`<button style="margin:2px;font-size:15px;padding:6px 10px;${k==logTab?'background:#3b82f6':''}" onclick="logTab='${k}';logsRender()">${l}</button>`).join('')}</div>
 ${b.length?`<div style="background:var(--t5);border-radius:12px;padding:8px;margin-bottom:6px">Battle record: <b>${w}W – ${b.length-w}L</b> <small>(last 100 games kept · tap a game with 👁 View to watch it back)</small></div>`:''}
 ${F.length?F.map(row).join(''):'<p><small>No games here yet. Go play some!</small></p>'}`}
/* ---- view / replay a past game ---- */
let lgTm=0;
function lgEv(x,ev){const mine=ev.by===x.me||ev.by==='you',who=x.k=='endless'?(ev.by=='bot'?'🤖 Bot':'You'):x.k=='battle'?(mine?'You':esc(x.names[ev.by])):(mine?'You':esc(ev.by));
 if(ev.k=='r')return `<div style="text-align:center;margin:10px 0 4px;color:#6b7280"><small>🔄 New round · start word</small><br><b style="font-size:20px">${esc(ev.w)}</b></div>`;
 if(ev.k=='s')return `<div style="text-align:center;color:#16a34a;margin:6px 0"><b>🤖 The bot was stumped!</b></div>`;
 if(ev.k=='w')return `<div style="display:flex;justify-content:${mine?'flex-end':'flex-start'};margin:4px 0"><div style="max-width:75%;background:${mine?'var(--t4)':'#e5e7eb'};border-radius:14px;padding:6px 12px"><small>${who}</small><br><b style="font-size:18px">${esc(ev.w)}</b></div></div>`;
 if(ev.k=='x'){const t=x.k=='party'?esc(ev.msg||'')+(ev.out?'':' <small>('+ev.lives+' lives left)</small>'):`<b>${who}</b> said "${esc(ev.w)}" — that did not connect!${x.k=='battle'?' <small>('+ev.lives+' lives left)</small>':''}`;return `<div style="text-align:center;color:#dc2626;margin:6px 0">❌ ${t}</div>`}
 return ''}
function lgEnd(x){const r=x.res=='win'?'🏆 You won!':x.res=='draw'?'🤝 No winner':'💀 You lost';return `<div style="text-align:center;margin:12px 0 4px;padding:8px;border-radius:12px;background:var(--t5)"><b>${r}</b>${x.why?'<br><small>'+(x.why=='forfeit'?(x.res=='win'?'Opponent forfeited':'You forfeited'):(x.res=='win'?'Opponent was kicked for inactivity':'You were kicked for inactivity'))+'</small>':''}${x.xp?'<br><small>+'+x.xp+' XP</small>':''}</div>`}
function logView(i){clearInterval(lgTm);const x=logData&&logData.list[i],e=$('lgb2');if(!x||!e)return;
 const title=x.k=='battle'?'⚔️ Battle vs '+esc(x.opp):x.k=='endless'?'♾️ Endless run':(x.mega?'👑 Mega Lobby':'🎉 Multiplayer')+(x.name?' "'+esc(x.name)+'"':'');
 const who=x.k=='battle'?esc(x.names.join(' vs ')):x.k=='party'?esc(x.names.join(', ')):'You vs 🤖 Bot';
 e.innerHTML=`<button onclick="clearInterval(lgTm);logsRender()">‹ Back to logs</button><h3 style="margin:8px 0 2px">${title}</h3><small>${logTime(x.at)} · ${who}</small>
 <div style="margin:8px 0"><button class="go" onclick="logPlay(${i})">▶ Replay</button> <button onclick="logAll(${i})">⏭ Show all</button></div><div id="lgev" style="max-height:52vh;overflow:auto;border-top:1px solid #e5e7eb;padding-top:4px"></div>`;logAll(i)}
function logAll(i){clearInterval(lgTm);const x=logData.list[i],v=$('lgev');if(!v)return;v.innerHTML=x.hist.map(ev=>lgEv(x,ev)).join('')+lgEnd(x)}
function logPlay(i){clearInterval(lgTm);const x=logData.list[i],v=$('lgev');if(!v)return;v.innerHTML='';let n=0;
 lgTm=setInterval(()=>{const v=$('lgev');if(!v){clearInterval(lgTm);return}if(n>=x.hist.length){v.insertAdjacentHTML('beforeend',lgEnd(x));v.scrollTop=v.scrollHeight;clearInterval(lgTm);return}v.insertAdjacentHTML('beforeend',lgEv(x,x.hist[n++]));v.scrollTop=v.scrollHeight},650)}
function qWho(id,day){qWhoD=null;const e=$('qb2');if(e)e.innerHTML='<p>Loading…</p>';send({t:'questwho',id,day})}
function qWhoRender(){const e=$('qb2'),d=qWhoD;if(!e||!d)return;
 e.innerHTML=`<button onclick="qWhoD=null;qRender()">‹ Back</button><h3 style="margin:8px 0 2px">👥 Who did it?</h3><div><b>${esc(d.title)}</b></div>
 <div style="margin:6px 0">${d.days.map(x=>`<button style="margin:2px;font-size:14px;padding:5px 9px;${x==d.day?'background:#3b82f6':''}" onclick="qWho(${d.id},'${x}')">${x==d.today?'Today':x.slice(5)}</button>`).join('')}</div>
 <div class="row"><span><b>${d.list.length}</b> finished${d.list.length?` · <b>${d.list.filter(x=>x.claimed).length}</b> claimed`:''}</span>${d.day==d.today?`<small>${d.inprog} in progress</small>`:''}</div>
 ${d.list.length?d.list.map(u=>`<div class="row"><span>${nm(u)}</span><small>${new Date(u.at).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})} ${u.claimed?'· 🎁 claimed':'· not claimed'}</small></div>`).join(''):'<p><small>Nobody has finished this quest on this day.</small></p>'}`}
const inbUpdate=()=>{$('inbn').innerHTML=inUnread?`<span class="bdg">${inUnread}</span>`:'';mnBadge()};
const openInbox=()=>send({t:'inbox'});
function renderInbox(L){showReqs=false;const mm=$('menu');mm.style.display='block';
 mm.innerHTML=`<div style="text-align:right"><button class="no" onclick="closeMenu()">✕</button></div><h3 style="margin:0 0 10px">📬 Inbox</h3>`+(L.length?L.map(x=>`<div style="border-radius:12px;padding:10px;margin:8px 0;background:${x.read?'#f3f4f6':'var(--t4)'}"><small>${({idea:'Update idea',modreq:'Mod request',room:'Chatroom',friend:'Friend',clan:'Clan',report:'Report'})[x.kind]||'Message'} · ${ago(x.at)}${x.read?'':' · new'}</small><p style="margin:4px 0">${esc(x.text)}</p>${x.kind=='friend'&&x.status=='pending'?`<button class="go" onclick="friendRespInbox('${esc(x.from)}',true)">Accept</button> <button class="no" onclick="friendRespInbox('${esc(x.from)}',false)">Decline</button>`:(x.kind=='friend'&&x.status?`<small>${x.status}</small>`:'')}</div>`).join(''):'Nothing here yet. Replies to your mod requests and update ideas show up here.')}
function endStart(){if(!you)return toast('Log in or pick a username first','warn');if(partyOn)return toast('Leave Multiplayer first','warn');send({t:'endstart'})}
function endStop(){send({t:'endstop'})}
function endSub(){const w=$('enw').value.trim();if(!w||$('enw').disabled)return;send({t:'endsubmit',word:w});$('enw').value=''}
function endBack(){$('endless').style.display='none';$('welcome').style.display=''}
function endRender(m){['welcome','arena','spectate'].forEach(i=>$(i).style.display='none');$('endless').style.display='';$('endback').style.display='none';
 $('enchain').innerHTML=m.chain.slice(-6).map(w=>`<span class="chip">${esc(w)}</span>`).join('<span>→</span>');
 $('enst').textContent='Words: '+m.words+' · Streak: '+m.streak;$('enmsg').textContent=m.msg||'';
 const mine=m.turn=='you';$('enw').disabled=!mine;$('enw').placeholder=mine?'your word...':'🤖 bot is thinking...';if(mine)$('enw').focus()}
function endOver(m){$('enw').disabled=true;$('enw').value='';$('endback').style.display='';
 $('enmsg').textContent='🏁 Endless Mode over! Words: '+m.words+' · Best streak: '+m.best+' · XP earned: '+(you&&you.owner?'∞ (owner)':'+'+m.xp+(m.mult>1?' (x'+m.mult+')':''))+(m.capped?' · run cap reached':'')}
$('enw').onkeydown=e=>{if(e.key=='Enter')endSub()};
const srUpdate=()=>{const n=rooms.reduce((a,r)=>a+r.unread,0);$('srn').innerHTML=n?`<span class="bdg">${n}</span>`:''};
const hm=t=>new Date(t).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});
function openRooms(){if(!you)return toast('Log in or pick a username first','warn');roomsPending=true;send({t:'rooms'})}
function renderRooms(){showReqs=false;const mm=$('menu');mm.style.display='block';
 mm.innerHTML=`<div style="text-align:right"><button class="no" onclick="closeMenu()">✕</button></div><h3 style="margin:0 0 10px">💬 Saved chatrooms</h3>`+(rooms.length?rooms.map(r=>`<div class="row" style="cursor:pointer;background:var(--t5);border-radius:12px;padding:10px" onclick="openRoom('${r.id}')"><span><b>${esc(r.name)}</b> <small>${r.members.length} people</small><br><small>${r.last?esc(r.last.dn)+': '+esc(r.last.text):'No messages yet'}</small></span>${r.unread?`<span style="background:#ef4444;color:#fff;border-radius:999px;padding:2px 9px">${r.unread}</span>`:''}</div>`).join(''):'No chatrooms yet. Click <b>New Chatroom</b> to make one!')}
function openRoom(id){closeMenu();send({t:'roomopen',id})}
function newRoom(){if(!you)return toast('Log in or pick a username first','warn');showReqs=false;const mm=$('menu');mm.style.display='block';
 mm.innerHTML=`<div style="text-align:right"><button class="no" onclick="closeMenu()">✕</button></div><h3 style="margin:0 0 10px">➕ New Chatroom</h3><input id="nrn" maxlength="30" placeholder="Chatroom name" style="width:100%;border:2px solid var(--t1)"><p>Add people by username (separate with commas):</p><input id="nru" placeholder="alice, bob" style="width:100%;border:2px solid var(--t1)"><p><button class="go" onclick="createRoom()">Create chatroom</button></p><small>Chatrooms are saved automatically. Only accounts can join.</small>`;$('nrn').focus()}
function createRoom(){send({t:'roomnew',name:$('nrn').value,users:$('nru').value.split(/[\s,]+/).filter(Boolean)});closeMenu()}
function showRoom(r){curRoom=r;const l=rooms.find(x=>x.id==r.id);if(l){l.unread=0;srUpdate()}$('chat').style.display='flex';chatHead();chatMsgs();$('chi').focus()}
function chatHead(){const r=curRoom;$('chh').innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b style="font-size:22px">💬 ${esc(r.name)}</b><span><button onclick="chatAddBox()">➕ Add person</button> <button class="no" onclick="roomLeave()">Leave</button> <button class="no" onclick="closeChat()">✕</button></span></div><small>${r.members.map(x=>esc(x.dn)).join(', ')}</small>`}
function chatMsgs(){const r=curRoom;$('chm').innerHTML=r.msgs.length?r.msgs.map((m,i)=>`<div class="cm${m.u==you.name?' me':''}"><small>${esc(m.dn)} · ${hm(m.at)}</small>${m.u==you.name?'':`<span class="rflag" title="Report this message" onclick="reportMsg(${i})">🚩</span>`}<br>${esc(m.text)}</div>`).join(''):'<small>No messages yet. Say hi!</small>';$('chm').scrollTop=$('chm').scrollHeight}
function chatAddBox(){$('chadd').innerHTML=`<div style="display:flex;gap:8px;margin-bottom:8px"><input id="cau" placeholder="usernames, separated by commas" style="flex:1;border:2px solid var(--t1)"><button class="go" onclick="chatAdd()">Add</button></div>`;$('cau').focus()}
function chatAdd(){send({t:'roomadd',id:curRoom.id,users:$('cau').value.split(/[\s,]+/).filter(Boolean)});$('chadd').innerHTML=''}
function roomSend(){const t=$('chi').value.trim();if(!t||!curRoom)return;send({t:'roomsend',id:curRoom.id,text:t});$('chi').value=''}
function roomLeave(){if(!confirm('Leave this chatroom?'))return;send({t:'roomleave',id:curRoom.id});closeChat()}
function closeChat(){curRoom=null;$('chat').style.display='none';$('chadd').innerHTML=''}
function ideaBtn(){if(!you)return toast('Log in or pick a username first','warn');showReqs=false;const mm=$('menu');mm.style.display='block';
 mm.innerHTML=`<div style="text-align:right"><button class="no" onclick="closeMenu()">✕</button></div><h3 style="margin:0 0 10px">💡 Update Ideas</h3><p>Got an idea for ConnectChain? Tell us!</p><textarea id="idt" maxlength="300" rows="4" placeholder="My idea is... (10+ characters)" style="width:100%;font-size:18px;border:2px solid var(--t1);border-radius:12px;padding:10px"></textarea><br><button class="go" onclick="sendIdea()">Send idea</button>`;$('idt').focus()}
function sendIdea(){send({t:'idea',text:$('idt').value});closeMenu()}
function respBox(id){$('rb'+id).innerHTML=`<input id="rt${id}" maxlength="300" placeholder="Your response" style="width:100%;border:2px solid var(--t1)"><button class="go" onclick="reqAct(${id},'reply',$('rt${id}').value)">Send</button> <button onclick="renderReqs()">Cancel</button>`;$('rt'+id).focus()}
function reqAct(id,act,text){send({t:'modact',id,act,text})}
const reqBtn=()=>{if(!you)return toast('Log in or pick a username first','warn');send({t:'mymodreq'})};
function banner(t,cls,ms){const b=$('banner');b.textContent=t;b.className=cls;b.style.display='block';clearTimeout(bT);bT=setTimeout(()=>b.style.display='none',ms)}
function openMenu(n){if(you&&you.owner&&n==you.name)n='__me';tagTo=n;const me=n=='__me',cur=lastList.find(x=>x.name==n)||{},own=you.owner;
 tagSel=me?[ot.c1,ot.c2]:[cur.tc1||'#dddddd',cur.tc2||'#aaaaaa'];
 const m=$('menu');m.style.display='block';
 let h=`<div style="text-align:right"><button class="no" onclick="closeMenu()">✕</button></div><h3 style="margin:0 0 10px">${me?'My owner tag':esc(cur.dn||n)}${cur.mod?' 🛡️':''}${cur.alpha?' (Alpha)':''}</h3>`;
 if(own){h+=(me?'':`Tag text: <input id="tg" maxlength="16" value="${esc(cur.tag||'')}" oninput="prev()"><br>`)+
  `<p>Color 1:<br>${swRow(0)}</p><p>Color 2:<br>${swRow(1)}</p><p>Preview: <span id="pv" class="tag" style="font-size:18px"></span></p><button class="go" onclick="saveTag()">Save tag</button> `+
  (me?'':`<button class="no" onclick="saveTag(true)">Remove tag</button><hr>XP: <input id="gx" type="number" min="0" value="100" style="width:110px"><br><button class="go" onclick="grantXp('${esc(n)}','add')">➕ Grant XP</button> <button class="no" onclick="grantXp('${esc(n)}','remove')">➖ Remove XP</button> <button onclick="grantXp('${esc(n)}','reset')">Reset to 0</button><br><button onclick="send({t:'syncbal',to:'${esc(n)}'})">⚖️ Set balance = XP</button>`);
  if(!me&&!cur.owner)h+=`<hr><b>Mod Powers</b><br>${cur.mod?`<button class="no" onclick="setMod('${esc(n)}',false)">Revoke Mod</button>`:`<button class="go" onclick="setMod('${esc(n)}',true)">Grant Mod</button>`}<br><br><b>Alpha Powers</b> <small>(global messages + polls)</small><br>${cur.alpha?`<button class="no" onclick="setAlpha('${esc(n)}',false)">Revoke Alpha</button>`:`<button class="go" onclick="setAlpha('${esc(n)}',true)">Grant Alpha</button>`}<br><br><b>Mod Request Viewer</b> <small>(sees the ✉️ envelope, view only)</small><br>${cur.rv?`<button class="no" onclick="setRv('${esc(n)}',false)">Revoke Viewer</button>`:`<button class="go" onclick="setRv('${esc(n)}',true)">Grant Viewer</button>`}<br><br><b>Mod Request Editor</b> <small>(can also accept, deny and respond)</small><br>${cur.re?`<button class="no" onclick="setRe('${esc(n)}',false)">Revoke Editor</button>`:`<button class="go" onclick="setRe('${esc(n)}',true)">Grant Editor</button>`}`}
 if(own&&!me&&!cur.owner&&cur.acct)h+=`<hr><b>🎨 Color Maker</b> <small>(can make limited colors &amp; sell them in the shop)</small><br><button class="go" onclick="setCMK('${esc(n)}',${!cur.cmk})">${cur.cmk?'Revoke Color Maker':'Grant Color Maker'}</button>`;
 if(own&&!me&&!cur.owner&&cur.acct)h+=`<hr><b>🔮 Fact Maker</b> <small>(can add facts to Player Facts)</small><br><button class="go" onclick="setFM('${esc(n)}',${!cur.fm})">${cur.fm?'Revoke Fact Maker':'Grant Fact Maker'}</button>`;
 if(own&&!me&&!cur.owner&&cur.acct)h+=`<hr><b>🎟️ Code Maker</b> <small>(codes up to 1000 XP each)</small><br>Codes they can make per day: <input id="cml" type="number" min="1" max="100" value="${cur.cl||5}" style="width:80px"> <button class="go" onclick="setCodes('${esc(n)}',true)">${cur.codes?'Update limit':'Grant'}</button>${cur.codes?` <button class="no" onclick="setCodes('${esc(n)}',false)">Revoke</button>`:''}`;
 if(own&&!me&&!cur.owner&&cur.acct)h+=`<hr><b>📜 Quest Moderator</b> <small>(can add, edit and delete Daily Quests)</small><br>${cur.qm?`<button class="no" onclick="setQm('${esc(n)}',false)">Revoke</button>`:`<button class="go" onclick="setQm('${esc(n)}',true)">Grant</button>`}`;
 if(!me&&!cur.owner&&(own||!cur.mod))h+=`<hr><b>Moderation</b><br><input id="wtxt" maxlength="100" placeholder="warning message" style="width:100%"><button onclick="doWarn('${esc(n)}')">⚠️ Warn</button><br><br>Ban: <input id="bn" type="number" value="10" min="1" style="width:80px"> <select id="bu"><option value="1">minutes</option><option value="60">hours</option><option value="1440">days</option><option value="0">forever</option></select><br><input id="br" maxlength="80" placeholder="reason (optional)" style="width:100%"><button class="no" onclick="doBan('${esc(n)}')">🔨 Ban</button>`;
 if(!me&&(own?!cur.owner:you.mod))h+=`<hr><b>Tricks</b><br><input type="file" id="sf" accept="image/*" onchange="loadScare(this)"><span id="sst">${localStorage.scareImg?' (saved image ready)':''}</span><br><button onclick="doScare('${esc(n)}')">👻 Jumpscare (1 second)</button>`;
 if(own&&!me&&!cur.owner&&cur.acct)h+=`<hr><b>🎬 Live Events</b> <small>(gives them the Mod Live Event tab)</small><br>Events per day: <input id="lvl" type="number" min="1" max="50" value="${cur.lev||3}" style="width:80px"> <button class="go" onclick="setLive('${esc(n)}',true)">${cur.lev?'Update limit':'Grant'}</button>${cur.lev?` <button class="no" onclick="setLive('${esc(n)}',false)">Revoke</button>`:''}`;
 if(own&&!me&&!cur.owner&&cur.acct)h+=`<hr><b>Account recovery</b><br><button class="no" onclick="resetPw('${esc(n)}')">🔑 Reset password</button>`;if(!me)h+=friendBlock(n)+reportBlock(n);m.innerHTML=h;if(own)prev()}
const setRe=(n,on)=>{send({t:'setreqedit',to:n,on});closeMenu()};
const setRv=(n,on)=>{send({t:'setreqview',to:n,on});closeMenu()};
function grantXp(n,mode){const v=Math.abs(+$('gx').value||0);if(mode!='reset'&&!v)return toast('Type an amount first','warn');send({t:'grant',to:n,xp:mode=='add'?v:mode=='remove'?-v:-1e6});toast(mode=='reset'?'XP reset to 0':(mode=='add'?'Granted ':'Removed ')+v+' XP','ok')}
const setAlpha=(n,on)=>{send({t:'setalpha',to:n,on});closeMenu()};
const setMod=(n,on)=>{send({t:'setmod',to:n,on});closeMenu()};
const doWarn=n=>{send({t:'warn',to:n,text:$('wtxt').value});toast('Warning sent','ok');closeMenu()};
const doBan=n=>{const v=+$('bn').value,u=+$('bu').value;send({t:'ban',to:n,mins:u?Math.max(1,v)*u:0,reason:$('br').value});closeMenu()};
const sendAnn=()=>{send({t:'announce',text:$('gmsg').value});$('gmsg').value=''};
const addLife=i=>send({t:'addlife',i});
function loadScare(inp){const f=inp.files[0];if(!f)return;const img=new Image(),url=URL.createObjectURL(f);img.onload=()=>{const k=Math.min(1,600/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=img.width*k;c.height=img.height*k;c.getContext('2d').drawImage(img,0,0,c.width,c.height);scareData=c.toDataURL('image/jpeg',.8);try{localStorage.scareImg=scareData}catch(e){}$('sst').textContent=' saved ✔';URL.revokeObjectURL(url)};img.src=url}
function doScare(n){const d=scareData||localStorage.scareImg,cur=lastList.find(x=>x.name==n)||{};if(!d&&!cur.owner)return toast('Upload an image first','warn');send({t:'scare',to:n,img:d||''});if(!cur.owner)toast('Jumpscare sent!','ok');else closeMenu()}
function doLogout(){const mm=$('menu');mm.style.display='block';mm.innerHTML=`<h3 style="margin:0 0 10px">🚪 Log out?</h3><p style="font-size:22px">Are you sure you want to log out?${live?'<br><small class="bad">You are in a battle. Logging out will forfeit it.</small>':''}</p><div style="display:flex;gap:10px"><button class="no" style="flex:1" onclick="confirmLogout()">Yes, log out</button><button style="flex:1" onclick="closeMenu()">Cancel</button></div>`}
function confirmLogout(){closeMenu();send({t:'signout',tk:localStorage.cctk})}
const THEMES=[['purple','Purple','#e4d4fb','#7c3aed','#6d28d9','#8b5cf6','#ede9fe','#f5f3ff','#ddd6fe','#2e1065'],['pink','Pink','#fbcfe8','#db2777','#be185d','#ec4899','#fce7f3','#fdf2f8','#fbcfe8','#500724'],['red','Red','#fecaca','#dc2626','#b91c1c','#e11d48','#fee2e2','#fef2f2','#fecaca','#450a0a'],['blue','Blue','#bfdbfe','#2563eb','#1d4ed8','#3b82f6','#dbeafe','#eff6ff','#bfdbfe','#172554'],['green','Green (original)','#b7f5c3','#16a34a','#15803d','#22c55e','#dcfce7','#f0fdf4','#bbf7d0','#14301c'],['yellow','Yellow','#fef08a','#ca8a04','#a16207','#eab308','#fef9c3','#fefce8','#fde68a','#422006'],['orange','Orange','#fed7aa','#ea580c','#c2410c','#f97316','#ffedd5','#fff7ed','#fed7aa','#431407'],['black','Black','#d1d5db','#111827','#1f2937','#374151','#e5e7eb','#f3f4f6','#d1d5db','#111827']];
const rbOwn=()=>!!(you&&(you.owner||(you.themes||[]).includes('rainbow')));
function setTheme(k,save){const H=document.documentElement,r=H.style;if(k=='rainbow'&&rbOwn()){H.classList.add('rbw');[['bg','#e9d5ff'],['t1','#6366f1'],['t2','#4f46e5'],['t3','#a855f7'],['t4','#e0e7ff'],['t5','#f5f3ff'],['t6','#ddd6fe'],['tx','#1e1b4b']].forEach(x=>r.setProperty('--'+x[0],x[1]));if(save)try{localStorage.cctheme='rainbow'}catch(e){}return}
 H.classList.remove('rbw');if(k=='rainbow')k='green';const t=THEMES.find(x=>x[0]==k)||THEMES[4];['bg','t1','t2','t3','t4','t5','t6','tx'].forEach((v,i)=>r.setProperty('--'+v,t[i+2]));if(save)try{localStorage.cctheme=t[0]}catch(e){}}
function themeSync(){try{const k=localStorage.cctheme;if(k=='rainbow'){if(rbOwn()){setTheme('rainbow')}else{localStorage.cctheme='green';setTheme('green')}}}catch(e){}}
try{setTheme(localStorage.cctheme)}catch(e){}
function openThemes(){const mm=$('menu');mm.style.display='block';let cur='green';try{cur=localStorage.cctheme||'green'}catch(e){}
 mm.innerHTML=`<div style="text-align:right"><button class="no" onclick="closeMenu()">✕</button></div><h3 style="margin:0 0 10px">🌈 Themes</h3><small>Pick your own look. Only you see it.</small><div style="margin-top:8px">${THEMES.map(t=>`<div class="thsw${t[0]==cur?' on':''}" style="background:${t[3]}" onclick="setTheme('${t[0]}',1);openThemes()">${t[0]==cur?'✔ ':''}${t[1]}</div>`).join('')}${rbOwn()?`<div class="thsw rb${cur=='rainbow'?' on':''}" onclick="setTheme('rainbow',1);openThemes()">${cur=='rainbow'?'✔ ':''}🌈 Rainbow</div>`:`<div class="thsw rb" style="filter:grayscale(.8)" onclick="event.stopPropagation();openShop()">🔒 Rainbow — 4,000 XP (Item Shop)</div>`}</div>`}
/* ---- item shop ---- */
let shopD=null,shopT=0;
function openShop(){const mm=$('menu');mm.style.display='block';mm.innerHTML='<div id="shpb"><p>Loading…</p></div>';send({t:'shopget'})}
function shLeft(ms){ms=Math.max(0,ms);const d=Math.floor(ms/864e5),h=Math.floor(ms%864e5/36e5),m=Math.floor(ms%36e5/6e4),s=Math.floor(ms%6e4/1e3);return (d?d+'d ':'')+String(h).padStart(2,'0')+'h '+String(m).padStart(2,'0')+'m '+String(s).padStart(2,'0')+'s'}
function shopRender(){const e=$('shpb');if(!e||!shopD||!you)return;clearInterval(shopT);const D=shopD,off=D.now-Date.now(),own=you.owner,bal=own?'∞':(you.bal||0).toLocaleString('en-US')+' XP',px=n=>n.toLocaleString('en-US')+' XP';
 const btn=(owned,price,act,label)=>owned||own?`<span style="color:#16a34a;font-weight:700">✔ Owned</span>`:`<button class="go" ${!own&&(you.bal||0)<price?'style="opacity:.55"':''} onclick="${act}">${label||'Buy'} · ${px(price)}</button>`;
 let h=`<div style="text-align:right"><button class="no" onclick="clearInterval(shopT);closeMenu()">✕</button></div><h3 style="margin:0">🛍️ Item Shop</h3><small>Your balance: <b>${bal}</b>${own?' · 👑 Owner — everything is yours':''}</small>`;
 const thx=D.thx&&D.thx.end>Date.now()+off?D.thx:null,td=thx&&limDefs[thx.id];
 if(thx&&td){const owned=own||(you.lim||[]).includes(thx.id);h+=`<div class="thx">${Array.from({length:9},(_,i)=>`<i class="lf" style="left:${6+i*11}%;--dx:${(i%2?1:-1)*(10+i*3)}px;animation-delay:${(i*.55).toFixed(2)}s;animation-duration:${4+i%3}s">${['🍂','🍁','🌰','🍂','🍁','🌽','🍂','🍁','🌰'][i]}</i>`).join('')}
  <div style="position:relative"><span class="lto">⚠ LIMITED TIME ONLY!</span><div style="font-size:30px;font-weight:900;margin:8px 0 2px"><span style="background:#2b1608;border-radius:12px;padding:2px 14px;display:inline-block">${nmFx(`<span class="nm" style="${limCss(td)}">${esc(td.name)}</span>`,td)}</span> 🦃</div>
  <div style="opacity:.9">A Thanksgiving name color — brown, cream &amp; red with falling autumn leaves.</div><div style="margin:6px 0">⏳ Ends in <b id="shcd">${shLeft(thx.end-Date.now()-off)}</b></div>${btn(owned,thx.price,`send({t:'buylim',id:'${thx.id}'})`)}</div></div>`}
 h+=`<h4 style="margin:12px 0 2px">⚡ XP multipliers</h4>`+Object.entries(D.mult).map(([m,p])=>`<div class="shi row" style="margin:0;justify-content:space-between"><span><b>${m}x</b> XP multiplier</span>${btn(you.mult>=+m,p,`send({t:'buy',mult:${m}})`)}</div>`).join('');
 const cl=(D.cols||[]).filter(x=>limDefs[x.id]);if(cl.length)h+=`<h4 style="margin:12px 0 2px">🎨 Name colors</h4>`+cl.map(x=>{const d=limDefs[x.id];return `<div class="shi row" style="margin:0;justify-content:space-between"><span style="font-size:22px"><span style="${limCss(d)}">${esc(d.name)}</span></span>${btn(own||(you.lim||[]).includes(x.id),x.price,`send({t:'buylim',id:'${x.id}'})`)}</div>`}).join('');
 h+=`<h4 style="margin:12px 0 2px">🌈 Themes</h4><div class="shi row" style="margin:0;justify-content:space-between"><span><span class="thsw rb" style="display:inline-block;margin:0">Rainbow</span> <small>Colors that cycle</small></span>${btn(rbOwn(),D.rb,`send({t:'buytheme',id:'rainbow'})`)}</div>`;
 e.innerHTML=h;if(thx&&td)shopT=setInterval(()=>{const c=$('shcd');if(!c){clearInterval(shopT);return}const l=thx.end-Date.now()-off;if(l<=0){clearInterval(shopT);shopRender();return}c.textContent=shLeft(l)},1000)}
function loggedOut(){localStorage.removeItem('cctk');teAbort();localStorage.removeItem('ccguest');$('past').style.display='none';you=null;live=false;myTurn=false;closeMenu();closeChat();hideReq();
 $('out').style.display='';$('me').innerHTML='';['inb','mnw','lob','thb','calb','colbox','frb','clb','tools','rpts','lev','cdb','env','shop','shopb','lbp'].forEach(i=>$(i).style.display='none');
 ['arena','spectate','endless','pollbox','party'].forEach(i=>$(i).style.display='none');ptReset();$('welcome').style.display='';
 $('list').textContent='Log in to see who is online';lastList=[];rooms=[];srUpdate();reqs=[];ideas=[];inUnread=0;inbUpdate();$('gname').value='';$('ap').value='';toast('Logged out','ok')}
const frUpdate=()=>{const n=friendsData.inc.length;$('frn').innerHTML=n?`<span class="bdg">${n}</span>`:'';mnBadge()};
function friendBlock(n){const cur=lastList.find(x=>x.name==n)||{};
 if(!you||!you.account)return '<hr><small>Sign up for an account to add friends.</small>';
 if(!cur.acct)return "<hr><small>Guests can't be added as friends.</small>";
 const f=friendsData,has=f.friends.some(x=>x.name==n),inc=f.inc.some(x=>x.name==n),out=f.out.includes(n);
 return '<hr>'+(has?`✅ Friends <button class="no" onclick="unfriend('${esc(n)}')">Remove</button>`:inc?`<button class="go" onclick="friendResp('${esc(n)}',true)">Accept friend request</button> <button class="no" onclick="friendResp('${esc(n)}',false)">Decline</button>`:out?'⏳ Friend request sent':`<button class="go" onclick="friendAdd('${esc(n)}')">➕ Add friend</button>`)}
function openUserMenu(n){const cur=lastList.find(x=>x.name==n)||{},m=$('menu');showReqs=false;m.style.display='block';
 m.innerHTML=`<div style="text-align:right"><button class="no" onclick="closeMenu()">✕</button></div><h3 style="margin:0 0 6px">${esc(cur.dn||n)}${cur.mod?' 🛡️':''}</h3><small>${xpOf(cur)} XP</small>`+friendBlock(n)+reportBlock(n)}
const friendAdd=n=>{send({t:'friendreq',to:n});closeMenu()};
const friendResp=(n,a)=>{send({t:'friendresp',from:n,accept:a});closeMenu()};
const friendRespInbox=(n,a)=>send({t:'friendresp',from:n,accept:a,fromInbox:true});
const unfriend=n=>{send({t:'unfriend',name:n});closeMenu()};
function openFriends(){send({t:'friends'});showReqs=false;const f=friendsData,on=n=>lastList.some(x=>x.name==n),mm=$('menu');mm.style.display='block';
 mm.innerHTML=`<div style="text-align:right"><button class="no" onclick="closeMenu()">✕</button></div><h3 style="margin:0 0 10px">👥 Friends</h3>`+
 (f.inc.length?`<b>Requests</b>`+f.inc.map(x=>`<div class="row"><span>${esc(x.dn)}</span><span><button class="go" onclick="friendResp('${esc(x.name)}',true)">Accept</button> <button class="no" onclick="friendResp('${esc(x.name)}',false)">Decline</button></span></div>`).join('')+'<hr>':'')+
 (f.friends.length?f.friends.map(x=>`<div class="row"><span>${on(x.name)?'🟢':'⚪'} ${esc(x.dn)}</span><button class="no" onclick="unfriend('${esc(x.name)}')">Remove</button></div>`).join(''):"No friends yet. Click a player's name to send a friend request!")+
 (f.out.length?`<hr><small>Waiting on: ${f.out.map(esc).join(', ')}</small>`:'')}
function openTools(){showReqs=false;const mm=$('menu');mm.style.display='block';
 mm.innerHTML=`<div style="text-align:right"><button class="no" onclick="closeMenu()">✕</button></div><h3 style="margin:0 0 10px">🛠️ Tools</h3><button class="go" style="font-size:22px;width:100%" onclick="send({t:'spawnevent'});closeMenu()">💥 SPAWN TOKEN EXPLOSION</button><button class="go" style="font-size:22px;width:100%;margin-top:8px;background:#6d28d9" onclick="send({t:'spawnevent',kind:'blackhole'});closeMenu()">🕳️ SPAWN BLACK HOLE</button><button class="go" style="font-size:22px;width:100%;margin-top:8px;background:#92400e" onclick="send({t:'spawnevent',kind:'stampede'});closeMenu()">🐎 SPAWN MUSTANG STAMPEDE</button><button class="go" style="font-size:22px;width:100%;margin-top:8px;background:#a16207" onclick="send({t:'spawnevent',kind:'turkey'});closeMenu()">🦃 SPAWN TURKEY EVENT</button><button class="go" style="font-size:22px;width:100%;margin-top:8px;background:linear-gradient(90deg,#db2777,#7c3aed,#0891b2)" onclick="send({t:'spawnevent',kind:'disco'});closeMenu()">🪩 SPAWN DISCO PARTY</button><p><small>Free for you, no daily limit. Token Explosion lasts about 20 seconds, Black Hole about 25.</small></p><hr><button class="go" style="width:100%;font-size:20px;background:#0f766e" onclick="openAccts()">👥 Account Manager</button><p><small>View any account (even offline): ban, ban linked accounts, terminate, give XP.</small></p><hr><button class="go" style="width:100%;font-size:20px;background:#7c3aed" onclick="openMega()">🏟️ Create Mega Lobby</button><p><small>Admin only: a lobby for up to 30 players with a prize for the winner.</small></p><hr><b>🔑 Account recovery</b><br><small>For someone locked out. Works even if they are offline.</small><br><input id="afq" maxlength="20" placeholder="their username or display name" style="width:100%;border:2px solid var(--t1);margin:6px 0" onkeydown="if(event.key=='Enter')findAcct()"><button onclick="findAcct()">Find account</button><div id="afr" style="margin-top:8px"></div>${cdForm()}`;codesData=[];renderCdl();send({t:'codeslist'})}

/* ---- Disco Party ---- */
const DS_BALL='08-22-40-595_512.gif',DS_BALL_TOP=0 /* px. Use a negative number if the gif has empty space above the string */,DS_MUSIC='futurefunk.mp3',DS_LEN=40000;
let dsAud=null,dsNodes=[],dsAnims=[];
function dsStop(){if(dsAud){try{dsAud.pause()}catch(e){}dsAud=null}dsNodes.forEach(n=>n.remove());dsNodes=[];dsAnims.forEach(a=>{try{a.cancel()}catch(e){}});dsAnims=[]}
function discoParty(m){if(teBusy)return;teBusy=true;coinPos={};
 const add=n=>{document.body.appendChild(n);dsNodes.push(n);return n},an=(el,k,o)=>{const a=el.animate(k,o);dsAnims.push(a);return a};
 const rb=add(document.createElement('div'));rb.id='dsrb';an(rb,[{opacity:0},{opacity:.6}],{duration:1500,fill:'forwards'});
 const bm=add(document.createElement('div'));bm.id='dsbeams';an(bm,[{opacity:0},{opacity:1}],{duration:2000,fill:'forwards'});
 const bw=add(document.createElement('div'));bw.id='dsball';bw.style.top=DS_BALL_TOP+'px';bw.appendChild(teImg(DS_BALL,'🪩','height:min(36vh,360px);width:auto;display:block'));
 an(bw,[{transform:'translateY(-110%)'},{transform:'translateY(0)'}],{duration:900,easing:'cubic-bezier(.2,1.25,.4,1)'});
 an(bw,[{transform:'rotate(-2.5deg)'},{transform:'rotate(2.5deg)'}],{duration:1100,delay:900,iterations:Infinity,direction:'alternate',easing:'ease-in-out'});
 const lab=add(document.createElement('div'));lab.className='stlab ds';lab.style.cssText='top:calc(min(36vh,360px) + 4px);z-index:9991;pointer-events:none';lab.innerHTML=`<div class="t1">🪩 DISCO PARTY 🪩</div><div class="t2">${m.how=='bought'?'bought':'spawned'} by ${esc(m.by||'someone')}</div>`;
 an(lab,[{opacity:1},{opacity:1,offset:.8},{opacity:0}],{duration:6500,fill:'forwards'});
 document.querySelectorAll('header,.panel,#bl').forEach(e=>an(e,[{transform:'translateY(0) scale(1) rotate(0)'},{transform:'translateY(-5px) scale(1.012) rotate(.35deg)'}],{duration:500,iterations:Infinity,direction:'alternate',easing:'ease-in-out'}));
 an(rb,[{filter:'hue-rotate(0deg) brightness(1)'},{filter:'hue-rotate(60deg) brightness(1.25)'}],{duration:500,iterations:Infinity,direction:'alternate'});
 try{dsAud=new Audio(encodeURI(DS_MUSIC));dsAud.volume=.85;dsAud.loop=true;const p=dsAud.play();if(p&&p.catch)p.catch(()=>{})}catch(e){dsAud=null}
 m.coins.forEach(c=>tt(()=>spawnCoin(m.id,c),m.startIn+c.t));
 tt(()=>{const a=dsAud;if(!a)return;const v0=a.volume;for(let i=1;i<=10;i++)setTimeout(()=>{try{a.volume=Math.max(0,v0*(1-i/10))}catch(e){}},i*240)},DS_LEN-2600);
 tt(()=>{[rb,bm,bw].forEach(n=>an(n,[{opacity:1},{opacity:0}],{duration:900,fill:'forwards'}))},DS_LEN-900);
 tt(()=>{dsStop();$('coins').innerHTML='';teBusy=false},DS_LEN+300)}
function codeCoinPopup(m){const o=document.createElement('div');o.id='ccpop';o.style.cssText='position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.65);display:flex;align-items:center;justify-content:center';
 o.innerHTML=`<div style="background:#fff;border-radius:18px;padding:22px;max-width:92vw;width:390px;text-align:center;box-shadow:0 0 40px #f0f"><div style="font-size:28px">🪙 CODE COIN!</div><p>You grabbed a Code Coin! It gives you a random limited color:</p><div style="font-size:32px;margin:8px 0;background:#2b1608;border-radius:12px;padding:4px 12px;display:inline-block">${nmFx(`<span class="nm" style="${limCss(m.def)}">${esc(m.color)}</span>`,m.def)}</div><div style="font-size:24px;letter-spacing:2px;background:#f1f5f9;border-radius:10px;padding:8px;font-weight:bold;user-select:all;margin-top:8px">${esc(m.code)}</div><p><button class="go" id="ccr">Redeem now</button> <button id="ccc">Later</button></p><small>Only you can use this code. If you close this, find it again in 🎟️ Redeem under "My Code Coins".</small></div>`;
 document.body.appendChild(o);$('ccr').onclick=()=>{send({t:'redeem',code:m.code});o.remove()};$('ccc').onclick=()=>o.remove()}
let coinData=[],coinTotal=0,coinOpen=false;
function openCoinCodes(){showReqs=false;coinOpen=true;send({t:'coincodes'});renderCoinCodes()}
function renderCoinCodes(){if(!coinOpen)return;const mm=$('menu');mm.style.display='block';const ago=t=>{const s=Math.max(0,(Date.now()-t)/1000|0);return s<60?s+'s ago':s<3600?(s/60|0)+'m ago':s<86400?(s/3600|0)+'h ago':(s/86400|0)+'d ago'};
 mm.innerHTML=`<div style="text-align:right"><button class="no" onclick="coinOpen=false;closeMenu()">✕</button></div><h3 style="margin:0 0 4px">🪙 Code Coins</h3><small>${coinTotal} collected so far. Each one made a one-use code for a random limited color (never the holiday colors).</small><div style="margin-top:8px"><button onclick="coinOpen=false;openCodes()">← Back to codes</button></div>`+(coinData.length?coinData.map(x=>`<div style="background:var(--t5);border-radius:10px;padding:6px 10px;margin:6px 0"><b>${esc(x.dn||x.name)}</b> <small>(${esc(x.name)})</small><br><small>🎨 ${esc(x.color)} · <b>${esc(x.code)}</b> · ${ago(x.at)}</small><br><small>${x.redeemed?'✅ Redeemed '+(x.rat?ago(x.rat):''):'⏳ Not redeemed yet'}</small></div>`).join(''):'<p><small>Nobody has collected a Code Coin yet.</small></p>')}
/* ---- event calendar ---- */
let calData=[],calOff=0,calEdit=null;
const DN=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],MN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const ymdL=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const t12=t=>{if(!t)return'';const[h,m]=t.split(':').map(Number);return(h%12||12)+':'+String(m).padStart(2,'0')+(h<12?' AM':' PM')};
const canCal=()=>!!(you&&(you.owner||you.mod));
function openCal(){calOff=0;calEdit=null;const mm=$('menu');mm.style.display='block';mm.innerHTML='<div id="calb2"></div>';calRender();send({t:'calget'})}
function calRender(){const e=$('calb2');if(!e)return;const now=new Date(),st=new Date(now.getFullYear(),now.getMonth(),now.getDate()-now.getDay()+calOff*7),days=[...Array(7)].map((_,i)=>new Date(st.getFullYear(),st.getMonth(),st.getDate()+i)),td=ymdL(now),en=days[6];
 const rng=MN[st.getMonth()]+' '+st.getDate()+' – '+(en.getMonth()!=st.getMonth()?MN[en.getMonth()]+' ':'')+en.getDate()+', '+en.getFullYear();
 const form=calEdit?`<div style="background:var(--t5);border-radius:12px;padding:10px;margin:8px 0"><b>${calEdit.id?'✏️ Edit event':'➕ New event'}</b>
 <div style="display:flex;gap:6px;margin:6px 0"><input id="cal_d" type="date" value="${calEdit.date}" style="flex:1;min-width:0"><input id="cal_t" type="time" value="${calEdit.time||''}" style="flex:1;min-width:0"></div>
 <input id="cal_n" maxlength="50" placeholder="Event title" value="${esc(calEdit.title||'')}" style="width:100%;margin-bottom:6px"><textarea id="cal_x" maxlength="600" rows="4" placeholder="Details (what, rewards, rules…)" style="width:100%;font-size:16px;padding:8px;border-radius:12px;border:2px solid var(--t1)">${esc(calEdit.details||'')}</textarea>
 <div style="display:flex;gap:6px;margin-top:6px"><button class="go" style="flex:1" onclick="calSave()">Save</button><button style="flex:1" onclick="calEdit=null;calRender()">Cancel</button></div></div>`:'';
 const rows=days.map(d=>{const k=ymdL(d),L=calData.filter(x=>x.date==k);return `<div style="border-radius:12px;padding:8px 10px;margin:6px 0;background:${k==td?'var(--t4)':'#f9fafb'};${k==td?'border:2px solid var(--t1)':''}"><div class="row" style="margin:0"><b>${DN[d.getDay()]} ${MN[d.getMonth()]} ${d.getDate()}${k==td?' · Today':''}</b>${canCal()?`<button style="font-size:14px;padding:3px 9px" onclick="calNew('${k}')">＋ Add</button>`:''}</div>`+
  (L.length?L.map(x=>`<div style="margin:6px 0 2px;padding-left:8px;border-left:4px solid var(--t3)"><b>${x.time?'<small>'+t12(x.time)+'</small> ':''}${esc(x.title)}</b>${x.details?`<div style="white-space:pre-wrap;font-size:16px">${esc(x.details)}</div>`:''}<small>by ${esc(x.by)}${x.edited?' · edited':''}</small>${canCal()?` <button style="font-size:13px;padding:2px 8px" onclick="calEditId(${x.id})">Edit</button> <button class="no" style="font-size:13px;padding:2px 8px" onclick="calDel(${x.id})">Delete</button>`:''}</div>`).join(''):'<div><small style="color:#9ca3af">No events</small></div>')+'</div>'}).join('');
 e.innerHTML=`<div style="text-align:right"><button class="no" onclick="closeMenu()">✕</button></div><h3 style="margin:0 0 6px">📅 Event Calendar</h3><div style="display:flex;gap:6px;align-items:center;margin-bottom:6px"><button onclick="calOff--;calRender()">‹</button><b style="flex:1;text-align:center;font-size:18px">${rng}</b><button onclick="calOff++;calRender()">›</button></div>${calOff?`<button style="width:100%;margin-bottom:4px" onclick="calOff=0;calRender()">Jump to this week</button>`:''}${canCal()&&!calEdit?`<button class="go" style="width:100%;margin-bottom:4px" onclick="calNew('${td}')">➕ Add an event</button>`:''}${form}${rows}`}
function calNew(d){calEdit={date:d,time:'',title:'',details:''};calRender();const x=$('cal_n');if(x)x.focus()}
function calEditId(id){const x=calData.find(e=>e.id==id);if(!x)return;calEdit={...x};calRender()}
function calSave(){const o={t:'calsave',id:calEdit.id,date:$('cal_d').value,time:$('cal_t').value,title:$('cal_n').value,details:$('cal_x').value};if(!o.id)delete o.id;send(o);calEdit=null}
function calDel(id){if(confirm('Delete this event?'))send({t:'caldel',id})}

/* ---- clans ---- */
let clanShown=null;
const clanBox=h=>{const e=$('clb2');if(e)e.innerHTML=h};
function clanMenuOpen(){const mm=$('menu');mm.style.display='block';mm.innerHTML='<div style="text-align:right"><button class="no" onclick="closeMenu()">✕</button></div><div id="clb2"></div>'}
function openClan(n){clanShown=n;clanMenuOpen();clanBox('<small>Loading…</small>');send({t:'clanview',name:n})}
function openClanMenu(){if(!you||!you.account)return toast('Sign up for an account to use clans','warn');if(you.clan)return openClan(you.clan);clanShown=null;clanMenuOpen();clanBrowse();send({t:'clanlist',q:''})}
function clanBrowse(){clanBox(`<h3 style="margin:0 0 10px">⚔️ Clans</h3>${you&&you.creq?`<div style="background:var(--t5);border-radius:12px;padding:8px;margin-bottom:8px">⏳ Pending request to <b>[${esc(you.creq)}]</b> <button class="no" onclick="send({t:'clancancel'})">Cancel request</button></div>`:''}
<b>Create a clan</b><br><small>2 to 10 letters or numbers. Max 5 players. You approve who joins.</small>
<div style="display:flex;gap:6px;margin:6px 0"><input id="cln" maxlength="10" size="1" placeholder="Clan name (e.g. TCD)" onkeydown="if(event.key=='Enter')clanCreate()" style="flex:1;min-width:0"><button class="go" onclick="clanCreate()">Create</button></div><hr>
<b>Find a clan</b><div style="display:flex;gap:6px;margin:6px 0"><input id="clq" maxlength="10" size="1" placeholder="Search clans…" oninput="clanSearch()" style="flex:1;min-width:0"></div><div id="cll"><small>Loading…</small></div>`)}
function clanCreate(){send({t:'clancreate',name:$('cln').value.trim()})}
let clT=0;function clanSearch(){clearTimeout(clT);clT=setTimeout(()=>send({t:'clanlist',q:$('clq')?$('clq').value:''}),250)}
function clanListRender(L){const e=$('cll');if(!e)return;e.innerHTML=L.length?L.map(c=>`<div class="row" style="cursor:pointer" onclick="openClan('${esc(c.name)}')"><span><b>[${esc(c.name)}]</b> <small>${c.n}/5 members${c.full?' · full':''}</small></span><b>${c.total} XP</b></div>`).join(''):'<small>No clans yet. Make the first one!</small>'}
function clanRender(v){if(!$('clb2'))return;
 if(v.gone){clanBox(`<button onclick="${you&&you.clan?'closeMenu()':'openClanMenu()'}">‹ Back</button><p>That clan does not exist (anymore).</p>`);return}
 const members=v.members.map(u=>`<div class="row"><span>${u.lead?'👑 ':''}${nm(u)}</span><span><b>${u.v} XP</b>${v.isLeader&&!u.lead?` <button class="no" style="font-size:14px;padding:4px 8px" onclick="if(confirm('Remove ${esc(u.dn)} from the clan?'))send({t:'clankick',name:'${esc(u.name)}'})">Kick</button>`:''}</span></div>`).join('');
 const reqs=v.isLeader&&v.reqs.length?`<hr><b>📨 Join requests</b>`+v.reqs.map(u=>`<div class="row"><span>${nm(u)}</span><span><button class="go" onclick="send({t:'clanresp',from:'${esc(u.name)}',accept:true})">Accept</button> <button class="no" onclick="send({t:'clanresp',from:'${esc(u.name)}',accept:false})">Decline</button></span></div>`).join(''):'';
 let act='';if(v.mine)act=`<hr><button class="no" onclick="if(confirm('Leave [${esc(v.name)}]?'))send({t:'clanleave'})">Leave clan</button>${v.isLeader?` <button class="no" onclick="if(confirm('Disband [${esc(v.name)}] for everyone? This cannot be undone.'))send({t:'clandisband'})">Disband clan</button>`:''}${v.isLeader&&v.members.length>1?'<br><small>If you leave, leadership passes to the next member.</small>':''}`;
 else if(v.pending)act=`<hr>⏳ Request pending <button class="no" onclick="send({t:'clancancel'})">Cancel request</button>`;
 else if(v.canJoin)act=`<hr><button class="go" style="width:100%" onclick="send({t:'clanjoin',name:'${esc(v.name)}'})">📨 Request to join</button><small>The clan leader has to accept you.</small>`;
 else if(!you||!you.account)act='<hr><small>Sign up for an account to join clans.</small>';else if(you.clan)act='<hr><small>You are already in a clan.</small>';else if(you.creq)act='<hr><small>You already have a pending request to another clan.</small>';else act='<hr><small>This clan is full.</small>';
 clanBox(`${you&&you.clan?'':'<button onclick="openClanMenu()">‹ Back</button>'}<h3 style="margin:8px 0">⚔️ [${esc(v.name)}]</h3><div class="row"><span>Leader</span><b>${esc(v.leaderDn)}</b></div><div class="row"><span>Members</span><b>${v.members.length}/${v.max}</b></div><div class="row"><span>Total points</span><b>${v.total} XP</b></div><hr>${members}${reqs}${act}`)}

/* ---- device id + owner Account Manager ---- */
function devId(){let d='';try{d=localStorage.ccdev||''}catch(e){}if(!/^[a-f0-9]{16,48}$/.test(d)){const m=document.cookie.match(/(?:^|; )ccdev=([a-f0-9]{16,48})/);d=m?m[1]:''}
 if(!d){const a=new Uint8Array(16);(crypto||window.msCrypto).getRandomValues(a);d=[...a].map(x=>x.toString(16).padStart(2,'0')).join('')}
 try{localStorage.ccdev=d}catch(e){}try{document.cookie='ccdev='+d+';max-age=315360000;path=/;SameSite=Lax'}catch(e){}return d}
let amData=null,amView=null,amQ='';
const fmtAgo=t=>{if(!t)return'unknown';const s=Math.floor((Date.now()-t)/1000);return s<90?'just now':s<5400?Math.floor(s/60)+'m ago':s<172800?Math.floor(s/3600)+'h ago':Math.floor(s/86400)+'d ago'};
function openAccts(){showReqs=false;const mm=$('menu');mm.style.display='block';amView=null;
 mm.innerHTML=`<div style="text-align:right"><button class="no" onclick="closeMenu()">✕</button></div><h3 style="margin:0 0 10px">👥 Account Manager</h3><small>View and manage any account, even when they are offline.</small><div style="display:flex;gap:6px;margin:8px 0"><input id="amq" size="1" maxlength="20" placeholder="🔎 Search username…" onkeydown="if(event.key=='Enter')amSearch()" style="flex:1;min-width:0"><button onclick="amSearch()">Search</button></div><div id="amb"></div>`;amSearch()}
function amSearch(){amQ=($('amq')||{}).value||'';send({t:'acctlist',q:amQ})}
function amOpen(n){send({t:'acctview',name:n})}
function amList(){const e=$('amb');if(!e||amView)return;const d=amData;e.innerHTML=d.list.length?`<small>${d.total} account(s)${d.total>d.list.length?' – showing '+d.list.length+', search to narrow':''}</small>`+d.list.map(u=>`<div class="row" style="cursor:pointer" onclick="amOpen('${esc(u.name)}')"><span>${u.online?'🟢':'⚪'} ${esc(u.dn)}${u.mod?' 🛡️':''}${u.banned?' <b class="bad">BANNED</b>':''}<br><small>${u.xp} XP · ${u.online?'online':'seen '+fmtAgo(u.seen)}</small></span><span>›</span></div>`).join(''):'<small>No accounts found.</small>'}
function amRender(){const v=amView,e=$('amb');if(!e)return;if(!v)return amList();
 if(v.gone){e.innerHTML=`<button onclick="amBack()">‹ Back</button><p>${esc(v.name)} no longer exists (terminated or deleted).</p>`;return}
 const sh=a=>a.length?` <small>(also: ${a.map(esc).join(', ')})</small>`:'';
 e.innerHTML=`<button onclick="amBack()">‹ Back</button><div style="font-size:26px;margin:8px 0">${v.online?'🟢':'⚪'} ${esc(v.dn)}${v.dn!=v.name?' <small>('+esc(v.name)+')</small>':''}</div>
 ${v.clan?`<div class="row"><span>Clan</span><b>[${esc(v.clan)}]</b></div>`:''}<div class="row"><span>XP / mult</span><b>${v.xp} · ${v.mult}x</b></div><div class="row"><span>Status</span><b>${v.online?'Online':'Last seen '+fmtAgo(v.seen)}</b></div><div class="row"><span>Created</span><b>${v.born?new Date(v.born).toLocaleDateString():'unknown'}</b></div><div class="row"><span>Time played</span><b>${fmtT(v.secs)}</b></div><div class="row"><span>Friends</span><b>${v.friends}</b></div>
 ${v.ban?`<div style="background:#fee2e2;border-radius:12px;padding:8px;margin:8px 0"><b class="bad">🚫 BANNED</b> ${v.ban.until?'until '+new Date(v.ban.until).toLocaleString():'(permanent)'}<br><small>${esc(v.ban.reason||'no reason')} · by ${esc(v.ban.by||'?')}</small><br><button onclick="amAct({t:'unban',name:'${esc(v.name)}'})">Unban</button></div>`:''}
 ${v.owner?'<p><small>This is the owner account.</small></p>':`<hr><b>🚫 Ban</b><div style="display:flex;gap:6px;margin:6px 0"><input id="amm" type="number" min="0" placeholder="Minutes (0 = permanent)" style="flex:1;min-width:0"><input id="amr" maxlength="80" placeholder="Reason" style="flex:2;min-width:0"></div>
 ${(v.lim||[]).length?`<b>🎨 Limited colors</b><div style="margin:6px 0">${v.lim.map(l=>`<span class="row" style="display:inline-flex;gap:6px;margin:2px">${esc(l.name)} <button class="no" onclick="if(confirm('Remove ${esc(l.name)} from this account?'))amAct({t:'limrevoke',to:'${esc(v.name)}',id:'${esc(l.id)}'})">Revoke</button></span>`).join('')}</div><hr>`:''}
 <button class="no" onclick="amBan(0)">Ban this account</button> <button class="no" onclick="amBan(1)">🔗 Ban linked accounts</button><br><label><input type="checkbox" id="amt"> Also <b>terminate</b> (delete) the accounts</label>
 <p><small>Linked = accounts that logged in from the same device. Their devices get blocked, so new accounts from them are refused.</small></p>
 <hr><b>⚙️ Manage</b><div style="display:flex;gap:6px;margin:6px 0"><input id="amx" type="number" placeholder="± XP" style="flex:1;min-width:0"><button class="go" onclick="amAct({t:'grant',to:'${esc(v.name)}',xp:+$('amx').value||0})">Give / take XP</button></div><button onclick="amAct({t:'syncbal',to:'${esc(v.name)}'})">⚖️ Set balance = XP</button>
 <button onclick="amAct({t:'setmod',to:'${esc(v.name)}',on:${!v.mod}})">${v.mod?'Remove':'Make'} moderator</button> <button onclick="amAct({t:'setalpha',to:'${esc(v.name)}',on:${!v.alpha}})">${v.alpha?'Remove':'Give'} Alpha</button>
 <br><button class="no" style="margin-top:8px" onclick="amTerm()">🗑️ Terminate account</button>`}
 <hr><b>🔗 Linked accounts</b><br>${v.linked.length?v.linked.map(l=>`<span style="cursor:pointer;text-decoration:underline;margin-right:8px" onclick="amOpen('${esc(l.name)}')">${esc(l.name)}${l.banned?' 🚫':''}</span>`).join(''):'<small>None found.</small>'}
 ${v.banLinked?'':''}<hr><b>📱 Devices</b>${v.devs.length?v.devs.map(d=>`<div class="row"><span><code>${d.id}…</code>${d.banned?' 🚫':''}${d.owner?' (owner)':''}${sh(d.shared)}</span></div>`).join(''):'<br><small>None recorded yet (recorded the next time they log in).</small>'}
 <hr><b>🌐 IP addresses</b><br><small>Shared IPs are only a hint: schools and homes share them.</small>${v.ips.length?v.ips.map(d=>`<div class="row"><span><code>${esc(d.ip)}</code>${sh(d.shared)}</span></div>`).join(''):'<br><small>None recorded yet.</small>'}
 ${v.ban&&v.devs.some(d=>d.banned)?`<hr><button onclick="if(confirm('Unban this account and every linked account, and unblock their devices?'))amAct({t:'unbanlinked',to:'${esc(v.name)}'})">Unban linked accounts + devices</button>`:''}`}
function amBack(){amView=null;amSearch();amRenderTop()}function amRenderTop(){amList()}
function amAct(o){send(o);setTimeout(()=>{if(amView)amOpen(amView.name)},450)}
function amBan(linked){const n=amView.name,mins=+$('amm').value||0,reason=$('amr').value||'',term=$('amt').checked;
 if(linked){if(!confirm((term?'TERMINATE':'Ban')+' '+n+' and ALL accounts linked to their device(s)? Their devices will be blocked.'))return;send({t:'banlinked',to:n,mins,reason,terminate:term})}
 else{if(term){if(!confirm('Terminate (delete) '+n+'? This cannot be undone.'))return;send({t:'acctterminate',to:n,reason})}else send({t:'ban',to:n,mins,reason})}
 setTimeout(()=>amOpen(n),500)}
function amTerm(){const n=amView.name;if(!confirm('Terminate (delete) '+n+'? This cannot be undone.'))return;const dv=confirm('Also block their devices so they cannot make new accounts? (OK = yes)');send({t:'acctterminate',to:n,devices:dv,reason:($('amr')||{}).value||''});setTimeout(()=>amOpen(n),500)}
function findAcct(){send({t:'findacct',q:$('afq').value})}
const tt=(f,ms)=>teT.push(setTimeout(f,ms));
function teAbort(){teT.forEach(clearTimeout);teT=[];stStop();tkStop();dsStop();$('stlayer').style.display='none';$('stlayer').innerHTML='';['telayer','tebar'].forEach(i=>$(i).style.display='none');$('telayer').innerHTML='';$('coins').innerHTML='';document.documentElement.classList.remove('bh-hide');['bhlayer','bhdim','bhblock'].forEach(i=>$(i).style.display='none');$('bhwords').innerHTML='';teBusy=false}
function teImg(src,fb,css){const i=new Image();i.decoding='async';i.style.cssText=css;i.onerror=()=>{const s=document.createElement('span');s.textContent=fb;s.style.cssText=css+';font-size:14vh;line-height:1;height:auto';i.replaceWith(s)};i.src=src;return i}
/* ---- Turkey Event ---- */
const TK_FACES_RIGHT=true; /* set to false if harvestturkey.png faces LEFT */
const TK_IMG='harvestturkey.png',TK_FOOD='turkey_food_PNG17.png';let tkAud=[],tkNodes=[],tkAsp=1.2,tkFAsp=1.2;
function tkSnd(name,vol,loop){try{const a=new Audio(encodeURI(name));a.volume=vol;a.loop=!!loop;tkAud.push(a);const p=a.play();if(p&&p.catch)p.catch(()=>{});return a}catch(e){return null}}
function tkStop(){tkAud.forEach(a=>{try{a.pause()}catch(e){}});tkAud=[];tkNodes.forEach(n=>n.remove());tkNodes=[];document.documentElement.classList.remove('tkbrown');document.querySelectorAll('header,.panel,#bl').forEach(e=>{e.getAnimations&&e.getAnimations().forEach(a=>a.cancel())})}
function tkFade(a,ms){if(!a)return;const v0=a.volume,n=10;for(let i=1;i<=n;i++)tt(()=>{try{a.volume=Math.max(0,v0*(1-i/n))}catch(e){}},ms*i/n)}
function tkCrack(W,H){const cx=W/2,cy=H/2,paths=[],R=Math.hypot(W,H)/2;
 function br(x,y,ang,len,dep,w){let d='M'+x.toFixed(0)+' '+y.toFixed(0),px=x,py=y,a=ang;const steps=Math.max(3,len/26|0);for(let i=0;i<steps;i++){a+=(Math.random()-.5)*.9;const l=len/steps*(.7+Math.random()*.6);px+=Math.cos(a)*l;py+=Math.sin(a)*l;d+='L'+px.toFixed(0)+' '+py.toFixed(0);
   if(dep<3&&Math.random()<.34)br(px,py,a+(Math.random()<.5?-1:1)*(.5+Math.random()*.8),len*(.35+Math.random()*.3),dep+1,w*.62)}
  paths.push({d,w,r:Math.hypot(x-cx,y-cy)/R,dep})}
 const n=9;for(let i=0;i<n;i++)br(cx,cy,i/n*Math.PI*2+(Math.random()-.5)*.5,R*(.55+Math.random()*.45),0,9);
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('class','tkcrack');svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
 const els=[];paths.forEach(p=>{[['#1a0a00',p.w+5],['#ffe2b0',Math.max(1.5,p.w*.4)]].forEach(([c,w])=>{const e=document.createElementNS('http://www.w3.org/2000/svg','path');e.setAttribute('d',p.d);e.setAttribute('pathLength','1');e.setAttribute('fill','none');e.setAttribute('stroke',c);e.setAttribute('stroke-width',w);e.setAttribute('stroke-linecap','round');e.setAttribute('stroke-linejoin','round');e.style.strokeDasharray='1';e.style.strokeDashoffset='1';svg.appendChild(e);els.push([e,p])})});
 return{svg,els}}
function tkPuff(L,x,y){for(let i=0;i<7;i++){const p=document.createElement('div'),s=40+Math.random()*80;p.className='tkpuff';p.style.cssText=`left:${x-s/2}px;top:${y-s/2}px;width:${s}px;height:${s}px`;L.appendChild(p);const a=Math.random()*6.28,r=60+Math.random()*120;p.animate([{transform:'translate(0,0) scale(.3)',opacity:.9},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r-60}px) scale(1.6)`,opacity:0}],{duration:900+Math.random()*500,easing:'ease-out'}).onfinish=()=>p.remove()}}
function tkRun(L,y,dir,fromX,dur){const H=Math.round(Math.min(innerWidth,innerHeight)*.2),w=Math.round(H*tkAsp),el=document.createElement('div'),g=document.createElement('div');el.className='tk';el.style.cssText=`top:${y}px;height:${H}px;width:${w}px;z-index:${Math.round(y)}`;g.className='g';g.style.animationDelay='-'+(Math.random()*.2).toFixed(2)+'s';
 const flip=(dir>0)!==TK_FACES_RIGHT;const im=teImg(TK_IMG,'🦃',`height:100%;width:auto;${flip?'transform:scaleX(-1);':''}`);g.appendChild(im);el.appendChild(g);L.appendChild(el);
 const x0=fromX!=null?fromX-w/2:dir>0?-w:innerWidth,x1=dir>0?innerWidth-w:0;
 el.style.transform=`translateX(${x0}px)`;const a=el.animate([{transform:`translateX(${x0}px)`},{transform:`translateX(${x1}px)`}],{duration:dur,easing:'cubic-bezier(.4,.1,.9,.9)',fill:'forwards'});
 a.onfinish=()=>{const bx=dir>0?innerWidth-60:60;const t=document.createElement('div');t.className='tkbonk';t.textContent='BONK!';t.style.cssText=`top:${y-10}px;${dir>0?'right:20px':'left:20px'}`;L.appendChild(t);t.animate([{transform:'scale(.3) rotate(-8deg)',opacity:0},{transform:'scale(1.2) rotate(6deg)',opacity:1,offset:.25},{transform:'scale(1) rotate(0)',opacity:1,offset:.8},{transform:'scale(1)',opacity:0}],{duration:1000,fill:'forwards'}).onfinish=()=>t.remove();tkPuff(L,bx,y+H/2);
  g.style.animation='none';const f=teImg(TK_FOOD,'🍗','height:100%;width:auto');g.replaceChildren(f);el.animate([{transform:`translateX(${x1}px) scale(1.25)`},{transform:`translateX(${x1}px) scale(1)`}],{duration:250,fill:'forwards'});
  tt(()=>{const o=el.animate([{opacity:1},{opacity:0}],{duration:700,fill:'forwards'});o.onfinish=()=>el.remove()},3200)}}
function turkeyEvent(m){if(teBusy)return;teBusy=true;coinPos={};const W=innerWidth,H=innerHeight,L=document.createElement('div');L.id='tklayer';document.body.appendChild(L);tkNodes.push(L);const TOP=document.createElement('div');TOP.id='tktop';document.body.appendChild(TOP);tkNodes.push(TOP);
 const pa=new Image();pa.onload=()=>{if(pa.naturalHeight)tkAsp=pa.naturalWidth/pa.naturalHeight};pa.src=TK_IMG;const pf=new Image();pf.onload=()=>{if(pf.naturalHeight)tkFAsp=pf.naturalWidth/pf.naturalHeight};pf.src=TK_FOOD;
 const lab=document.createElement('div');lab.className='stlab';lab.innerHTML=`<div class="t1">🦃 TURKEY EVENT</div><div class="t2">spawned by ${esc(m.by||'someone')}</div>`;lab.style.zIndex=9991;TOP.appendChild(lab);
 const dk=document.createElement('div');dk.className='tkdark';dk.style.opacity=0;L.appendChild(dk);dk.animate([{opacity:0},{opacity:1}],{duration:10000,fill:'forwards'});
 const gl=document.createElement('div');gl.className='tkglow';L.appendChild(gl);gl.animate([{opacity:.2,transform:'translate(-50%,-50%) scale(.1)'},{opacity:1,transform:'translate(-50%,-50%) scale(1.3)'}],{duration:10000,fill:'forwards',easing:'ease-in'});
 const{svg,els}=tkCrack(W,H);L.appendChild(svg);els.forEach(([e,p])=>{const st=p.r*7800+p.dep*350,du=900+Math.random()*900;e.animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration:du,delay:st,easing:'steps(9,end)',fill:'forwards'})});
 const sh=tkSnd('Shake Impact Sound Effects.mp3',.9,true);
 const sk=Array.from(document.querySelectorAll('header,.panel,#bl'));for(let t=0;t<10000;t+=70){const amp=1+Math.pow(t/10000,1.6)*16;tt(()=>{const dx=(Math.random()-.5)*2*amp,dy=(Math.random()-.5)*2*amp;sk.forEach(e=>e.animate([{translate:`${dx}px ${dy}px`}],{duration:70,fill:'forwards'}))},t)}
 tt(()=>{if(sh){try{sh.pause()}catch(e){}}tkSnd('Big Explosion Sound Effect.mp3',1);sk.forEach(e=>e.getAnimations().forEach(a=>a.cancel()));
  svg.animate([{opacity:1},{opacity:0}],{duration:600,fill:'forwards'});dk.animate([{opacity:1},{opacity:0}],{duration:900,fill:'forwards'});gl.animate([{opacity:1},{opacity:0}],{duration:900,fill:'forwards'});
  const fl=document.createElement('div');fl.className='tkflash';TOP.appendChild(fl);fl.animate([{opacity:1},{opacity:1,offset:.25},{opacity:0}],{duration:1300,fill:'forwards'}).onfinish=()=>fl.remove();
  const big=teImg(TK_IMG,'🦃','');big.className='tkbig';big.style.height='24vmin';L.appendChild(big);big.animate([{transform:'translate(-50%,-50%) scale(.05)',opacity:1,filter:'blur(0)'},{transform:'translate(-50%,-50%) scale(2.6)',opacity:1,filter:'blur(0)',offset:.6},{transform:'translate(-50%,-62%) scale(4.2)',opacity:0,filter:'blur(14px) brightness(2)'}],{duration:3300,easing:'ease-out',fill:'forwards'}).onfinish=()=>big.remove();
  for(let i=0;i<5;i++)tt(()=>tkPuff(L,W/2+(Math.random()-.5)*W*.3,H/2+(Math.random()-.5)*H*.2),1600+i*300);
  document.documentElement.classList.add('tkbrown');const pu=document.createElement('div');pu.className='tkpulse';document.body.appendChild(pu);tkNodes.push(pu)},10000);
 tt(()=>{tkSnd('Kevin MacLeod_ Happy Happy Game Show.mp3',.7,true)},11200);
 [13600,19000,24000,29000,33500].forEach((T,wi)=>tt(()=>{for(let i=0;i<5;i++){const dir=Math.random()<.5?-1:1,y=Math.max(60,Math.min(H-Math.min(W,H)*.2-10,(.12+Math.random()*.7)*H));tt(()=>tkRun(L,y,dir,wi==0?W/2:null,2200+Math.random()*1100),i*180)}},T));
 m.coins.forEach(c=>tt(()=>spawnCoin(m.id,c),m.startIn+c.t));
 tt(()=>{document.documentElement.classList.remove('tkbrown');tkAud.forEach(a=>tkFade(a,2800))},37200);
 tt(()=>{tkStop();teBusy=false},41200)}
const evCards={};
function evReq(m){const box=$('evreqs')||(()=>{const b=document.createElement('div');b.id='evreqs';document.body.appendChild(b);return b})();if(evCards[m.id])return;const d=document.createElement('div');d.className='evreq';d.innerHTML=`<b>${esc(m.dn||m.from)}</b> wants to spawn a <b>🦃 Turkey Event</b><div style="display:flex;gap:8px;margin-top:8px"><button class="go" style="flex:1">Accept</button><button class="no" style="flex:1">Deny</button></div>`;const[b1,b2]=d.querySelectorAll('button');b1.onclick=()=>{send({t:'evresp',id:m.id,ok:true});evGone(m.id)};b2.onclick=()=>{send({t:'evresp',id:m.id,ok:false});evGone(m.id)};box.appendChild(d);evCards[m.id]=d;setTimeout(()=>evGone(m.id),60000)}
function evGone(id){const d=evCards[id];if(d){d.remove();delete evCards[id]}}
function tokenEvent(m){if(teBusy)return;teBusy=true;const L=$('telayer'),bar=$('tebar');bar.innerHTML='TOKEN EXPLOSION<div class="tesub">'+(m.how=='bought'?'Bought':'Spawned')+' by '+esc(m.by||'someone')+'</div>';L.innerHTML='';L.style.display='block';coinPos={};
 const base='position:absolute;left:0;top:42vh;height:16vh;width:auto;transform:translateX(-25vw);will-change:transform;';const gs=[];
 for(let k=5;k>=0;k--){const g=teImg('projectile.png','☄️',base+`opacity:${k?(0.5/k).toFixed(2):1};filter:blur(${k?3:1.2}px)`);L.appendChild(g);gs.push([g,k])}
 tt(()=>gs.forEach(([g,k])=>{g.style.transition='transform 1000ms cubic-bezier(.45,0,.9,.6) '+k*45+'ms';g.style.transform='translateX(115vw)'}),40);
 tt(()=>{gs.forEach(([g])=>{g.style.transition='none';g.style.transform='translateX(115vw) scaleX(-1)'});void L.offsetWidth;
  tt(()=>gs.forEach(([g,k])=>{g.style.transition='transform 1100ms cubic-bezier(.2,.6,.4,1) '+k*45+'ms';g.style.transform='translateX(2vw) scaleX(-1)'}),30)},1300);
 tt(()=>{L.innerHTML='';const ex=teImg('projectexplosion.gif?'+Date.now(),'💥','position:absolute;left:0;top:50%;transform:translateY(-50%);height:60vh;width:auto');L.appendChild(ex);bar.style.display='block';tt(()=>{ex.remove()},1700)},2650);
 m.coins.forEach(c=>tt(()=>spawnCoin(m.id,c),m.startIn+c.t));
 tt(()=>{bar.style.display='none'},m.startIn+15000+1500);
 tt(()=>{L.style.display='none';L.innerHTML='';teBusy=false},m.startIn+15000+4000)}
const COINSRC=['coinconnect.png','coinconnect.PNG','CoinConnect.png','coinConnect.png','coinconnect.webp','coinconnect.jpg'];
function spawnCoin(ev,c,burst){const d=document.createElement('div'),sz=Math.round(Math.min(c.mega?270:c.inv?250:(c.big||c.code)?215:150,innerWidth*(c.mega?.44:c.inv?.4:(c.big||c.code)?.35:.26))),lx=Math.max(0,Math.min(c.x,(innerWidth-sz)/innerWidth*100)),ty=Math.max(0,Math.min(c.y,(innerHeight-sz)/innerHeight*100));d.className='coin'+(c.code?' code big':c.mega?' mega':c.inv?' inv':c.big?' big':'');{const im=new Image();im.draggable=false;im.alt='';im.style.cssText='width:100%;height:100%;object-fit:contain;pointer-events:none;user-select:none';let ci=0;im.onerror=()=>{if(++ci<COINSRC.length)im.src=COINSRC[ci];else im.replaceWith(document.createTextNode('🪙'))};im.src=COINSRC[0];d.appendChild(im);if(c.mega||c.code){const mb=document.createElement('span');mb.className='mb';mb.textContent=c.code?'CODE COIN':'500 XP';d.appendChild(mb)}}d.style.cssText=`left:${burst?50:lx}vw;top:${burst?50:ty}vh;width:${sz}px;height:${sz}px;font-size:${Math.round(sz*.85)}px`;
 d.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();if(d.dataset.k)return;d.dataset.k=1;const r=d.getBoundingClientRect();coinPos[c.id]=[r.left,r.top];send({t:'coin',ev,id:c.id});d.remove()});
 $('coins').appendChild(d);if(burst)requestAnimationFrame(()=>requestAnimationFrame(()=>{d.style.transition='left .8s cubic-bezier(.2,.8,.3,1),top .8s cubic-bezier(.2,.8,.3,1)';d.style.left=lx+'vw';d.style.top=ty+'vh'}));tt(()=>d.remove(),c.life)}
function coinFloat(m){const p=coinPos[m.id]||[innerWidth/2,innerHeight/2],f=document.createElement('div');f.className='cf';f.textContent=you&&you.owner?'🪙':'+'+m.xp;f.style.cssText=`left:${p[0]}px;top:${p[1]}px;font-size:${m.mega?64:m.big?44:30}px`;$('coins').appendChild(f);setTimeout(()=>f.remove(),1000)}
let sdBusy=false;
/* ---- Mustang Stampede ---- */
const MUS_FLIP=false; /* set to true if mustangconnectchain.png faces RIGHT (they should run to the left) */
let stAud=null,stAsp=1.5,stSrc='mustangconnectchain.png',stBlob=false;
function stStop(){if(stAud){try{stAud.pause();stAud.currentTime=0}catch(e){}stAud=null}}
let stDN=0;
function stDust(L,x,y,big,k){if(stDN>34)return;k=k||1;const n=big?2:1;for(let i=0;i<n;i++){const d=document.createElement('div'),sz=(18+Math.random()*26)*k;stDN++;d.className='dust';d.style.cssText=`left:${x+Math.random()*14}px;top:${y-sz/2+Math.random()*8}px;width:${sz}px;height:${sz}px;--d:${(.8+Math.random()*.7).toFixed(2)}s;--dx:${(40+Math.random()*90)*k}px;--dy:${(-15-Math.random()*45)*k}px`;d.onanimationend=()=>{stDN--;d.remove()};L.appendChild(d)}
 if(Math.random()<.5)for(let i=0,k=1+Math.random()*2|0;i<k;i++){const b=document.createElement('div'),s=(2+Math.random()*3)*Math.sqrt(k);b.className='dbit';b.style.cssText=`left:${x}px;top:${y}px;width:${s}px;height:${s}px;--dx:${(25+Math.random()*110)*k}px;--h:${(14+Math.random()*46)*k}px`;b.onanimationend=()=>b.remove();L.appendChild(b)}}
function stGeom(y){const vm=Math.min(innerWidth,innerHeight),h=vm*(.19+y*.0018),w=h*stAsp;return{h,w,top:y/100*innerHeight-h/2,S:innerWidth+20,E:w+20}}
let stLive=0;
function stRun(L,y,dur,glt){const g=stGeom(y),el=document.createElement('div'),inn=document.createElement('div'),fl=MUS_FLIP?'transform:scaleX(-1);':'';
 el.className='mus'+(glt?' glt':'');el.style.cssText=`top:${g.top}px;height:${g.h}px;z-index:${Math.round(y)}`;inn.className='g';inn.style.animationDuration=(.26+Math.random()*.12).toFixed(2)+'s';inn.style.animationDelay='-'+(Math.random()*.3).toFixed(2)+'s';
 if(stLive<12)[[1.5,.3]].forEach(([k,o])=>inn.appendChild(teImg(stSrc,'🐎',`position:absolute;top:0;height:100%;width:auto;left:${(MUS_FLIP?-1:1)*k*g.w*.14}px;opacity:${o};${fl}`)));
 inn.appendChild(teImg(stSrc,'🐎',`position:relative;height:100%;width:auto;${fl}`));el.appendChild(inn);L.appendChild(el);
 const a=el.animate([{transform:`translateX(${g.S}px)`},{transform:`translateX(${-g.E}px)`}],{duration:dur,easing:'linear',fill:'forwards'});stLive++;a.onfinish=()=>{stLive--;el.remove()};
 const gy=g.top+g.h*.92;for(let i=0,n=2+(Math.random()*2|0);i<n;i++){const f=.06+Math.random()*.88;tt(()=>{const left=g.S-(g.S+g.E)*f;stDust(L,left+g.w*(MUS_FLIP?.15:.85),gy,glt||Math.random()<.4,g.h/140)},dur*f)}}
function stampede(m){if(teBusy)return;teBusy=true;coinPos={};stDN=0;stLive=0;const L=$('stlayer'),DUR=25000;L.innerHTML='';L.style.display='block';
 const pr=new Image();pr.onload=()=>{if(pr.naturalHeight)stAsp=pr.naturalWidth/pr.naturalHeight};pr.src='mustangconnectchain.png';
 if(!stBlob){stBlob=true;fetch('mustangconnectchain.png').then(r=>r.ok?r.blob():null).then(b=>{if(b)stSrc=URL.createObjectURL(b)}).catch(()=>{})}
 try{stAud=new Audio('mustangstampede.mp3');stAud.loop=true;stAud.volume=.85;const p=stAud.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}
 const lab=document.createElement('div');lab.className='stlab';lab.innerHTML=`<div class="t1">🐎 MUSTANG STAMPEDE</div><div class="t2">spawned by ${esc(m.by||'someone')}</div>`;L.appendChild(lab);
 const hz=document.createElement('div');hz.className='sthaze';L.appendChild(hz);
 for(let t=0;t<DUR-3200;t+=300+Math.random()*130)tt(()=>{if(stLive<16)stRun(L,18+Math.random()*74,2700+Math.random()*1500)},t);
 m.coins.forEach(c=>{const when=m.startIn+c.t,g=stGeom(c.y),X=c.x/100*innerWidth,dur=3000,left=X-g.w/2,tau=dur*(g.S-left)/(g.S+g.E);
  tt(()=>stRun(L,c.y,dur,c.inv),Math.max(0,when-tau));tt(()=>{spawnCoin(m.id,c);stDust(L,X,c.y/100*innerHeight+g.h*.4,true,g.h/140)},when)});
 for(let i=1;i<=6;i++)tt(()=>{if(stAud)stAud.volume=.85*(1-i/6)},DUR-1200+i*200);
 tt(()=>{stStop();L.style.display='none';L.innerHTML='';teBusy=false},DUR+200)}

function selfDestruct(){if(sdBusy)return;sdBusy=true;closeMenu();banner('⛔ Why would you even attempt that','red',3000);
 const R=document.documentElement,sd=$('sd'),fb=$('fb');
 setTimeout(()=>R.classList.add('redalert'),1200);
 setTimeout(()=>{sd.style.display='flex';let n=5;const tick=()=>{sd.innerHTML=`<div>☠️ SELF DESTRUCT IN</div><div style="font-size:2.4em">${n}</div>`;if(n>1){n--;setTimeout(tick,1000)}else setTimeout(boom,1000)};tick()},3200);
 function boom(){sd.style.display='none';R.classList.remove('redalert');fb.style.cssText='display:block;background:#fff;opacity:1;transition:none';
  setTimeout(()=>{fb.style.transition='background 1s';fb.style.background='#000'},500);
  setTimeout(()=>{fb.style.transition='opacity 1.4s';fb.style.opacity='0'},1700);
  setTimeout(()=>{fb.style.display='none';sdBusy=false},3200)}}
const setLive=(n,on)=>{send({t:'setliveev',to:n,on,limit:$('lvl')?+$('lvl').value:3});closeMenu()};
function openLive(){liveOpen=true;showReqs=false;showRpt=false;send({t:'liveev'});renderLive()}
function renderLive(){const mm=$('menu'),L=liveData,no=L.left<=0;mm.style.display='block';
 mm.innerHTML=`<div style="text-align:right"><button class="no" onclick="closeMenu()">✕</button></div><h3 style="margin:0 0 10px">🎬 Mod Live Event</h3><p style="font-size:22px">Events left today: <b>${L.left}</b> of <b>${L.limit}</b></p><button class="go" ${no?'disabled':''} style="font-size:20px;width:100%" onclick="send({t:'spawnevent'});closeMenu()">💥 Spawn Token Explosion</button><button class="go" ${no?'disabled':''} style="font-size:20px;width:100%;margin-top:8px;background:#6d28d9" onclick="send({t:'spawnevent',kind:'blackhole'});closeMenu()">🕳️ Spawn Black Hole</button><button class="go" ${no?'disabled':''} style="font-size:20px;width:100%;margin-top:8px;background:#92400e" onclick="send({t:'spawnevent',kind:'stampede'});closeMenu()">🐎 Spawn Mustang Stampede</button><button class="go" ${no?'disabled':''} style="font-size:18px;width:100%;margin-top:8px;background:#a16207" onclick="send({t:'spawnevent',kind:'turkey'});closeMenu()">🦃 Ask to spawn Turkey Event (owner must approve)</button><button class="go" ${no?'disabled':''} style="font-size:20px;width:100%;margin-top:8px;background:linear-gradient(90deg,#db2777,#7c3aed,#0891b2)" onclick="send({t:'spawnevent',kind:'disco'});closeMenu()">🪩 Spawn Disco Party</button><p><small>${no?'You have used all your events today.':'Everyone online will see it, and your name is shown.'} Your count resets every day at midnight (Eastern time).</small></p>`}
function bhFallback(img){const f=document.createElement('div');f.className='bhfb';img.replaceWith(f)}
function bhSnapshot(W,cx,cy){const out=[],skip='#bhlayer,#bhdim,#bhblock,#coins,#telayer,#tebar,#sd,#fb,#scare,#ov';
 const shown=el=>{const r=el.getBoundingClientRect();if(r.width<2||r.height<2||r.right<0||r.bottom<0||r.left>innerWidth||r.top>innerHeight)return false;const cs=getComputedStyle(el);return cs.visibility!='hidden'&&cs.display!='none'&&parseFloat(cs.opacity)>0.05};
 const add=(el,r)=>{if(out.length>=700)return;const dx=cx-(r.left+r.width/2),dy=cy-(r.top+r.height/2),d=Math.hypot(dx,dy)||1,sg=Math.random()<.5?-1:1,cu=d*(.2+Math.random()*.25)*sg;
  el.classList.add('bhw');el.style.setProperty('--dx',dx+'px');el.style.setProperty('--dy',dy+'px');el.style.setProperty('--px',(-dy/d*cu)+'px');el.style.setProperty('--py',(dx/d*cu)+'px');el.style.setProperty('--r',(sg*(200+Math.random()*500))+'deg');W.appendChild(el);out.push({el,d})};
 document.querySelectorAll('header,.panel,button,.chip,.row,.tag,.bdg,#req,#chat,#menu,#pollbox,input,select,textarea').forEach(el=>{if(el.closest(skip)||!shown(el))return;const cs=getComputedStyle(el);
  if((cs.backgroundColor==='rgba(0, 0, 0, 0)'||cs.backgroundColor==='transparent')&&(cs.backgroundImage==='none'||!cs.backgroundImage))return;if(cs.backgroundClip==='text'||cs.webkitBackgroundClip==='text')return;
  const r=el.getBoundingClientRect(),b=document.createElement('div');b.style.cssText=`left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;background-color:${cs.backgroundColor};background-image:${cs.backgroundImage};border-radius:${cs.borderRadius};box-shadow:${cs.boxShadow}`;add(b,r)});
 const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
 while(n=tw.nextNode()){const p=n.parentElement;if(!p||/^(SCRIPT|STYLE|OPTION|TEXTAREA|TITLE)$/.test(p.tagName)||p.closest(skip)||!shown(p))continue;const cs=getComputedStyle(p),re=/\S+/g;let m;
  while(m=re.exec(n.nodeValue)){const rg=document.createRange();rg.setStart(n,m.index);rg.setEnd(n,m.index+m[0].length);const r=rg.getBoundingClientRect();if(!r||r.width<2||r.height<2||r.right<0||r.bottom<0||r.left>innerWidth||r.top>innerHeight)continue;
   const w=document.createElement('div');w.textContent=m[0];const col=(cs.color==='rgba(0, 0, 0, 0)'||cs.color==='transparent')?'#fff':cs.color;
   w.style.cssText=`left:${r.left}px;top:${r.top}px;font-size:${cs.fontSize};font-weight:${cs.fontWeight};font-family:${cs.fontFamily};color:${col};line-height:${r.height}px;letter-spacing:${cs.letterSpacing};text-transform:${cs.textTransform}`;add(w,r)}}
 const maxD=Math.max(1,...out.map(o=>o.d));out.forEach(o=>{o.delay=Math.round(o.d/maxD*1500+Math.random()*350);o.delay2=Math.round((1-o.d/maxD)*500+Math.random()*700)});return out}
function blackHole(m){if(teBusy)return;teBusy=true;coinPos={};const R=document.documentElement,L=$('bhlayer'),G=$('bhg'),W=$('bhwords'),lab=$('bhlabel'),dim=$('bhdim'),blk=$('bhblock'),S='translate(-50%,-50%) scale(';
 W.innerHTML='';L.style.display='block';dim.style.transition='none';dim.style.opacity='0';dim.style.display='block';blk.style.display='block';lab.style.opacity='0';
 lab.innerHTML=`<div class="t1">🕳️ BLACK HOLE</div><div class="t2">spawned by ${esc(m.by||'someone')}</div>`;
 const clones=bhSnapshot(W,innerWidth/2,innerHeight/2);R.classList.add('bh-hide');
 G.style.transition='none';G.style.opacity='0';G.style.transform=S+'.2)';void G.offsetWidth;
 tt(()=>{dim.style.transition='opacity 1.5s';dim.style.opacity='1';G.style.transition='transform 1.2s cubic-bezier(.2,.8,.3,1),opacity 1s';G.style.opacity='1';G.style.transform=S+'1)';lab.style.opacity='1'},60);
 tt(()=>{clones.forEach(c=>{c.el.style.animation=`suck 2.3s cubic-bezier(.5,0,.85,.5) ${c.delay}ms both`});G.style.transition='transform 4s ease-in';G.style.transform=S+'1.55)'},1100);
 tt(()=>{clones.forEach(c=>{c.el.style.animation=`spew 1.7s cubic-bezier(.2,.9,.3,1.05) ${c.delay2}ms both`});G.style.transition='transform 2.5s ease-out';G.style.transform=S+'1.15)';dim.style.transition='opacity 3s';dim.style.opacity='0'},m.startIn);
 m.coins.forEach(c=>tt(()=>spawnCoin(m.id,c,true),m.startIn+c.t));
 tt(()=>{R.classList.remove('bh-hide');blk.style.display='none';W.style.transition='opacity .4s';W.style.opacity='0';G.style.transition='opacity 5s ease-in,transform 5s ease-in';G.style.opacity='0';G.style.transform=S+'.9)'},m.startIn+3100);
 tt(()=>{W.innerHTML='';W.style.opacity='1';W.style.transition='none';dim.style.display='none'},m.startIn+3600);
 tt(()=>{lab.style.opacity='0'},m.startIn+7000);
 tt(()=>{L.style.display='none';teBusy=false},m.startIn+3500+7500+800)}
/* ===== Hanukkah event ===== */
let hk=null,hkFor='',hkSpin=false,hkRot=0,hkLast='',hkFace='';
const HKO=['first','second','third','fourth','fifth','sixth','seventh','eighth'];
const HKP=[{k:'xp',t:'2,000 XP',c:'#1d4ed8'},{k:'color',t:'Hanukkah Color',s:'3% chance',c:'#facc15'},{k:'tok',t:'Token Explosion',c:'#3b82f6'},{k:'scare',t:'Jumpscare',c:'#1e3a8a'},{k:'hole',t:'Black Hole',c:'#2563eb'},{k:'life',t:'Extra Life',c:'#60a5fa'}];
const HKT={xp:'2,000 XP! 🎉',color:'the Hanukkah limited color! 🕎 Pick it in your colors.',tok:'a free Token Explosion! 🪙',scare:'a free Jumpscare! 👻',hole:'a free Black Hole! 🕳️',life:'an extra life! ❤️ Use it during a game.'};
const hkCandles=n=>{let h='',k=0;for(let i=0;i<9;i++){if(i==4)h+=`<i class="sh${n>0?' on':''}"></i>`;else{h+=`<i class="${k<n?'on':''}"></i>`;k++}}return h};
function hkBtn(){const w=$('hkw');if(!w||!hk)return;if(hk.state=='over'){w.style.display='none';return}w.style.display='';const pr=hk.state=='prizes';
 $('hkban').style.display=pr?'none':'';if(!pr)$('hkban').textContent=hk.left+' DAY'+(hk.left==1?'':'S')+' TILL GONE';
 $('hkcd').innerHTML=hkCandles(pr?8:hk.day);$('hkbt').textContent=pr?'HANUKKAH PRIZES':'HANUKKAH EVENT';
 $('hksm').textContent=pr?'The event is over — use your leftover prizes':'Get the '+HKO[Math.max(0,hk.day-1)]+' day of Hanukkah Reward'}
function hkOpen(){if(!you)return toast('Log in or pick a username first','warn');if(!hk)return;const mm=$('menu');mm.style.display='block';hkRender(true);send({t:'hkget'})}
function hkDraw(cv,again){if(!again&&document.fonts&&document.fonts.load)document.fonts.load("15px 'Fredoka One'").then(()=>{if(cv.isConnected)hkDraw(cv,1)}).catch(()=>{});const g=cv.getContext('2d');g.clearRect(0,0,300,300);
 for(let i=0;i<6;i++){const a0=(-90+i*60)*Math.PI/180,a1=a0+Math.PI/3,P=HKP[i];g.beginPath();g.moveTo(150,150);g.arc(150,150,146,a0,a1);g.closePath();g.fillStyle=P.c;g.fill();g.strokeStyle='#fff';g.lineWidth=3;g.stroke();
  g.save();g.translate(150,150);g.rotate(a0+Math.PI/6);g.fillStyle=P.k=='color'?'#1e3a8a':'#fff';g.textAlign='right';g.textBaseline='middle';
  if(P.s){g.font="15px 'Fredoka One',sans-serif";g.fillText(P.t,136,-8);g.font="13px 'Fredoka One',sans-serif";g.fillText(P.s,136,9)}else{g.font="15px 'Fredoka One',sans-serif";g.fillText(P.t,136,0)}g.restore()}
 g.beginPath();g.arc(150,150,22,0,7);g.fillStyle='#fff';g.fill();g.lineWidth=4;g.strokeStyle='#1d4ed8';g.stroke();g.font='22px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#1d4ed8';g.fillText('🕎',150,152)}
function hkRender(force){const mm=$('menu');if(!hk||hkSpin||mm.style.display=='none'||(!force&&!$('hkm')))return;
 const pr=hk.state=='prizes',soon=hk.state=='soon',inv=hk.inv||{},n=hk.day||0;
 const names={tok:['🪙','Token Explosion'],hole:['🕳️','Black Hole'],scare:['👻','Jumpscare'],life:['❤️','Extra Life']};
 const items=['tok','hole','scare','life'].filter(k=>inv[k]>0).map(k=>`<div class="hkit"><span>${names[k][0]} <b>${names[k][1]}</b> ×${inv[k]}</span>${k=='life'?'<small>use it inside a game</small>':`<button class="go" onclick="hkUse('${k}')">Use</button>`}</div>`).join('');
 let spinBox='';
 if(pr)spinBox='<p style="font-size:19px">🕎 The Hanukkah event has ended. You can still use the prizes you won.</p>';
 else{
  spinBox=`<div class="hkwh"><div class="hkptr"></div><canvas id="hkcv" width="300" height="300"></canvas></div>`;
  if(!hk.acct)spinBox+='<p style="font-size:19px">Log in with an account to spin the wheel.</p>';
  else if(soon)spinBox+='<p style="font-size:19px">🕯️ The event starts <b>tomorrow</b>! Come back then to spin the wheel.</p><button disabled>Starts tomorrow</button>';
  else if(hk.spun)spinBox+='<p style="font-size:19px;color:#1d4ed8"><b>Wheel spins are up for today.</b><br>Wait till tomorrow for the next one!</p>';
  else spinBox+=`<button class="go" id="hkgo" onclick="hkGo()" style="font-size:24px;background:#1d4ed8">🎡 SPIN THE WHEEL</button>${hk.owner?'<br><small>(owner preview — unlimited spins)</small>':''}`}
 mm.innerHTML=`<div style="text-align:right"><button class="no" onclick="closeMenu()">✕</button></div><div id="hkm" style="text-align:center"><h3 style="margin:0">🕎 Hanukkah Event</h3>`+(pr?'':`<div class="hkc big">${hkCandles(n)}</div><div style="font-size:18px;color:#1d4ed8"><b>${soon?'Starts tomorrow':'Day '+n+' of '+hk.days}</b> · ${hk.left} day${hk.left==1?'':'s'} till gone</div><p style="font-size:21px;margin:10px 0 0"><b>Get the ${HKO[Math.max(0,n-1)]} day of Hanukkah Reward</b></p>`)+
  spinBox+(hkLast&&!pr?`<div style="background:#dbeafe;border-radius:12px;padding:10px;margin:12px 0;font-size:20px">🎉 You won ${hkLast}</div>`:'')+
  `<div id="hksc" style="display:none;margin:10px 0"><input id="hksn" list="hksl" placeholder="player username" autocomplete="off" style="width:60%;border:2px solid var(--t1)"><datalist id="hksl">${(lastList||[]).filter(x=>!x.owner&&you&&x.name!=you.name).map(x=>`<option value="${esc(x.name)}">`).join('')}</datalist> <br><small>Upload the image to scare them with:</small><br><input type="file" id="hksf" accept="image/*" onchange="hkLoadScare(this)"><span id="hkst">${hkScareData?' ✅ image ready':''}</span><br><button class="go" onclick="hkScareGo()">Send 👻</button></div>`+
  `<hr><b>🎁 Your prizes</b><div style="margin-top:6px">${items||'<small>Nothing yet — spin the wheel!</small>'}</div>`+
  (pr?'':'<hr><small>Prizes on the wheel: 2,000 XP · Hanukkah Color (3%) · free Token Explosion · free Jumpscare · free Black Hole · 1 extra life. One spin a day for 8 days.</small>')+`</div>`;
 const cv=$('hkcv');if(cv){hkDraw(cv);cv.style.transform='rotate('+hkRot+'deg)'}}
function hkGo(){if(hkSpin)return;const b=$('hkgo');if(b)b.disabled=true;hkLast='';send({t:'hkspin'});setTimeout(()=>{if(!hkSpin&&$('hkgo'))$('hkgo').disabled=false},2500)}
function hkAnim(idx,prize){const cv=$('hkcv');if(!cv){hkLast=HKT[prize];hkRender();return}hkSpin=true;const b=$('hkgo');if(b)b.disabled=true;
 hkRot=Math.ceil(hkRot/360)*360+360*6-(idx*60+30)+(Math.random()-.5)*36;cv.style.transition='transform 5s cubic-bezier(.12,.6,.1,1)';cv.style.transform='rotate('+hkRot+'deg)';
 setTimeout(()=>{hkSpin=false;hkLast=HKT[prize];hkRender();hkBtn();hkLifeUi()},5300)}
function hkUse(k){if(k=='scare'){const e=$('hksc');if(e){e.style.display=e.style.display=='none'?'':'none';const i=$('hksn');if(i)i.focus()}return}send({t:'hkuse',k});if(k=='tok'||k=='hole')closeMenu()}
let hkScareData='';try{hkScareData=localStorage.hkScareImg||''}catch(e){}
function hkLoadScare(inp){const f=inp.files[0];if(!f)return;const img=new Image(),url=URL.createObjectURL(f);img.onload=()=>{const k=Math.min(1,600/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.max(1,img.width*k);c.height=Math.max(1,img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);hkScareData=c.toDataURL('image/jpeg',.8);try{localStorage.hkScareImg=hkScareData}catch(e){}URL.revokeObjectURL(url);const t=$('hkst');if(t)t.textContent=' ✅ image ready'};img.onerror=()=>toast('That file is not an image','bad');img.src=url}
function hkScareGo(){const n=($('hksn')||{}).value;if(!n||!n.trim())return toast('Type a player username','warn');if(!hkScareData)return toast('Upload an image first','warn');send({t:'hkuse',k:'scare',to:n.trim(),img:hkScareData})}
function hkFaceImg(){if(hkFace)return hkFace;const c=document.createElement('canvas');c.width=c.height=500;const g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,500,500);
 g.fillStyle='#e5e7eb';g.beginPath();g.ellipse(250,262,150,205,0,0,7);g.fill();g.fillStyle='#000';
 g.beginPath();g.ellipse(195,225,40,66,-.1,0,7);g.fill();g.beginPath();g.ellipse(305,225,40,66,.1,0,7);g.fill();
 g.fillStyle='#ef4444';g.beginPath();g.arc(195,238,13,0,7);g.fill();g.beginPath();g.arc(305,238,13,0,7);g.fill();
 g.fillStyle='#000';g.beginPath();g.moveTo(170,350);for(let i=0;i<=8;i++)g.lineTo(170+i*20,i%2?350:390);g.lineTo(330,420);for(let i=8;i>=0;i--)g.lineTo(170+i*20,i%2?420:380);g.closePath();g.fill();
 return hkFace=c.toDataURL('image/png')}
function hkLifeUi(){const n=hk&&hk.inv?hk.inv.life|0:0,a=$('hklf'),b=$('hklf2');if(!a||!b)return;
 const inB=!!live&&$('arena').style.display!='none',mem=partyOn&&pst&&pst.state=='playing'&&you?(pst.members.find(x=>x.name==you.name)||{}):null,inP=!!(mem&&mem.name&&!mem.out&&!mem.spec&&!mem.left);
 const h=n>0?`<button onclick="send({t:'hkuse',k:'life'})" style="background:#ef4444;margin:6px">❤️ Use Extra Life (${n})</button>`:'';
 const ha=n>0&&inB&&!(you&&you.owner)?h:'',hb=n>0&&inP?h:'';if(a.innerHTML!==ha)a.innerHTML=ha;if(b.innerHTML!==hb)b.innerHTML=hb}
setInterval(hkLifeUi,1000);setInterval(()=>{if(you)send({t:'hkget'})},300000);
function closeMenu(){clanShown=null;$('menu').style.display='none';showReqs=false;showRpt=false;liveOpen=false;roomsPending=false}
const RC={player:'Player behavior',name:'Inappropriate name or display name',chat:'Chatroom message',bug:'Bug or problem',other:'Something else'};
const reportBlock=n=>`<hr><button class="no" onclick="openReport({target:'${esc(n)}',cat:'player'})">🚩 Report player</button>`;
function reportMsg(i){const m=curRoom&&curRoom.msgs[i];if(m)openReport({target:m.u,cat:'chat',ctx:{room:curRoom.name,msg:m.text}})}
function openReport(pre){if(!you)return toast('Log in or pick a username first','warn');pre=pre||{};rptCtx=pre.ctx||null;showReqs=false;showRpt=false;const mm=$('menu');mm.style.display='block';
 mm.innerHTML=`<div style="text-align:right"><button class="no" onclick="closeMenu()">✕</button></div><h3 style="margin:0 0 10px">🚩 Report a problem</h3><b>What is it about?</b><br><select id="rc" style="width:100%;margin:6px 0;border:2px solid var(--t1)">${Object.entries(RC).map(([k,v])=>`<option value="${k}"${k==(pre.cat||'player')?' selected':''}>${v}</option>`).join('')}</select><br><b>Player's username</b> <small>(if it's about someone)</small><br><input id="rt" maxlength="20" value="${esc(pre.target||'')}" placeholder="username" style="width:100%;border:2px solid var(--t1);margin:6px 0">${rptCtx?`<p style="background:#fef2f2;border-radius:10px;padding:8px"><small>About this message${rptCtx.room?' in <b>'+esc(rptCtx.room)+'</b>':''}:</small><br>${esc(rptCtx.msg)}</p>`:''}<b>What happened?</b><br><textarea id="rx" maxlength="500" rows="4" placeholder="Tell us what's wrong (10+ characters)" style="width:100%;font-size:18px;border:2px solid var(--t1);border-radius:12px;padding:10px"></textarea><br><button class="go" onclick="sendReport()">Send report</button>`;$('rx').focus()}
function sendReport(){send({t:'report',cat:$('rc').value,target:$('rt').value,text:$('rx').value,ctx:rptCtx});rptCtx=null;closeMenu()}
const rptUpdate=()=>{const n=reportsData.filter(r=>r.status=='open').length;$('rptn').innerHTML=n?`<span class="bdg">${n}</span>`:''};
function openReports(){showRpt=true;send({t:'reports'});renderReports()}
function renderReports(){showReqs=false;const mm=$('menu');mm.style.display='block';const bx='border:2px solid #fecaca;border-radius:12px;padding:10px;margin:8px 0';
 const L=[...reportsData].sort((a,b)=>(a.status=='open'?0:1)-(b.status=='open'?0:1)||b.at-a.at);
 mm.innerHTML=`<div style="text-align:right"><button class="no" onclick="closeMenu()">✕</button></div><h3 style="margin:0 0 10px">🚩 Reports</h3>`+(L.length?L.map(r=>`<div style="${bx}${r.status=='open'?'':';opacity:.55'}"><small>${RC[r.cat]||'Other'} · ${ago(r.at)}${r.status=='open'?'':' · resolved'}</small><br>${r.target?`About <b>${esc(r.tdn||r.target)}</b> <small>@${esc(r.target)}</small><br>`:''}<small>Reported by ${esc(r.byDn)} (@${esc(r.by)})</small><p style="margin:6px 0">${esc(r.text)}</p>${r.ctx?`<p style="background:#fef2f2;border-radius:8px;padding:6px;margin:4px 0"><small>${r.ctx.room?'In '+esc(r.ctx.room)+': ':''}</small>${esc(r.ctx.msg)}</p>`:''}${r.status=='open'?`<button class="go" onclick="send({t:'reportdone',id:${r.id}})">✅ Resolve</button>${r.target?` <button onclick="openMenu('${esc(r.target)}')">Open player menu</button>`:''}`:''}</div>`).join(''):'No reports. 🎉')}
function openModTag(){if(!you||!you.mod||!you.tag)return;tagTo='__modme';tagSel=[you.tc1||'#dddddd',you.tc2||'#aaaaaa'];const m=$('menu');m.style.display='block';m.innerHTML=`<div style="text-align:right"><button class="no" onclick="closeMenu()">✕</button></div><h3 style="margin:0 0 10px">🏷️ My tag color</h3><p>Color 1:<br>${swRow(0)}</p><p>Color 2:<br>${swRow(1)}</p><p>Preview: <span id="pv" class="tag" style="font-size:18px"></span></p><button class="go" onclick="saveTag()">Save color</button>`;prev()}
function saveTag(rm){if(tagTo=='__modme'){send({t:'mytagcolor',c1:tagSel[0],c2:tagSel[1]});closeMenu();return}if(tagTo=='__me')send({t:'ownertag',c1:tagSel[0],c2:tagSel[1]});else send({t:'settag',to:tagTo,text:rm?'':$('tg').value,c1:tagSel[0],c2:tagSel[1]});toast(rm?'Tag removed':'Tag saved','ok');closeMenu()}
function openNameEdit(){const m=$('menu');m.style.display='block';
 m.innerHTML=`<div style="text-align:right"><button class="no" onclick="closeMenu()">✕</button></div><h3 style="margin:0 0 10px">Edit display name</h3><p>Your username <b>${esc(you.name)}</b> stays the same. This only changes the name other people see.</p><input id="dnm" maxlength="20" value="${esc(you.dn||you.name)}" style="width:100%" onkeydown="if(event.key=='Enter')saveName()"><p><button class="go" onclick="saveName()">Save</button> <button onclick="saveName(true)">Reset to username</button></p>${you.account&&!you.owner?`<hr><b>Change password</b><br><input id="pw0" type="password" placeholder="current password" style="width:100%;border:2px solid var(--t1);margin:4px 0"><input id="pw1" type="password" placeholder="new password (6+ characters)" style="width:100%;border:2px solid var(--t1);margin:4px 0"><button onclick="changePw()">Change password</button>`:''}`;$('dnm').focus()}
function changePw(){send({t:'setpw',old:$('pw0').value,np:$('pw1').value});closeMenu()}
function resetPw(n){if(!confirm('Reset the password for '+n+'? Only do this if you are sure they own the account. They will be logged out.'))return;send({t:'resetpw',to:n})}
function saveName(r){send({t:'setdisplay',text:r?'':$('dnm').value});closeMenu()}
document.onclick=e=>{const m=$('menu');if(m.style.display=='block'){if(!m.contains(e.target)&&!e.target.closest('#env,#mrbtn,#idbtn,#inb'))closeMenu();return}
 const n=e.target.dataset&&e.target.dataset.n;if(!n||!you)return;if(n==you.name)return openNameEdit();if(you.owner||you.mod)openMenu(n);else openUserMenu(n)};
$('menu').addEventListener('click',e=>e.stopPropagation());
</script></body></html>
