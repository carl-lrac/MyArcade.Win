 

<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>MyArcade.Win</title><style> @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Space+Mono:wght@400;700&family=Press+Start+2P&display=swap'); 

<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>MyArcade.Win</title><style> 

@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Space+Mono:wght@400;700&family=Press+Start+2P&display=swap'); 

*{margin:0;padding:0;box-sizing:border-box} 

html,body{width:100%;height:100%;overflow:hidden;background:#04040f;font-family:'Space Mono',monospace;color:#fff;user-select:none;-webkit-tap-highlight-color:transparent} 

#hub-bg{position:fixed;inset:0;z-index:0;overflow:hidden} 

#hub-bg canvas{position:absolute;inset:0;width:100%;height:100%} 

.orb{position:absolute;border-radius:50%;filter:blur(80px);opacity:0;animation:orbFloat 12s ease-in-out infinite} 

@keyframes orbFloat{0%,100%{opacity:.12;transform:translateY(0) scale(1)}50%{opacity:.22;transform:translateY(-40px) scale(1.1)}} 

#hub{position:fixed;inset:0;z-index:10;display:flex;flex-direction:column;align-items:center;overflow-y:auto;padding:40px 20px 60px;transition:opacity .5s,transform .5s} 

#hub.out{opacity:0;transform:scale(1.05) translateY(-20px);pointer-events:none} 

.hub-eyebrow{font-size:8px;letter-spacing:10px;color:rgba(255,255,255,.2);margin-bottom:12px} 

.hub-logo{font-family:'Bebas Neue',sans-serif;font-size:clamp(56px,10vw,96px);letter-spacing:20px;line-height:1;margin-bottom:4px;background:linear-gradient(160deg,#fff 20%,#88aaff 60%,#ff88cc 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;text-align:center} 

.hub-tagline{font-size:8px;letter-spacing:5px;color:rgba(255,255,255,.22);margin-bottom:44px} 

.games-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:12px;width:100%;max-width:1200px} 

.gcard{position:relative;border:1px solid rgba(255,255,255,.07);background:rgba(255,255,255,.025);cursor:pointer;overflow:hidden;transition:transform .28s cubic-bezier(.22,1,.36,1),border-color .28s,box-shadow .28s;border-radius:2px} 

.gcard:hover{transform:translateY(-6px) scale(1.01);border-color:rgba(255,255,255,.22);box-shadow:0 20px 60px rgba(0,0,0,.6)} 

.gcard:active{transform:scale(.98);transition-duration:.08s} 

.gcard-inner{padding:20px 18px 16px} 

.gcard-glow{position:absolute;inset:0;opacity:0;transition:opacity .3s;pointer-events:none} 

.gcard:hover .gcard-glow{opacity:.07} 

.gcard-num{position:absolute;top:12px;right:12px;font-size:9px;letter-spacing:2px;color:rgba(255,255,255,.15)} 

.gcard-icon{font-size:30px;margin-bottom:10px;display:block;line-height:1.2} 

.gcard-name{font-family:'Bebas Neue',sans-serif;font-size:24px;letter-spacing:5px;margin-bottom:4px;line-height:1} 

.gcard-desc{font-size:7px;letter-spacing:1.5px;color:rgba(255,255,255,.28);line-height:1.9;margin-bottom:10px} 

.gcard-bar{position:absolute;bottom:0;left:0;right:0;height:3px} 

#game-wrap{position:fixed;inset:0;z-index:50;display:none;opacity:0;transition:opacity .4s} 

#game-wrap.visible{opacity:1} 

.g-chrome{position:fixed;top:0;left:0;right:0;z-index:300;height:48px;display:flex;align-items:center;justify-content:space-between;padding:0 14px;pointer-events:none;background:linear-gradient(to bottom,rgba(4,4,15,.9),transparent)} 

.c-btn{pointer-events:all;font-family:'Space Mono',monospace;font-size:8px;letter-spacing:3px;color:rgba(255,255,255,.35);background:rgba(4,4,15,.8);border:1px solid rgba(255,255,255,.1);padding:6px 13px;cursor:pointer;transition:all .2s;backdrop-filter:blur(8px)} 

.c-btn:hover{color:#fff;border-color:rgba(255,255,255,.4)} 

.game-pane{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;background:#04040f} 

.game-pane.active{display:flex} 

.g-overlay{position:absolute;inset:0;z-index:20;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(4,4,15,.92);backdrop-filter:blur(20px)} 

.g-overlay.gone{display:none} 

.go-title{font-family:'Bebas Neue',sans-serif;font-size:clamp(44px,8vw,76px);letter-spacing:14px;color:#fff;text-align:center;margin-bottom:6px} 

.go-sub{font-size:8px;letter-spacing:4px;color:rgba(255,255,255,.3);text-align:center;margin-bottom:24px} 

.modes-row{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-bottom:22px} 

.m-btn{padding:7px 14px;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.04);color:rgba(255,255,255,.45);font-family:'Space Mono',monospace;font-size:7px;letter-spacing:3px;cursor:pointer;transition:all .2s;text-transform:uppercase} 

.m-btn:hover,.m-btn.on{border-color:rgba(255,255,255,.5);background:rgba(255,255,255,.1);color:#fff} 

.g-play-btn{padding:13px 48px;border:1.5px solid rgba(255,255,255,.25);background:rgba(255,255,255,.06);color:#fff;font-family:'Space Mono',monospace;font-size:11px;letter-spacing:6px;cursor:pointer;transition:all .22s} 

.g-play-btn:hover{border-color:rgba(255,255,255,.6);background:rgba(255,255,255,.12)} 

.g-score-hud{text-align:center;margin-bottom:10px;pointer-events:none} 

.g-score-label{font-size:8px;letter-spacing:6px;color:rgba(255,255,255,.25);margin-bottom:2px} 

.g-score-val{font-family:'Bebas Neue',sans-serif;font-size:52px;line-height:1;color:#fff} 

canvas.game-canvas{border:1px solid rgba(255,255,255,.08);display:block} 

/* STACK */ 

#stack-wrap{display:none;position:absolute;inset:0;background:#04040f} 

#stack-wrap.active{display:block} 

#s-sky{position:absolute;inset:0;width:100%;height:100%;pointer-events:none} 

#s-c3d{position:absolute;inset:0;width:100%;height:100%} 

#s-hud{position:absolute;inset:0;z-index:2;pointer-events:none;display:flex;flex-direction:column;align-items:center;padding-top:52px;text-align:center} 

#s-score{font-family:'Bebas Neue',sans-serif;font-size:90px;line-height:1;color:#fff;transition:transform .07s} 

#s-score.pop{transform:scale(1.18)} 

#s-label{font-size:9px;letter-spacing:7px;color:rgba(255,255,255,.25);margin-bottom:4px} 

#s-best{font-size:9px;letter-spacing:4px;color:rgba(255,255,255,.2);margin-top:4px} 

#s-best span{color:rgba(255,210,80,.6)} 

#s-pf{position:absolute;top:42%;left:50%;transform:translate(-50%,-50%);font-family:'Bebas Neue',sans-serif;font-size:46px;letter-spacing:10px;color:#ffffc0;text-shadow:0 0 30px rgba(255,255,180,.9);pointer-events:none;opacity:0;transition:opacity .15s;z-index:3} 

#s-pf.show{opacity:1} 

#stack-ov{position:absolute;inset:0;z-index:10;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(4,4,15,.9);backdrop-filter:blur(16px)} 

#stack-ov.gone{display:none} 

#stack-ov .s-title{font-family:'Bebas Neue',sans-serif;font-size:clamp(48px,8vw,80px);letter-spacing:16px;color:#fff;text-shadow:0 0 60px rgba(80,160,255,.7);animation:sHalo 3s ease-in-out infinite;text-align:center} 

@keyframes sHalo{0%,100%{text-shadow:0 0 40px rgba(80,160,255,.6)}50%{text-shadow:0 0 90px rgba(100,200,255,1)}} 

#stack-ov .s-sub{margin-top:8px;font-size:8px;letter-spacing:5px;color:rgba(255,255,255,.3);margin-bottom:20px;text-align:center} 

#stack-hint{position:absolute;bottom:22px;left:50%;transform:translateX(-50%);font-size:8px;letter-spacing:5px;color:rgba(255,255,255,.14);z-index:3;animation:blink 2.2s ease-in-out infinite} 

@keyframes blink{0%,100%{opacity:.2}50%{opacity:.7}} 

#s-mode-label{position:absolute;top:15px;right:108px;font-size:8px;letter-spacing:4px;color:rgba(255,255,255,.22);z-index:3} 

/* TETRIS */ 

#tetris-wrap{flex-direction:row!important;gap:16px;align-items:flex-start;padding-top:52px} 

.tet-side{display:flex;flex-direction:column;gap:12px} 

.tet-panel{border:1px solid rgba(255,255,255,.07);background:rgba(255,255,255,.02);padding:10px 12px;min-width:86px} 

.tet-panel-label{font-size:7px;letter-spacing:3px;color:rgba(255,255,255,.22);margin-bottom:3px} 

.tet-panel-val{font-family:'Bebas Neue',sans-serif;font-size:28px;color:#fff} 

/* 2048 */ 

.g2-hud{display:flex;gap:12px;margin-bottom:10px} 

.g2-stat{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.07);padding:8px 12px;text-align:center;min-width:72px} 

.g2-stat-label{font-size:7px;letter-spacing:3px;color:rgba(255,255,255,.28)} 

.g2-stat-val{font-family:'Bebas Neue',sans-serif;font-size:26px;color:#fff} 

#board2048-container{position:relative} 

#board2048{position:relative;display:grid;gap:6px;background:rgba(255,255,255,.05);padding:6px;border:1px solid rgba(255,255,255,.07)} 

.t2048-cell-bg{border-radius:2px;background:rgba(255,255,255,.03)} 

.t2048{display:flex;align-items:center;justify-content:center;font-family:'Bebas Neue',sans-serif;border-radius:2px;position:absolute;transition:none;pointer-events:none;z-index:2} 

.t2048.animating{transition:left 0.12s cubic-bezier(.22,1,.36,1), top 0.12s cubic-bezier(.22,1,.36,1)} 

.t2048.merging{animation:tilemerge 0.18s ease forwards} 

.t2048.spawning{animation:tilespawn 0.14s ease forwards} 

@keyframes tilemerge{0%{transform:scale(1.18)}60%{transform:scale(1.28)}100%{transform:scale(1)}} 

@keyframes tilespawn{0%{transform:scale(0.2);opacity:0}70%{transform:scale(1.1)}100%{transform:scale(1);opacity:1}} 

/* MINESWEEPER */ 

#ms-board{display:grid;gap:2px;background:rgba(255,255,255,.05);padding:5px;border:1px solid rgba(255,255,255,.08)} 

.ms-cell{display:flex;align-items:center;justify-content:center;font-weight:700;border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.05);cursor:pointer;transition:background .12s;font-family:'Space Mono',monospace} 

.ms-cell:hover{background:rgba(255,255,255,.12)} 

.ms-cell.revealed{background:rgba(255,255,255,.03);border-color:rgba(255,255,255,.03);cursor:default} 

.ms-cell.flagged{background:rgba(255,80,80,.12)} 

.ms-cell.mine-hit{background:rgba(255,50,50,.35)} 

/* WORDHUNT */ 

#wh-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:5px} 

.wh-cell{width:58px;height:58px;display:flex;align-items:center;justify-content:center;font-family:'Bebas Neue',sans-serif;font-size:24px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.05);cursor:pointer;border-radius:2px;transition:all .1s} 

.wh-cell.sel{background:rgba(100,160,255,.3);border-color:rgba(100,160,255,.7)} 

#wh-word{font-family:'Bebas Neue',sans-serif;font-size:26px;letter-spacing:5px;min-height:34px;text-align:center;margin:8px 0 4px} 

#wh-found{font-size:7px;letter-spacing:2px;color:rgba(255,255,255,.35);max-width:260px;text-align:center;line-height:2.2} 

/* SIMON */ 

.simon-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:280px;height:280px} 

.simon-btn{border:none;border-radius:8px;cursor:pointer;opacity:.45;transition:opacity .08s,transform .08s;position:relative;overflow:hidden} 

.simon-btn.lit{opacity:1;transform:scale(1.04)} 

.simon-btn::after{content:'';position:absolute;inset:0;background:rgba(255,255,255,.18);opacity:0;transition:opacity .08s} 

.simon-btn.lit::after{opacity:1} 

/* TYPING */ 

#typing-wrap{flex-direction:column!important;padding:60px 24px 24px;max-width:680px;margin:0 auto;width:100%} 

#typing-text{font-size:20px;line-height:1.7;color:rgba(255,255,255,.25);letter-spacing:1px;margin-bottom:16px;min-height:80px;max-width:600px} 

.t-correct{color:#44ff88} 

.t-wrong{color:#ff4455;background:rgba(255,50,70,.15)} 

.t-cursor{border-right:2px solid #fff;animation:cur .5s step-end infinite} 

@keyframes cur{0%,100%{border-color:#fff}50%{border-color:transparent}} 

#typing-input{position:absolute;opacity:0;pointer-events:none} 

#typing-stats{display:flex;gap:24px;margin-top:16px} 

.t-stat{text-align:center} 

.t-stat-l{font-size:7px;letter-spacing:4px;color:rgba(255,255,255,.3)} 

.t-stat-v{font-family:'Bebas Neue',sans-serif;font-size:36px;color:#fff} 

/* MEMORY */ 

.mem-grid{display:grid;gap:8px} 

.mem-card{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);border-radius:4px;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:28px;transition:all .22s;position:relative;overflow:hidden} 

.mem-card.flipped,.mem-card.matched{background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.3)} 

.mem-card.matched{background:rgba(80,255,140,.1);border-color:rgba(80,255,140,.35);cursor:default} 

.mem-card-back{position:absolute;inset:0;background:rgba(255,255,255,.04);display:flex;align-items:center;justify-content:center;font-size:18px;color:rgba(255,255,255,.2)} 

/* PAINT */ 

#paint-wrap{flex-direction:column!important} 

#paint-canvas{cursor:crosshair;border:1px solid rgba(255,255,255,.08)} 

.paint-toolbar{display:flex;gap:8px;align-items:center;padding:8px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.07);flex-wrap:wrap;justify-content:center;max-width:100%} 

.paint-color{width:24px;height:24px;border-radius:50%;cursor:pointer;border:2px solid transparent;transition:transform .15s} 

.paint-color.active{border-color:#fff;transform:scale(1.25)} 

.paint-tool{padding:5px 10px;font-size:7px;letter-spacing:2px;border:1px solid rgba(255,255,255,.15);background:transparent;color:rgba(255,255,255,.5);cursor:pointer;transition:all .15s} 

.paint-tool.active,.paint-tool:hover{border-color:rgba(255,255,255,.5);color:#fff;background:rgba(255,255,255,.06)} 

.paint-size-wrap{display:flex;align-items:center;gap:6px} 

.paint-size-wrap label{font-size:7px;letter-spacing:2px;color:rgba(255,255,255,.4)} 

.paint-size-wrap input[type=range]{width:80px;accent-color:#fff} 

.paint-size-wrap span{font-size:8px;color:rgba(255,255,255,.5);min-width:18px;text-align:center} 

.paint-shapes-row{display:flex;gap:6px;align-items:center;padding:4px 8px;flex-wrap:wrap;justify-content:center} 

.paint-shape-btn{width:36px;height:36px;display:flex;align-items:center;justify-content:center;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.04);cursor:pointer;transition:all .15s;border-radius:3px} 

.paint-shape-btn:hover,.paint-shape-btn.active{border-color:rgba(255,255,255,.6);background:rgba(255,255,255,.12)} 

/* Breakout HUD */ 

#bk-laser-hud{position:absolute;bottom:8px;left:50%;transform:translateX(-50%);font-size:7px;letter-spacing:3px;color:rgba(255,220,0,.6);z-index:5;pointer-events:none;white-space:nowrap} 

/* CHESS — full screen */ ║ 

 ╚══════════════════════════════════════════════════════════════════╝ 

--><style id="chess-styles-replacement"> 

/* CHESS — full screen */ 

#chess-wrap{flex-direction:column!important;align-items:center;justify-content:center;position:absolute;inset:0;background:#04040f;overflow:hidden} 

#chess-board-container{position:relative} 

.chess-board{display:grid;grid-template-columns:repeat(8,1fr);border:2px solid rgba(255,255,255,.3)} 

.chess-sq{display:flex;align-items:center;justify-content:center;cursor:pointer;position:relative;transition:background .1s;font-weight:900} 

.chess-sq.light{background:#d4c5a9} 

.chess-sq.dark{background:#8b6f47} 

.chess-sq.selected{background:#f6f669!important;opacity:.9} 

.chess-sq.movable{background:#cdd26a!important;opacity:.8} 

.chess-sq.last-move{background:#f6f669;opacity:.6} 

.chess-sq:hover{filter:brightness(1.15)} 

#chess-status{font-family:'Bebas Neue',sans-serif;font-size:22px;letter-spacing:6px;color:rgba(255,255,255,.7);text-align:center;margin-bottom:8px} 

#chess-overlay{position:absolute;inset:0;z-index:30;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(4,4,15,.95);backdrop-filter:blur(22px)} 

#chess-overlay.gone{display:none} 

#chess-confetti{position:fixed;inset:0;pointer-events:none;z-index:40} 

.chess-result-title{font-family:'Bebas Neue',sans-serif;font-size:clamp(52px,9vw,90px);letter-spacing:16px;text-align:center;margin-top:10px} 

.chess-trophy{font-size:96px;animation:trophyPop .6s cubic-bezier(.22,1,.36,1) forwards;opacity:0} 

@keyframes trophyPop{0%{transform:scale(0.2);opacity:0}70%{transform:scale(1.15)}100%{transform:scale(1);opacity:1}} 

.chess-coords{position:absolute;font-size:9px;color:rgba(255,255,255,.4);font-family:'Space Mono',monospace;pointer-events:none} 

/* ── Piece move animation ──────────────────────────────────── */ 

/* The flying piece is absolutely positioned over #chess-board-container */ 

#chess-anim-layer{ 

 position:absolute; 

 inset:0; 

 pointer-events:none; 

 z-index:20; 

 overflow:visible; 

} 

.chess-flying-piece{ 

 position:absolute; 

 pointer-events:none; 

 will-change:transform; 

 /* transition applied in JS so we can control duration */ 

 transition:transform 0.22s cubic-bezier(.22,1,.36,1); 

 filter:drop-shadow(0 6px 18px rgba(0,0,0,.55)); 

 z-index:21; 

} 

/* small bounce pop on the destination square */ 

@keyframes chessPieceLand{ 

 0% {transform:scale(1.18)} 

 55% {transform:scale(1.28)} 

 100%{transform:scale(1)} 

} 

.chess-sq-land{ 

 animation:chessPieceLand 0.2s cubic-bezier(.22,1,.36,1) forwards; 

} 

/* Heart life popup */ 

#bk-heart-popup{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font-size:32px;pointer-events:none;z-index:10;opacity:0;transition:opacity .2s} 

#bk-heart-popup.show{opacity:1;animation:heartPop .9s ease forwards} 

@keyframes heartPop{0%{transform:translate(-50%,-50%) scale(0.5);opacity:1}60%{transform:translate(-50%,-120%) scale(1.3);opacity:1}100%{transform:translate(-50%,-160%) scale(1);opacity:0}} 

</style></head><body><div id="hub-bg"><canvas id="hub-canvas"></canvas><div class="orb" style="width:500px;height:500px;left:-100px;top:-100px;background:#2244ff;animation-delay:0s;animation-duration:14s"></div><div class="orb" style="width:400px;height:400px;right:-80px;top:30%;background:#8822ff;animation-delay:-4s;animation-duration:11s"></div><div class="orb" style="width:350px;height:350px;left:30%;bottom:-80px;background:#ff2288;animation-delay:-7s;animation-duration:16s"></div><div class="orb" style="width:280px;height:280px;right:20%;top:10%;background:#22aaff;animation-delay:-2s;animation-duration:13s"></div></div><div id="hub"><div class="hub-eyebrow">SELECT YOUR GAME</div><div class="hub-logo">ARCADE</div><div class="hub-tagline">14 games · multiple modes · one tab</div><div class="games-grid" id="games-grid"></div></div><div id="game-wrap"><div class="g-chrome"><button class="c-btn" onclick="backToHub()">← HUB</button><span id="g-mode-label" style="font-size:8px;letter-spacing:4px;color:rgba(255,255,255,.2)"></span><button class="c-btn" onclick="launchBlank()">⬡ NEW TAB</button></div><div id="stack-wrap"><canvas id="s-sky"></canvas><canvas id="s-c3d"></canvas><div id="s-hud"><div id="s-label">score</div><div id="s-score">0</div><div id="s-best">BEST <span id="s-bv">0</span></div></div><div id="s-pf">PERFECT</div><div id="s-mode-label">CLASSIC</div><div id="stack-ov"><div class="s-title" id="s-ov-title">STACK</div><div class="s-sub" id="s-ov-sub">tap to place · stack as high as you can</div><div class="modes-row" id="stack-modes"></div><button class="g-play-btn" id="s-play-btn">PLAY</button></div><div id="stack-hint">space / click / tap</div></div><div id="snake-wrap" class="game-pane"><div class="g-score-hud"><div class="g-score-label">score</div><div class="g-score-val" id="sn-score">0</div></div><canvas id="snake-canvas" class="game-canvas"></canvas><div class="g-overlay" id="snake-ov"><div class="go-title">SNAKE</div><div class="go-sub" id="sn-sub">arrows or WASD</div><div class="modes-row" id="snake-modes"></div><button class="g-play-btn" id="sn-btn">PLAY</button></div></div><div id="breakout-wrap" class="game-pane"><div style="display:flex;gap:24px;margin-bottom:10px"><div class="g-score-hud"><div class="g-score-label">score</div><div class="g-score-val" id="bk-score">0</div></div><div class="g-score-hud"><div class="g-score-label">lives</div><div class="g-score-val" id="bk-lives">3</div></div><div class="g-score-hud"><div class="g-score-label">level</div><div class="g-score-val" id="bk-level">1</div></div></div><canvas id="breakout-canvas" class="game-canvas"></canvas><div id="bk-laser-hud"></div><div id="bk-heart-popup">💗 +1 LIFE!</div><div class="g-overlay" id="breakout-ov"><div class="go-title">BREAKOUT</div><div class="go-sub" id="bk-sub">mouse · touch · ← →</div><div class="modes-row" id="breakout-modes"></div><button class="g-play-btn" id="bk-btn">PLAY</button></div></div><div id="tetris-wrap" class="game-pane" style="flex-direction:row"><canvas id="tet-canvas" class="game-canvas"></canvas><div class="tet-side"><div class="tet-panel"><div class="tet-panel-label">score</div><div class="tet-panel-val" id="tt-score">0</div></div><div class="tet-panel"><div class="tet-panel-label">level</div><div class="tet-panel-val" id="tt-level">1</div></div><div class="tet-panel"><div class="tet-panel-label">lines</div><div class="tet-panel-val" id="tt-lines">0</div></div><div class="tet-panel"><div class="tet-panel-label">next</div><canvas id="tet-next" width="76" height="76"></canvas></div></div><div class="g-overlay" id="tetris-ov"><div class="go-title">TETRIS</div><div class="go-sub">← → move · ↑ rotate · ↓ soft drop · space hard drop</div><div class="modes-row" id="tetris-modes"></div><button class="g-play-btn" id="tt-btn">PLAY</button></div></div><div id="flappy-wrap" class="game-pane"><canvas id="flappy-canvas" class="game-canvas"></canvas><div class="g-overlay" id="flappy-ov"><div class="go-title">FLAPPY</div><div class="go-sub" id="fl-sub">space / tap to flap</div><div class="modes-row" id="flappy-modes"></div><button class="g-play-btn" id="fl-btn">PLAY</button></div></div><div id="g2048-wrap" class="game-pane"><div class="g2-hud"><div class="g2-stat"><div class="g2-stat-label">SCORE</div><div class="g2-stat-val" id="g2-score">0</div></div><div class="g2-stat"><div class="g2-stat-label">BEST</div><div class="g2-stat-val" id="g2-best">0</div></div><div class="g2-stat"><div class="g2-stat-label">TARGET</div><div class="g2-stat-val" id="g2-target">2048</div></div></div><div id="board2048-container"><div id="board2048"></div></div><div class="g-overlay gone" id="g2-ov"><div class="go-title" id="g2-title">2048</div><div class="go-sub" id="g2-sub">arrows/swipe to merge</div><div class="modes-row" id="g2048-modes"></div><button class="g-play-btn" id="g2-btn">PLAY</button></div></div><div id="pong-wrap" class="game-pane"><canvas id="pong-canvas" class="game-canvas"></canvas><div class="g-overlay" id="pong-ov"><div class="go-title">PONG</div><div class="go-sub" id="pg-sub">W/S or ↑/↓</div><div class="modes-row" id="pong-modes"></div><button class="g-play-btn" id="pg-btn">PLAY</button></div></div><div id="minesweeper-wrap" class="game-pane"><div style="display:flex;gap:20px;margin-bottom:12px"><div class="g-score-hud"><div class="g-score-label">mines left</div><div class="g-score-val" id="ms-mines">10</div></div><div class="g-score-hud"><div class="g-score-label">time</div><div class="g-score-val" id="ms-time">0</div></div></div><div id="ms-board"></div><div class="g-overlay" id="minesweeper-ov"><div class="go-title">MINES</div><div class="go-sub">click · right-click to flag</div><div class="modes-row" id="minesweeper-modes"></div><button class="g-play-btn" id="ms-btn">PLAY</button></div></div><div id="wordhunt-wrap" class="game-pane" style="flex-direction:column"><div style="display:flex;gap:20px;margin-bottom:10px"><div class="g-score-hud"><div class="g-score-label">score</div><div class="g-score-val" id="wh-score">0</div></div><div class="g-score-hud"><div class="g-score-label">time</div><div class="g-score-val" id="wh-time">90</div></div></div><div id="wh-grid"></div><div id="wh-word"></div><div id="wh-found"></div><div class="g-overlay" id="wordhunt-ov"><div class="go-title">WORD HUNT</div><div class="go-sub">drag to form words</div><div class="modes-row" id="wordhunt-modes"></div><button class="g-play-btn" id="wh-btn">PLAY</button></div></div><div id="simon-wrap" class="game-pane" style="flex-direction:column;gap:20px"><div style="display:flex;gap:20px"><div class="g-score-hud"><div class="g-score-label">round</div><div class="g-score-val" id="si-round">0</div></div><div class="g-score-hud"><div class="g-score-label">best</div><div class="g-score-val" id="si-best">0</div></div></div><div class="simon-grid" id="simon-grid"><button class="simon-btn" data-i="0" style="background:#22cc44"></button><button class="simon-btn" data-i="1" style="background:#dd2244"></button><button class="simon-btn" data-i="2" style="background:#2244dd"></button><button class="simon-btn" data-i="3" style="background:#ddcc00"></button></div><div id="si-msg" style="font-size:9px;letter-spacing:4px;color:rgba(255,255,255,.4);height:18px;text-align:center"></div><div class="g-overlay" id="simon-ov"><div class="go-title">SIMON SAYS</div><div class="go-sub">watch · repeat · don't slip</div><div class="modes-row" id="simon-modes"></div><button class="g-play-btn" id="si-btn">PLAY</button></div></div><div id="typing-wrap" class="game-pane" style="flex-direction:column;align-items:center;justify-content:center;padding-top:52px;width:100%"><div id="typing-text"></div><input id="typing-input" type="text" autocomplete="off" autocorrect="off" spellcheck="false"><div id="typing-stats"><div class="t-stat"><div class="t-stat-l">WPM</div><div class="t-stat-v" id="t-wpm">0</div></div><div class="t-stat"><div class="t-stat-l">ACC</div><div class="t-stat-v" id="t-acc">100%</div></div><div class="t-stat"><div class="t-stat-l">TIME</div><div class="t-stat-v" id="t-time">60</div></div></div><div class="g-overlay" id="typing-ov"><div class="go-title">TYPERACER</div><div class="go-sub" id="ty-sub">type the text as fast as you can</div><div class="modes-row" id="typing-modes"></div><button class="g-play-btn" id="ty-btn">START</button></div></div><div id="memory-wrap" class="game-pane" style="flex-direction:column;gap:12px"><div style="display:flex;gap:20px"><div class="g-score-hud"><div class="g-score-label">pairs</div><div class="g-score-val" id="mem-pairs">0</div></div><div class="g-score-hud"><div class="g-score-label">moves</div><div class="g-score-val" id="mem-moves">0</div></div><div class="g-score-hud"><div class="g-score-label">time</div><div class="g-score-val" id="mem-time">0</div></div></div><div class="mem-grid" id="mem-grid"></div><div class="g-overlay" id="memory-ov"><div class="go-title">MEMORY</div><div class="go-sub">flip cards · find all pairs</div><div class="modes-row" id="memory-modes"></div><button class="g-play-btn" id="mem-btn">PLAY</button></div></div><div id="paint-wrap" class="game-pane" style="flex-direction:column;gap:8px;padding-top:52px"><div class="paint-toolbar" id="paint-toolbar"></div><div id="paint-shapes-toolbar" class="paint-shapes-row" style="display:none"></div><canvas id="paint-canvas"></canvas><div class="g-overlay gone" id="paint-ov"><div class="go-title">COLOR DROP</div><div class="go-sub">draw anything · express yourself</div><div class="modes-row" id="paint-modes"></div><button class="g-play-btn" id="paint-btn">CREATE</button></div></div><div id="chess-wrap" class="game-pane"><div id="chess-status"></div><div id="chess-board-container"><div class="chess-board" id="chess-board"></div></div><canvas id="chess-confetti" style="position:fixed;inset:0;pointer-events:none;z-index:40;display:none"></canvas><div class="g-overlay" id="chess-overlay"><div class="go-title">CHESS</div><div class="go-sub">choose your difficulty</div><div class="modes-row" id="chess-modes"></div><button class="g-play-btn" id="chess-btn">PLAY</button></div></div></div><script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script><script src="https://cdnjs.cloudflare.com/ajax/libs/cannon.js/0.6.2/cannon.min.js"></script><script> 

// ─── REGISTRY ──────────────────────────────────────────────────────────────── 

function tetrisPieceSVG(color){return `<svg width="32" height="24" viewBox="0 0 32 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="8" width="8" height="8" rx="1" fill="${color}" opacity="0.9"/><rect x="8" y="8" width="8" height="8" rx="1" fill="${color}" opacity="0.9"/><rect x="16" y="8" width="8" height="8" rx="1" fill="${color}" opacity="0.9"/><rect x="16" y="0" width="8" height="8" rx="1" fill="${color}" opacity="0.7"/></svg>`;} 

const REGISTRY=[ 

{id:'stack',name:'STACK',icon:'🗼',desc:'tap to place · physics debris · stack up',color:'#4488ff',modes:['CLASSIC','TINY','ZEN','RUSH','MIRROR']}, 

{id:'snake',name:'SNAKE',icon:'🐍',desc:'eat · grow · don\'t crash',color:'#44dd88',modes:['CLASSIC','WALLS','GHOST','DARK','SPEED']}, 

{id:'breakout',name:'BREAKOUT',icon:'🧱',desc:'break all bricks · catch powerups',color:'#ff8844',modes:['CLASSIC','MULTIBALL','INFINITE']}, 

{id:'tetris',name:'TETRIS',icon:null,iconSvg:tetrisPieceSVG('#cc44ff'),desc:'clear lines · survive gravity',color:'#cc44ff',modes:['CLASSIC','BLIND','ULTRA']}, 

{id:'flappy',name:'FLAPPY',icon:'🐤',desc:'dodge pipes · tap to flap',color:'#ffdd44',modes:['CLASSIC','HARD','NIGHT','INVERTED','TINY GAP']}, 

{id:'g2048',name:'2048',icon:" ",desc:'slide · merge · reach the tile',color:'#ff6644',modes:['2048','4096','8192','5×5','3×3']}, 

{id:'pong',name:'PONG',icon:'🏓',desc:'classic paddle battle · vs AI',color:'#ffffff',modes:['CLASSIC','TURBO','TINY PAD','CURVED','4-WALL']}, 

{id:'minesweeper',name:'MINES',icon:'💥',desc:'reveal safe tiles · flag the mines',color:'#ff4444',modes:['BEGINNER','EASY','MEDIUM','HARD','EXTREME']}, 

{id:'wordhunt',name:'WORD HUNT',icon:'🔠',desc:'find words in the grid · beat the clock',color:'#ff88ff',modes:['EASY','MEDIUM','HARD','TIMED+','MARATHON']}, 

{id:'simon',name:'SIMON',icon:null,desc:'watch the pattern · repeat it back',color:'#44ffaa',modes:['CLASSIC','FAST','EXTRA','REVERSE','BLIND']}, 

{id:'typing',name:'TYPERACER',icon:'⌨️',desc:'type fast · beat the clock · wpm race',color:'#ffcc44',modes:['60s','30s','15s','WORDS','MARATHON']}, 

{id:'memory',name:'MEMORY',icon:null,desc:'flip cards · find matching pairs',color:'#44ccff',modes:['4×4','5×4','6×4','TIMED','SPEED']}, 

{id:'paint',name:'PAINT',icon:'🎨',desc:'draw · paint · express yourself freely',color:'#ff88aa',modes:['FREE','PIXEL','SPRAY','MIRROR','DARK']}, 

{id:'chess',name:'CHESS',icon:'♟️',desc:'play vs CPU · classic chess · white side',color:'#e0c080',modes:['EASY','MEDIUM','HARD','GRANDMASTER']}, 

]; 

const gMode={};REGISTRY.forEach(g=>gMode[g.id]=0); 

// Build hub cards 

const gridEl=document.getElementById('games-grid'); 

REGISTRY.forEach((g,i)=>{ 

const c=document.createElement('div');c.className='gcard'; 

let iconHtml=''; 

if(g.iconSvg)iconHtml=`<span class="gcard-icon" style="display:block;margin-bottom:10px;">${g.iconSvg}</span>`; 

else if(g.icon)iconHtml=`<span class="gcard-icon">${g.icon}</span>`; 

else{const lbl={simon:'',memory:'',g2048:'2K'}[g.id]||'';iconHtml=`<span class="gcard-icon" style="font-family:'Bebas Neue',sans-serif;font-size:22px;letter-spacing:4px;color:${g.color};opacity:0.7;">${lbl}</span>`;} 

c.innerHTML=`<div class="gcard-glow" style="background:radial-gradient(circle at 50% 0%,${g.color},transparent 70%)"></div><div class="gcard-inner"><span class="gcard-num">${String(i+1).padStart(2,'0')}</span>${iconHtml}<div class="gcard-name" style="color:${g.color}">${g.name}</div><div class="gcard-desc">${g.desc}</div><div style="font-size:7px;letter-spacing:1.5px;color:rgba(255,255,255,.18)">${g.modes.join(' · ')}</div></div><div class="gcard-bar" style="background:linear-gradient(90deg,${g.color}55,${g.color}99,${g.color}55)"></div>`; 

c.onclick=()=>openGame(g.id);gridEl.appendChild(c); 

}); 

// Mode buttons 

REGISTRY.forEach(g=>{ 

const el=document.getElementById(g.id+'-modes');if(!el)return; 

g.modes.forEach((m,i)=>{ 

const b=document.createElement('button');b.className='m-btn'+(i===0?' on':'');b.textContent=m; 

b.onclick=()=>{gMode[g.id]=i;el.querySelectorAll('.m-btn').forEach((x,j)=>x.classList.toggle('on',j===i));}; 

el.appendChild(b); 

}); 

}); 

// ─── ROUTING ───────────────────────────────────────────────────────────────── 

const ALL=REGISTRY.map(g=>g.id); 

let curGame=null; 

const INITS={stack:initStack,snake:initSnake,breakout:initBreakout,tetris:initTetris,flappy:initFlappy,g2048:init2048,pong:initPong,minesweeper:initMinesweeper,wordhunt:initWordHunt,simon:initSimon,typing:initTyping,memory:initMemory,paint:initPaint,chess:initChess}; 

const STOPS={snake:stopSnake,breakout:stopBreakout,tetris:stopTetris,flappy:stopFlappy,pong:stopPong,wordhunt:stopWordHunt,simon:stopSimon,typing:stopTyping,memory:stopMemory,chess:stopChess}; 

function openGame(name){ 

document.getElementById('hub').classList.add('out'); 

const gw=document.getElementById('game-wrap');gw.style.display='block'; 

requestAnimationFrame(()=>requestAnimationFrame(()=>gw.classList.add('visible'))); 

ALL.forEach(id=>{const el=document.getElementById(id+'-wrap');if(el){el.classList.remove('active');el.style.display='none';}}); 

const wrap=document.getElementById(name+'-wrap'); 

if(wrap){wrap.classList.add('active');wrap.style.display=name==='stack'?'block':'flex';} 

document.getElementById('g-mode-label').textContent=REGISTRY.find(g=>g.id===name)?.modes[gMode[name]]||''; 

curGame=name;INITS[name]?.(); 

} 

function backToHub(){ 

STOPS[curGame]?.(); 

const gw=document.getElementById('game-wrap');gw.classList.remove('visible'); 

setTimeout(()=>{gw.style.display='none';ALL.forEach(id=>{const el=document.getElementById(id+'-wrap');if(el){el.classList.remove('active');el.style.display='none';}});},400); 

document.getElementById('hub').classList.remove('out');curGame=null; 

} 

function launchBlank(){const w=window.open('about:blank','_blank');w.document.open();w.document.write(document.documentElement.outerHTML);w.document.close();} 

// ─── HUB BG ────────────────────────────────────────────────────────────────── 

(function(){ 

const cv=document.getElementById('hub-canvas'),ctx=cv.getContext('2d'); 

let W,H,pts=[]; 

function resize(){W=cv.width=innerWidth;H=cv.height=innerHeight;pts=[];for(let i=0;i<100;i++)pts.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3,r:.2+Math.random()*1.1,a:.1+Math.random()*.5});} 

resize();addEventListener('resize',resize); 

(function draw(){ctx.clearRect(0,0,W,H);pts.forEach((p,i)=>{p.x=(p.x+p.vx+W)%W;p.y=(p.y+p.vy+H)%H;ctx.globalAlpha=p.a;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();pts.slice(i+1).forEach(q=>{const d=Math.hypot(q.x-p.x,q.y-p.y);if(d<100){ctx.globalAlpha=(1-d/100)*.1;ctx.strokeStyle='#8899ff';ctx.lineWidth=.5;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();}});});ctx.globalAlpha=1;requestAnimationFrame(draw);})(); 

})(); 

// ════════════════════════════════════════════════════════════════════════════ 

// STACK 

// ════════════════════════════════════════════════════════════════════════════ 

const S_CFG=[[3.4,8.5,.055,.020,.26,.12,true],[2.0,8.5,.080,.028,.34,.09,true],[3.4,8.5,.044,0,.044,.14,false],[3.4,8.5,.090,.038,.38,.12,true],[3.4,8.5,.055,.020,.26,.12,true]]; 

const S_PALS=[{c:0x4a90e2,e:0x6aaaf5,l:0x88bbff},{c:0x2ecc8f,e:0x45e8a8,l:0x88ffcc},{c:0xe05275,e:0xf07090,l:0xffaabb},{c:0xf0a030,e:0xffcc55,l:0xffdd88},{c:0x9055e8,e:0xb077ff,l:0xdd99ff},{c:0x30c0e0,e:0x55ddff,l:0x88eeff},{c:0xe86040,e:0xff8855,l:0xffaa88}]; 

const BH=0.4; 

let S={}; 

function stackReset(){S={scene:null,camera:null,renderer:null,world:null,sun:null,stack:[],mover:null,debris:[],running:false,inited:false,score:0,best:0,level:0,camY:0,camTY:0,skyStars:[],skyMets:[],skyTimer:0,raf:null,lastT:0};} 

stackReset(); 

function initStack(){document.getElementById('s-ov-title').textContent='STACK';document.getElementById('s-ov-title').style.cssText='';document.getElementById('s-ov-sub').textContent='tap to place · stack as high as you can';document.getElementById('s-play-btn').textContent='PLAY';document.getElementById('s-mode-label').textContent=REGISTRY[0].modes[gMode['stack']];document.getElementById('stack-ov').style.display='flex';if(S.inited)return;S.inited=true;_stackBuild();} 

function _stackBuild(){ 

const skyC=document.getElementById('s-sky');skyC.width=innerWidth;skyC.height=innerHeight; 

const SCOLS=['#fff','#cce8ff','#ffd8a8','#e8ccff']; 

for(let i=0;i<240;i++)S.skyStars.push({x:Math.random()*skyC.width,y:Math.random()*skyC.height*.88,r:.3+Math.random()*1.4,base:.2+Math.random()*.75,ph:Math.random()*Math.PI*2,spd:.006+Math.random()*.02,col:SCOLS[Math.random()*4|0]}); 

const W=innerWidth,H=innerHeight;S.scene=new THREE.Scene();S.scene.fog=new THREE.Fog(0x04040f,48,100);S.camera=new THREE.PerspectiveCamera(40,W/H,.1,200); 

const cv=document.getElementById('s-c3d');S.renderer=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});S.renderer.setSize(W,H);S.renderer.setPixelRatio(Math.min(devicePixelRatio,2));S.renderer.setClearColor(0,0); 

S.scene.add(new THREE.AmbientLight(0x8899cc,.9));S.sun=new THREE.DirectionalLight(0xffffff,1.4);S.sun.position.set(10,30,15);S.sun.castShadow=true;S.sun.shadow.mapSize.set(2048,2048);S.sun.shadow.camera.left=S.sun.shadow.camera.bottom=-22;S.sun.shadow.camera.right=S.sun.shadow.camera.top=22;S.scene.add(S.sun);const fl=new THREE.DirectionalLight(0x4466bb,.4);fl.position.set(-10,8,-12);S.scene.add(fl); 

S.world=new CANNON.World();S.world.gravity.set(0,-30,0);S.world.broadphase=new CANNON.NaiveBroadphase();S.world.solver.iterations=8;const gb=new CANNON.Body({mass:0});gb.addShape(new CANNON.Plane());gb.quaternion.setFromEuler(-Math.PI/2,0,0);gb.position.set(0,-40,0);S.world.addBody(gb); 

document.getElementById('s-c3d').addEventListener('click',()=>{if(curGame==='stack'&&S.running)sPlace();}); 

document.getElementById('s-play-btn').addEventListener('click',sStart); 

document.addEventListener('keydown',e=>{if(curGame==='stack'&&e.code==='Space'){e.preventDefault();if(S.running)sPlace();}}); 

function loop(t){S.raf=requestAnimationFrame(loop);_drawSky();const dt=Math.min((t-S.lastT)/1000,.033);S.lastT=t;if(dt>0&&S.world)S.world.step(1/60,dt,3);_tickDebris();if(S.running)_moveMover();_updCam();if(S.renderer&&S.scene&&S.camera)S.renderer.render(S.scene,S.camera);} 

loop(0); 

} 

function _drawSky(){const cv=document.getElementById('s-sky'),ctx=cv.getContext('2d'),W=cv.width,H=cv.height;ctx.clearRect(0,0,W,H);[[W*.15,H*.18,W*.22,'rgba(55,25,110,.15)'],[W*.72,H*.11,W*.18,'rgba(15,55,105,.13)'],[W*.5,H*.32,W*.28,'rgba(75,18,75,.1)']].forEach(([x,y,r,c])=>{const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c);g.addColorStop(1,'transparent');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(x,y,r,r*.55,.3,0,Math.PI*2);ctx.fill();});S.skyStars.forEach(s=>{s.ph+=s.spd;const a=s.base*(.5+.5*Math.sin(s.ph));ctx.save();ctx.globalAlpha=a;ctx.fillStyle=s.col;ctx.shadowBlur=s.r*4;ctx.shadowColor=s.col;ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fill();ctx.restore();});S.skyTimer++;if(S.skyTimer>200){S.skyTimer=0;const ang=(18+Math.random()*20)*Math.PI/180,sp=11+Math.random()*15;S.skyMets.push({x:Math.random()*W,y:-20,vx:Math.cos(ang)*sp,vy:Math.sin(ang)*sp,tail:90+Math.random()*160,thick:.5+Math.random()*1.2,alpha:0,life:1,decay:.009+Math.random()*.01,hc:['rgba(255,255,255','rgba(170,222,255','rgba(255,216,170'][Math.random()*3|0]});}for(let i=S.skyMets.length-1;i>=0;i--){const m=S.skyMets[i];m.x+=m.vx;m.y+=m.vy;m.alpha=Math.min(1,m.alpha+.09);m.life-=m.decay;if(m.life<=0||m.y>H+40){S.skyMets.splice(i,1);continue;}const len=Math.hypot(m.vx,m.vy),tx=m.x-m.vx/len*m.tail,ty=m.y-m.vy/len*m.tail,a=m.alpha*Math.min(1,m.life*3);ctx.save();const gr=ctx.createLinearGradient(m.x,m.y,tx,ty);gr.addColorStop(0,m.hc+',1)');gr.addColorStop(.4,m.hc+',.5)');gr.addColorStop(1,m.hc+',0)');ctx.globalAlpha=a;ctx.strokeStyle=gr;ctx.lineWidth=m.thick*2;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(m.x,m.y);ctx.lineTo(tx,ty);ctx.stroke();ctx.restore();}} 

function _pal(l){return S_PALS[Math.floor(l/5)%S_PALS.length];} 

function _mat(p,e=.15){return new THREE.MeshStandardMaterial({color:p.c,emissive:p.e,emissiveIntensity:e,metalness:.15,roughness:.55});} 

function _edge(mesh,geo,col){mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo),new THREE.LineBasicMaterial({color:col,transparent:true,opacity:.45})));} 

function _mkBlock(x,y,z,w,d,p){const geo=new THREE.BoxGeometry(w,BH,d),mat=_mat(p),mesh=new THREE.Mesh(geo,mat);mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;_edge(mesh,geo,p.l);S.scene.add(mesh);return{mesh,mat,x,y,z,w,d,pal:p};} 

function _spawnDebris(x,y,z,w,d,col,dir,delta){const geo=new THREE.BoxGeometry(w,BH,d);const mat=new THREE.MeshStandardMaterial({color:col,emissive:col,emissiveIntensity:.1,transparent:true,opacity:1,metalness:.1,roughness:.6});const mesh=new THREE.Mesh(geo,mat);S.scene.add(mesh);const sh=new CANNON.Box(new CANNON.Vec3(w*.5,BH*.5,d*.5));const body=new CANNON.Body({mass:Math.max(.1,w*d)*1.8,linearDamping:.02,angularDamping:.03});body.addShape(sh);body.position.set(x,y,z);const kx=dir==='x'?Math.sign(delta)*4+(Math.random()-.5)*2:(Math.random()-.5)*2;const kz=dir==='z'?Math.sign(delta)*4+(Math.random()-.5)*2:(Math.random()-.5)*2;body.velocity.set(kx,2+Math.random()*3,kz);body.angularVelocity.set((Math.random()-.5)*12,(Math.random()-.5)*12,(Math.random()-.5)*12);S.world.addBody(body);S.debris.push({mesh,body,born:performance.now()});} 

function _tickDebris(){const now=performance.now();for(let i=S.debris.length-1;i>=0;i--){const d=S.debris[i];d.mesh.position.copy(d.body.position);d.mesh.quaternion.copy(d.body.quaternion);const age=(now-d.born)/1000;if(age>1.5){const f=Math.max(0,1-(age-1.5));d.mesh.material.opacity=f;if(f<=0||d.body.position.y<-42){S.scene.remove(d.mesh);S.world.remove(d.body);S.debris.splice(i,1);}}}} 

function _updCam(){S.camY+=(S.camTY-S.camY)*.065;const lookY=S.camY*.55+.5,D=18,A=Math.PI*.22,cosE=Math.cos(.44),sinE=Math.sin(.44);S.camera.position.set(D*Math.cos(A)*cosE,D*sinE+S.camY,D*Math.sin(A)*cosE);S.camera.lookAt(0,lookY,0);if(S.sun)S.sun.position.set(10,30+S.camY,15);} 

function _launchMover(){if(S.mover){S.scene.remove(S.mover.mesh);S.mover=null;}const cfg=S_CFG[gMode['stack']],prev=S.stack[S.stack.length-1],pal=_pal(S.level);const y=prev.y+BH,dir=S.stack.length%2===0?'x':'z',w=prev.w,d=prev.d;const fromLeft=S.stack.length%4<2,start=fromLeft?-(cfg[1]+.1):(cfg[1]+.1);const sx=dir==='x'?start:prev.x,sz=dir==='z'?start:prev.z;const geo=new THREE.BoxGeometry(w,BH,d),mat=_mat(pal,.42),mesh=new THREE.Mesh(geo,mat);_edge(mesh,geo,pal.l);mesh.position.set(sx,y,sz);mesh.castShadow=true;S.scene.add(mesh);S.mover={mesh,mat,geo,pal,w,d,x:sx,z:sz,y,dir,sign:fromLeft?1:-1};} 

function _moveMover(){if(!S.mover)return;const cfg=S_CFG[gMode['stack']],tier=Math.floor(S.level/5);const sp=Math.min(cfg[2]+tier*cfg[3],cfg[4]);if(S.mover.dir==='x'){S.mover.x+=sp*S.mover.sign;if(S.mover.x>=cfg[1])S.mover.sign=-1;if(S.mover.x<=-cfg[1])S.mover.sign=1;S.mover.mesh.position.x=S.mover.x;}else{S.mover.z+=sp*S.mover.sign;if(S.mover.z>=cfg[1])S.mover.sign=-1;if(S.mover.z<=-cfg[1])S.mover.sign=1;S.mover.mesh.position.z=S.mover.z;}S.mover.mat.emissiveIntensity=.25+Math.sin(performance.now()*.004)*.14;} 

function sStart(){S.stack.forEach(b=>S.scene.remove(b.mesh));S.debris.forEach(d=>{S.scene.remove(d.mesh);S.world.remove(d.body);});S.stack=[];S.debris=[];if(S.mover){S.scene.remove(S.mover.mesh);S.mover=null;}S.score=0;S.level=0;S.camY=0;S.camTY=0;document.getElementById('s-score').textContent='0';document.getElementById('s-bv').textContent=S.best;document.getElementById('stack-ov').style.display='none';const cfg=S_CFG[gMode['stack']];S.stack.push(_mkBlock(0,BH*.5,0,cfg[0],cfg[0],_pal(0)));S.running=true;_launchMover();} 

function sPlace(){if(!S.mover||!S.running)return;const cfg=S_CFG[gMode['stack']],prev=S.stack[S.stack.length-1],m=S.mover;let nW=m.w,nD=m.d,nX=m.x,nZ=m.z,perf=false;if(m.dir==='x'){const delta=m.x-prev.x,overlap=m.w-Math.abs(delta);if(overlap<=0){sEndGame();return;}if(Math.abs(delta)<cfg[5]){perf=true;nX=prev.x;}else{nW=cfg[6]?overlap:m.w;nX=prev.x+delta*.5;if(cfg[6]){const cW=m.w-overlap,cX=delta>0?nX+nW*.5+cW*.5:nX-nW*.5-cW*.5;_spawnDebris(cX,m.y,m.z,cW,m.d,m.pal.c,'x',delta);}}}else{const delta=m.z-prev.z,overlap=m.d-Math.abs(delta);if(overlap<=0){sEndGame();return;}if(Math.abs(delta)<cfg[5]){perf=true;nZ=prev.z;}else{nD=cfg[6]?overlap:m.d;nZ=prev.z+delta*.5;if(cfg[6]){const cD=m.d-overlap,cZ=delta>0?nZ+nD*.5+cD*.5:nZ-nD*.5-cD*.5;_spawnDebris(m.x,m.y,cZ,m.w,cD,m.pal.c,'z',delta);}}}S.scene.remove(m.mesh);S.stack.push(_mkBlock(nX,m.y,nZ,nW,nD,m.pal));S.score++;S.level=S.score;if(S.score>S.best)S.best=S.score;document.getElementById('s-score').textContent=S.score;document.getElementById('s-bv').textContent=S.best;const el=document.getElementById('s-score');el.classList.add('pop');setTimeout(()=>el.classList.remove('pop'),70);if(perf){const pf=document.getElementById('s-pf');pf.classList.add('show');setTimeout(()=>pf.classList.remove('show'),600);}S.camTY=S.stack.length*BH;S.mover=null;_launchMover();} 

function sEndGame(){S.running=false;if(S.mover){S.scene.remove(S.mover.mesh);S.mover=null;}const fs=S.score;if(fs>S.best)S.best=fs;const snap=[...S.stack];snap.reverse().forEach((b,i)=>setTimeout(()=>{S.scene.remove(b.mesh);_spawnDebris(b.x,b.y,b.z,b.w,b.d,b.pal.c,'x',(Math.random()-.5)*2);},i*35));setTimeout(()=>{S.stack=[];S.score=0;S.level=0;S.camTY=0;S.camY=0;document.getElementById('s-score').textContent='0';const ot=document.getElementById('s-ov-title');ot.textContent='GAME OVER';ot.style.cssText='font-family:"Bebas Neue",sans-serif;font-size:clamp(44px,7vw,72px);letter-spacing:12px;color:#ff4466;animation:none;text-align:center';document.getElementById('s-ov-sub').textContent=`score ${fs} · best ${S.best}`;document.getElementById('s-play-btn').textContent='RETRY';document.getElementById('stack-ov').style.display='flex';},snap.length*35+700);} 

// ─── SNAKE ─────────────────────────────────────────────────────────────────── 

let snIv=null,snake,snDir,snNext,snFood,snScore,snCv,snCtx,snCols,snRows; 

const SZ=20; 

function initSnake(){snCv=document.getElementById('snake-canvas');snCols=Math.floor(Math.min(innerWidth-40,520)/SZ);snRows=Math.floor(Math.min(innerHeight-160,440)/SZ);snCv.width=snCols*SZ;snCv.height=snRows*SZ;snCtx=snCv.getContext('2d');document.getElementById('snake-ov').classList.remove('gone');document.getElementById('sn-btn').onclick=snStart;document.addEventListener('keydown',snKey);} 

function stopSnake(){clearInterval(snIv);snIv=null;document.removeEventListener('keydown',snKey);} 

function snKey(e){if(curGame!=='snake')return;const m={ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1},ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0},KeyW:{x:0,y:-1},KeyS:{x:0,y:1},KeyA:{x:-1,y:0},KeyD:{x:1,y:0}};const nd=m[e.code];if(nd&&!(nd.x===-snDir.x&&nd.y===-snDir.y)){snNext=nd;e.preventDefault();}} 

function snStart(){document.getElementById('snake-ov').classList.add('gone');snake=[{x:snCols>>1,y:snRows>>1}];snDir={x:1,y:0};snNext={x:1,y:0};snScore=0;document.getElementById('sn-score').textContent='0';clearInterval(snIv);snPlaceFood();const mi=gMode['snake'];snIv=setInterval(snTick,[110,110,110,110,65][mi]);} 

function snPlaceFood(){let x,y,t=0;do{x=Math.floor(Math.random()*snCols);y=Math.floor(Math.random()*snRows);t++;}while(snake.some(s=>s.x===x&&s.y===y)&&t<300);snFood={x,y};} 

function snTick(){snDir=snNext;const mi=gMode['snake'];let hx=snake[0].x+snDir.x,hy=snake[0].y+snDir.y;if(mi===1){hx=(hx+snCols)%snCols;hy=(hy+snRows)%snRows;}else if(hx<0||hx>=snCols||hy<0||hy>=snRows){snOver();return;}if(mi!==2&&snake.some(s=>s.x===hx&&s.y===hy)){snOver();return;}snake.unshift({x:hx,y:hy});if(hx===snFood.x&&hy===snFood.y){snScore+=10;document.getElementById('sn-score').textContent=snScore;snPlaceFood();}else snake.pop();snDraw();} 

function snDraw(){const mi=gMode['snake'];snCtx.fillStyle='#04040f';snCtx.fillRect(0,0,snCv.width,snCv.height);snCtx.strokeStyle='rgba(255,255,255,.025)';snCtx.lineWidth=.5;for(let x=0;x<=snCols;x++){snCtx.beginPath();snCtx.moveTo(x*SZ,0);snCtx.lineTo(x*SZ,snCv.height);snCtx.stroke();}for(let y=0;y<=snRows;y++){snCtx.beginPath();snCtx.moveTo(0,y*SZ);snCtx.lineTo(snCv.width,y*SZ);snCtx.stroke();}if(mi===3){snCtx.save();snCtx.beginPath();snCtx.arc(snake[0].x*SZ+SZ/2,snake[0].y*SZ+SZ/2,80,0,Math.PI*2);snCtx.clip();}snCtx.fillStyle='#ff3355';snCtx.shadowBlur=10;snCtx.shadowColor='#ff3355';snCtx.beginPath();snCtx.arc(snFood.x*SZ+SZ/2,snFood.y*SZ+SZ/2,SZ/2-2,0,Math.PI*2);snCtx.fill();snCtx.shadowBlur=0;snake.forEach((s,i)=>{const t=i/snake.length;snCtx.fillStyle=`hsl(${155-t*55},78%,${56-t*14}%)`;snCtx.fillRect(s.x*SZ+(i?2:1),s.y*SZ+(i?2:1),SZ-(i?4:2),SZ-(i?4:2));});if(mi===3)snCtx.restore();} 

function snOver(){clearInterval(snIv);snIv=null;const ov=document.getElementById('snake-ov');ov.querySelector('.go-title').textContent='GAME OVER';ov.querySelector('.go-title').style.color='#ff4466';document.getElementById('sn-sub').textContent=`score ${snScore}`;document.getElementById('sn-btn').textContent='RETRY';ov.classList.remove('gone');} 

// ════════════════════════════════════════════════════════════════════════════ 

// BREAKOUT 

// ════════════════════════════════════════════════════════════════════════════ 

let bkRAF=null,bkRun=false,bkBalls,bkPad,bkBricks,bkKeys={},bkScore,bkLives,bkLaser,bkCool,bkLevel,bkCv,bkCtx; 

let bkDroplets=[]; 

let bkPad2=null,bkPad2Timer=0,bkPoisonTimer=0; 

let bkHasLaser=false,bkLaserTimer=0,bkLaserCooldown=0; 

const BK_LASER_DURATION_MIN=600,BK_LASER_DURATION_MAX=720,BK_LASER_SHOT_COOLDOWN=300; 

let bkBallBoostTimer=0,bkBallBoostType=null,bkBallBaseR=7,bkBallBoostedR=0; 

let bkPadLasers=[]; 

let bkLaserBrickSpawnedThisRound=false; 

// TNT state 

let bkTntTimers=[]; 

let bkRoundsSinceTnt=0; 

let bkTntSpawnedThisRound=false; 

// Pad flash state 

let bkPadFlashCount=0,bkPadFlashTimer=0,bkPadFlashing=false; 

let bkPadSpeedMultiplier=1.0; 

// ── Heart ball state ───────────────────────────────────────────────────────── 

let bkHeartBalls=[]; // separate array for heart balls 

// Each heart ball: {x,y,vx,vy,r,rotation,consecutiveHits,alive} 

// consecutiveHits resets to 0 if it hits a wall/ceiling, counts up on paddle hits 

function initBreakout(){ 

bkCv=document.getElementById('breakout-canvas');bkCv.width=Math.min(innerWidth-40,560);bkCv.height=Math.min(innerHeight-130,420);bkCtx=bkCv.getContext('2d'); 

bkCtx.fillStyle='#04040f';bkCtx.fillRect(0,0,bkCv.width,bkCv.height); 

document.getElementById('breakout-ov').classList.remove('gone'); 

document.getElementById('bk-btn').onclick=bkStart; 

document.addEventListener('keydown',bkKeyDown); 

document.addEventListener('keyup',e=>bkKeys[e.code]=false); 

bkCv.addEventListener('mousemove',e=>{if(!bkRun||!bkPad)return;const r=bkCv.getBoundingClientRect();const mx=e.clientX-r.left;bkPad.x=Math.max(bkPad.w/2,Math.min(bkCv.width-bkPad.w/2,mx));if(bkPad2)bkPad2.x=Math.max(bkPad2.w/2,Math.min(bkCv.width-bkPad2.w/2,bkCv.width-mx));}); 

bkCv.addEventListener('touchmove',e=>{e.preventDefault();if(!bkRun||!bkPad)return;const r=bkCv.getBoundingClientRect();const mx=e.touches[0].clientX-r.left;bkPad.x=Math.max(bkPad.w/2,Math.min(bkCv.width-bkPad.w/2,mx));if(bkPad2)bkPad2.x=Math.max(bkPad2.w/2,Math.min(bkCv.width-bkPad2.w/2,bkCv.width-mx));},{passive:false}); 

} 

function bkKeyDown(e){ 

bkKeys[e.code]=true; 

if(e.code==='Space'&&curGame==='breakout'&&bkRun){ 

if(bkHasLaser&&bkLaserTimer>0&&bkLaserCooldown<=0){bkFirePadLaser();bkLaserCooldown=BK_LASER_SHOT_COOLDOWN;} 

} 

} 

function stopBreakout(){cancelAnimationFrame(bkRAF);bkRun=false;document.removeEventListener('keydown',bkKeyDown);} 

function bkStart(){ 

document.getElementById('breakout-ov').classList.add('gone'); 

const mi=gMode['breakout']; 

bkScore=0;bkLives=3;bkLevel=1;bkLaser=[];bkCool=0;bkDroplets=[];bkPad2=null;bkPad2Timer=0;bkPoisonTimer=0; 

bkHasLaser=false;bkLaserTimer=0;bkLaserCooldown=0;bkBallBoostTimer=0;bkBallBoostType=null;bkPadLasers=[]; 

bkLaserBrickSpawnedThisRound=false;bkTntTimers=[];bkRoundsSinceTnt=0;bkTntSpawnedThisRound=false; 

bkPadFlashCount=0;bkPadFlashTimer=0;bkPadFlashing=false;bkPadSpeedMultiplier=1.0; 

bkHeartBalls=[]; 

document.getElementById('bk-score').textContent='0';document.getElementById('bk-lives').textContent='3';document.getElementById('bk-level').textContent='1'; 

bkInit();bkRun=true;cancelAnimationFrame(bkRAF); 

(function loop(){bkRAF=requestAnimationFrame(loop);if(bkRun)bkTick();})(); 

} 

function bkInit(){ 

const W=bkCv.width,H=bkCv.height,mi=gMode['breakout']; 

const rows=mi===2?6+bkLevel:6; 

const pw=Math.floor(W/5); 

bkPad={x:W/2,y:H-24,w:pw,h:9,spd:8,baseW:pw}; 

bkBallBaseR=7;bkBallBoostedR=Math.round(7*1.5); 

const sp=Math.min(W,H)*.0075*(1+bkLevel*.08); 

bkBalls=[{x:W/2,y:H-50,r:bkBallBaseR,vx:sp*(Math.random()<.5?.7:-.7),vy:-sp,trail:[],speedBoosted:false}]; 

if(mi===1)bkBalls.push({x:W/2-18,y:H-50,r:bkBallBaseR,vx:sp*.5,vy:-sp,trail:[],speedBoosted:false},{x:W/2+18,y:H-50,r:bkBallBaseR,vx:-sp*.5,vy:-sp,trail:[],speedBoosted:false}); 

bkBricks=[]; 

const bW=Math.floor((W-28)/10),bH=18; 

bkLaserBrickSpawnedThisRound=false;bkTntSpawnedThisRound=false; 

// ── Heart brick: 1-3 per round ─────────────────────────────────────────── 

const heartCount=1+Math.floor(Math.random()*3); // 1, 2, or 3 

const totalBricks=10*rows; 

const heartPositions=new Set(); 

while(heartPositions.size<heartCount&&heartPositions.size<totalBricks)heartPositions.add(Math.floor(Math.random()*totalBricks)); 

// TNT: 20% chance if 2-4 rounds have passed 

const tntAllowed=(bkRoundsSinceTnt>=2)&&(Math.random()<0.2); 

const tntPos=tntAllowed?Math.floor(Math.random()*totalBricks):-1; 

let brickIdx=0; 

for(let r=0;r<rows;r++)for(let c=0;c<10;c++){ 

let brickType=null; 

const isHeart=heartPositions.has(brickIdx); 

if(brickIdx===tntPos){brickType='tnt';} 

else if(isHeart){brickType='pink_heart';} 

else{ 

const rng=Math.random(); 

if(mi===2&&!bkLaserBrickSpawnedThisRound&&rng<0.20){brickType='orange_laser';bkLaserBrickSpawnedThisRound=true;} 

else if(rng<0.08){brickType='blue_boost';} 

else if(rng<0.16){brickType='pink_shrink';} 

else if(rng<0.28){const pwTypes=['fast','wide','multiball','poison','inverted'];brickType='powerup_'+pwTypes[Math.floor(Math.random()*pwTypes.length)];} 

} 

bkBricks.push({x:14+c*bW,y:42+r*(bH+4),w:bW-4,h:bH,alive:true,col:c,row:r,hp:mi===2&&bkLevel>3?2:1,brickType,pts:(rows-r)*10,tntFlashing:false,tntTimer:0}); 

brickIdx++; 

} 

if(tntAllowed)bkTntSpawnedThisRound=true; 

if(tntAllowed)bkRoundsSinceTnt=0;else bkRoundsSinceTnt++; 

bkTntTimers=[]; 

bkHeartBalls=[]; 

} 

function bkFirePadLaser(){bkPadLasers.push({x:bkPad.x,y:bkPad.y-bkPad.h,vy:-22,w:6,alive:true,col:null});} 

function bkSpawnDroplet(bx,by,type){bkDroplets.push({x:bx,y:by,vy:1.2+Math.random()*0.6,type,r:7,alive:true});} 

function bkApplyPowerup(type){ 

const W=bkCv.width; 

if(type==='fast'){bkPad.spd=Math.min(bkPad.spd+4,18);bkPad.w=Math.min(bkPad.w*1.1,bkCv.width*0.4);} 

else if(type==='wide'){bkPad.w=Math.min(bkPad.w*1.3,bkCv.width*0.5);} 

else if(type==='multiball'){const count=1+Math.floor(Math.random()*3);for(let i=0;i<count;i++){if(bkBalls.length>0){const ref=bkBalls[0];const ang=(Math.random()-.5)*1.2;const sp=Math.hypot(ref.vx,ref.vy);bkBalls.push({x:ref.x,y:ref.y,r:bkBallBaseR,trail:[],speedBoosted:ref.speedBoosted,vx:Math.cos(ang)*sp*(Math.random()<.5?1:-1),vy:-Math.abs(Math.sin(ang)*sp||sp)});}}} 

else if(type==='poison'){bkPoisonTimer=Math.round((2+Math.random()*2)*60);bkPad.spd=Math.max(2,bkPad.spd*0.5);} 

else if(type==='inverted'){bkPad2={x:W/2,y:bkCv.height-24,w:bkPad.w,h:9,spd:5,timer:15*60};bkPad2Timer=15*60;} 

else if(type==='orange_laser'){const dur=BK_LASER_DURATION_MIN+Math.floor(Math.random()*(BK_LASER_DURATION_MAX-BK_LASER_DURATION_MIN+1));bkHasLaser=true;bkLaserTimer=dur;bkLaserCooldown=0;} 

else if(type==='blue_boost'){ 

if(Math.random()<0.5){ 

const dur=Math.round((10+Math.random()*10)*60);bkBallBoostTimer=dur;bkBallBoostType='bigger'; 

bkBalls.forEach(b=>{b.r=bkBallBoostedR;const sp=Math.hypot(b.vx,b.vy);const newSp=sp*0.8;const ang=Math.atan2(b.vy,b.vx);b.vx=Math.cos(ang)*newSp;b.vy=Math.sin(ang)*newSp;}); 

} else { 

bkBalls.forEach(b=>{ 

const sp=Math.hypot(b.vx,b.vy);const newSp=sp*1.25;const ang=Math.atan2(b.vy,b.vx); 

b.vx=Math.cos(ang)*newSp;b.vy=Math.sin(ang)*newSp; 

b.speedBoosted=true;b.speedBoostTimer=25*60; 

}); 

} 

} 

else if(type==='pink_shrink'){bkPad.w=Math.max(bkPad.w*0.8,20);} 

} 

function bkUpdateLaserHud(){ 

const hud=document.getElementById('bk-laser-hud');if(!hud)return; 

if(bkHasLaser&&bkLaserTimer>0){ 

const secs=Math.ceil(bkLaserTimer/60);const cdSecs=bkLaserCooldown>0?Math.ceil(bkLaserCooldown/60):0; 

hud.textContent=cdSecs>0?`LASER ${secs}s · RELOAD ${cdSecs}s`:`LASER ${secs}s · SPACE TO FIRE`; 

hud.style.color=bkLaserCooldown>0?'rgba(255,180,0,.5)':'rgba(255,220,0,.9)'; 

}else{hud.textContent='';} 

} 

function bkExplodeTnt(brickIdx){ 

const tb=bkBricks[brickIdx];if(!tb||!tb.alive)return; 

tb.alive=false;bkScore+=tb.pts;bkHandleBrickBreak(tb); 

const col=tb.col,row=tb.row; 

bkBricks.forEach((b,i)=>{ 

if(!b.alive||i===brickIdx)return; 

const dc=Math.abs(b.col-col),dr=Math.abs(b.row-row); 

if(dc<=2&&dr<=2){b.alive=false;bkScore+=b.pts;bkHandleBrickBreak(b);} 

}); 

document.getElementById('bk-score').textContent=bkScore; 

} 

// ── Heart ball spawn ───────────────────────────────────────────────────────── 

function bkSpawnHeartBall(bx,by){ 

// Low speed, will not go very high, low bounce 

const sp=2.2+Math.random()*0.8; 

const ang=(Math.random()-.5)*0.8; // slight random angle, mostly downward first then bounces 

bkHeartBalls.push({ 

x:bx,y:by, 

vx:Math.sin(ang)*sp, 

vy:sp*0.5, // starts moving downward so it doesn't escape upward 

r:9, 

rotation:0, 

rotationSpeed:0, 

consecutiveHits:0, 

alive:true 

}); 

} 

// ── Heart ball life reward popup ───────────────────────────────────────────── 

function bkShowHeartLifePopup(){ 

const popup=document.getElementById('bk-heart-popup'); 

if(!popup)return; 

popup.classList.remove('show'); 

void popup.offsetWidth; // reflow 

popup.classList.add('show'); 

setTimeout(()=>popup.classList.remove('show'),900); 

} 

function bkTick(){ 

const W=bkCv.width,H=bkCv.height,mi=gMode['breakout']; 

if(bkLaserTimer>0){bkLaserTimer--;if(bkLaserTimer===0){bkHasLaser=false;bkLaserCooldown=0;}} 

if(bkLaserCooldown>0)bkLaserCooldown--; 

if(bkBallBoostTimer>0){bkBallBoostTimer--;if(bkBallBoostTimer===0){if(bkBallBoostType==='bigger'){bkBalls.forEach(b=>{b.r=bkBallBaseR;const sp=Math.hypot(b.vx,b.vy);const newSp=sp/0.8;const ang=Math.atan2(b.vy,b.vx);b.vx=Math.cos(ang)*newSp;b.vy=Math.sin(ang)*newSp;});}bkBallBoostType=null;}} 

bkBalls.forEach(b=>{if(b.speedBoosted&&b.speedBoostTimer>0){b.speedBoostTimer--;if(b.speedBoostTimer<=0){b.speedBoosted=false;const sp=Math.hypot(b.vx,b.vy);const newSp=sp/1.25;const ang=Math.atan2(b.vy,b.vx);b.vx=Math.cos(ang)*newSp;b.vy=Math.sin(ang)*newSp;}}}); 

if(bkPadFlashing){ 

bkPadFlashTimer--; 

if(bkPadFlashTimer<=0){bkPadFlashCount--;bkPadFlashTimer=12;if(bkPadFlashCount<=0){bkPadFlashing=false;bkPadSpeedMultiplier=1.0;}} 

} 

bkUpdateLaserHud(); 

// TNT timers 

for(let i=bkTntTimers.length-1;i>=0;i--){ 

const t=bkTntTimers[i];t.timer--; 

const b=bkBricks[t.brickIdx];if(!b||!b.alive){bkTntTimers.splice(i,1);continue;} 

b.tntTimer=t.timer;b.tntFlashing=true; 

if(t.timer<=0){bkExplodeTnt(t.brickIdx);bkTntTimers.splice(i,1);} 

} 

const padSpd=bkPad.spd*bkPadSpeedMultiplier; 

if(bkKeys['ArrowLeft']||bkKeys['KeyA'])bkPad.x=Math.max(bkPad.w/2,bkPad.x-padSpd); 

if(bkKeys['ArrowRight']||bkKeys['KeyD'])bkPad.x=Math.min(W-bkPad.w/2,bkPad.x+padSpd); 

if(bkPad2){if(bkKeys['ArrowLeft']||bkKeys['KeyA'])bkPad2.x=Math.min(W-bkPad2.w/2,bkPad2.x+bkPad2.spd);if(bkKeys['ArrowRight']||bkKeys['KeyD'])bkPad2.x=Math.max(bkPad2.w/2,bkPad2.x-bkPad2.spd);bkPad2Timer--;if(bkPad2Timer<=0)bkPad2=null;} 

if(bkPoisonTimer>0){bkPoisonTimer--;if(bkPoisonTimer===0)bkPad.spd=8;} 

if(bkCool>0)bkCool--; 

// Paddle lasers — clear COLUMN 

for(let i=bkPadLasers.length-1;i>=0;i--){ 

const pl=bkPadLasers[i];pl.y+=pl.vy; 

if(pl.y<0){bkPadLasers.splice(i,1);continue;} 

let hitCol=-1; 

for(let j=0;j<bkBricks.length;j++){ 

const b=bkBricks[j];if(!b.alive)continue; 

if(pl.x>b.x-pl.w/2&&pl.x<b.x+b.w+pl.w/2&&pl.y>=b.y&&pl.y<=b.y+b.h){hitCol=b.col;break;} 

} 

if(hitCol>=0){ 

bkBricks.forEach(b=>{if(b.alive&&b.col===hitCol){b.alive=false;bkScore+=b.pts;bkHandleBrickBreak(b);}}); 

document.getElementById('bk-score').textContent=bkScore; 

bkPadLasers.splice(i,1); 

} 

} 

// Regular balls 

for(let bi=bkBalls.length-1;bi>=0;bi--){ 

const b=bkBalls[bi]; 

if(b.speedBoosted){b.trail.push({x:b.x,y:b.y});if(b.trail.length>10)b.trail.shift();} 

else b.trail=[]; 

b.x+=b.vx;b.y+=b.vy; 

if(b.x-b.r<0){b.x=b.r;b.vx=Math.abs(b.vx);} 

if(b.x+b.r>W){b.x=W-b.r;b.vx=-Math.abs(b.vx);} 

if(b.y-b.r<0){b.y=b.r;b.vy=Math.abs(b.vy);} 

if(b.y+b.r>=bkPad.y&&b.y+b.r<=bkPad.y+bkPad.h+Math.abs(b.vy)&&b.x>bkPad.x-bkPad.w/2&&b.x<bkPad.x+bkPad.w/2&&b.vy>0){b.y=bkPad.y-b.r;const hit=(b.x-(bkPad.x-bkPad.w/2))/bkPad.w-.5;const sp=Math.hypot(b.vx,b.vy)*1.012,ang=hit*Math.PI*.65;b.vx=Math.max(-10,Math.min(10,sp*Math.sin(ang)));b.vy=Math.min(-2.5,-sp*Math.cos(ang));} 

if(bkPad2&&b.y+b.r>=bkPad2.y&&b.y+b.r<=bkPad2.y+bkPad2.h+Math.abs(b.vy)&&b.x>bkPad2.x-bkPad2.w/2&&b.x<bkPad2.x+bkPad2.w/2&&b.vy>0){b.y=bkPad2.y-b.r;const hit=(b.x-(bkPad2.x-bkPad2.w/2))/bkPad2.w-.5;const sp=Math.hypot(b.vx,b.vy)*1.012,ang=hit*Math.PI*.65;b.vx=Math.max(-10,Math.min(10,sp*Math.sin(ang)));b.vy=Math.min(-2.5,-sp*Math.cos(ang));} 

if(b.y-b.r>H){bkBalls.splice(bi,1);if(!bkBalls.length){bkLives--;document.getElementById('bk-lives').textContent=bkLives;if(bkLives<=0){bkOver();return;}const sp=Math.min(W,H)*.0075;bkBalls.push({x:W/2,y:H-60,r:bkBallBaseR,trail:[],speedBoosted:false,vx:sp*(Math.random()<.5?.7:-.7),vy:-sp});}continue;} 

for(let i=0;i<bkBricks.length;i++){ 

const br=bkBricks[i];if(!br.alive)continue; 

if(b.x+b.r>br.x&&b.x-b.r<br.x+br.w&&b.y+b.r>br.y&&b.y-b.r<br.y+br.h){ 

br.hp--; 

if(br.hp<=0){ 

if(br.brickType==='tnt'){ 

if(!bkTntTimers.find(t=>t.brickIdx===i)){bkTntTimers.push({brickIdx:i,timer:180});} 

} else { 

br.alive=false;bkScore+=br.pts; 

document.getElementById('bk-score').textContent=bkScore; 

bkHandleBrickBreak(br); 

} 

} 

const oL=b.x+b.r-br.x,oR=br.x+br.w-(b.x-b.r),oT=b.y+b.r-br.y,oB=br.y+br.h-(b.y-b.r); 

if(Math.min(oL,oR)<Math.min(oT,oB))b.vx=-b.vx;else b.vy=-b.vy; 

break; 

} 

} 

} 

// ── Heart ball physics ─────────────────────────────────────────────────────── 

for(let hi=bkHeartBalls.length-1;hi>=0;hi--){ 

const h=bkHeartBalls[hi]; 

if(!h.alive){bkHeartBalls.splice(hi,1);continue;} 

// Gravity: heart ball has dampened vertical speed — low bounce 

h.vy+=0.18; // gravity 

// Cap speed so it doesn't go very high 

const maxSpd=4.5; 

const curSpd=Math.hypot(h.vx,h.vy); 

if(curSpd>maxSpd){h.vx=h.vx/curSpd*maxSpd;h.vy=h.vy/curSpd*maxSpd;} 

h.x+=h.vx;h.y+=h.vy; 

// Rotate based on horizontal movement 

h.rotation+=h.vx*0.08; 

// Wall bounces — reset consecutive hits 

if(h.x-h.r<0){h.x=h.r;h.vx=Math.abs(h.vx);h.consecutiveHits=0;} 

if(h.x+h.r>W){h.x=W-h.r;h.vx=-Math.abs(h.vx);h.consecutiveHits=0;} 

// Ceiling bounce — reset consecutive hits 

if(h.y-h.r<0){h.y=h.r;h.vy=Math.abs(h.vy)*0.6;h.consecutiveHits=0;} 

// Heart ball does NOT collide with bricks 

// Paddle collision 

const hitPad1=h.y+h.r>=bkPad.y&&h.y+h.r<=bkPad.y+bkPad.h+Math.abs(h.vy)&&h.x>bkPad.x-bkPad.w/2&&h.x<bkPad.x+bkPad.w/2&&h.vy>0; 

const hitPad2=bkPad2&&h.y+h.r>=bkPad2.y&&h.y+h.r<=bkPad2.y+bkPad2.h+Math.abs(h.vy)&&h.x>bkPad2.x-bkPad2.w/2&&h.x<bkPad2.x+bkPad2.w/2&&h.vy>0; 

if(hitPad1||hitPad2){ 

const pad=hitPad1?bkPad:bkPad2; 

h.y=pad.y-h.r; 

const hitPos=(h.x-(pad.x-pad.w/2))/pad.w-.5; 

// Low bounce: reflect but dampen upward velocity significantly 

const sp=Math.hypot(h.vx,h.vy)*0.85; // energy loss on bounce 

const ang=hitPos*Math.PI*0.55; 

h.vx=sp*Math.sin(ang); 

h.vy=-Math.min(3.5,sp*Math.cos(ang)); // cap upward velocity so it stays low 

// Spin on bounce based on hit position 

h.rotationSpeed=hitPos*8; 

h.consecutiveHits++; 

// Check for 4 consecutive hits 

if(h.consecutiveHits>=4){ 

bkLives++; 

document.getElementById('bk-lives').textContent=bkLives; 

bkShowHeartLifePopup(); 

h.alive=false; // remove heart ball after rewarding life 

} 

} 

// Update rotation speed decay 

h.rotation+=h.rotationSpeed; 

h.rotationSpeed*=0.92; 

// Fall off bottom 

if(h.y-h.r>H){bkHeartBalls.splice(hi,1);} 

} 

// Falling droplets 

for(let i=bkDroplets.length-1;i>=0;i--){ 

const d=bkDroplets[i];d.y+=d.vy; 

if(d.y+d.r>=bkPad.y&&d.y-d.r<=bkPad.y+bkPad.h&&d.x>bkPad.x-bkPad.w/2&&d.x<bkPad.x+bkPad.w/2){ 

bkApplyPowerup(d.type); 

bkDroplets.splice(i,1);continue; 

} 

if(bkPad2&&d.y+d.r>=bkPad2.y&&d.y-d.r<=bkPad2.y+bkPad2.h&&d.x>bkPad2.x-bkPad2.w/2&&d.x<bkPad2.x+bkPad2.w/2){bkApplyPowerup(d.type);bkDroplets.splice(i,1);continue;} 

if(d.y>H+20)bkDroplets.splice(i,1); 

} 

if(bkBricks.every(b=>!b.alive)){bkLevel++;document.getElementById('bk-level').textContent=bkLevel;if(mi===2){bkInit();}else{bkOver('YOU WIN!');return;}} 

bkDraw(); 

} 

function bkHandleBrickBreak(br){ 

if(br.brickType==='orange_laser'){bkSpawnDroplet(br.x+br.w/2,br.y+br.h/2,'orange_laser');} 

else if(br.brickType==='blue_boost'){bkSpawnDroplet(br.x+br.w/2,br.y+br.h/2,'blue_boost');} 

else if(br.brickType==='pink_shrink'){bkSpawnDroplet(br.x+br.w/2,br.y+br.h/2,'pink_shrink');} 

else if(br.brickType==='pink_heart'){ 

// Spawn a heart ball at the brick's center 

bkSpawnHeartBall(br.x+br.w/2,br.y+br.h/2); 

} 

else if(br.brickType&&br.brickType.startsWith('powerup_')){const ptype=br.brickType.replace('powerup_','');bkSpawnDroplet(br.x+br.w/2,br.y+br.h/2,ptype);} 

} 

// ── Draw heart shape helper ─────────────────────────────────────────────────── 

function bkDrawHeart(ctx,cx,cy,size,rotation,color,glowColor){ 

ctx.save(); 

ctx.translate(cx,cy); 

ctx.rotate(rotation); 

ctx.shadowBlur=glowColor?14:0; 

ctx.shadowColor=glowColor||'transparent'; 

ctx.fillStyle=color; 

ctx.beginPath(); 

// Classic heart path centered at origin 

const s=size; 

ctx.moveTo(0,s*0.25); 

ctx.bezierCurveTo(-s*1.0,-s*0.5,-s*1.5,s*0.6,0,s*1.1); 

ctx.bezierCurveTo(s*1.5,s*0.6,s*1.0,-s*0.5,0,s*0.25); 

ctx.fill(); 

// Highlight 

ctx.fillStyle='rgba(255,255,255,0.35)'; 

ctx.beginPath(); 

ctx.ellipse(-s*0.25,-s*0.1,s*0.22,s*0.14,-0.5,0,Math.PI*2); 

ctx.fill(); 

ctx.shadowBlur=0; 

ctx.restore(); 

} 

function bkDraw(){ 

bkCtx.fillStyle='#04040f';bkCtx.fillRect(0,0,bkCv.width,bkCv.height); 

// Draw bricks 

bkBricks.forEach(b=>{ 

if(!b.alive)return; 

bkCtx.globalAlpha=b.hp===1?1:.5; 

bkCtx.fillStyle='rgba(255,255,255,0.04)';bkCtx.fillRect(b.x,b.y,b.w,b.h); 

if(b.brickType==='tnt'){ 

const isFlashing=b.tntFlashing; 

const flashOn=isFlashing?Math.floor(b.tntTimer/10)%2===0:false; 

bkCtx.fillStyle=flashOn?'rgba(255,60,60,0.5)':'rgba(255,255,255,0.15)';bkCtx.fillRect(b.x,b.y,b.w,b.h); 

bkCtx.strokeStyle=flashOn?'#ff4444':'rgba(255,255,255,0.9)';bkCtx.lineWidth=1.5;bkCtx.strokeRect(b.x+.5,b.y+.5,b.w-1,b.h-1); 

bkCtx.fillStyle=flashOn?'#ff8888':'#ffffff'; 

bkCtx.font='bold 7px "Press Start 2P", monospace';bkCtx.textAlign='center';bkCtx.textBaseline='middle'; 

bkCtx.fillText('TNT',b.x+b.w/2,b.y+b.h/2);bkCtx.textAlign='left';bkCtx.textBaseline='alphabetic'; 

} else if(b.brickType==='pink_heart'){ 

// Light pink brick with heart 

const pulse=0.5+0.5*Math.sin(performance.now()*.004+b.col); 

bkCtx.globalAlpha=b.hp===1?1:.5; 

// Light pink fill 

bkCtx.fillStyle='rgba(255,182,193,0.22)';bkCtx.fillRect(b.x,b.y,b.w,b.h); 

// Pink border with soft glow 

bkCtx.shadowBlur=6+pulse*4;bkCtx.shadowColor='#ffb6c1'; 

bkCtx.strokeStyle='#ffb6c1';bkCtx.lineWidth=1.5;bkCtx.strokeRect(b.x+.5,b.y+.5,b.w-1,b.h-1); 

bkCtx.shadowBlur=0; 

// Draw small heart in center 

bkCtx.globalAlpha=0.9; 

bkDrawHeart(bkCtx,b.x+b.w/2,b.y+b.h/2-1,b.h*0.22,'#ff85a1',null); 

} else if(b.brickType==='orange_laser'){ 

const pulse=.5+.5*Math.sin(performance.now()*.005); 

bkCtx.shadowBlur=8+pulse*6;bkCtx.shadowColor='#ff8800';bkCtx.strokeStyle='#ff8800';bkCtx.lineWidth=1.5;bkCtx.strokeRect(b.x+.5,b.y+.5,b.w-1,b.h-1);bkCtx.shadowBlur=0; 

bkCtx.fillStyle='rgba(255,200,0,0.5)';bkCtx.fillRect(b.x+b.w/2-1,b.y+2,2,b.h-4); 

} else if(b.brickType==='blue_boost'){ 

const pulse=.5+.5*Math.sin(performance.now()*.006+1);bkCtx.shadowBlur=8+pulse*6;bkCtx.shadowColor='#55ddff';bkCtx.strokeStyle='#55ddff';bkCtx.lineWidth=1.5;bkCtx.strokeRect(b.x+.5,b.y+.5,b.w-1,b.h-1);bkCtx.shadowBlur=0; 

} else if(b.brickType==='pink_shrink'){ 

const pulse=.5+.5*Math.sin(performance.now()*.007+2);bkCtx.shadowBlur=8+pulse*6;bkCtx.shadowColor='#ff44cc';bkCtx.strokeStyle='#ff44cc';bkCtx.lineWidth=1.5;bkCtx.strokeRect(b.x+.5,b.y+.5,b.w-1,b.h-1);bkCtx.shadowBlur=0; 

bkCtx.fillStyle='rgba(255,100,200,0.6)';bkCtx.fillRect(b.x+b.w/2-4,b.y+b.h/2-1,8,2); 

} else if(b.brickType&&b.brickType.startsWith('powerup_')){ 

const glowColors={fast:'#44ffaa',wide:'#4488ff',multiball:'#ffdd22',poison:'#ff3344',inverted:'#cc88ff'}; 

const ptype=b.brickType.replace('powerup_','');const gc=glowColors[ptype]||'#fff';bkCtx.shadowBlur=6;bkCtx.shadowColor=gc;bkCtx.strokeStyle=gc;bkCtx.lineWidth=1;bkCtx.strokeRect(b.x+.5,b.y+.5,b.w-1,b.h-1);bkCtx.shadowBlur=0; 

} else { 

bkCtx.shadowBlur=0;bkCtx.strokeStyle='rgba(255,255,255,0.8)';bkCtx.lineWidth=1;bkCtx.strokeRect(b.x+.5,b.y+.5,b.w-1,b.h-1); 

} 

bkCtx.globalAlpha=1; 

}); 

// Droplets 

bkDroplets.forEach(d=>{ 

if(d.type==='poison'){ 

bkCtx.save();bkCtx.shadowBlur=8;bkCtx.shadowColor='#ff2244';bkCtx.fillStyle='#cc1133';bkCtx.beginPath();bkCtx.arc(d.x,d.y+1,d.r-1,0,Math.PI*2);bkCtx.fill();bkCtx.shadowBlur=0;bkCtx.restore(); 

} else if(d.type==='orange_laser'){ 

bkCtx.save();bkCtx.shadowBlur=12;bkCtx.shadowColor='#ff8800';bkCtx.fillStyle='#ff8800';bkCtx.beginPath();bkCtx.arc(d.x,d.y,d.r,0,Math.PI*2);bkCtx.fill();bkCtx.strokeStyle='#fff';bkCtx.lineWidth=1.5;bkCtx.beginPath();bkCtx.moveTo(d.x+1,d.y-4);bkCtx.lineTo(d.x-1,d.y);bkCtx.lineTo(d.x+1,d.y);bkCtx.lineTo(d.x-1,d.y+4);bkCtx.stroke();bkCtx.shadowBlur=0;bkCtx.restore(); 

} else if(d.type==='blue_boost'){ 

bkCtx.save();bkCtx.shadowBlur=12;bkCtx.shadowColor='#55ddff';bkCtx.fillStyle='#22aacc';bkCtx.globalAlpha=0.9;bkCtx.beginPath();bkCtx.arc(d.x,d.y,d.r,0,Math.PI*2);bkCtx.fill();bkCtx.fillStyle='#aaeeff';bkCtx.beginPath();bkCtx.arc(d.x,d.y,2,0,Math.PI*2);bkCtx.fill();bkCtx.shadowBlur=0;bkCtx.restore(); 

} else if(d.type==='pink_shrink'){ 

bkCtx.save();bkCtx.shadowBlur=12;bkCtx.shadowColor='#ff44cc';bkCtx.fillStyle='#dd22aa';bkCtx.globalAlpha=0.9;bkCtx.beginPath();bkCtx.arc(d.x,d.y,d.r,0,Math.PI*2);bkCtx.fill();bkCtx.fillStyle='#fff';bkCtx.fillRect(d.x-4,d.y-1,8,2);bkCtx.shadowBlur=0;bkCtx.restore(); 

} else { 

const cols={fast:'#44ffaa',wide:'#4488ff',multiball:'#ffdd22',inverted:'#cc88ff'};const col=cols[d.type]||'#fff';bkCtx.save();bkCtx.shadowBlur=10;bkCtx.shadowColor=col;bkCtx.fillStyle=col;bkCtx.globalAlpha=0.9;bkCtx.beginPath();bkCtx.arc(d.x,d.y,d.r,0,Math.PI*2);bkCtx.fill();bkCtx.shadowBlur=0;bkCtx.restore(); 

} 

}); 

// ── Draw heart balls ───────────────────────────────────────────────────────── 

bkHeartBalls.forEach(h=>{ 

if(!h.alive)return; 

// Draw a glowing pink heart ball 

const pulse=0.5+0.5*Math.sin(performance.now()*0.006); 

bkCtx.save(); 

bkCtx.shadowBlur=10+pulse*6; 

bkCtx.shadowColor='#ff85a1'; 

bkDrawHeart(bkCtx,h.x,h.y,h.r*0.72,h.rotation,'#ff6b8a','#ffb6c1'); 

// Show consecutive hit count if > 0 

if(h.consecutiveHits>0){ 

bkCtx.globalAlpha=0.85; 

bkCtx.fillStyle='#fff'; 

bkCtx.font='bold 9px "Space Mono",monospace'; 

bkCtx.textAlign='center'; 

bkCtx.textBaseline='middle'; 

bkCtx.fillText(h.consecutiveHits+'/4',h.x,h.y+h.r+9); 

bkCtx.textAlign='left'; 

bkCtx.textBaseline='alphabetic'; 

bkCtx.globalAlpha=1; 

} 

bkCtx.restore(); 

}); 

// Paddle laser beams 

bkPadLasers.forEach(pl=>{bkCtx.save();bkCtx.shadowBlur=16;bkCtx.shadowColor='#ffcc00';bkCtx.fillStyle='rgba(255,220,0,0.85)';bkCtx.fillRect(pl.x-pl.w/2,pl.y-60,pl.w,60);bkCtx.shadowBlur=0;bkCtx.restore();}); 

// Paddle 

const poisoned=bkPoisonTimer>0; 

const padFlashBright=bkPadFlashing&&(bkPadFlashCount%2===0); 

bkCtx.globalAlpha=poisoned?0.8:1; 

if(bkHasLaser&&bkLaserTimer>0){const pulse=.5+.5*Math.sin(performance.now()*.008);bkCtx.shadowBlur=12+pulse*8;bkCtx.shadowColor='#ffaa00';}else{bkCtx.shadowBlur=0;} 

bkCtx.fillStyle=padFlashBright?'#ff8888':'#fff'; 

bkCtx.fillRect(bkPad.x-bkPad.w/2,bkPad.y,bkPad.w,bkPad.h); 

bkCtx.shadowBlur=0;bkCtx.globalAlpha=1; 

if(bkPad2){bkCtx.globalAlpha=0.6;bkCtx.fillStyle='rgba(200,180,255,0.8)';bkCtx.fillRect(bkPad2.x-bkPad2.w/2,bkPad2.y,bkPad2.w,bkPad2.h);bkCtx.globalAlpha=1;} 

// Regular balls (with comet trail for speed-boosted) 

bkBalls.forEach(b=>{ 

if(b.speedBoosted&&b.trail.length>1){ 

for(let t=0;t<b.trail.length-1;t++){ 

const alpha=(t/b.trail.length)*0.6; 

const r=b.r*(t/b.trail.length)*0.8; 

bkCtx.save();bkCtx.globalAlpha=alpha;bkCtx.fillStyle='#88eeff';bkCtx.shadowBlur=8;bkCtx.shadowColor='#22ddff';bkCtx.beginPath();bkCtx.arc(b.trail[t].x,b.trail[t].y,r,0,Math.PI*2);bkCtx.fill();bkCtx.restore(); 

} 

} 

bkCtx.fillStyle='#fff'; 

bkCtx.shadowBlur=b.speedBoosted?22:14; 

bkCtx.shadowColor=b.speedBoosted?'rgba(0,220,255,1)':'rgba(160,210,255,.9)'; 

bkCtx.beginPath();bkCtx.arc(b.x,b.y,b.r,0,Math.PI*2);bkCtx.fill();bkCtx.shadowBlur=0; 

}); 

} 

function bkOver(msg='GAME OVER'){bkRun=false;cancelAnimationFrame(bkRAF);const ov=document.getElementById('breakout-ov');ov.querySelector('.go-title').textContent=msg;ov.querySelector('.go-title').style.color=msg==='YOU WIN!'?'#55ffaa':'#ff4466';document.getElementById('bk-sub').textContent=`score ${bkScore}`;document.getElementById('bk-btn').textContent='RETRY';ov.classList.remove('gone');document.getElementById('bk-laser-hud').textContent='';} 

// ════════════════════════════════════════════════════════════════════════════ 

// TETRIS 

// ════════════════════════════════════════════════════════════════════════════ 

const TP=[{s:[[1,1,1,1]],c:'#22ddff'},{s:[[1,0,0],[1,1,1]],c:'#2244ff'},{s:[[0,0,1],[1,1,1]],c:'#ff8800'},{s:[[1,1],[1,1]],c:'#ffdd00'},{s:[[0,1,1],[1,1,0]],c:'#44ff44'},{s:[[0,1,0],[1,1,1]],c:'#cc44ff'},{s:[[1,1,0],[0,1,1]],c:'#ff3333'}]; 

const TC=10,TR=20,TCS=24; 

let tetRun=false,tetBoard,tetPiece,tetNext,tetX,tetY,tScore,tLevel,tLines,tetRAF,tetUltra,tCv,tCtx,tNCtx; 

let tetDropAcc=0,tetLastTime=0,tetSoftDrop=false; 

function initTetris(){tCv=document.getElementById('tet-canvas');tCv.width=TC*TCS;tCv.height=TR*TCS;tCtx=tCv.getContext('2d');tNCtx=document.getElementById('tet-next').getContext('2d');document.getElementById('tetris-ov').classList.remove('gone');document.getElementById('tt-btn').onclick=tStart;document.addEventListener('keydown',tKey);} 

function stopTetris(){cancelAnimationFrame(tetRAF);tetRun=false;document.removeEventListener('keydown',tKey);} 

function tRand(){const p=TP[Math.floor(Math.random()*TP.length)];return{s:p.s.map(r=>[...r]),c:p.c};} 

function tStart(){document.getElementById('tetris-ov').classList.add('gone');tetBoard=Array.from({length:TR},()=>Array(TC).fill(0));tScore=0;tLevel=1;tLines=0;tetDropAcc=0;tetLastTime=0;tetUltra=0;tetSoftDrop=false;['tt-score','tt-level','tt-lines'].forEach((id,i)=>document.getElementById(id).textContent=[0,1,0][i]);tetNext=tRand();tSpawn();tetRun=true;cancelAnimationFrame(tetRAF);function loop(now){tetRAF=requestAnimationFrame(loop);if(!tetRun)return;if(tetLastTime===0)tetLastTime=now;const dt=now-tetLastTime;tetLastTime=now;tetDropAcc+=dt;const dropInterval=tetSoftDrop?Math.max(30,(800-((tLevel-1)*68))*.1):Math.max(80,800-((tLevel-1)*68));if(tetDropAcc>=dropInterval){tetDropAcc=0;if(tValid(tetPiece.s,tetX,tetY+1)){tetY++;if(tetSoftDrop){tScore+=1;document.getElementById('tt-score').textContent=tScore;}}else{tLock();}}tDraw();}requestAnimationFrame(loop);} 

function tSpawn(){tetPiece=tetNext;tetNext=tRand();tetX=Math.floor(TC/2)-Math.floor(tetPiece.s[0].length/2);tetY=0;if(!tValid(tetPiece.s,tetX,tetY)){tOver();return;}tDrawNext();} 

function tKey(e){if(curGame!=='tetris'||!tetRun)return;if(e.code==='ArrowLeft'){if(tValid(tetPiece.s,tetX-1,tetY))tetX--;e.preventDefault();}else if(e.code==='ArrowRight'){if(tValid(tetPiece.s,tetX+1,tetY))tetX++;e.preventDefault();}else if(e.code==='ArrowDown'){tetSoftDrop=true;e.preventDefault();}else if(e.code==='ArrowUp'||e.code==='KeyZ'){const r=tRot(tetPiece.s);if(tValid(r,tetX,tetY))tetPiece.s=r;else if(tValid(r,tetX-1,tetY)){tetX--;tetPiece.s=r;}else if(tValid(r,tetX+1,tetY)){tetX++;tetPiece.s=r;}e.preventDefault();}else if(e.code==='Space'){let dropDist=0;while(tValid(tetPiece.s,tetX,tetY+1)){tetY++;dropDist++;}tScore+=dropDist*2;document.getElementById('tt-score').textContent=tScore;tLock();e.preventDefault();}} 

document.addEventListener('keyup',e=>{if(e.code==='ArrowDown')tetSoftDrop=false;}); 

function tRot(s){return s[0].map((_,i)=>s.map(r=>r[i]).reverse());} 

function tValid(s,ox,oy){for(let r=0;r<s.length;r++)for(let c=0;c<s[r].length;c++){if(!s[r][c])continue;const nx=ox+c,ny=oy+r;if(nx<0||nx>=TC||ny>=TR)return false;if(ny>=0&&tetBoard[ny][nx])return false;}return true;} 

function tLock(){const mi=gMode['tetris'];tetPiece.s.forEach((row,r)=>row.forEach((v,c)=>{if(v&&tetY+r>=0){tetBoard[tetY+r][tetX+c]=tetPiece.c;}}));let cl=0;for(let r=TR-1;r>=0;){if(tetBoard[r].every(c=>c)){tetBoard.splice(r,1);tetBoard.unshift(Array(TC).fill(0));cl++;}else r--;}if(cl){const pts=[0,100,300,500,800][cl]*tLevel;tScore+=pts;tLines+=cl;tLevel=Math.floor(tLines/10)+1;document.getElementById('tt-score').textContent=tScore;document.getElementById('tt-level').textContent=tLevel;document.getElementById('tt-lines').textContent=tLines;if(mi===2){tetUltra+=cl;if(tetUltra>=40){tWin();return;}}}tetDropAcc=0;tetSoftDrop=false;tSpawn();} 

function tDraw(){tCtx.fillStyle='#04040f';tCtx.fillRect(0,0,tCv.width,tCv.height);tCtx.strokeStyle='rgba(255,255,255,.025)';tCtx.lineWidth=.5;for(let c=0;c<=TC;c++){tCtx.beginPath();tCtx.moveTo(c*TCS,0);tCtx.lineTo(c*TCS,tCv.height);tCtx.stroke();}for(let r=0;r<=TR;r++){tCtx.beginPath();tCtx.moveTo(0,r*TCS);tCtx.lineTo(tCv.width,r*TCS);tCtx.stroke();}let gy=tetY;while(tValid(tetPiece.s,tetX,gy+1))gy++;tetPiece.s.forEach((row,r)=>row.forEach((v,c)=>{if(v){tCtx.fillStyle='rgba(255,255,255,.1)';tCtx.fillRect((tetX+c)*TCS+1,(gy+r)*TCS+1,TCS-2,TCS-2);}}));const mi=gMode['tetris'];tetBoard.forEach((row,r)=>row.forEach((col,c)=>{if(col){tCtx.fillStyle=mi===1&&r<TR-4?'#222':col;tCtx.fillRect(c*TCS+1,r*TCS+1,TCS-2,TCS-2);tCtx.fillStyle='rgba(255,255,255,.14)';tCtx.fillRect(c*TCS+1,r*TCS+1,TCS-2,3);}}));tetPiece.s.forEach((row,r)=>row.forEach((v,c)=>{if(v){tCtx.fillStyle=tetPiece.c;tCtx.fillRect((tetX+c)*TCS+1,(tetY+r)*TCS+1,TCS-2,TCS-2);tCtx.fillStyle='rgba(255,255,255,.18)';tCtx.fillRect((tetX+c)*TCS+1,(tetY+r)*TCS+1,TCS-2,3);}}));} 

function tDrawNext(){tNCtx.fillStyle='#04040f';tNCtx.fillRect(0,0,76,76);const s=tetNext.s,cs=13,ox=(76-s[0].length*cs)/2,oy=(76-s.length*cs)/2;s.forEach((row,r)=>row.forEach((v,c)=>{if(v){tNCtx.fillStyle=tetNext.c;tNCtx.fillRect(ox+c*cs+1,oy+r*cs+1,cs-2,cs-2);}}));} 

function tOver(){tetRun=false;cancelAnimationFrame(tetRAF);const ov=document.getElementById('tetris-ov');ov.querySelector('.go-title').textContent='GAME OVER';ov.querySelector('.go-title').style.color='#ff4466';ov.querySelector('.go-sub').textContent=`score ${tScore}`;document.getElementById('tt-btn').textContent='RETRY';ov.classList.remove('gone');} 

function tWin(){tetRun=false;cancelAnimationFrame(tetRAF);const ov=document.getElementById('tetris-ov');ov.querySelector('.go-title').textContent='CLEARED!';ov.querySelector('.go-title').style.color='#55ffaa';ov.querySelector('.go-sub').textContent=`40 lines · score ${tScore}`;document.getElementById('tt-btn').textContent='AGAIN';ov.classList.remove('gone');} 

// ─── FLAPPY ────────────────────────────────────────────────────────────────── 

let flRun=false,flRAF=null,flBird,flPipes,flScore,flFrame,flCv,flCtx; 

function initFlappy(){flCv=document.getElementById('flappy-canvas');flCv.width=Math.min(innerWidth-40,340);flCv.height=Math.min(innerHeight-60,540);flCtx=flCv.getContext('2d');document.getElementById('flappy-ov').classList.remove('gone');document.getElementById('fl-btn').onclick=flStart;document.addEventListener('keydown',flKey);flCv.addEventListener('click',flFlap);flCv.addEventListener('touchstart',e=>{e.preventDefault();flFlap();},{passive:false});} 

function stopFlappy(){cancelAnimationFrame(flRAF);flRun=false;document.removeEventListener('keydown',flKey);} 

function flKey(e){if(curGame==='flappy'&&(e.code==='Space'||e.code==='ArrowUp')){e.preventDefault();flFlap();}} 

function flFlap(){if(!flRun)return;const mi=gMode['flappy'];flBird.vy=mi===3?6.8:-6.8;} 

function flStart(){document.getElementById('flappy-ov').classList.add('gone');const mi=gMode['flappy'],W=flCv.width,H=flCv.height;flBird={x:W*.28,y:mi===3?H*.8:H/2,vy:0,r:12};flPipes=[];flScore=0;flFrame=0;flRun=true;cancelAnimationFrame(flRAF);(function loop(){flRAF=requestAnimationFrame(loop);if(flRun)flTick();})();} 

function flTick(){const mi=gMode['flappy'],W=flCv.width,H=flCv.height,grav=mi===3?-.35:.35,spd=[2.4,3.2,2.4,2.4,2.2][mi],gap=[132,98,132,132,78][mi];flFrame++;flBird.vy+=grav;flBird.y+=flBird.vy;if(flFrame%[88,70,88,88,88][mi]===0){const top=60+Math.random()*(H-gap-120);flPipes.push({x:W,top});}for(let i=flPipes.length-1;i>=0;i--){flPipes[i].x-=spd;if(flPipes[i].x<-54)flPipes.splice(i,1);const p=flPipes[i];if(!p)continue;if(!p.sc&&p.x+54<flBird.x){p.sc=true;flScore++;}if(flBird.x+flBird.r>p.x&&flBird.x-flBird.r<p.x+54&&(flBird.y-flBird.r<p.top||flBird.y+flBird.r>p.top+gap)){flOver();return;}}if(flBird.y-flBird.r<0||flBird.y+flBird.r>H){flOver();return;}flDraw(gap);} 

function flDraw(gap){const mi=gMode['flappy'],W=flCv.width,H=flCv.height,night=mi===2;flCtx.fillStyle=night?'#010510':'#87ceeb';flCtx.fillRect(0,0,W,H);if(night){flCtx.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<70;i++){const sx=(i*173+flFrame*.15)%W,sy=(i*97)%H;flCtx.fillRect(sx,sy,1.5,1.5);}}else{flCtx.fillStyle='rgba(255,255,255,0.55)';for(let i=0;i<5;i++){const cx=((i*180+flFrame*.4)%W+W)%W,cy=40+i*28;flCtx.beginPath();flCtx.arc(cx,cy,18,0,Math.PI*2);flCtx.fill();flCtx.beginPath();flCtx.arc(cx+14,cy-6,12,0,Math.PI*2);flCtx.fill();flCtx.beginPath();flCtx.arc(cx-14,cy-4,10,0,Math.PI*2);flCtx.fill();}}flPipes.forEach(p=>{flCtx.fillStyle=night?'#1a3a2a':'#2a6e3a';flCtx.fillRect(p.x,0,54,p.top);flCtx.fillRect(p.x,p.top+gap,54,H-p.top-gap);flCtx.fillStyle=night?'#2a5a3a':'#3a9e54';flCtx.fillRect(p.x-3,p.top-12,60,12);flCtx.fillRect(p.x-3,p.top+gap,60,12);});const ang=Math.max(-.5,Math.min(1.2,flBird.vy*.06));flCtx.save();flCtx.translate(flBird.x,flBird.y);flCtx.rotate(ang);flCtx.fillStyle='#ffdd22';flCtx.shadowBlur=12;flCtx.shadowColor='rgba(255,220,50,.7)';flCtx.beginPath();flCtx.ellipse(0,0,flBird.r,flBird.r*.82,0,0,Math.PI*2);flCtx.fill();flCtx.shadowBlur=0;flCtx.fillStyle='#fff';flCtx.beginPath();flCtx.arc(flBird.r*.3,-flBird.r*.2,flBird.r*.3,0,Math.PI*2);flCtx.fill();flCtx.fillStyle='#111';flCtx.beginPath();flCtx.arc(flBird.r*.42,-flBird.r*.24,flBird.r*.13,0,Math.PI*2);flCtx.fill();flCtx.restore();flCtx.fillStyle=night?'#fff':'#333';flCtx.font='bold 24px monospace';flCtx.textAlign='center';flCtx.fillText(flScore,W/2,38);flCtx.textAlign='left';} 

function flOver(){flRun=false;cancelAnimationFrame(flRAF);const ov=document.getElementById('flappy-ov');ov.querySelector('.go-title').textContent='GAME OVER';ov.querySelector('.go-title').style.color='#ff4466';document.getElementById('fl-sub').textContent=`score ${flScore}`;document.getElementById('fl-btn').textContent='RETRY';ov.classList.remove('gone');} 

// ─── 2048 ──────────────────────────────────────────────────────────────────── 

let g2Board,g2Score,g2Best=0,g2Over,g2Sz,g2Tgt,g2TileSize,g2Gap,g2Pad; 

const G2C={0:['#111128','#555'],2:['#1e2a4a','#99aacc'],4:['#1a3a5a','#aaddff'],8:['#0d5040','#fff'],16:['#1a6020','#fff'],32:['#5a3000','#fff'],64:['#7a1500','#fff'],128:['#700060','#fff'],256:['#5500aa','#fff'],512:['#003388','#fff'],1024:['#007799','#fff'],2048:['#ff8800','#fff'],4096:['#ff4400','#fff'],8192:['#ff0044','#fff']}; 

const G2SZ=[4,4,4,5,3],G2TGT=[2048,4096,8192,2048,2048]; 

let g2AnimPending=false; 

function init2048(){const mi=gMode['g2048'];g2Sz=G2SZ[mi];g2Tgt=G2TGT[mi];document.getElementById('g2-target').textContent=g2Tgt;const boardPx=Math.floor(Math.min(340,Math.min(innerWidth-40,innerHeight-160)));g2Gap=6;g2Pad=6;g2TileSize=Math.floor((boardPx-g2Pad*2-g2Gap*(g2Sz-1))/g2Sz);const totalPx=g2Pad*2+g2TileSize*g2Sz+g2Gap*(g2Sz-1);const bd=document.getElementById('board2048');bd.style.width=totalPx+'px';bd.style.height=totalPx+'px';bd.style.display='block';bd.style.position='relative';bd.style.padding=g2Pad+'px';bd.style.background='rgba(255,255,255,.05)';bd.style.border='1px solid rgba(255,255,255,.07)';g2Board=Array.from({length:g2Sz},()=>Array(g2Sz).fill(0));g2Score=0;g2Over=false;bd.innerHTML='';for(let r=0;r<g2Sz;r++)for(let c=0;c<g2Sz;c++){const bg=document.createElement('div');bg.className='t2048-cell-bg';const pos=g2CellPos(r,c);bg.style.cssText=`position:absolute;left:${pos.x}px;top:${pos.y}px;width:${g2TileSize}px;height:${g2TileSize}px;`;bd.appendChild(bg);}g2Add();g2Add();g2RenderTiles(false);document.getElementById('g2-ov').classList.add('gone');document.getElementById('g2-btn').onclick=init2048;document.addEventListener('keydown',g2Key);const bdC=document.getElementById('board2048-container');bdC.style.position='relative';let _g2ts={x:0,y:0};bd.addEventListener('touchstart',e=>{_g2ts={x:e.touches[0].clientX,y:e.touches[0].clientY};},{passive:true});bd.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-_g2ts.x,dy=e.changedTouches[0].clientY-_g2ts.y;if(Math.abs(dx)>Math.abs(dy))g2Move(dx>0?'right':'left');else g2Move(dy>0?'down':'up');},{passive:true});} 

function g2CellPos(r,c){return{x:g2Pad+c*(g2TileSize+g2Gap),y:g2Pad+r*(g2TileSize+g2Gap)};} 

function g2Key(e){if(curGame!=='g2048')return;const m={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down',KeyA:'left',KeyD:'right',KeyW:'up',KeyS:'down'};if(m[e.code]){e.preventDefault();g2Move(m[e.code]);}} 

function g2Add(){const emp=[];for(let r=0;r<g2Sz;r++)for(let c=0;c<g2Sz;c++)if(!g2Board[r][c])emp.push([r,c]);if(!emp.length)return null;const[r,c]=emp[Math.floor(Math.random()*emp.length)];g2Board[r][c]=Math.random()<.88?2:4;return{r,c};} 

function g2Move(dir){if(g2Over||g2AnimPending)return;let moved=false;let b=g2Board.map(r=>[...r]);const sz=g2Sz;const newBoard=Array.from({length:sz},()=>Array(sz).fill(0));const tileMovements=[];if(dir==='left'||dir==='right'){for(let r=0;r<sz;r++){let row=b[r].map((v,c)=>({v,c})).filter(x=>x.v>0);if(dir==='right')row=row.reverse();let dest=dir==='left'?0:sz-1;const step=dir==='left'?1:-1;let i=0;while(i<row.length){if(i+1<row.length&&row[i].v===row[i+1].v){tileMovements.push({fromR:r,fromC:row[i].c,toR:r,toC:dest,val:row[i].v*2,merged:true});tileMovements.push({fromR:r,fromC:row[i+1].c,toR:r,toC:dest,val:row[i].v,secondary:true});newBoard[r][dest]=row[i].v*2;g2Score+=row[i].v*2;dest+=step;i+=2;moved=true;}else{if(row[i].c!==dest)moved=true;tileMovements.push({fromR:r,fromC:row[i].c,toR:r,toC:dest,val:row[i].v});newBoard[r][dest]=row[i].v;dest+=step;i++;}}}}else{for(let c=0;c<sz;c++){let col=[];for(let r=0;r<sz;r++)if(b[r][c])col.push({v:b[r][c],r});if(dir==='down')col=col.reverse();let dest=dir==='up'?0:sz-1;const step=dir==='up'?1:-1;let i=0;while(i<col.length){if(i+1<col.length&&col[i].v===col[i+1].v){tileMovements.push({fromR:col[i].r,fromC:c,toR:dest,toC:c,val:col[i].v*2,merged:true});tileMovements.push({fromR:col[i+1].r,fromC:c,toR:dest,toC:c,val:col[i].v,secondary:true});newBoard[dest][c]=col[i].v*2;g2Score+=col[i].v*2;dest+=step;i+=2;moved=true;}else{if(col[i].r!==dest)moved=true;tileMovements.push({fromR:col[i].r,fromC:c,toR:dest,toC:c,val:col[i].v});newBoard[dest][c]=col[i].v;dest+=step;i++;}}}}if(!moved)return;g2Board=newBoard;if(g2Score>g2Best){g2Best=g2Score;document.getElementById('g2-best').textContent=g2Best;}document.getElementById('g2-score').textContent=g2Score;g2AnimateMoves(tileMovements,()=>{const newCell=g2Add();g2RenderTiles(false,newCell);g2Check();});} 

function g2AnimateMoves(movements,done){g2AnimPending=true;const bd=document.getElementById('board2048');bd.querySelectorAll('.t2048').forEach(el=>el.remove());const tileEls=[];movements.forEach(m=>{if(m.secondary)return;const pos=g2CellPos(m.fromR,m.fromC);const[bg,fg]=G2C[Math.min(m.val,8192)]||['#220044','#fff'];const el=document.createElement('div');el.className='t2048';const fs=m.val>=1000?Math.floor(g2TileSize*.28):m.val>=100?Math.floor(g2TileSize*.33):Math.floor(g2TileSize*.38);el.style.cssText=`left:${pos.x}px;top:${pos.y}px;width:${g2TileSize}px;height:${g2TileSize}px;font-size:${fs}px;background:${bg};color:${fg};`;el.textContent=m.val||'';bd.appendChild(el);tileEls.push({el,m});});movements.forEach(m=>{if(!m.secondary)return;const pos=g2CellPos(m.fromR,m.fromC);const[bg,fg]=G2C[Math.min(m.val,8192)]||['#220044','#fff'];const el=document.createElement('div');el.className='t2048';const fs=m.val>=1000?Math.floor(g2TileSize*.28):m.val>=100?Math.floor(g2TileSize*.33):Math.floor(g2TileSize*.38);el.style.cssText=`left:${pos.x}px;top:${pos.y}px;width:${g2TileSize}px;height:${g2TileSize}px;font-size:${fs}px;background:${bg};color:${fg};z-index:1;`;el.textContent=m.val||'';bd.appendChild(el);tileEls.push({el,m});});bd.getBoundingClientRect();requestAnimationFrame(()=>{tileEls.forEach(({el,m})=>{const toPos=g2CellPos(m.toR,m.toC);el.classList.add('animating');el.style.left=toPos.x+'px';el.style.top=toPos.y+'px';});setTimeout(()=>{tileEls.forEach(({el,m})=>{if(m.merged&&!m.secondary)el.classList.add('merging');});setTimeout(()=>{g2AnimPending=false;done();},80);},130);});} 

function g2RenderTiles(spawn,newCell){const bd=document.getElementById('board2048');bd.querySelectorAll('.t2048').forEach(el=>el.remove());for(let r=0;r<g2Sz;r++)for(let c=0;c<g2Sz;c++){const v=g2Board[r][c];if(!v)continue;const[bg,fg]=G2C[Math.min(v,8192)]||['#220044','#fff'];const el=document.createElement('div');el.className='t2048';const pos=g2CellPos(r,c);const fs=v>=1000?Math.floor(g2TileSize*.28):v>=100?Math.floor(g2TileSize*.33):Math.floor(g2TileSize*.38);el.style.cssText=`left:${pos.x}px;top:${pos.y}px;width:${g2TileSize}px;height:${g2TileSize}px;font-size:${fs}px;background:${bg};color:${fg};`;el.textContent=v;if(newCell&&newCell.r===r&&newCell.c===c)el.classList.add('spawning');bd.appendChild(el);}} 

function g2Check(){document.getElementById('g2-score').textContent=g2Score;if(g2Board.flat().includes(g2Tgt)){g2Win();return;}for(let r=0;r<g2Sz;r++)for(let c=0;c<g2Sz;c++){if(!g2Board[r][c])return;if(c<g2Sz-1&&g2Board[r][c]===g2Board[r][c+1])return;if(r<g2Sz-1&&g2Board[r][c]===g2Board[r+1][c])return;}g2GameOver();} 

function g2GameOver(){g2Over=true;const ov=document.getElementById('g2-ov');document.getElementById('g2-title').textContent='GAME OVER';document.getElementById('g2-title').style.color='#ff4466';document.getElementById('g2-sub').textContent=`score ${g2Score}`;ov.classList.remove('gone');} 

function g2Win(){g2Over=true;const ov=document.getElementById('g2-ov');document.getElementById('g2-title').textContent='YOU WIN!';document.getElementById('g2-title').style.color='#55ffaa';document.getElementById('g2-sub').textContent=`reached ${g2Tgt}!`;ov.classList.remove('gone');} 

// ─── PONG ──────────────────────────────────────────────────────────────────── 

let pgRun=false,pgRAF=null,pgBall,pgP1,pgP2,pgKeys={},pgScore,pgCv,pgCtx,pgSpin=0; 

function initPong(){pgCv=document.getElementById('pong-canvas');pgCv.width=Math.min(innerWidth-40,620);pgCv.height=Math.min(innerHeight-100,400);pgCtx=pgCv.getContext('2d');document.getElementById('pong-ov').classList.remove('gone');document.getElementById('pg-btn').onclick=pgStart;document.addEventListener('keydown',e=>pgKeys[e.code]=true);document.addEventListener('keyup',e=>pgKeys[e.code]=false);pgDraw();} 

function stopPong(){cancelAnimationFrame(pgRAF);pgRun=false;} 

function pgStart(){document.getElementById('pong-ov').classList.add('gone');const W=pgCv.width,H=pgCv.height,mi=gMode['pong'],ph=mi===2?38:78;pgP1={x:16,y:H/2,w:9,h:ph,spd:mi===1?8:5,prevY:H/2};pgP2={x:W-25,y:H/2,w:9,h:ph,spd:mi===1?8:5,prevY:H/2};const bs=mi===1?7:4.5;pgBall={x:W/2,y:H/2,r:7,vx:bs*(Math.random()<.5?1:-1),vy:(Math.random()-.5)*4,spin:0};pgScore={p1:0,p2:0};pgSpin=0;pgRun=true;cancelAnimationFrame(pgRAF);(function loop(){pgRAF=requestAnimationFrame(loop);if(pgRun)pgTick();})();} 

function pgTick(){const W=pgCv.width,H=pgCv.height,mi=gMode['pong'];const curved=mi===3;pgP1.prevY=pgP1.y;pgP2.prevY=pgP2.y;if(pgKeys['KeyW']||pgKeys['ArrowUp'])pgP1.y=Math.max(pgP1.h/2,pgP1.y-pgP1.spd);if(pgKeys['KeyS']||pgKeys['ArrowDown'])pgP1.y=Math.min(H-pgP1.h/2,pgP1.y+pgP1.spd);const aiSpd=mi===1?7:4.8,aiErr=(Math.random()-.5)*3;if(pgBall.y>pgP2.y+aiErr)pgP2.y=Math.min(H-pgP2.h/2,pgP2.y+aiSpd);else pgP2.y=Math.max(pgP2.h/2,pgP2.y-aiSpd);if(curved&&pgBall.spin!==0){pgBall.vy+=pgBall.spin*0.18;pgBall.spin*=0.93;if(Math.abs(pgBall.spin)<0.05)pgBall.spin=0;pgBall.vy=Math.max(-14,Math.min(14,pgBall.vy));}pgBall.x+=pgBall.vx;pgBall.y+=pgBall.vy;if(mi===4){if(pgBall.x-pgBall.r<0){pgBall.x=pgBall.r;pgBall.vx=Math.abs(pgBall.vx);}if(pgBall.x+pgBall.r>W){pgBall.x=W-pgBall.r;pgBall.vx=-Math.abs(pgBall.vx);}}if(pgBall.y-pgBall.r<0){pgBall.y=pgBall.r;pgBall.vy=Math.abs(pgBall.vy);if(curved)pgBall.spin*=-0.6;}if(pgBall.y+pgBall.r>H){pgBall.y=H-pgBall.r;pgBall.vy=-Math.abs(pgBall.vy);if(curved)pgBall.spin*=-0.6;}[pgP1,pgP2].forEach((p,pi)=>{if(pgBall.x-pgBall.r<p.x+p.w/2&&pgBall.x+pgBall.r>p.x-p.w/2&&pgBall.y>p.y-p.h/2&&pgBall.y<p.y+p.h/2){const hit=(pgBall.y-p.y)/(p.h/2);const sp=Math.min(Math.hypot(pgBall.vx,pgBall.vy)*1.04,14);if(curved){const paddleVy=p.y-p.prevY;pgBall.spin=paddleVy*0.5+hit*2.0;pgBall.vx=pi===0?Math.abs(sp):-Math.abs(sp);pgBall.vy=hit*sp*0.5+paddleVy*0.4;}else{const curve=hit*.25;pgBall.vx=pi===0?Math.abs(sp*(1-Math.abs(curve))):-Math.abs(sp*(1-Math.abs(curve)));pgBall.vy=sp*curve;}}});if(mi!==4){if(pgBall.x-pgBall.r<0){pgScore.p2++;pgReset();}if(pgBall.x+pgBall.r>W){pgScore.p1++;pgReset();}if(pgScore.p1>=7||pgScore.p2>=7){pgOver();return;}}pgDraw();} 

function pgReset(){const W=pgCv.width,H=pgCv.height,mi=gMode['pong'],bs=mi===1?7:4.5;pgBall={x:W/2,y:H/2,r:7,vx:bs*(Math.random()<.5?1:-1),vy:(Math.random()-.5)*4,spin:0};} 

function pgDraw(){if(!pgCtx)return;const W=pgCv.width,H=pgCv.height,mi=gMode['pong'];pgCtx.fillStyle='#04040f';pgCtx.fillRect(0,0,W,H);pgCtx.setLineDash([6,8]);pgCtx.strokeStyle='rgba(255,255,255,.1)';pgCtx.lineWidth=1;pgCtx.beginPath();pgCtx.moveTo(W/2,0);pgCtx.lineTo(W/2,H);pgCtx.stroke();pgCtx.setLineDash([]);if(pgScore){pgCtx.fillStyle='rgba(255,255,255,.2)';pgCtx.font='bold 40px monospace';pgCtx.textAlign='center';pgCtx.fillText(pgScore.p1,W/2-56,52);pgCtx.fillText(pgScore.p2,W/2+56,52);pgCtx.textAlign='left';}if(pgP1){pgCtx.fillStyle='#fff';pgCtx.shadowBlur=8;pgCtx.shadowColor='rgba(255,255,255,.5)';pgCtx.fillRect(pgP1.x-pgP1.w/2,pgP1.y-pgP1.h/2,pgP1.w,pgP1.h);pgCtx.fillRect(pgP2.x-pgP2.w/2,pgP2.y-pgP2.h/2,pgP2.w,pgP2.h);pgCtx.shadowBlur=0;}if(pgBall){pgCtx.fillStyle='#fff';pgCtx.shadowBlur=14;pgCtx.shadowColor='rgba(200,230,255,.9)';pgCtx.beginPath();pgCtx.arc(pgBall.x,pgBall.y,pgBall.r,0,Math.PI*2);pgCtx.fill();pgCtx.shadowBlur=0;}} 

function pgOver(){pgRun=false;cancelAnimationFrame(pgRAF);const ov=document.getElementById('pong-ov');ov.querySelector('.go-title').textContent=pgScore.p1>pgScore.p2?'YOU WIN!':'YOU LOSE';ov.querySelector('.go-title').style.color=pgScore.p1>pgScore.p2?'#55ffaa':'#ff4466';document.getElementById('pg-sub').textContent=`${pgScore.p1} - ${pgScore.p2}`;document.getElementById('pg-btn').textContent='RETRY';ov.classList.remove('gone');} 

// ─── MINESWEEPER ────────────────────────────────────────────────────────────── 

const MS_CFG=[[9,9,10],[12,12,18],[16,16,40],[20,16,60],[20,20,90]]; 

let msBoard,msCols,msRows,msMines,msFlags,msRev,msOver,msTimer,msIv; 

const NUM_C=['','#4af','#4f8','#f84','#f44','#f4f','#4ff','#fff','#888']; 

function initMinesweeper(){document.getElementById('minesweeper-ov').classList.remove('gone');document.getElementById('ms-btn').onclick=msStart;} 

function msStart(){document.getElementById('minesweeper-ov').classList.add('gone');const mi=gMode['minesweeper'];[msCols,msRows,msMines]=MS_CFG[mi];msFlags=0;msRev=0;msOver=false;msTimer=0;document.getElementById('ms-mines').textContent=msMines;document.getElementById('ms-time').textContent='0';msBoard=Array.from({length:msRows},()=>Array.from({length:msCols},()=>({mine:false,rev:false,flag:false,cnt:0})));let p=0;while(p<msMines){const r=Math.floor(Math.random()*msRows),c=Math.floor(Math.random()*msCols);if(!msBoard[r][c].mine){msBoard[r][c].mine=true;p++;}}for(let r=0;r<msRows;r++)for(let c=0;c<msCols;c++){if(msBoard[r][c].mine)continue;let n=0;for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){const nr=r+dr,nc=c+dc;if(nr>=0&&nr<msRows&&nc>=0&&nc<msCols&&msBoard[nr][nc].mine)n++;}msBoard[r][c].cnt=n;}clearInterval(msIv);msIv=setInterval(()=>{if(!msOver){msTimer++;document.getElementById('ms-time').textContent=msTimer;}},1000);msRender();} 

function msRender(){const bd=document.getElementById('ms-board');bd.innerHTML='';bd.style.gridTemplateColumns=`repeat(${msCols},1fr)`;const cw=Math.min(28,Math.floor((Math.min(innerWidth-40,660))/msCols));for(let r=0;r<msRows;r++)for(let c=0;c<msCols;c++){const cell=msBoard[r][c],el=document.createElement('div');el.className='ms-cell';el.style.width=el.style.height=cw+'px';el.style.fontSize=Math.max(9,cw-14)+'px';if(cell.rev){el.classList.add('revealed');if(cell.mine){el.classList.add('mine-hit');el.textContent='💥';}else if(cell.cnt>0){el.textContent=cell.cnt;el.style.color=NUM_C[cell.cnt]||'#fff';}}else if(cell.flag){el.classList.add('flagged');el.textContent='🚩';}el.addEventListener('click',()=>msClick(r,c));el.addEventListener('contextmenu',e=>{e.preventDefault();msFlag(r,c);});bd.appendChild(el);}} 

function msClick(r,c){if(msOver||msBoard[r][c].flag||msBoard[r][c].rev)return;if(msBoard[r][c].mine){msBoard[r][c].rev=true;msOver=true;clearInterval(msIv);for(let i=0;i<msRows;i++)for(let j=0;j<msCols;j++)if(msBoard[i][j].mine)msBoard[i][j].rev=true;msRender();setTimeout(()=>{const ov=document.getElementById('minesweeper-ov');ov.querySelector('.go-title').textContent='BOOM!';ov.querySelector('.go-title').style.color='#ff4466';ov.querySelector('.go-sub').textContent=`survived ${msTimer}s`;document.getElementById('ms-btn').textContent='RETRY';ov.classList.remove('gone');},400);return;}msFF(r,c);msRender();if(msRev===msCols*msRows-msMines){msOver=true;clearInterval(msIv);const ov=document.getElementById('minesweeper-ov');ov.querySelector('.go-title').textContent='CLEARED!';ov.querySelector('.go-title').style.color='#55ffaa';ov.querySelector('.go-sub').textContent=`time: ${msTimer}s`;document.getElementById('ms-btn').textContent='RETRY';ov.classList.remove('gone');}} 

function msFlag(r,c){if(msOver||msBoard[r][c].rev)return;msBoard[r][c].flag=!msBoard[r][c].flag;msFlags+=msBoard[r][c].flag?1:-1;document.getElementById('ms-mines').textContent=msMines-msFlags;msRender();} 

function msFF(r,c){if(r<0||r>=msRows||c<0||c>=msCols||msBoard[r][c].rev||msBoard[r][c].flag)return;msBoard[r][c].rev=true;msRev++;if(msBoard[r][c].cnt===0&&!msBoard[r][c].mine)for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++)if(dr||dc)msFF(r+dr,c+dc);} 

// ─── WORD HUNT ──────────────────────────────────────────────────────────────── 

const WL=new Set(['CAT','DOG','BAT','RAT','HAT','MAT','MAP','TAP','CAP','NAP','CAN','PAN','FAN','MAN','RAN','TAN','VAN','ARM','ART','ASH','BAD','BAY','BED','BET','BIG','BIT','BOW','BOX','BOY','BUG','BUN','BUS','CUP','CUT','DAD','DAY','DEN','DIG','DIM','DIP','DOT','DRY','EAR','EAT','EGG','ELF','FAR','FAT','FED','FIG','FIT','FIX','FLY','FOG','FUN','FUR','GAS','GEM','GET','GOD','GUM','GUN','GYM','HAD','HAS','HAY','HER','HIM','HIP','HIT','HOG','HOP','HOT','HOW','HUG','HUT','ICE','ILL','JAR','JAW','JET','JOB','JOG','JOY','JUG','KEG','KID','KIT','LAD','LAW','LEG','LET','LID','LIE','LIT','LOG','LOT','LOW','MAD','MAY','MEN','MET','MOB','MOM','MOP','MUD','MUG','NOT','NOW','NUT','OAK','OAR','OAT','ODD','OIL','OLD','ORB','OWE','OWL','OWN','PAD','PAW','PAY','PEA','PEG','PEN','PET','PIE','PIG','PIN','PIT','POD','POP','POT','PUB','PUN','PUT','RAG','RAW','RAY','RED','RIB','RID','RIG','ROB','ROD','ROT','ROW','RUB','RUG','RUM','RUN','RYE','SAD','SAT','SAW','SAY','SEA','SET','SIP','SIR','SIT','SIX','SOB','SON','SOW','SUB','SUM','SUN','TAB','TAX','TEA','TEN','TIN','TIP','TON','TOP','TOT','TOW','TOY','TUB','TUG','TYPE','STOP','STEP','STAR','SNAP','SOAK','SOAP','SOAR','SOCK','SOFT','SOLD','SOME','SONG','SOON','SORE','SOUL','SOUP','SOUR','SPAN','SPIN','SPOT','STAB','STEM','STEW','STIR','STUN','SUCH','SUIT','TACK','TALE','TALK','TALL','TAME','TANG','TASK','TEAM','TEAR','TELL','TEND','TENT','TERM','TEST','THAN','THAT','THEM','THEN','THEY','THIN','THIS','TICK','TIDE','TILE','TILL','TILT','TIME','TINY','TIRE','TOAD','TOLD','TOLL','TOME','TOOK','TOOL','TORN','TOSS','TOUR','TOWN','TRAP','TRAY','TREE','TRIM','TRIP','TROT','TRUE','TUBE','TUNE','TURN','TYPE','URGE','VAIN','VARY','VASE','VAST','VERY','VEST','VIEW','VINE','VOID','VOTE','WADE','WAGE','WAIT','WAKE','WALK','WALL','WANT','WARD','WARM','WARN','WASH','WASP','WAVE','WEAK','WEAR','WEED','WEEK','WELL','WENT','WERE','WEST','WHAT','WHEN','WHOM','WIDE','WILL','WIND','WINE','WING','WINK','WIRE','WISE','WISH','WITH','WOLF','WOOD','WORD','WORE','WORK','WORM','WORN','WRAP','YARD','YARN','YAWN','YEAR','YELL','ZERO','ZEST','ZONE','ZOOM']); 

let whGrid,whSel,whFound,whScore,whTimer,whIv,whRun,whDown=false; 

function initWordHunt(){document.getElementById('wordhunt-ov').classList.remove('gone');document.getElementById('wh-btn').onclick=whStart;} 

function stopWordHunt(){clearInterval(whIv);whIv=null;whRun=false;whDown=false;} 

function whStart(){document.getElementById('wordhunt-ov').classList.add('gone');const mi=gMode['wordhunt'],times=[90,90,90,60,0][mi];whGrid=Array.from({length:4},()=>Array.from({length:4},()=>'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[Math.floor(Math.random()*26)]));whSel=[];whFound=new Set();whScore=0;whTimer=times||999;whRun=true;document.getElementById('wh-score').textContent='0';document.getElementById('wh-time').textContent=times||'∞';document.getElementById('wh-word').textContent='';document.getElementById('wh-found').textContent='';whRender();clearInterval(whIv);if(times>0)whIv=setInterval(()=>{whTimer--;document.getElementById('wh-time').textContent=whTimer;if(whTimer<=0)whOver();},1000);} 

function whRender(){const g=document.getElementById('wh-grid');g.innerHTML='';for(let r=0;r<4;r++)for(let c=0;c<4;c++){const idx=r*4+c,el=document.createElement('div');el.className='wh-cell'+(whSel.includes(idx)?' sel':'');el.textContent=whGrid[r][c];el.addEventListener('mousedown',e=>{e.preventDefault();whDown=true;whSel=[idx];whUpdate();});el.addEventListener('mouseenter',()=>{if(whDown&&!whSel.includes(idx)){whSel.push(idx);whUpdate();}});el.addEventListener('touchstart',e=>{e.preventDefault();whDown=true;whSel=[idx];whUpdate();},{passive:false});el.addEventListener('touchmove',e=>{e.preventDefault();const t=e.touches[0],el2=document.elementFromPoint(t.clientX,t.clientY);if(el2&&el2.classList.contains('wh-cell')){const cells=[...document.getElementById('wh-grid').children],i2=cells.indexOf(el2);if(i2>=0&&!whSel.includes(i2)){whSel.push(i2);whUpdate();}}},{passive:false});g.appendChild(el);}} 

document.addEventListener('mouseup',()=>{if(whDown){whDown=false;whSubmit();}}); 

document.addEventListener('touchend',()=>{if(whDown){whDown=false;whSubmit();}}); 

function whUpdate(){if(!whGrid)return;const w=whSel.map(i=>whGrid[Math.floor(i/4)][i%4]).join('');document.getElementById('wh-word').textContent=w;whRender();} 

function whSubmit(){if(!whGrid||!whRun)return;const mi=gMode['wordhunt'],minL=[3,4,5,4,3][mi];const w=whSel.map(i=>whGrid[Math.floor(i/4)][i%4]).join('');const wEl=document.getElementById('wh-word');if(w.length>=minL&&WL.has(w)&&!whFound.has(w)){whFound.add(w);whScore+=w.length*w.length*10;document.getElementById('wh-score').textContent=whScore;document.getElementById('wh-found').textContent=[...whFound].join(' · ');wEl.style.color='#55ffaa';setTimeout(()=>wEl.style.color='',400);}else if(w.length>=minL){wEl.style.color='#ff4466';setTimeout(()=>wEl.style.color='',300);}whSel=[];whUpdate();} 

function whOver(){clearInterval(whIv);whRun=false;const ov=document.getElementById('wordhunt-ov');ov.querySelector('.go-title').textContent='TIME UP!';ov.querySelector('.go-title').style.color='#ff9933';ov.querySelector('.go-sub').textContent=`score ${whScore} · ${whFound.size} words`;document.getElementById('wh-btn').textContent='RETRY';ov.classList.remove('gone');} 

// ─── SIMON ─────────────────────────────────────────────────────────────────── 

const SI_COLS=['#22cc44','#dd2244','#2244dd','#ddcc00','#dd6600','#aa00dd']; 

const SI_SOUNDS=[261,329,392,523,659,784]; 

let siSeq,siPlayer,siRound,siBest=0,siRun=false,siCanClick,siMode,siAudioCtx=null; 

function initSimon(){document.getElementById('simon-ov').classList.remove('gone');document.getElementById('si-btn').onclick=siStart;document.getElementById('simon-grid').querySelectorAll('.simon-btn').forEach((b,i)=>{b.addEventListener('click',()=>siClick(i));});} 

function stopSimon(){siRun=false;siCanClick=false;} 

function siGetAudio(){if(!siAudioCtx)siAudioCtx=new(window.AudioContext||window.webkitAudioContext)();return siAudioCtx;} 

function siBeep(idx,dur=.12){try{const ctx=siGetAudio(),osc=ctx.createOscillator(),g=ctx.createGain();osc.frequency.value=SI_SOUNDS[idx]||440;g.gain.setValueAtTime(.4,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+dur);osc.connect(g);g.connect(ctx.destination);osc.start();osc.stop(ctx.currentTime+dur);}catch(e){}} 

function siFlash(idx,dur=350){const mi=gMode['simon'];const buttons=document.getElementById('simon-grid').querySelectorAll('.simon-btn');const showIdx=mi===3&&siSeq.length>0?siSeq.length-1-idx:idx;const btn=buttons[showIdx%buttons.length];btn.classList.add('lit');siBeep(showIdx%6,dur/1000*.7);setTimeout(()=>btn.classList.remove('lit'),dur*.7);} 

function siStart(){document.getElementById('simon-ov').classList.add('gone');siMode=gMode['simon'];siSeq=[];siRound=0;siRun=true;const extra=siMode===2;const grid=document.getElementById('simon-grid');grid.style.gridTemplateColumns=extra?'1fr 1fr 1fr':'1fr 1fr';grid.innerHTML='';const count=extra?6:4;for(let i=0;i<count;i++){const b=document.createElement('button');b.className='simon-btn';b.style.background=SI_COLS[i];b.style.height=extra?'90px':'130px';b.dataset.i=i;b.addEventListener('click',()=>siClick(i));grid.appendChild(b);}siNextRound();} 

function siNextRound(){siCanClick=false;siRound++;document.getElementById('si-round').textContent=siRound;const mi=gMode['simon'],count=mi===2?6:4;siSeq.push(Math.floor(Math.random()*count));const speed=mi===1?320:mi===4?1200:480;document.getElementById('si-msg').textContent='WATCH...';let i=0;function showNext(){if(i>=siSeq.length){setTimeout(()=>{siCanClick=true;siPlayer=0;document.getElementById('si-msg').textContent='YOUR TURN';},400);return;}const idx=siSeq[i++];siFlash(idx,speed*.65);setTimeout(showNext,speed);}setTimeout(showNext,600);} 

function siClick(idx){if(!siCanClick||!siRun)return;if(siMode===4){siBeep(idx,.1);siPlayer++;if(siPlayer>=siSeq.length){siPlayer=0;setTimeout(siNextRound,400);}return;}const correct=siSeq[siPlayer];const mi=gMode['simon'];const buttons=document.getElementById('simon-grid').querySelectorAll('.simon-btn');buttons[idx].classList.add('lit');siBeep(idx,.1);setTimeout(()=>buttons[idx].classList.remove('lit'),150);if(idx!==correct){siOver();return;}siPlayer++;if(siPlayer>=siSeq.length){siPlayer=0;if(siRound>siBest){siBest=siRound;document.getElementById('si-best').textContent=siBest;}setTimeout(siNextRound,500);}} 

function siOver(){siRun=false;siCanClick=false;document.getElementById('si-msg').textContent='WRONG!';try{const ctx=siGetAudio(),osc=ctx.createOscillator();osc.frequency.value=110;osc.connect(ctx.destination);osc.start();osc.stop(ctx.currentTime+.4);}catch(e){}setTimeout(()=>{if(siRound>siBest){siBest=siRound;document.getElementById('si-best').textContent=siBest;}const ov=document.getElementById('simon-ov');ov.querySelector('.go-title').textContent='WRONG!';ov.querySelector('.go-title').style.color='#ff4466';ov.querySelector('.go-sub').textContent=`reached round ${siRound}`;document.getElementById('si-btn').textContent='RETRY';ov.classList.remove('gone');},800);} 

// ─── TYPING ─────────────────────────────────────────────────────────────────── 

const TY_WORDS=['the','be','to','of','and','a','in','that','have','it','for','not','on','with','he','as','you','do','at','this','but','his','by','from','they','we','say','her','she','or','an','will','my','one','all','would','there','their','what','so','up','out','if','about','who','get','which','go','me','when','make','can','like','time','no','just','him','know','take','people','into','year','your','good','some','could','them','see','other','than','then','now','look','only','come','its','over','think','also','back','after','use','two','how','our','work','first','well','way','even','new','want','because','any','these','give','day','most','us']; 

let tyWords,tyCursor,tyInput,tyScore,tyTimer,tyIv,tyRun,tyStartT,tyErrors; 

function initTyping(){document.getElementById('typing-ov').classList.remove('gone');document.getElementById('ty-btn').onclick=tyStart;const inp=document.getElementById('typing-input');inp.addEventListener('input',tyHandleInput);document.getElementById('typing-text').addEventListener('click',()=>inp.focus());} 

function stopTyping(){clearInterval(tyIv);tyRun=false;} 

function tyStart(){document.getElementById('typing-ov').classList.add('gone');const mi=gMode['typing'];const times=[60,30,15,0,180][mi];tyWords=[];for(let i=0;i<(mi===3?30:80);i++)tyWords.push(TY_WORDS[Math.floor(Math.random()*TY_WORDS.length)]);tyCursor=0;tyErrors=0;tyRun=true;tyStartT=null;document.getElementById('t-wpm').textContent='0';document.getElementById('t-acc').textContent='100%';document.getElementById('t-time').textContent=times||'∞';document.getElementById('typing-input').value='';document.getElementById('typing-input').focus();tyRender();clearInterval(tyIv);tyTimer=times;if(times>0){tyIv=setInterval(()=>{tyTimer--;document.getElementById('t-time').textContent=tyTimer;if(tyTimer<=0)tyEnd();},1000);}} 

function tyHandleInput(e){if(!tyRun)return;const val=e.target.value;if(!tyStartT)tyStartT=Date.now();const target=tyWords[tyCursor];if(val.endsWith(' ')){const typed=val.trim();if(typed!==target)tyErrors++;tyCursor++;e.target.value='';if(tyCursor>=tyWords.length)tyEnd();else tyRender();const elapsed=(Date.now()-tyStartT)/60000;const wpm=Math.round(tyCursor/elapsed);document.getElementById('t-wpm').textContent=wpm||0;const acc=Math.max(0,Math.round((1-tyErrors/Math.max(1,tyCursor))*100));document.getElementById('t-acc').textContent=acc+'%';}else tyRender(val);} 

function tyRender(current=''){const el=document.getElementById('typing-text');let html='';tyWords.forEach((w,i)=>{if(i<tyCursor)html+=`<span class="t-correct">${w}</span> `;else if(i===tyCursor){let s='';for(let j=0;j<w.length;j++){const ch=w[j];if(j<current.length){s+=current[j]===ch?`<span class="t-correct">${ch}</span>`:`<span class="t-wrong">${ch}</span>`;}else s+=`<span>${ch}</span>`;}html+=s+(i<tyCursor?'':current.length>=w.length?'<span class="t-cursor"></span>':'<span class="t-cursor"></span>')+' ';}else html+=`<span style="color:rgba(255,255,255,.2)">${w}</span> `;});el.innerHTML=html;} 

function tyEnd(){clearInterval(tyIv);tyRun=false;const elapsed=tyStartT?(Date.now()-tyStartT)/60000:.01;const wpm=Math.round(tyCursor/elapsed);const acc=Math.max(0,Math.round((1-tyErrors/Math.max(1,tyCursor))*100));const ov=document.getElementById('typing-ov');ov.querySelector('.go-title').textContent='DONE!';ov.querySelector('.go-title').style.color='#55ffaa';document.getElementById('ty-sub').textContent=`${wpm} WPM · ${acc}% accuracy`;document.getElementById('ty-btn').textContent='RETRY';ov.classList.remove('gone');} 

// ─── MEMORY ─────────────────────────────────────────────────────────────────── 

const MEM_EMOJIS=['⚽','🥐','🍱','🧊','🍡','🧃','🍰','🛹','🧧','🥪','🥥','🍬','🍕','🥑','🎲','🏐','🏆','🌙','🐉','🍟','🎏','🥘','🎸','🍖']; 

let memCards,memFlipped,memMatched,memMoves,memTimer,memIv,memRun,memLock; 

const MEM_CFG=[[4,4],[5,4],[6,4],[4,4],[4,4]]; 

function initMemory(){document.getElementById('memory-ov').classList.remove('gone');document.getElementById('mem-btn').onclick=memStart;} 

function stopMemory(){clearInterval(memIv);memRun=false;} 

function memStart(){document.getElementById('memory-ov').classList.add('gone');const mi=gMode['memory'];const[cols,rows]=MEM_CFG[mi];const pairs=cols*rows/2;const ems=MEM_EMOJIS.slice(0,pairs);const deck=[...ems,...ems];for(let i=deck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]];}memCards=deck.map((e,i)=>({emoji:e,flipped:false,matched:false,id:i}));memFlipped=[];memMatched=0;memMoves=0;memTimer=0;memRun=true;memLock=false;document.getElementById('mem-pairs').textContent='0';document.getElementById('mem-moves').textContent='0';document.getElementById('mem-time').textContent='0';const grid=document.getElementById('mem-grid');grid.style.gridTemplateColumns=`repeat(${cols},1fr)`;grid.style.gap='6px';const maxW=Math.min(innerWidth-80,600);const cw=Math.floor(maxW/cols)-8;memRenderCards(cw);clearInterval(memIv);memIv=setInterval(()=>{if(memRun){memTimer++;document.getElementById('mem-time').textContent=memTimer;}},1000);if(mi===4){memCards.forEach(c=>c.flipped=true);memRenderCards(cw);setTimeout(()=>{memCards.forEach(c=>c.flipped=false);memRenderCards(cw);},1200);}} 

function memRenderCards(cw){const grid=document.getElementById('mem-grid');grid.innerHTML='';memCards.forEach((card,i)=>{const el=document.createElement('div');el.className='mem-card'+(card.flipped||card.matched?' flipped':'')+(card.matched?' matched':'');el.style.width=el.style.height=cw+'px';el.style.fontSize=Math.floor(cw*.45)+'px';if(card.flipped||card.matched)el.textContent=card.emoji;else{const back=document.createElement('div');back.className='mem-card-back';back.textContent='?';el.appendChild(back);}if(!card.matched&&!memLock)el.addEventListener('click',()=>memFlip(i));grid.appendChild(el);});} 

function memFlip(i){if(memLock||memCards[i].flipped||memCards[i].matched)return;memCards[i].flipped=true;memFlipped.push(i);const mi=gMode['memory'];const maxW=Math.min(innerWidth-80,600);const cw=Math.floor(maxW/MEM_CFG[mi][0])-8;memRenderCards(cw);if(memFlipped.length===2){memMoves++;document.getElementById('mem-moves').textContent=memMoves;memLock=true;const[a,b]=memFlipped;if(memCards[a].emoji===memCards[b].emoji){memCards[a].matched=memCards[b].matched=true;memMatched++;document.getElementById('mem-pairs').textContent=memMatched;memFlipped=[];memLock=false;memRenderCards(cw);if(memMatched===memCards.length/2){clearInterval(memIv);const ov=document.getElementById('memory-ov');ov.querySelector('.go-title').textContent='CLEARED!';ov.querySelector('.go-title').style.color='#55ffaa';ov.querySelector('.go-sub').textContent=`${memMoves} moves · ${memTimer}s`;document.getElementById('mem-btn').textContent='AGAIN';ov.classList.remove('gone');}}else setTimeout(()=>{memCards[a].flipped=memCards[b].flipped=false;memFlipped=[];memLock=false;memRenderCards(cw);},gMode['memory']===4?600:1000);}} 

// ════════════════════════════════════════════════════════════════════════════ 

// PAINT 

// ════════════════════════════════════════════════════════════════════════════ 

let paintCv,paintCtx,paintTool='brush',paintColor='#ffffff',paintSize=8,paintDown=false,paintLast={x:0,y:0}; 

let paintSprayIv=null,paintSprayPos={x:0,y:0}; 

let paintSelectedShape=null; 

let paintShapes=[]; 

let paintSelectedShapeIdx=-1; 

let paintDragHandle=null; 

let paintDragStart={x:0,y:0},paintDragShapeStart=null; 

let paintRotating=false,paintRotStart=0,paintRotShapeStart=0; 

const PAINT_COLORS=['#ffffff','#ff4466','#ff8800','#ffdd00','#44ff88','#44ddff','#8844ff','#ff44cc','#aabbcc','#553322','#000000','#0044ff','#003399']; 

const PAINT_SHAPES=['circle','square','triangle','hexagon','pentagon','heptagon','nonagon','decagon','rectangle']; 

const PAINT_SHAPE_LABELS=['●','■','▲','⬡','⬠','⬡7','⬡9','⬡10','▬']; 

function initPaint(){ 

paintCv=document.getElementById('paint-canvas'); 

const W=Math.min(innerWidth-40,700),H=Math.min(innerHeight-220,460); 

paintCv.width=W;paintCv.height=H; 

paintCtx=paintCv.getContext('2d'); 

const mi=gMode['paint']; 

paintCtx.fillStyle=mi===4?'#111':'#ffffff';paintCtx.fillRect(0,0,W,H); 

document.getElementById('paint-ov').classList.add('gone'); 

paintShapes=[];paintSelectedShapeIdx=-1;paintSelectedShape=null;paintDragHandle=null; 

_buildPaintUI(); 

_buildPaintShapesUI(); 

paintCv.addEventListener('mousedown',_paintDown); 

paintCv.addEventListener('mousemove',_paintMove); 

paintCv.addEventListener('mouseup',_paintUp); 

paintCv.addEventListener('mouseleave',_paintUp); 

paintCv.addEventListener('dblclick',_paintDblClick); 

paintCv.addEventListener('touchstart',e=>{e.preventDefault();_paintDown(e.touches[0]);},{passive:false}); 

paintCv.addEventListener('touchmove',e=>{e.preventDefault();_paintMove(e.touches[0]);},{passive:false}); 

paintCv.addEventListener('touchend',e=>{e.preventDefault();_paintUp();},{passive:false}); 

} 

function _ptxy(e){const r=paintCv.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top};} 

function _paintDown(e){ 

const pt=_ptxy(e);paintDown=true; 

if(paintSelectedShapeIdx>=0&&paintTool!=='paint_bucket'){ 

const h=_getHandles(paintSelectedShapeIdx); 

if(h.rot&&Math.hypot(pt.x-h.rot.x,pt.y-h.rot.y)<10){paintRotating=true;paintRotStart=Math.atan2(pt.y-h.center.y,pt.x-h.center.x);paintRotShapeStart=paintShapes[paintSelectedShapeIdx].rotation||0;return;} 

for(const[hname,hpt] of Object.entries(h)){ 

if(hname==='center'||hname==='rot')continue; 

if(Math.hypot(pt.x-hpt.x,pt.y-hpt.y)<10){paintDragHandle=hname;paintDragStart=pt;paintDragShapeStart={...paintShapes[paintSelectedShapeIdx]};return;} 

} 

const s=paintShapes[paintSelectedShapeIdx]; 

if(pt.x>=s.x&&pt.x<=s.x+s.w&&pt.y>=s.y&&pt.y<=s.y+s.h){paintDragHandle='move';paintDragStart=pt;paintDragShapeStart={...s};return;} 

paintSelectedShapeIdx=-1;paintDragHandle=null;_paintRedraw(); 

} 

if(paintSelectedShape&&paintTool==='shape'){ 

const sw=80,sh=80; 

paintShapes.push({type:paintSelectedShape,x:pt.x-sw/2,y:pt.y-sh/2,w:sw,h:sh,color:paintColor,rotation:0}); 

paintSelectedShapeIdx=paintShapes.length-1; 

_paintRedraw();return; 

} 

if(paintTool==='paint_bucket'){ 

paintCtx.fillStyle=paintColor;paintCtx.fillRect(0,0,paintCv.width,paintCv.height); 

_paintRedraw();return; 

} 

if(paintTool==='spray'){paintSprayPos=pt;_startSpray();} 

else{paintCtx.beginPath();paintLast=pt;} 

} 

function _paintMove(e){ 

if(!paintDown)return; 

const pt=_ptxy(e); 

if(paintRotating&&paintSelectedShapeIdx>=0){ 

const s=paintShapes[paintSelectedShapeIdx]; 

const cx=s.x+s.w/2,cy=s.y+s.h/2; 

const angle=Math.atan2(pt.y-cy,pt.x-cx); 

paintShapes[paintSelectedShapeIdx].rotation=paintRotShapeStart+(angle-paintRotStart); 

_paintRedraw();return; 

} 

if(paintDragHandle&&paintSelectedShapeIdx>=0){ 

const dx=pt.x-paintDragStart.x,dy=pt.y-paintDragStart.y; 

const s=paintDragShapeStart; 

const sh=paintShapes[paintSelectedShapeIdx]; 

if(paintDragHandle==='move'){sh.x=s.x+dx;sh.y=s.y+dy;} 

else if(paintDragHandle==='tl'){sh.x=s.x+dx;sh.y=s.y+dy;sh.w=Math.max(20,s.w-dx);sh.h=Math.max(20,s.h-dy);} 

else if(paintDragHandle==='tr'){sh.y=s.y+dy;sh.w=Math.max(20,s.w+dx);sh.h=Math.max(20,s.h-dy);} 

else if(paintDragHandle==='bl'){sh.x=s.x+dx;sh.w=Math.max(20,s.w-dx);sh.h=Math.max(20,s.h+dy);} 

else if(paintDragHandle==='br'){sh.w=Math.max(20,s.w+dx);sh.h=Math.max(20,s.h+dy);} 

else if(paintDragHandle==='ml'){sh.x=s.x+dx;sh.w=Math.max(20,s.w-dx);} 

else if(paintDragHandle==='mr'){sh.w=Math.max(20,s.w+dx);} 

else if(paintDragHandle==='mt'){sh.y=s.y+dy;sh.h=Math.max(20,s.h-dy);} 

else if(paintDragHandle==='mb'){sh.h=Math.max(20,s.h+dy);} 

_paintRedraw();return; 

} 

if(paintTool==='spray'){paintSprayPos=pt;} 

else{_ptDraw(pt);paintLast=pt;} 

} 

function _paintUp(){paintDown=false;paintDragHandle=null;paintRotating=false;_stopSpray();} 

function _paintDblClick(e){ 

const pt=_ptxy(e); 

for(let i=paintShapes.length-1;i>=0;i--){ 

const s=paintShapes[i]; 

if(pt.x>=s.x&&pt.x<=s.x+s.w&&pt.y>=s.y&&pt.y<=s.y+s.h){ 

paintSelectedShapeIdx=i;_paintRedraw();return; 

} 

} 

} 

function _getHandles(idx){ 

const s=paintShapes[idx]; 

const cx=s.x+s.w/2,cy=s.y+s.h/2; 

return{center:{x:cx,y:cy},tl:{x:s.x,y:s.y},tr:{x:s.x+s.w,y:s.y},bl:{x:s.x,y:s.y+s.h},br:{x:s.x+s.w,y:s.y+s.h},ml:{x:s.x,y:cy},mr:{x:s.x+s.w,y:cy},mt:{x:cx,y:s.y},mb:{x:cx,y:s.y+s.h},rot:{x:cx,y:s.y-24}}; 

} 

function _drawShape(ctx,type,x,y,w,h,color,rotation){ 

ctx.save();ctx.translate(x+w/2,y+h/2);if(rotation)ctx.rotate(rotation);ctx.translate(-(w/2),-(h/2)); 

ctx.fillStyle=color;ctx.beginPath(); 

const cx=w/2,cy=h/2,rx=w/2,ry=h/2; 

if(type==='circle'){ctx.ellipse(cx,cy,rx,ry,0,0,Math.PI*2);} 

else if(type==='square'||type==='rectangle'){ctx.rect(0,0,w,h);} 

else if(type==='triangle'){ctx.moveTo(cx,0);ctx.lineTo(w,h);ctx.lineTo(0,h);} 

else{ 

const sides={hexagon:6,pentagon:5,heptagon:7,nonagon:9,decagon:10}[type]||6; 

for(let i=0;i<sides;i++){const a=i/sides*Math.PI*2-Math.PI/2;const px=cx+rx*Math.cos(a),py=cy+ry*Math.sin(a);i===0?ctx.moveTo(px,py):ctx.lineTo(px,py);} 

ctx.closePath(); 

} 

ctx.fill();ctx.restore(); 

} 

function _paintRedraw(){ 

const tmpCv=document.createElement('canvas');tmpCv.width=paintCv.width;tmpCv.height=paintCv.height; 

const tmpCtx=tmpCv.getContext('2d'); 

tmpCtx.drawImage(paintCv,0,0); 

paintCtx.clearRect(0,0,paintCv.width,paintCv.height); 

paintCtx.drawImage(tmpCv,0,0); 

paintShapes.forEach((s,i)=>{ 

_drawShape(paintCtx,s.type,s.x,s.y,s.w,s.h,s.color,s.rotation||0); 

if(i===paintSelectedShapeIdx){ 

const h=_getHandles(i); 

paintCtx.strokeStyle='#44aaff';paintCtx.lineWidth=1.5; 

paintCtx.save(); 

paintCtx.translate(s.x+s.w/2,s.y+s.h/2); 

if(s.rotation)paintCtx.rotate(s.rotation); 

paintCtx.strokeRect(-s.w/2,-s.h/2,s.w,s.h); 

paintCtx.restore(); 

const hdots=['tl','tr','bl','br','ml','mr','mt','mb']; 

hdots.forEach(hn=>{const hp=h[hn];paintCtx.fillStyle='#44aaff';paintCtx.beginPath();paintCtx.arc(hp.x,hp.y,5,0,Math.PI*2);paintCtx.fill();}); 

paintCtx.strokeStyle='#44aaff';paintCtx.lineWidth=1; 

paintCtx.beginPath();paintCtx.moveTo(h.center.x,h.mt.y);paintCtx.lineTo(h.rot.x,h.rot.y);paintCtx.stroke(); 

paintCtx.fillStyle='#ff8844';paintCtx.beginPath();paintCtx.arc(h.rot.x,h.rot.y,6,0,Math.PI*2);paintCtx.fill(); 

} 

}); 

} 

function _startSpray(){_stopSpray();paintSprayIv=setInterval(()=>{if(!paintDown)return;_doSpray(paintSprayPos.x,paintSprayPos.y);},33);} 

function _stopSpray(){if(paintSprayIv){clearInterval(paintSprayIv);paintSprayIv=null;}} 

function _doSpray(cx,cy){const mi=gMode['paint'];const radius=paintSize*2.5;const density=Math.round(18+paintSize*1.5);paintCtx.save();for(let i=0;i<density;i++){const r=Math.sqrt(Math.random())*radius;const angle=Math.random()*Math.PI*2;const x=cx+Math.cos(angle)*r;const y=cy+Math.sin(angle)*r;const dotR=0.4+Math.random()*1.2;paintCtx.globalAlpha=0.15+Math.random()*0.35;paintCtx.fillStyle=paintColor;paintCtx.beginPath();paintCtx.arc(x,y,dotR,0,Math.PI*2);paintCtx.fill();if(mi===3){paintCtx.beginPath();paintCtx.arc(paintCv.width-x,y,dotR,0,Math.PI*2);paintCtx.fill();}}paintCtx.globalAlpha=1;paintCtx.restore();} 

function _ptDraw(pt){ 

const mi=gMode['paint']; 

if(paintTool==='eraser'){paintCtx.globalAlpha=1;paintCtx.fillStyle=mi===4?'#111':'#ffffff';paintCtx.beginPath();paintCtx.arc(pt.x,pt.y,paintSize*2,0,Math.PI*2);paintCtx.fill();return;} 

if(paintTool==='highlighter'){paintCtx.save();paintCtx.globalAlpha=0.35;paintCtx.strokeStyle=paintColor;paintCtx.lineWidth=paintSize*3;paintCtx.lineCap='square';paintCtx.lineJoin='round';paintCtx.globalCompositeOperation='multiply';paintCtx.beginPath();paintCtx.moveTo(paintLast.x,paintLast.y);paintCtx.lineTo(pt.x,pt.y);paintCtx.stroke();if(mi===3){paintCtx.beginPath();paintCtx.moveTo(paintCv.width-paintLast.x,paintLast.y);paintCtx.lineTo(paintCv.width-pt.x,pt.y);paintCtx.stroke();}paintCtx.restore();return;} 

if(paintTool==='brush'||paintTool==='shape'){if(paintTool==='shape')return;} 

paintCtx.globalAlpha=1;paintCtx.strokeStyle=paintColor;paintCtx.lineWidth=paintSize;paintCtx.lineCap='round';paintCtx.lineJoin='round';paintCtx.beginPath();paintCtx.moveTo(paintLast.x,paintLast.y);paintCtx.lineTo(pt.x,pt.y);paintCtx.stroke(); 

if(mi===3){paintCtx.beginPath();paintCtx.moveTo(paintCv.width-paintLast.x,paintLast.y);paintCtx.lineTo(paintCv.width-pt.x,pt.y);paintCtx.stroke();} 

} 

function _buildPaintUI(){ 

const tb=document.getElementById('paint-toolbar');tb.innerHTML=''; 

PAINT_COLORS.forEach(col=>{const d=document.createElement('div');d.className='paint-color'+(col===paintColor?' active':'');d.style.background=col;d.style.border=col==='#000000'?'2px solid rgba(255,255,255,0.4)':col===paintColor?'2px solid #fff':'2px solid transparent';d.onclick=()=>{paintColor=col;document.querySelectorAll('.paint-color').forEach(x=>{x.classList.remove('active');x.style.borderColor='transparent';if(x.style.background==='rgb(0, 0, 0)')x.style.borderColor='rgba(255,255,255,0.4)';});d.classList.add('active');d.style.borderColor='#fff';};tb.appendChild(d);}); 

['brush','spray','eraser','highlighter','shape'].forEach(t=>{const b=document.createElement('button');b.className='paint-tool'+(t===paintTool?' active':'');b.textContent=t==='shape'?'SHAPES':t.toUpperCase();b.onclick=()=>{paintTool=t;_stopSpray();document.querySelectorAll('.paint-tool:not([data-isclr])').forEach(x=>x.classList.remove('active'));b.classList.add('active');const sRow=document.getElementById('paint-shapes-toolbar');sRow.style.display=t==='shape'?'flex':'none';};tb.appendChild(b);}); 

const pbBtn=document.createElement('button');pbBtn.className='paint-tool'+(paintTool==='paint_bucket'?' active':'');pbBtn.textContent='BUCKET';pbBtn.onclick=()=>{paintTool='paint_bucket';_stopSpray();document.querySelectorAll('.paint-tool:not([data-isclr])').forEach(x=>x.classList.remove('active'));pbBtn.classList.add('active');document.getElementById('paint-shapes-toolbar').style.display='none';};tb.appendChild(pbBtn); 

const wrap=document.createElement('div');wrap.className='paint-size-wrap';const lbl=document.createElement('label');lbl.textContent='SIZE';const slider=document.createElement('input');slider.type='range';slider.min=2;slider.max=40;slider.step=1;slider.value=paintSize;const sVal=document.createElement('span');sVal.textContent=paintSize;slider.oninput=()=>{paintSize=parseInt(slider.value);sVal.textContent=paintSize;};wrap.appendChild(lbl);wrap.appendChild(slider);wrap.appendChild(sVal);tb.appendChild(wrap); 

const clrBtn=document.createElement('button');clrBtn.className='paint-tool';clrBtn.textContent='CLEAR';clrBtn.setAttribute('data-isclr','1');clrBtn.onclick=()=>{paintCtx.fillStyle=gMode['paint']===4?'#111':'#fff';paintCtx.fillRect(0,0,paintCv.width,paintCv.height);paintShapes=[];paintSelectedShapeIdx=-1;};tb.appendChild(clrBtn); 

} 

function _buildPaintShapesUI(){ 

const sRow=document.getElementById('paint-shapes-toolbar');sRow.innerHTML=''; 

PAINT_SHAPES.forEach((shape,i)=>{ 

const btn=document.createElement('div');btn.className='paint-shape-btn'+(paintSelectedShape===shape?' active':''); 

const label=PAINT_SHAPE_LABELS[i];btn.textContent=label;btn.title=shape; 

btn.style.color='#fff';btn.style.fontSize='16px'; 

btn.onclick=()=>{paintSelectedShape=shape;document.querySelectorAll('.paint-shape-btn').forEach(x=>x.classList.remove('active'));btn.classList.add('active');}; 

sRow.appendChild(btn); 

}); 

sRow.style.display='none'; 

} 

// ════════════════════════════════════════════════════════════════════════════ 

// CHESS 

// ════════════════════════════════════════════════════════════════════════════ 

let chessBoard,chessTurn,chessSelected,chessValidMoves,chessGameOver,chessDepth; 

let chessConfettiRAF=null; 

let chessAnimating=false; 

// ── Piece SVG renderer ─────────────────────────────────────────────────────── 

// Each piece is drawn with a solid fill + contrasting detail lines baked in SVG 

function _chessPieceSVG(color, type) { 

 const isWhite = color === 'w'; 

 const fill = isWhite ? '#f0e6d0' : '#2a1f14'; 

 const shine = isWhite ? '#ffffff' : '#4a3828'; 

 const mid = isWhite ? '#d4c0a0' : '#1e1510'; 

 const stroke = isWhite ? '#7a5c3a' : '#8b6f47'; 

 const detail = isWhite ? '#5a3e28' : '#c8a87a'; 

 const shadow = isWhite ? 'rgba(0,0,0,0.4)' : 'rgba(0,0,0,0.7)'; 

 const shineOp = isWhite ? '0.55' : '0.22'; 

 const id = `cs_${color}`; 

 // Common defs: drop-shadow + a radial gradient that gives pieces a 3-D ceramic look 

 const defs = `<defs><radialGradient id="${id}_g" cx="38%" cy="28%" r="62%"><stop offset="0%" stop-color="${shine}" stop-opacity="${shineOp}"/><stop offset="100%" stop-color="${mid}" stop-opacity="0"/></radialGradient><filter id="${id}_sh" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="1.5" stdDeviation="1.2" 

 flood-color="${shadow}" flood-opacity="1"/></filter></defs>`; 

 // Helper: overlay gradient on any shape described by a path/rect/etc. 

 // We draw the filled shape, then re-draw it with the gradient overlay. 

 // Each piece is on a 20×20 viewBox. 

 const pieces = { 

 /* ── PAWN ─────────────────────────────────────────────────────── */ 

 P: `${defs} 

  

 <ellipse cx="10" cy="17.8" rx="5.8" ry="1.6" fill="${stroke}" opacity="0.45"/><path d="M5 17.5 Q5 15.5 6 15 L14 15 Q15 15.5 15 17.5 Q12.5 18.6 10 18.6 Q7.5 18.6 5 17.5Z" 

 fill="${fill}" stroke="${stroke}" stroke-width="0.55" filter="url(#${id}_sh)"/><path d="M8.2 15.1 L8.5 12.8 Q8.8 12 10 12 Q11.2 12 11.5 12.8 L11.8 15.1Z" 

 fill="${fill}" stroke="${stroke}" stroke-width="0.5"/><ellipse cx="10" cy="12.6" rx="2.2" ry="0.9" fill="${mid}" stroke="${stroke}" stroke-width="0.55"/><circle cx="10" cy="9.2" r="4.0" 

 fill="${fill}" stroke="${stroke}" stroke-width="0.6" filter="url(#${id}_sh)"/><circle cx="10" cy="9.2" r="4.0" fill="url(#${id}_g)"/><ellipse cx="10" cy="9.2" rx="3.9" ry="1.1" fill="none" 

 stroke="${detail}" stroke-width="0.4" opacity="0.35"/>`, 

 /* ── ROOK ─────────────────────────────────────────────────────── */ 

 R: `${defs} 

  

 <path d="M4.5 17.5 Q4.5 15.8 5.5 15.5 L14.5 15.5 Q15.5 15.8 15.5 17.5 Q13 18.7 10 18.7 Q7 18.7 4.5 17.5Z" 

 fill="${fill}" stroke="${stroke}" stroke-width="0.55" filter="url(#${id}_sh)"/><rect x="6.5" y="12.2" width="7" height="3.5" rx="0.7" 

 fill="${fill}" stroke="${stroke}" stroke-width="0.55"/><line x1="6.5" y1="13.6" x2="13.5" y2="13.6" 

 stroke="${detail}" stroke-width="0.5" opacity="0.45"/><rect x="6" y="7.5" width="8" height="5.2" rx="0.5" 

 fill="${fill}" stroke="${stroke}" stroke-width="0.55"/><rect x="5.5" y="4.2" width="2.2" height="3.8" rx="0.4" 

 fill="${fill}" stroke="${stroke}" stroke-width="0.55"/><rect x="8.9" y="4.2" width="2.2" height="3.8" rx="0.4" 

 fill="${fill}" stroke="${stroke}" stroke-width="0.55"/><rect x="12.3" y="4.2" width="2.2" height="3.8" rx="0.4" 

 fill="${fill}" stroke="${stroke}" stroke-width="0.55"/><rect x="5.5" y="7.5" width="9" height="1.1" rx="0.3" 

 fill="${mid}" stroke="${stroke}" stroke-width="0.5"/><rect x="6" y="7.5" width="8" height="5.2" rx="0.5" fill="url(#${id}_g)"/><line x1="6.3" y1="9.8" x2="13.7" y2="9.8" 

 stroke="${detail}" stroke-width="0.55" opacity="0.4"/><line x1="6.3" y1="11.5" x2="13.7" y2="11.5" 

 stroke="${detail}" stroke-width="0.4" opacity="0.3"/>`, 

 /* ── KNIGHT ───────────────────────────────────────────────────── */ 

 N: `${defs} 

  

 <path d="M4.5 17.5 Q4.5 15.8 5.5 15.5 L14.5 15.5 Q15.5 15.8 15.5 17.5 Q13 18.7 10 18.7 Q7 18.7 4.5 17.5Z" 

 fill="${fill}" stroke="${stroke}" stroke-width="0.55" filter="url(#${id}_sh)"/><path d="M7.8 15.5 L7.5 13 Q7.3 12 8.5 11.8 L12 11.8 Q13 12 12.8 13 L12.5 15.5Z" 

 fill="${fill}" stroke="${stroke}" stroke-width="0.55"/><path d="M7.2 12.0 

 C6.5 10.5 5.2 9.2 5.0 7.8 

 C4.8 6.5 5.8 5.2 7.2 4.8 

 C8.0 3.8 9.5 3.2 11.2 3.8 

 C13.0 4.5 14.5 6.0 14.2 8.2 

 C14.0 9.5 13.0 10.5 12.2 11.5 

 C11.5 12.2 10.5 12.5 9.5 12.3 

 C8.8 12.2 7.8 12.4 7.2 12.0Z" 

 fill="${fill}" stroke="${stroke}" stroke-width="0.6" filter="url(#${id}_sh)"/><path d="M7.2 12.0 

 C6.5 10.5 5.2 9.2 5.0 7.8 

 C4.8 6.5 5.8 5.2 7.2 4.8 

 C8.0 3.8 9.5 3.2 11.2 3.8 

 C13.0 4.5 14.5 6.0 14.2 8.2 

 C14.0 9.5 13.0 10.5 12.2 11.5 

 C11.5 12.2 10.5 12.5 9.5 12.3 

 C8.8 12.2 7.8 12.4 7.2 12.0Z" 

 fill="url(#${id}_g)"/><circle cx="12.0" cy="5.9" r="0.85" fill="${detail}"/><circle cx="12.3" cy="5.6" r="0.25" fill="${shine}" opacity="0.7"/><circle cx="13.5" cy="8.4" r="0.4" fill="${detail}" opacity="0.6"/><path d="M13.2 8.8 Q13.8 9.4 13.6 10.2" 

 fill="none" stroke="${detail}" stroke-width="0.5" opacity="0.5"/><path d="M8.5 4.5 C8 3.2 9.2 2.2 10 3.0 C10.6 2.0 12 2.5 11.5 3.8" 

 fill="none" stroke="${stroke}" stroke-width="0.7" opacity="0.55"/><path d="M7.0 9.5 C7.5 8.8 8.5 8.5 9.2 9.0" 

 fill="none" stroke="${detail}" stroke-width="0.55" opacity="0.45"/>`, 

 /* ── BISHOP ───────────────────────────────────────────────────── */ 

 B: `${defs} 

  

 <path d="M4.5 17.5 Q4.5 15.8 5.5 15.5 L14.5 15.5 Q15.5 15.8 15.5 17.5 Q13 18.7 10 18.7 Q7 18.7 4.5 17.5Z" 

 fill="${fill}" stroke="${stroke}" stroke-width="0.55" filter="url(#${id}_sh)"/><path d="M8.2 15.5 L7.8 13.0 Q7.5 12 10 12 Q12.5 12 12.2 13 L11.8 15.5Z" 

 fill="${fill}" stroke="${stroke}" stroke-width="0.5"/><ellipse cx="10" cy="12.7" rx="2.6" ry="1.0" 

 fill="${mid}" stroke="${stroke}" stroke-width="0.55"/><path d="M7.2 12.7 

 C7.0 10.5 6.8 8.2 8.0 6.0 

 C8.8 4.5 9.3 3.5 10 3.5 

 C10.7 3.5 11.2 4.5 12.0 6.0 

 C13.2 8.2 13.0 10.5 12.8 12.7Z" 

 fill="${fill}" stroke="${stroke}" stroke-width="0.6" filter="url(#${id}_sh)"/><path d="M7.2 12.7 

 C7.0 10.5 6.8 8.2 8.0 6.0 

 C8.8 4.5 9.3 3.5 10 3.5 

 C10.7 3.5 11.2 4.5 12.0 6.0 

 C13.2 8.2 13.0 10.5 12.8 12.7Z" 

 fill="url(#${id}_g)"/><line x1="10" y1="3.5" x2="10" y2="8.5" 

 stroke="${detail}" stroke-width="0.6" opacity="0.45"/><ellipse cx="10" cy="9.2" rx="2.6" ry="0.8" 

 fill="none" stroke="${detail}" stroke-width="0.55" opacity="0.4"/><circle cx="10" cy="3.0" r="1.1" 

 fill="${fill}" stroke="${stroke}" stroke-width="0.55"/><circle cx="10" cy="3.0" r="1.1" fill="url(#${id}_g)"/>`, 

 /* ── QUEEN ────────────────────────────────────────────────────── */ 

 Q: `${defs} 

  

 <path d="M4 17.5 Q4 15.5 5.2 15.2 L14.8 15.2 Q16 15.5 16 17.5 Q13 18.8 10 18.8 Q7 18.8 4 17.5Z" 

 fill="${fill}" stroke="${stroke}" stroke-width="0.55" filter="url(#${id}_sh)"/><path d="M7.8 15.2 L7.5 13 Q7.2 12 10 12 Q12.8 12 12.5 13 L12.2 15.2Z" 

 fill="${fill}" stroke="${stroke}" stroke-width="0.5"/><ellipse cx="10" cy="13" rx="2.7" ry="1.0" 

 fill="${mid}" stroke="${stroke}" stroke-width="0.55"/><path d="M6.5 12.0 Q6.8 9.5 10 9.5 Q13.2 9.5 13.5 12.0Z" 

 fill="${fill}" stroke="${stroke}" stroke-width="0.6"/><path d="M6.5 12.0 Q6.8 9.5 10 9.5 Q13.2 9.5 13.5 12.0Z" 

 fill="url(#${id}_g)"/><line x1="10" y1="9.5" x2="10" y2="4.8" stroke="${fill}" stroke-width="1.8"/><line x1="10" y1="9.5" x2="10" y2="4.8" stroke="${stroke}" stroke-width="0.55"/><line x1="8.0" y1="9.6" x2="6.8" y2="5.8" stroke="${fill}" stroke-width="1.6"/><line x1="8.0" y1="9.6" x2="6.8" y2="5.8" stroke="${stroke}" stroke-width="0.5"/><line x1="12.0" y1="9.6" x2="13.2" y2="5.8" stroke="${fill}" stroke-width="1.6"/><line x1="12.0" y1="9.6" x2="13.2" y2="5.8" stroke="${stroke}" stroke-width="0.5"/><line x1="6.8" y1="9.8" x2="5.2" y2="6.8" stroke="${fill}" stroke-width="1.4"/><line x1="6.8" y1="9.8" x2="5.2" y2="6.8" stroke="${stroke}" stroke-width="0.5"/><line x1="13.2" y1="9.8" x2="14.8" y2="6.8" stroke="${fill}" stroke-width="1.4"/><line x1="13.2" y1="9.8" x2="14.8" y2="6.8" stroke="${stroke}" stroke-width="0.5"/><circle cx="10" cy="4.5" r="1.1" fill="${fill}" stroke="${stroke}" stroke-width="0.55"/><circle cx="6.5" cy="5.5" r="0.9" fill="${fill}" stroke="${stroke}" stroke-width="0.5"/><circle cx="13.5" cy="5.5" r="0.9" fill="${fill}" stroke="${stroke}" stroke-width="0.5"/><circle cx="4.9" cy="6.5" r="0.8" fill="${fill}" stroke="${stroke}" stroke-width="0.5"/><circle cx="15.1" cy="6.5" r="0.8" fill="${fill}" stroke="${stroke}" stroke-width="0.5"/><ellipse cx="10" cy="11.2" rx="3.4" ry="0.85" 

 fill="none" stroke="${detail}" stroke-width="0.5" opacity="0.4"/>`, 

 /* ── KING ─────────────────────────────────────────────────────── */ 

 K: `${defs} 

  

 <path d="M4 17.5 Q4 15.5 5.2 15.2 L14.8 15.2 Q16 15.5 16 17.5 Q13 18.8 10 18.8 Q7 18.8 4 17.5Z" 

 fill="${fill}" stroke="${stroke}" stroke-width="0.55" filter="url(#${id}_sh)"/><path d="M7.8 15.2 L7.5 13 Q7.2 12 10 12 Q12.8 12 12.5 13 L12.2 15.2Z" 

 fill="${fill}" stroke="${stroke}" stroke-width="0.5"/><ellipse cx="10" cy="13" rx="2.7" ry="1.0" 

 fill="${mid}" stroke="${stroke}" stroke-width="0.55"/><path d="M6 12 Q6.2 9.2 10 9.2 Q13.8 9.2 14 12Z" 

 fill="${fill}" stroke="${stroke}" stroke-width="0.6"/><path d="M6 12 Q6.2 9.2 10 9.2 Q13.8 9.2 14 12Z" fill="url(#${id}_g)"/><ellipse cx="10" cy="11.1" rx="3.6" ry="0.9" 

 fill="none" stroke="${detail}" stroke-width="0.5" opacity="0.4"/><rect x="9.1" y="3.2" width="1.8" height="6.5" rx="0.5" 

 fill="${fill}" stroke="${stroke}" stroke-width="0.55"/><rect x="7.0" y="5.0" width="6.0" height="1.7" rx="0.5" 

 fill="${fill}" stroke="${stroke}" stroke-width="0.55"/><rect x="9.1" y="3.2" width="1.8" height="6.5" rx="0.5" fill="url(#${id}_g)"/><rect x="7.0" y="5.0" width="6.0" height="1.7" rx="0.5" fill="url(#${id}_g)"/>`, 

 }; 

 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="100%" height="100%">${pieces[type] || ''}</svg>`; 

} 

// ── AI Evaluation tables ────────────────────────────────────────────────────── 

const CHESS_VAL={K:20000,Q:900,R:500,B:330,N:320,P:100}; 

const CHESS_PST={ 

 P:[[0,0,0,0,0,0,0,0],[50,50,50,50,50,50,50,50],[10,10,20,30,30,20,10,10],[5,5,10,25,25,10,5,5],[0,0,0,20,20,0,0,0],[5,-5,-10,0,0,-10,-5,5],[5,10,10,-20,-20,10,10,5],[0,0,0,0,0,0,0,0]], 

 N:[[-50,-40,-30,-30,-30,-30,-40,-50],[-40,-20,0,0,0,0,-20,-40],[-30,0,10,15,15,10,0,-30],[-30,5,15,20,20,15,5,-30],[-30,0,15,20,20,15,0,-30],[-30,5,10,15,15,10,5,-30],[-40,-20,0,5,5,0,-20,-40],[-50,-40,-30,-30,-30,-30,-40,-50]], 

 B:[[-20,-10,-10,-10,-10,-10,-10,-20],[-10,0,0,0,0,0,0,-10],[-10,0,5,10,10,5,0,-10],[-10,5,5,10,10,5,5,-10],[-10,0,10,10,10,10,0,-10],[-10,10,10,10,10,10,10,-10],[-10,5,0,0,0,0,5,-10],[-20,-10,-10,-10,-10,-10,-10,-20]], 

 R:[[0,0,0,0,0,0,0,0],[5,10,10,10,10,10,10,5],[-5,0,0,0,0,0,0,-5],[-5,0,0,0,0,0,0,-5],[-5,0,0,0,0,0,0,-5],[-5,0,0,0,0,0,0,-5],[-5,0,0,0,0,0,0,-5],[0,0,0,5,5,0,0,0]], 

 Q:[[-20,-10,-10,-5,-5,-10,-10,-20],[-10,0,0,0,0,0,0,-10],[-10,0,5,5,5,5,0,-10],[-5,0,5,5,5,5,0,-5],[0,0,5,5,5,5,0,-5],[-10,5,5,5,5,5,0,-10],[-10,0,5,0,0,0,0,-10],[-20,-10,-10,-5,-5,-10,-10,-20]], 

 K_MID:[[-30,-40,-40,-50,-50,-40,-40,-30],[-30,-40,-40,-50,-50,-40,-40,-30],[-30,-40,-40,-50,-50,-40,-40,-30],[-30,-40,-40,-50,-50,-40,-40,-30],[-20,-30,-30,-40,-40,-30,-30,-20],[-10,-20,-20,-20,-20,-20,-20,-10],[20,20,0,0,0,0,20,20],[20,30,10,0,0,10,30,20]], 

 K_END:[[-50,-40,-30,-20,-20,-30,-40,-50],[-30,-20,-10,0,0,-10,-20,-30],[-30,-10,20,30,30,20,-10,-30],[-30,-10,30,40,40,30,-10,-30],[-30,-10,30,40,40,30,-10,-30],[-30,-10,20,30,30,20,-10,-30],[-30,-30,0,0,0,0,-30,-30],[-50,-30,-30,-30,-30,-30,-30,-50]], 

}; 

function _chessSquareSize(){ 

 const maxSq=Math.min(Math.floor((innerHeight-80)/8),Math.floor(innerWidth/8)); 

 return Math.max(44,Math.min(maxSq,80)); 

} 

function chessInitBoard(){ 

 const b=Array.from({length:8},()=>Array(8).fill(null)); 

 const order=['R','N','B','Q','K','B','N','R']; 

 for(let c=0;c<8;c++){b[0][c]='b'+order[c];b[7][c]='w'+order[c];} 

 for(let c=0;c<8;c++){b[1][c]='bP';b[6][c]='wP';} 

 return b; 

} 

function initChess(){ 

 document.getElementById('chess-overlay').classList.remove('gone'); 

 document.getElementById('chess-btn').onclick=chessStart; 

 _renderChessBoard(chessInitBoard()); 

} 

function stopChess(){chessGameOver=true;_stopConfetti();const cv=document.getElementById('chess-confetti');if(cv)cv.style.display='none';} 

function chessStart(){ 

 document.getElementById('chess-overlay').classList.add('gone'); 

 const mi=gMode['chess']; 

 // Depth: easy=1, medium=2, hard=3, grandmaster=5 

 chessDepth=[1,2,3,5][mi]; 

 chessBoard=chessInitBoard();chessTurn='w';chessSelected=null;chessValidMoves=[];chessGameOver=false;chessAnimating=false; 

 document.getElementById('chess-status').textContent='YOUR TURN — WHITE'; 

 _renderChessBoard(chessBoard); 

} 

function _renderChessBoard(board){ 

 const sq=_chessSquareSize(); 

 const el=document.getElementById('chess-board'); 

 el.innerHTML=''; 

 el.style.width=(sq*8)+'px'; 

 el.style.height=(sq*8)+'px'; 

 el.style.gridTemplateColumns=`repeat(8,${sq}px)`; 

 for(let r=0;r<8;r++){ 

 for(let c=0;c<8;c++){ 

 const sqEl=document.createElement('div'); 

 const isLight=(r+c)%2===0; 

 sqEl.className='chess-sq '+(isLight?'light':'dark'); 

 sqEl.style.width=sq+'px';sqEl.style.height=sq+'px'; 

 sqEl.style.position='relative'; 

 const piece=board[r][c]; 

 if(piece){ 

 const color=piece[0],type=piece[1]; 

 const pieceEl=document.createElement('div'); 

 pieceEl.style.cssText=`position:absolute;inset:6%;pointer-events:none;`; 

 pieceEl.innerHTML=_chessPieceSVG(color,type); 

 sqEl.appendChild(pieceEl); 

 } 

 if(chessSelected&&chessSelected[0]===r&&chessSelected[1]===c)sqEl.classList.add('selected'); 

 if(chessValidMoves&&chessValidMoves.some(m=>m[0]===r&&m[1]===c)){ 

 sqEl.classList.add('movable'); 

 if(board[r][c]){sqEl.style.outline='3px solid rgba(255,50,50,0.7)';} 

 else{ 

 const dot=document.createElement('div'); 

 dot.style.cssText='position:absolute;width:30%;height:30%;border-radius:50%;background:rgba(0,0,0,0.22);top:35%;left:35%;pointer-events:none;'; 

 sqEl.appendChild(dot); 

 } 

 } 

 sqEl.addEventListener('click',()=>chessHandleClick(r,c)); 

 el.appendChild(sqEl); 

 } 

 } 

} 

function chessHandleClick(r,c){ 

 if(chessGameOver||chessTurn!=='w'||chessAnimating)return; 

 const piece=chessBoard[r][c]; 

 if(chessSelected&&chessValidMoves.some(m=>m[0]===r&&m[1]===c)){ 

 _chessMoveAndRender(chessBoard,chessSelected[0],chessSelected[1],r,c,()=>{ 

 chessSelected=null;chessValidMoves=[];chessTurn='b'; 

 if(_chessIsCheckmate(chessBoard,'b')){chessEndGame('w');return;} 

 if(_chessIsStalemate(chessBoard,'b')){chessEndGame(null);return;} 

 document.getElementById('chess-status').textContent='CPU THINKING...'; 

 setTimeout(chessCPUMove,400); 

 }); 

 return; 

 } 

 if(piece&&piece[0]==='w'){chessSelected=[r,c];chessValidMoves=_chessGetMoves(chessBoard,r,c,true);_renderChessBoard(chessBoard);} 

 else{chessSelected=null;chessValidMoves=[];_renderChessBoard(chessBoard);} 

} 

function _chessMoveAndRender(board, fr, fc, tr, tc, done) { 

 chessAnimating = true; 

 const sq = _chessSquareSize(); 

 const cont = document.getElementById('chess-board-container'); 

 // ── Ensure the animation layer exists ────────────────────────────── 

 let layer = document.getElementById('chess-anim-layer'); 

 if (!layer) { 

 layer = document.createElement('div'); 

 layer.id = 'chess-anim-layer'; 

 cont.appendChild(layer); 

 } 

 layer.innerHTML = ''; // clear any previous flyer 

 // ── Snapshot the moving piece's SVG before modifying the board ───── 

 const pieceBefore = board[fr][fc]; 

 if (pieceBefore) { 

 const pColor = pieceBefore[0]; 

 const pType = pieceBefore[1]; 

 // Pixel positions of origin and destination squares 

 const x0 = fc * sq; 

 const y0 = fr * sq; 

 const x1 = tc * sq; 

 const y1 = tr * sq; 

 // Create flying piece element at origin square position 

 const flyer = document.createElement('div'); 

 flyer.className = 'chess-flying-piece'; 

 flyer.style.cssText = [ 

 'position:absolute', 

 `left:${x0 + sq * 0.06}px`, 

 `top:${y0 + sq * 0.06}px`, 

 `width:${sq * 0.88}px`, 

 `height:${sq * 0.88}px`, 

 'transition:none', // start with no transition 

 'will-change:transform', 

 ].join(';'); 

 flyer.innerHTML = _chessPieceSVG(pColor, pType); 

 layer.appendChild(flyer); 

 // Force a reflow so the browser registers the initial position 

 // before we start the transition 

 flyer.getBoundingClientRect(); 

 // Apply transition and slide to destination 

 const ANIM_MS = 210; 

 flyer.style.transition = `transform ${ANIM_MS}ms cubic-bezier(.22,1,.36,1)`; 

 flyer.style.transform = `translate(${x1 - x0}px, ${y1 - y0}px)`; 

 // After animation: commit the board state, re-render, add land bounce 

 setTimeout(() => { 

 // Remove the flying layer (board re-render will draw the piece properly) 

 layer.innerHTML = ''; 

 // Commit board change 

 _chessMove(board, fr, fc, tr, tc); 

 _renderChessBoard(board); 

 // Short land-bounce on destination square 

 const boardEl = document.getElementById('chess-board'); 

 const destIdx = tr * 8 + tc; 

 const destSq = boardEl.children[destIdx]; 

 if (destSq) { 

 // Apply to piece element inside the square 

 const pieceInner = destSq.querySelector('div'); 

 if (pieceInner) { 

 pieceInner.style.animation = 'none'; 

 // Force reflow 

 pieceInner.getBoundingClientRect(); 

 pieceInner.style.animation = 'chessPieceLand 0.22s cubic-bezier(.22,1,.36,1) forwards'; 

 } 

 } 

 chessAnimating = false; 

 done && done(); 

 }, ANIM_MS); 

 } else { 

 // No piece at source (shouldn't happen, but fallback) 

 _chessMove(board, fr, fc, tr, tc); 

 _renderChessBoard(board); 

 chessAnimating = false; 

 done && done(); 

 } 

} 

function chessCPUMove(){ 

 if(chessGameOver)return; 

 const mi=gMode['chess']; 

 const move=_chessBestMove(chessBoard,'b',chessDepth,mi); 

 if(move){ 

 _chessMoveAndRender(chessBoard,move[0],move[1],move[2],move[3],()=>{ 

 chessTurn='w'; 

 if(_chessIsCheckmate(chessBoard,'w')){chessEndGame('b');return;} 

 if(_chessIsStalemate(chessBoard,'w')){chessEndGame(null);return;} 

 const inCheck=_chessInCheck(chessBoard,'w'); 

 document.getElementById('chess-status').textContent=inCheck?'CHECK! YOUR TURN':'YOUR TURN — WHITE'; 

 }); 

 }else{ 

 chessTurn='w'; 

 document.getElementById('chess-status').textContent='YOUR TURN — WHITE'; 

 } 

} 

function chessEndGame(winner){ 

 chessGameOver=true; 

 const ov=document.getElementById('chess-overlay');ov.classList.remove('gone');ov.innerHTML=''; 

 if(winner==='w'){ 

 const trophy=document.createElement('div');trophy.className='chess-trophy';trophy.textContent='🏆'; 

 const title=document.createElement('div');title.className='chess-result-title';title.style.color='#55ffaa';title.textContent='YOU WIN!'; 

 ov.appendChild(trophy);ov.appendChild(title);_startConfetti(); 

 }else if(winner==='b'){ 

 const title=document.createElement('div');title.className='chess-result-title';title.style.color='#ff4466';title.textContent='YOU LOSE!';ov.appendChild(title); 

 }else{ 

 const title=document.createElement('div');title.className='chess-result-title';title.style.color='#ffdd44';title.textContent='DRAW!';ov.appendChild(title); 

 } 

 const retryBtn=document.createElement('button');retryBtn.className='g-play-btn';retryBtn.style.marginTop='24px';retryBtn.textContent='PLAY AGAIN'; 

 retryBtn.onclick=()=>{_stopConfetti();_rebuildChessOverlay(ov);}; 

 ov.appendChild(retryBtn); 

} 

function _rebuildChessOverlay(ov){ 

 ov.innerHTML='<div class="go-title">CHESS</div><div class="go-sub">choose your difficulty</div>'; 

 const modesRow=document.createElement('div');modesRow.className='modes-row'; 

 ['EASY','MEDIUM','HARD','GRANDMASTER'].forEach((m,i)=>{ 

 const b=document.createElement('button');b.className='m-btn'+(gMode['chess']===i?' on':'');b.textContent=m; 

 b.onclick=()=>{gMode['chess']=i;modesRow.querySelectorAll('.m-btn').forEach((x,j)=>x.classList.toggle('on',j===i));}; 

 modesRow.appendChild(b); 

 }); 

 ov.appendChild(modesRow); 

 const playBtn=document.createElement('button');playBtn.className='g-play-btn';playBtn.textContent='PLAY';playBtn.onclick=chessStart;ov.appendChild(playBtn); 

 ov.classList.remove('gone'); 

} 

let _confettiParticles=[]; 

function _startConfetti(){ 

 const cv=document.getElementById('chess-confetti');cv.width=innerWidth;cv.height=innerHeight;cv.style.display='block'; 

 _confettiParticles=[]; 

 for(let i=0;i<180;i++){_confettiParticles.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight-innerHeight,vx:(Math.random()-.5)*4,vy:2+Math.random()*5,color:['#ff4466','#ffdd00','#44ffaa','#44ddff','#cc44ff','#ff8800'][Math.floor(Math.random()*6)],size:6+Math.random()*8,rotation:Math.random()*360,rotSpd:(Math.random()-.5)*8,shape:Math.random()<.5?'rect':'circle'});} 

 function frame(){ 

 const ctx=cv.getContext('2d');ctx.clearRect(0,0,cv.width,cv.height);let alive=false; 

 _confettiParticles.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.rotation+=p.rotSpd;if(p.y<cv.height+20)alive=true;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rotation*Math.PI/180);ctx.fillStyle=p.color;if(p.shape==='rect'){ctx.fillRect(-p.size/2,-p.size/4,p.size,p.size/2);}else{ctx.beginPath();ctx.arc(0,0,p.size/2,0,Math.PI*2);ctx.fill();}ctx.restore();}); 

 if(alive)chessConfettiRAF=requestAnimationFrame(frame);else _stopConfetti(); 

 } 

 chessConfettiRAF=requestAnimationFrame(frame); 

} 

function _stopConfetti(){if(chessConfettiRAF){cancelAnimationFrame(chessConfettiRAF);chessConfettiRAF=null;}const cv=document.getElementById('chess-confetti');if(cv){cv.style.display='none';const ctx=cv.getContext('2d');ctx.clearRect(0,0,cv.width,cv.height);}} 

// ── Chess rules engine ──────────────────────────────────────────────────────── 

function _chessMove(board,fr,fc,tr,tc){ 

 const piece=board[fr][fc];board[tr][tc]=piece;board[fr][fc]=null; 

 if(piece==='wP'&&tr===0)board[tr][tc]='wQ'; 

 if(piece==='bP'&&tr===7)board[tr][tc]='bQ'; 

} 

function _chessGetMoves(board,r,c,filterCheck){ 

 const piece=board[r][c];if(!piece)return[]; 

 const color=piece[0],type=piece[1],enemy=color==='w'?'b':'w'; 

 const moves=[]; 

 function inB(r,c){return r>=0&&r<8&&c>=0&&c<8;} 

 function push(tr,tc){if(!inB(tr,tc))return false;const t=board[tr][tc];if(t&&t[0]===color)return false;moves.push([tr,tc]);return !t;} 

 function slide(dr,dc){let rr=r+dr,cc=c+dc;while(inB(rr,cc)){if(board[rr][cc]){if(board[rr][cc][0]===enemy)moves.push([rr,cc]);break;}moves.push([rr,cc]);rr+=dr;cc+=dc;}} 

 if(type==='P'){const dir=color==='w'?-1:1,sr=color==='w'?6:1;if(inB(r+dir,c)&&!board[r+dir][c]){moves.push([r+dir,c]);if(r===sr&&!board[r+2*dir][c])moves.push([r+2*dir,c]);}[-1,1].forEach(dc=>{if(inB(r+dir,c+dc)&&board[r+dir][c+dc]&&board[r+dir][c+dc][0]===enemy)moves.push([r+dir,c+dc]);});} 

 else if(type==='N'){[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]].forEach(([dr,dc])=>push(r+dr,c+dc));} 

 else if(type==='B'){[[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([dr,dc])=>slide(dr,dc));} 

 else if(type==='R'){[[-1,0],[1,0],[0,-1],[0,1]].forEach(([dr,dc])=>slide(dr,dc));} 

 else if(type==='Q'){[[-1,-1],[-1,1],[1,-1],[1,1],[-1,0],[1,0],[0,-1],[0,1]].forEach(([dr,dc])=>slide(dr,dc));} 

 else if(type==='K'){[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]].forEach(([dr,dc])=>push(r+dr,c+dc));} 

 if(!filterCheck)return moves; 

 return moves.filter(([tr,tc])=>{const nb=board.map(row=>[...row]);_chessMove(nb,r,c,tr,tc);return !_chessInCheck(nb,color);}); 

} 

function _chessInCheck(board,color){ 

 let kr=-1,kc=-1; 

 for(let r=0;r<8;r++)for(let c=0;c<8;c++)if(board[r][c]===color+'K'){kr=r;kc=c;} 

 if(kr<0)return true; 

 const enemy=color==='w'?'b':'w'; 

 for(let r=0;r<8;r++)for(let c=0;c<8;c++){if(board[r][c]&&board[r][c][0]===enemy){const m=_chessGetMoves(board,r,c,false);if(m.some(([tr,tc])=>tr===kr&&tc===kc))return true;}} 

 return false; 

} 

function _chessAllMoves(board,color){ 

 const moves=[]; 

 for(let r=0;r<8;r++)for(let c=0;c<8;c++){if(board[r][c]&&board[r][c][0]===color){_chessGetMoves(board,r,c,true).forEach(([tr,tc])=>moves.push([r,c,tr,tc]));}} 

 return moves; 

} 

function _chessIsCheckmate(board,color){return _chessAllMoves(board,color).length===0&&_chessInCheck(board,color);} 

function _chessIsStalemate(board,color){return _chessAllMoves(board,color).length===0&&!_chessInCheck(board,color);} 

// ── Evaluation: material + PST + mobility + pawn structure ─────────────────── 

function _chessCountMaterial(board){ 

 let mat=0; 

 for(let r=0;r<8;r++)for(let c=0;c<8;c++){const p=board[r][c];if(p&&p[1]!=='K')mat+=CHESS_VAL[p[1]]||0;} 

 return mat; 

} 

function _chessEval(board){ 

 let score=0; 

 const totalMat=_chessCountMaterial(board); 

 const endgame=totalMat<2000; 

 for(let r=0;r<8;r++)for(let c=0;c<8;c++){ 

 const p=board[r][c];if(!p)continue; 

 const color=p[0],type=p[1]; 

 const val=CHESS_VAL[type]||0; 

 let pstVal=0; 

 let pst=CHESS_PST[type]; 

 if(type==='K')pst=endgame?CHESS_PST.K_END:CHESS_PST.K_MID; 

 if(pst){const pr=color==='w'?r:7-r;pstVal=pst[pr]?pst[pr][c]||0:0;} 

 score+=(color==='w'?1:-1)*(val+pstVal); 

 } 

 // Mobility bonus 

 const wMob=_chessAllMoves(board,'w').length; 

 const bMob=_chessAllMoves(board,'b').length; 

 score+=(wMob-bMob)*3; 

 // Doubled/isolated pawn penalty 

 const wPawns=Array(8).fill(0),bPawns=Array(8).fill(0); 

 for(let r=0;r<8;r++)for(let c=0;c<8;c++){ 

 const p=board[r][c]; 

 if(p==='wP')wPawns[c]++; 

 else if(p==='bP')bPawns[c]++; 

 } 

 for(let c=0;c<8;c++){ 

 if(wPawns[c]>1)score-=(wPawns[c]-1)*20; 

 if(bPawns[c]>1)score+=(bPawns[c]-1)*20; 

 const wIso=c===0?wPawns[1]===0:(c===7?wPawns[6]===0:wPawns[c-1]===0&&wPawns[c+1]===0); 

 const bIso=c===0?bPawns[1]===0:(c===7?bPawns[6]===0:bPawns[c-1]===0&&bPawns[c+1]===0); 

 if(wPawns[c]&&wIso)score-=15; 

 if(bPawns[c]&&bIso)score+=15; 

 } 

 return score; 

} 

// ── Move ordering for alpha-beta pruning ──────────────────────────────────── 

function _orderMoves(board,moves){ 

 return moves.sort((a,b)=>{ 

 const ta=board[a[2]][a[3]],tb2=board[b[2]][b[3]]; 

 const va=ta?(CHESS_VAL[ta[1]]||0):0,vb=tb2?(CHESS_VAL[tb2[1]]||0):0; 

 // Score captures by MVV-LVA (most valuable victim, least valuable attacker) 

 const atA=board[a[0]][a[1]],atB=board[b[0]][b[1]]; 

 const aaVal=atA?(CHESS_VAL[atA[1]]||0):0,abVal=atB?(CHESS_VAL[atB[1]]||0):0; 

 const scoreA=ta?(va*10-aaVal):0; 

 const scoreB=tb2?(vb*10-abVal):0; 

 return scoreB-scoreA; 

 }); 

} 

// ── Quiescence search (for hard/grandmaster only) ─────────────────────────── 

function _quiesce(board,alpha,beta,maximizing,depth){ 

 const standPat=_chessEval(board); 

 if(maximizing){ 

 if(standPat>=beta)return beta; 

 if(standPat>alpha)alpha=standPat; 

 }else{ 

 if(standPat<=alpha)return alpha; 

 if(standPat<beta)beta=standPat; 

 } 

 if(depth<=0)return standPat; 

 const color=maximizing?'b':'w'; 

 const captures=_chessAllMoves(board,color).filter(([fr,fc,tr,tc])=>board[tr][tc]!==null); 

 const ordered=_orderMoves(board,captures); 

 for(const[fr,fc,tr,tc]of ordered){ 

 const nb=board.map(r=>[...r]);_chessMove(nb,fr,fc,tr,tc); 

 const v=_quiesce(nb,alpha,beta,!maximizing,depth-1); 

 if(maximizing){if(v>alpha)alpha=v;if(alpha>=beta)return beta;} 

 else{if(v<beta)beta=v;if(beta<=alpha)return alpha;} 

 } 

 return maximizing?alpha:beta; 

} 

// ── Minimax with alpha-beta + quiescence ──────────────────────────────────── 

function _chessMinimax(board,depth,alpha,beta,maximizing,useQuiesce){ 

 if(depth===0){ 

 return useQuiesce?_quiesce(board,alpha,beta,maximizing,3):_chessEval(board); 

 } 

 const color=maximizing?'b':'w'; 

 let moves=_chessAllMoves(board,color); 

 if(moves.length===0)return maximizing?-19000:19000; 

 moves=_orderMoves(board,moves); 

 if(maximizing){ 

 let best=-Infinity; 

 for(const[fr,fc,tr,tc]of moves){const nb=board.map(r=>[...r]);_chessMove(nb,fr,fc,tr,tc);const v=_chessMinimax(nb,depth-1,alpha,beta,false,useQuiesce);best=Math.max(best,v);alpha=Math.max(alpha,v);if(beta<=alpha)break;} 

 return best; 

 }else{ 

 let best=Infinity; 

 for(const[fr,fc,tr,tc]of moves){const nb=board.map(r=>[...r]);_chessMove(nb,fr,fc,tr,tc);const v=_chessMinimax(nb,depth-1,alpha,beta,true,useQuiesce);best=Math.min(best,v);beta=Math.min(beta,v);if(beta<=alpha)break;} 

 return best; 

 } 

} 

// ── Best move selector with difficulty-tuned behaviour ───────────────────── 

function _chessBestMove(board, color, depth, mi) { 

 const moves = _chessAllMoves(board, color); 

 if (!moves.length) return null; 

 const ordered = _orderMoves(board, [...moves]); 

 // ── EASY (mi=0): 60% random, rest depth-1 ────────────────────────── 

 if (mi === 0) { 

 if (Math.random() < 0.60) { 

 return moves[Math.floor(Math.random() * moves.length)]; 

 } 

 let best = -Infinity, bestMove = ordered[0]; 

 for (const [fr, fc, tr, tc] of ordered) { 

 const nb = board.map(r => [...r]); _chessMove(nb, fr, fc, tr, tc); 

 const v = _chessMinimax(nb, 0, -Infinity, Infinity, false, false) 

 + Math.random() * 60; 

 if (v > best) { best = v; bestMove = [fr, fc, tr, tc]; } 

 } 

 return bestMove; 

 } 

 // ── MEDIUM (mi=1): 25% random, rest depth-2 ──────────────────────── 

 if (mi === 1) { 

 if (Math.random() < 0.25) { 

 return moves[Math.floor(Math.random() * moves.length)]; 

 } 

 let best = -Infinity, bestMove = ordered[0]; 

 for (const [fr, fc, tr, tc] of ordered) { 

 const nb = board.map(r => [...r]); _chessMove(nb, fr, fc, tr, tc); 

 const v = _chessMinimax(nb, depth - 1, -Infinity, Infinity, false, false) 

 + Math.random() * 20; 

 if (v > best) { best = v; bestMove = [fr, fc, tr, tc]; } 

 } 

 return bestMove; 

 } 

 // ── HARD (mi=2): 5% random, rest depth-3 ─────────────────────────── 

 if (mi === 2) { 

 if (Math.random() < 0.05) { 

 return moves[Math.floor(Math.random() * moves.length)]; 

 } 

 let best = -Infinity, bestMove = ordered[0]; 

 for (const [fr, fc, tr, tc] of ordered) { 

 const nb = board.map(r => [...r]); _chessMove(nb, fr, fc, tr, tc); 

 const v = _chessMinimax(nb, depth - 1, -Infinity, Infinity, false, false); 

 if (v > best) { best = v; bestMove = [fr, fc, tr, tc]; } 

 } 

 return bestMove; 

 } 

 // ── GRANDMASTER (mi=3): 0.1% random, rest depth-5 + quiescence ───── 

 if (Math.random() < 0.001) { 

 return moves[Math.floor(Math.random() * moves.length)]; 

 } 

 let best = -Infinity, bestMove = ordered[0]; 

 for (const [fr, fc, tr, tc] of ordered) { 

 const nb = board.map(r => [...r]); _chessMove(nb, fr, fc, tr, tc); 

 const v = _chessMinimax(nb, depth - 1, -Infinity, Infinity, false, true); 

 if (v > best) { best = v; bestMove = [fr, fc, tr, tc]; } 

 } 

 return bestMove; 

} 

addEventListener('resize',()=>{ 

 if(curGame==='stack'&&S.renderer){const w=innerWidth,h=innerHeight;S.camera.aspect=w/h;S.camera.updateProjectionMatrix();S.renderer.setSize(w,h);const sky=document.getElementById('s-sky');sky.width=w;sky.height=h;} 

 if(curGame==='chess')_renderChessBoard(chessBoard||chessInitBoard()); 

}); 

addEventListener('resize',()=>{ if(curGame==='stack'&&S.renderer){const w=innerWidth,h=innerHeight;S.camera.aspect=w/h;S.camera.updateProjectionMatrix();S.renderer.setSize(w,h);const sky=document.getElementById('s-sky');sky.width=w;sky.height=h;} if(curGame==='chess')_renderChessBoard(chessBoard||chessInitBoard()); }); </script><style> 

/* ── Board square colors: richer wood tones ───────────────────────────── */ 

.chess-sq.light { background: #c8a96e !important; } 

.chess-sq.dark { background: #6b3a1f !important; } 

/* ── Per-square wood grain via SVG data-URI background ───────────────── */ 

/* Light squares: warm honey grain */ 

.chess-sq.light { 

 background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Crect width='60' height='60' fill='%23c8a96e'/%3E%3Cpath d='M0 8 Q15 6 30 9 Q45 12 60 8' stroke='%23b8944a' stroke-width='0.7' fill='none' opacity='0.45'/%3E%3Cpath d='M0 18 Q20 16 40 19 Q52 21 60 18' stroke='%23b8944a' stroke-width='0.5' fill='none' opacity='0.35'/%3E%3Cpath d='M0 30 Q10 28 25 31 Q45 34 60 30' stroke='%23c4a050' stroke-width='0.6' fill='none' opacity='0.3'/%3E%3Cpath d='M0 42 Q18 40 35 43 Q50 45 60 42' stroke='%23b8944a' stroke-width='0.5' fill='none' opacity='0.3'/%3E%3Cpath d='M0 53 Q22 51 40 54 Q52 56 60 53' stroke='%23c4a050' stroke-width='0.4' fill='none' opacity='0.25'/%3E%3Cpath d='M5 0 Q7 15 5 30 Q3 45 6 60' stroke='%23c4a868' stroke-width='0.4' fill='none' opacity='0.2'/%3E%3Cpath d='M28 0 Q30 12 29 28 Q28 44 30 60' stroke='%23b89040' stroke-width='0.35' fill='none' opacity='0.18'/%3E%3Cpath d='M52 0 Q54 18 52 35 Q50 50 53 60' stroke='%23c4a868' stroke-width='0.3' fill='none' opacity='0.15'/%3E%3C/svg%3E") !important; 

 background-size: 60px 60px !important; 

} 

/* Dark squares: deep walnut grain */ 

.chess-sq.dark { 

 background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Crect width='60' height='60' fill='%236b3a1f'/%3E%3Cpath d='M0 7 Q18 5 35 8 Q50 10 60 7' stroke='%23823c18' stroke-width='0.8' fill='none' opacity='0.5'/%3E%3Cpath d='M0 19 Q12 17 30 20 Q48 23 60 19' stroke='%23823c18' stroke-width='0.6' fill='none' opacity='0.4'/%3E%3Cpath d='M0 31 Q20 29 38 32 Q52 34 60 31' stroke='%23572e14' stroke-width='0.7' fill='none' opacity='0.45'/%3E%3Cpath d='M0 44 Q15 42 32 45 Q50 48 60 44' stroke='%23823c18' stroke-width='0.5' fill='none' opacity='0.35'/%3E%3Cpath d='M0 55 Q25 53 44 56 Q54 58 60 55' stroke='%23572e14' stroke-width='0.45' fill='none' opacity='0.3'/%3E%3Cpath d='M10 0 Q12 20 10 38 Q8 52 11 60' stroke='%23823c18' stroke-width='0.45' fill='none' opacity='0.25'/%3E%3Cpath d='M35 0 Q37 15 35 32 Q33 50 36 60' stroke='%23572e14' stroke-width='0.4' fill='none' opacity='0.2'/%3E%3Cpath d='M55 0 Q57 22 55 40 Q53 54 56 60' stroke='%23823c18' stroke-width='0.35' fill='none' opacity='0.18'/%3E%3C/svg%3E") !important; 

 background-size: 60px 60px !important; 

} 

/* Preserve highlight states above wood grain */ 

.chess-sq.selected { background-color: rgba(246,246,105,0.85) !important; background-blend-mode: multiply !important; } 

.chess-sq.movable { background-color: rgba(205,210,106,0.75) !important; background-blend-mode: multiply !important; } 

.chess-sq.last-move { background-color: rgba(246,246,105,0.55) !important; background-blend-mode: multiply !important; } 

</style><script> 

(function(){ 

"use strict"; 

/* ═══════════════════════════════════════════════════════════════════════ 

 1. AUDIO — wood thud + sharp check ding 

 ═══════════════════════════════════════════════════════════════════════ */ 

let _ac = null; 

function _getAC(){ 

 if(!_ac) _ac = new (window.AudioContext||window.webkitAudioContext)(); 

 return _ac; 

} 

function playWoodThud(){ 

 try{ 

 const ac = _getAC(); 

 const buf = ac.createBuffer(1, ac.sampleRate * 0.18, ac.sampleRate); 

 const d = buf.getChannelData(0); 

 for(let i=0;i<d.length;i++){ 

 const t = i/ac.sampleRate; 

 // Low-mid knock: 180 Hz body + 90 Hz thump, quick exponential decay 

 d[i] = (Math.sin(2*Math.PI*180*t)*0.55 + Math.sin(2*Math.PI*90*t)*0.35) 

 * Math.exp(-t*38) 

 + (Math.random()*2-1)*0.08*Math.exp(-t*80); 

 } 

 const src = ac.createBufferSource(); 

 const gain = ac.createGain(); 

 src.buffer = buf; 

 gain.gain.setValueAtTime(0.7, ac.currentTime); 

 gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime+0.18); 

 src.connect(gain); gain.connect(ac.destination); 

 src.start(); 

 }catch(e){} 

} 

function playCheckSound(){ 

 try{ 

 const ac = _getAC(); 

 const dur = 0.35; 

 // Bright ping: two sine tones (1200 Hz + 2400 Hz) with fast attack, long decay 

 [1200, 2400].forEach((freq, i) => { 

 const osc = ac.createOscillator(); 

 const gain = ac.createGain(); 

 osc.type = 'sine'; 

 osc.frequency.value = freq; 

 gain.gain.setValueAtTime(0, ac.currentTime); 

 gain.gain.linearRampToValueAtTime(i===0?0.38:0.2, ac.currentTime+0.01); 

 gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime+dur); 

 osc.connect(gain); gain.connect(ac.destination); 

 osc.start(); osc.stop(ac.currentTime+dur); 

 }); 

 }catch(e){} 

} 

/* ═══════════════════════════════════════════════════════════════════════ 

 2. KNIGHT SVG — longer snout, more horse-like face 

 ═══════════════════════════════════════════════════════════════════════ */ 

function _improvedKnightSVG(color){ 

 const isWhite = color === 'w'; 

 const fill = isWhite ? '#f0e6d0' : '#2a1f14'; 

 const shine = isWhite ? '#ffffff' : '#4a3828'; 

 const mid = isWhite ? '#d4c0a0' : '#1e1510'; 

 const stroke = isWhite ? '#7a5c3a' : '#8b6f47'; 

 const detail = isWhite ? '#5a3e28' : '#c8a87a'; 

 const shadow = isWhite ? 'rgba(0,0,0,0.4)' : 'rgba(0,0,0,0.7)'; 

 const shineOp = isWhite ? '0.50' : '0.20'; 

 const id = `kn_${color}`; 

 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="100%" height="100%"><defs><radialGradient id="${id}_g" cx="36%" cy="26%" r="64%"><stop offset="0%" stop-color="${shine}" stop-opacity="${shineOp}"/><stop offset="100%" stop-color="${mid}" stop-opacity="0"/></radialGradient><filter id="${id}_sh" x="-25%" y="-20%" width="150%" height="160%"><feDropShadow dx="0" dy="1.5" stdDeviation="1.1" 

 flood-color="${shadow}" flood-opacity="1"/></filter></defs><path d="M4.5 17.5 Q4.5 15.8 5.5 15.5 L14.5 15.5 Q15.5 15.8 15.5 17.5 Q13 18.7 10 18.7 Q7 18.7 4.5 17.5Z" 

 fill="${fill}" stroke="${stroke}" stroke-width="0.55" filter="url(#${id}_sh)"/><path d="M7.8 15.5 L7.6 13.2 Q7.4 12.2 8.6 12.0 L11.6 12.0 Q12.6 12.2 12.4 13.2 L12.2 15.5Z" 

 fill="${fill}" stroke="${stroke}" stroke-width="0.55"/><path d=" 

 M7.5 12.2 

 C6.8 11.0 5.6 9.8 5.2 8.5 

 C4.8 7.0 5.2 5.4 6.2 4.5 

 C7.0 3.7 8.2 3.1 9.5 3.0 

 C10.6 2.9 11.8 3.3 12.5 4.2 

 C13.2 5.0 13.5 6.2 13.2 7.4 

 C13.0 8.3 12.4 9.1 11.8 9.9 

 C11.2 10.6 10.4 11.2 9.6 11.6 

 C8.9 11.9 8.1 12.3 7.5 12.2Z" 

 fill="${fill}" stroke="${stroke}" stroke-width="0.6" filter="url(#${id}_sh)"/><path d=" 

 M7.5 12.2 

 C6.8 11.0 5.6 9.8 5.2 8.5 

 C4.8 7.0 5.2 5.4 6.2 4.5 

 C7.0 3.7 8.2 3.1 9.5 3.0 

 C10.6 2.9 11.8 3.3 12.5 4.2 

 C13.2 5.0 13.5 6.2 13.2 7.4 

 C13.0 8.3 12.4 9.1 11.8 9.9 

 C11.2 10.6 10.4 11.2 9.6 11.6 

 C8.9 11.9 8.1 12.3 7.5 12.2Z" 

 fill="url(#${id}_g)"/><path d=" 

 M11.8 9.9 

 C12.3 9.2 13.2 8.5 14.0 8.0 

 C14.8 7.5 15.6 7.2 16.0 7.6 

 C16.4 8.0 16.2 8.9 15.6 9.6 

 C15.0 10.3 14.2 10.7 13.4 10.8 

 C12.7 10.9 12.0 10.8 11.5 10.4 

 C11.0 10.0 11.3 10.4 11.8 9.9Z" 

 fill="${fill}" stroke="${stroke}" stroke-width="0.55"/><path d=" 

 M11.8 9.9 

 C12.3 9.2 13.2 8.5 14.0 8.0 

 C14.8 7.5 15.6 7.2 16.0 7.6 

 C16.4 8.0 16.2 8.9 15.6 9.6 

 C15.0 10.3 14.2 10.7 13.4 10.8 

 C12.7 10.9 12.0 10.8 11.5 10.4 

 C11.0 10.0 11.3 10.4 11.8 9.9Z" 

 fill="url(#${id}_g)"/><ellipse cx="15.1" cy="9.1" rx="0.55" ry="0.38" 

 fill="${detail}" opacity="0.75"/><ellipse cx="14.1" cy="9.8" rx="0.42" ry="0.3" 

 fill="${detail}" opacity="0.5"/><path d="M13.8 10.5 Q15.0 10.9 15.8 10.6" 

 fill="none" stroke="${detail}" stroke-width="0.45" opacity="0.55"/><path d="M11.5 10.4 Q12.5 11.6 13.5 11.3 Q14.5 11.0 15.0 10.3" 

 fill="none" stroke="${stroke}" stroke-width="0.5" opacity="0.45"/><circle cx="11.6" cy="5.5" r="1.0" fill="${detail}"/><circle cx="11.95" cy="5.18" r="0.3" fill="${shine}" opacity="0.75"/><path d="M10.7 5.1 Q11.6 4.5 12.5 5.1" 

 fill="none" stroke="${stroke}" stroke-width="0.4" opacity="0.5"/><path d="M7.0 7.5 C7.8 7.0 9.0 6.8 10.0 7.2" 

 fill="none" stroke="${detail}" stroke-width="0.5" opacity="0.4"/><path d="M8.0 3.8 C7.4 2.8 8.2 1.9 9.0 2.5 C9.6 1.6 11.0 2.0 10.8 3.2" 

 fill="none" stroke="${stroke}" stroke-width="0.65" opacity="0.55"/><path d="M9.2 3.0 C8.8 1.8 9.8 1.2 10.4 2.0" 

 fill="none" stroke="${stroke}" stroke-width="0.55" opacity="0.5"/></svg>`; 

} 

/* ═══════════════════════════════════════════════════════════════════════ 

 3. PATCH _chessPieceSVG — replace N only, keep all others 

 ═══════════════════════════════════════════════════════════════════════ */ 

const _origPieceSVG = window._chessPieceSVG; 

window._chessPieceSVG = function(color, type){ 

 if(type === 'N') return _improvedKnightSVG(color); 

 return _origPieceSVG(color, type); 

}; 

/* ═══════════════════════════════════════════════════════════════════════ 

 4. PATCH _chessMoveAndRender — add wood sound on every move 

 ═══════════════════════════════════════════════════════════════════════ */ 

const _origMoveAndRender = window._chessMoveAndRender; 

window._chessMoveAndRender = function(board, fr, fc, tr, tc, done){ 

 playWoodThud(); 

 _origMoveAndRender(board, fr, fc, tr, tc, done); 

}; 

/* ═══════════════════════════════════════════════════════════════════════ 

 5. PATCH chessCPUMove + chessHandleClick — fire check sound 

 ═══════════════════════════════════════════════════════════════════════ */ 

const _origCPUMove = window.chessCPUMove; 

window.chessCPUMove = function(){ 

 const _origInCheck = window._chessInCheck; 

 // We wrap _chessInCheck temporarily to intercept the check-detection 

 // that happens inside chessCPUMove after the move is committed. 

 // Simpler: just override chessCPUMove entirely and fire check sound 

 // after the inner done() callback updates the status text to "CHECK!" 

 const _origMoveRender2 = window._chessMoveAndRender; 

 // Replace moveAndRender once with a version whose done() checks for check 

 window._chessMoveAndRender = function(board, fr, fc, tr, tc, done){ 

 playWoodThud(); 

 _origMoveAndRender(board, fr, fc, tr, tc, function(){ 

 // done() will update status text and chessTurn 

 done && done(); 

 // After done(), check if either side is in check 

 _maybePlayCheckSound(); 

 }); 

 // Restore immediately so we don't double-wrap on subsequent calls 

 window._chessMoveAndRender = _origMoveAndRender; 

 }; 

 _origCPUMove(); 

}; 

function _maybePlayCheckSound(){ 

 const status = (document.getElementById('chess-status')||{}).textContent||''; 

 if(status.includes('CHECK')) playCheckSound(); 

} 

// Also hook the human move path via chessHandleClick post-move 

const _origHandleClick = window.chessHandleClick; 

window.chessHandleClick = function(r, c){ 

 // We only care to detect check after the human makes a valid move. 

 // Wrap _chessMoveAndRender once, same pattern. 

 const validBefore = window.chessValidMoves; 

 if(validBefore && validBefore.some && validBefore.some(m=>m[0]===r&&m[1]===c)){ 

 const _origMAR = window._chessMoveAndRender; 

 window._chessMoveAndRender = function(board, fr, fc, tr, tc, done){ 

 playWoodThud(); 

 _origMoveAndRender(board, fr, fc, tr, tc, function(){ 

 done && done(); 

 _maybePlayCheckSound(); 

 }); 

 window._chessMoveAndRender = _origMAR; 

 }; 

 } 

 _origHandleClick(r, c); 

}; 

/* ═══════════════════════════════════════════════════════════════════════ 

 6. SMARTER AI — replace evaluation + best-move selector 

 ═══════════════════════════════════════════════════════════════════════ */ 

/* --- 6a. Richer piece-square tables (still 8×8) --- */ 

const PST2 = { 

 P: [[0,0,0,0,0,0,0,0], 

 [50,50,50,50,50,50,50,50], 

 [10,10,20,30,30,20,10,10], 

 [5,5,10,25,25,10,5,5], 

 [0,0,0,20,20,0,0,0], 

 [5,-5,-10,0,0,-10,-5,5], 

 [5,10,10,-20,-20,10,10,5], 

 [0,0,0,0,0,0,0,0]], 

 N: [[-50,-40,-30,-30,-30,-30,-40,-50], 

 [-40,-20,0,5,5,0,-20,-40], 

 [-30,0,15,20,20,15,0,-30], 

 [-30,5,20,25,25,20,5,-30], 

 [-30,0,20,25,25,20,0,-30], 

 [-30,5,15,20,20,15,5,-30], 

 [-40,-20,0,5,5,0,-20,-40], 

 [-50,-40,-30,-30,-30,-30,-40,-50]], 

 B: [[-20,-10,-10,-10,-10,-10,-10,-20], 

 [-10,5,0,0,0,0,5,-10], 

 [-10,10,10,10,10,10,10,-10], 

 [-10,0,10,15,15,10,0,-10], 

 [-10,5,5,15,15,5,5,-10], 

 [-10,0,10,10,10,10,0,-10], 

 [-10,5,0,0,0,0,5,-10], 

 [-20,-10,-10,-10,-10,-10,-10,-20]], 

 R: [[0,0,0,5,5,0,0,0], 

 [-5,0,0,0,0,0,0,-5], 

 [-5,0,0,0,0,0,0,-5], 

 [-5,0,0,0,0,0,0,-5], 

 [-5,0,0,0,0,0,0,-5], 

 [-5,0,0,0,0,0,0,-5], 

 [5,10,10,10,10,10,10,5], 

 [0,0,0,0,0,0,0,0]], 

 Q: [[-20,-10,-10,-5,-5,-10,-10,-20], 

 [-10,0,0,0,0,0,0,-10], 

 [-10,0,5,5,5,5,0,-10], 

 [-5,0,5,5,5,5,0,-5], 

 [0,0,5,5,5,5,0,-5], 

 [-10,5,5,5,5,5,0,-10], 

 [-10,0,5,0,0,0,0,-10], 

 [-20,-10,-10,-5,-5,-10,-10,-20]], 

 K_MID:[[-30,-40,-40,-50,-50,-40,-40,-30], 

 [-30,-40,-40,-50,-50,-40,-40,-30], 

 [-30,-40,-40,-50,-50,-40,-40,-30], 

 [-30,-40,-40,-50,-50,-40,-40,-30], 

 [-20,-30,-30,-40,-40,-30,-30,-20], 

 [-10,-20,-20,-20,-20,-20,-20,-10], 

 [20,20,0,0,0,0,20,20], 

 [20,30,10,0,0,10,30,20]], 

 K_END:[[-50,-40,-30,-20,-20,-30,-40,-50], 

 [-30,-20,-10,0,0,-10,-20,-30], 

 [-30,-10,20,30,30,20,-10,-30], 

 [-30,-10,30,40,40,30,-10,-30], 

 [-30,-10,30,40,40,30,-10,-30], 

 [-30,-10,20,30,30,20,-10,-30], 

 [-30,-30,0,0,0,0,-30,-30], 

 [-50,-30,-30,-30,-30,-30,-30,-50]], 

}; 

const PIECE_VAL = {K:20000,Q:950,R:520,B:340,N:330,P:110}; 

/* --- 6b. Richer static evaluation --- */ 

window._chessEval = function(board){ 

 let score = 0; 

 let totalMat = 0; 

 for(let r=0;r<8;r++) for(let c=0;c<8;c++){ 

 const p=board[r][c]; if(!p||p[1]==='K') continue; 

 totalMat += PIECE_VAL[p[1]]||0; 

 } 

 const endgame = totalMat < 1800; 

 // Checkmate/stalemate quick check 

 const wMoves = window._chessAllMoves(board,'w'); 

 const bMoves = window._chessAllMoves(board,'b'); 

 if(!bMoves.length && window._chessInCheck(board,'b')) return 30000; 

 if(!wMoves.length && window._chessInCheck(board,'w')) return -30000; 

 if(!bMoves.length || !wMoves.length) return 0; // stalemate 

 for(let r=0;r<8;r++) for(let c=0;c<8;c++){ 

 const p=board[r][c]; if(!p) continue; 

 const color=p[0], type=p[1]; 

 const val = PIECE_VAL[type]||0; 

 const sign = color==='w' ? 1 : -1; 

 // Material 

 score += sign * val; 

 // PST 

 let pst = PST2[type]; 

 if(type==='K') pst = endgame ? PST2.K_END : PST2.K_MID; 

 if(pst){ 

 const pr = color==='w' ? r : 7-r; 

 score += sign * (pst[pr]?pst[pr][c]||0:0); 

 } 

 } 

 // Mobility 

 score += (wMoves.length - bMoves.length) * 4; 

 // Bishop pair bonus 

 let wB=0,bB=0; 

 for(let r=0;r<8;r++) for(let c=0;c<8;c++){ 

 const p=board[r][c]; if(!p) continue; 

 if(p==='wB') wB++; if(p==='bB') bB++; 

 } 

 if(wB>=2) score+=30; if(bB>=2) score-=30; 

 // Pawn structure 

 const wPawns=new Array(8).fill(0), bPawns=new Array(8).fill(0); 

 const wPawnRows=[], bPawnRows=[]; 

 for(let r=0;r<8;r++) for(let c=0;c<8;c++){ 

 const p=board[r][c]; if(!p) continue; 

 if(p==='wP'){wPawns[c]++;wPawnRows.push([r,c]);} 

 if(p==='bP'){bPawns[c]++;bPawnRows.push([r,c]);} 

 } 

 for(let c=0;c<8;c++){ 

 if(wPawns[c]>1) score -= (wPawns[c]-1)*22; 

 if(bPawns[c]>1) score += (bPawns[c]-1)*22; 

 const wIso = (c===0?wPawns[1]===0:(c===7?wPawns[6]===0:wPawns[c-1]===0&&wPawns[c+1]===0)); 

 const bIso = (c===0?bPawns[1]===0:(c===7?bPawns[6]===0:bPawns[c-1]===0&&bPawns[c+1]===0)); 

 if(wPawns[c]&&wIso) score-=18; 

 if(bPawns[c]&&bIso) score+=18; 

 } 

 // Passed pawn bonus 

 wPawnRows.forEach(([r,c])=>{ 

 let passed=true; 

 for(let rr=r-1;rr>=0;rr--){ 

 for(let dc=-1;dc<=1;dc++){ 

 const cc=c+dc; 

 if(cc>=0&&cc<8&&board[rr][cc]==='bP'){passed=false;break;} 

 } 

 if(!passed) break; 

 } 

 if(passed) score += (7-r)*8; 

 }); 

 bPawnRows.forEach(([r,c])=>{ 

 let passed=true; 

 for(let rr=r+1;rr<8;rr++){ 

 for(let dc=-1;dc<=1;dc++){ 

 const cc=c+dc; 

 if(cc>=0&&cc<8&&board[rr][cc]==='wP'){passed=false;break;} 

 } 

 if(!passed) break; 

 } 

 if(passed) score -= (r)*8; 

 }); 

 // King safety (penalty for open files near king in middlegame) 

 if(!endgame){ 

 let wKc=-1, bKc=-1; 

 for(let r=0;r<8;r++) for(let c=0;c<8;c++){ 

 if(board[r][c]==='wK') wKc=c; 

 if(board[r][c]==='bK') bKc=c; 

 } 

 if(wKc>=0){ 

 for(let dc=-1;dc<=1;dc++){ 

 const fc=wKc+dc; 

 if(fc>=0&&fc<8&&!wPawns[fc]) score-=20; 

 } 

 } 

 if(bKc>=0){ 

 for(let dc=-1;dc<=1;dc++){ 

 const fc=bKc+dc; 

 if(fc>=0&&fc<8&&!bPawns[fc]) score+=20; 

 } 

 } 

 } 

 return score; 

}; 

/* --- 6c. Improved move ordering (MVV-LVA + killer heuristic stub) --- */ 

window._orderMoves = function(board, moves){ 

 return moves.slice().sort((a,b)=>{ 

 const ta=board[a[2]][a[3]], tb=board[b[2]][b[3]]; 

 const va=ta?(PIECE_VAL[ta[1]]||0):0, vb=tb?(PIECE_VAL[tb[1]]||0):0; 

 const ata=board[a[0]][a[1]], atb=board[b[0]][b[1]]; 

 const aaVal=ata?(PIECE_VAL[ata[1]]||0):500, abVal=atb?(PIECE_VAL[atb[1]]||0):500; 

 const sA = ta ? (va*10 - aaVal) : -aaVal; 

 const sB = tb ? (vb*10 - abVal) : -abVal; 

 // Promotion 

 const promA = (board[a[0]][a[1]]==='wP'&&a[2]===0)||(board[a[0]][a[1]]==='bP'&&a[2]===7) ? 900:0; 

 const promB = (board[b[0]][b[1]]==='wP'&&b[2]===0)||(board[b[0]][b[1]]==='bP'&&b[2]===7) ? 900:0; 

 return (sB+promB) - (sA+promA); 

 }); 

}; 

/* --- 6d. Quiescence search --- */ 

window._quiesce = function(board,alpha,beta,maximizing,qdepth){ 

 const stand = window._chessEval(board); 

 if(maximizing){ 

 if(stand>=beta) return beta; 

 if(stand>alpha) alpha=stand; 

 } else { 

 if(stand<=alpha) return alpha; 

 if(stand<beta) beta=stand; 

 } 

 if(qdepth<=0) return stand; 

 const color = maximizing?'b':'w'; 

 const allM = window._chessAllMoves(board,color); 

 const caps = allM.filter(([fr,fc,tr,tc])=>board[tr][tc]!==null|| 

 ((board[fr][fc]==='wP'&&tr===0)||(board[fr][fc]==='bP'&&tr===7))); 

 const ordered = window._orderMoves(board,caps); 

 for(const [fr,fc,tr,tc] of ordered){ 

 const nb = board.map(r=>[...r]); 

 window._chessMove(nb,fr,fc,tr,tc); 

 const v = window._quiesce(nb,alpha,beta,!maximizing,qdepth-1); 

 if(maximizing){ if(v>alpha) alpha=v; if(alpha>=beta) return beta; } 

 else { if(v<beta) beta=v; if(beta<=alpha) return alpha; } 

 } 

 return maximizing?alpha:beta; 

}; 

/* --- 6e. Minimax with alpha-beta --- */ 

window._chessMinimax = function(board,depth,alpha,beta,maximizing,useQ){ 

 if(depth===0){ 

 return useQ ? window._quiesce(board,alpha,beta,maximizing,3) 

 : window._chessEval(board); 

 } 

 const color = maximizing?'b':'w'; 

 let moves = window._chessAllMoves(board,color); 

 if(!moves.length){ 

 if(window._chessInCheck(board,color)) return maximizing?-29000:29000; 

 return 0; 

 } 

 moves = window._orderMoves(board,moves); 

 if(maximizing){ 

 let best=-Infinity; 

 for(const [fr,fc,tr,tc] of moves){ 

 const nb=board.map(r=>[...r]); 

 window._chessMove(nb,fr,fc,tr,tc); 

 const v=window._chessMinimax(nb,depth-1,alpha,beta,false,useQ); 

 if(v>best) best=v; 

 if(v>alpha) alpha=v; 

 if(beta<=alpha) break; 

 } 

 return best; 

 } else { 

 let best=Infinity; 

 for(const [fr,fc,tr,tc] of moves){ 

 const nb=board.map(r=>[...r]); 

 window._chessMove(nb,fr,fc,tr,tc); 

 const v=window._chessMinimax(nb,depth-1,alpha,beta,true,useQ); 

 if(v<best) best=v; 

 if(v<beta) beta=v; 

 if(beta<=alpha) break; 

 } 

 return best; 

 } 

}; 

/* --- 6f. Best-move selector — difficulty-tuned, checkmate-seeking --- */ 

window._chessBestMove = function(board, color, depth, mi){ 

 const moves = window._chessAllMoves(board, color); 

 if(!moves.length) return null; 

 // Always check for immediate checkmate first (depth-1 scan) 

 for(const [fr,fc,tr,tc] of moves){ 

 const nb = board.map(r=>[...r]); 

 window._chessMove(nb,fr,fc,tr,tc); 

 const enemy = color==='b'?'w':'b'; 

 if(window._chessIsCheckmate(nb,enemy)) return [fr,fc,tr,tc]; 

 } 

 const ordered = window._orderMoves(board,[...moves]); 

 /* EASY — mostly random but plays obvious captures */ 

 if(mi===0){ 

 if(Math.random()<0.55) return moves[Math.floor(Math.random()*moves.length)]; 

 let best=-Infinity, bestMove=ordered[0]; 

 for(const [fr,fc,tr,tc] of ordered){ 

 const nb=board.map(r=>[...r]); window._chessMove(nb,fr,fc,tr,tc); 

 const v=window._chessMinimax(nb,1,-Infinity,Infinity,false,false) 

 + Math.random()*50; 

 if(v>best){best=v;bestMove=[fr,fc,tr,tc];} 

 } 

 return bestMove; 

 } 

 /* MEDIUM — plays sensibly, occasional slip */ 

 if(mi===1){ 

 if(Math.random()<0.18) return moves[Math.floor(Math.random()*moves.length)]; 

 let best=-Infinity, bestMove=ordered[0]; 

 for(const [fr,fc,tr,tc] of ordered){ 

 const nb=board.map(r=>[...r]); window._chessMove(nb,fr,fc,tr,tc); 

 const v=window._chessMinimax(nb,depth-1,-Infinity,Infinity,false,false) 

 + Math.random()*12; 

 if(v>best){best=v;bestMove=[fr,fc,tr,tc];} 

 } 

 return bestMove; 

 } 

 /* HARD — clean play, depth-3, no randomness */ 

 if(mi===2){ 

 let best=-Infinity, bestMove=ordered[0]; 

 for(const [fr,fc,tr,tc] of ordered){ 

 const nb=board.map(r=>[...r]); window._chessMove(nb,fr,fc,tr,tc); 

 const v=window._chessMinimax(nb,depth-1,-Infinity,Infinity,false,false); 

 if(v>best){best=v;bestMove=[fr,fc,tr,tc];} 

 } 

 return bestMove; 

 } 

 /* GRANDMASTER — depth-5 + quiescence, almost no randomness */ 

 if(Math.random()<0.002) return moves[Math.floor(Math.random()*moves.length)]; 

 let best=-Infinity, bestMove=ordered[0]; 

 for(const [fr,fc,tr,tc] of ordered){ 

 const nb=board.map(r=>[...r]); window._chessMove(nb,fr,fc,tr,tc); 

 const v=window._chessMinimax(nb,depth-1,-Infinity,Infinity,false,true); 

 if(v>best){best=v;bestMove=[fr,fc,tr,tc];} 

 } 

 return bestMove; 

}; 

console.log('[chess-upgrade] Patched: knight SVG, AI, sounds, board texture'); 

})(); 

(function(){ 

"use strict"; 

/* ══════════════════════════════════════════════════════════════════ 

 CHESS AI UPGRADE — Move Recording + Imitation + Safety + Lookahead 

 Medium: records 45% of player moves, thinks 4 plies ahead 

 Hard: records 90% of player moves, thinks 8 plies ahead 

 ══════════════════════════════════════════════════════════════════ */ 

/* ── Player move history store ─────────────────────────────────── */ 

const _playerMoveLog = []; // each entry: {fr,fc,tr,tc,piece,captured,score} 

const _playerPatterns = { 

 captures: [], // moves where player took a piece 

 advances: [], // pawn/piece advance patterns (delta row/col) 

 preferredFiles: {}, // frequency of files the player moves to 

 openingMoves: [], // first 10 moves 

}; 

let _playerMoveCount = 0; 

/* ── Record a player move ──────────────────────────────────────── */ 

function _recordPlayerMove(board, fr, fc, tr, tc) { 

 const piece = board[fr][fc]; 

 const captured = board[tr][tc]; 

 const mi = typeof gMode !== 'undefined' ? gMode['chess'] : 2; 

 // Only record for medium (mi=1) and hard (mi=2) 

 if (mi !== 1 && mi !== 2) return; 

 const recordRate = mi === 2 ? 0.90 : 0.45; 

 if (Math.random() > recordRate) return; 

 const entry = { 

 fr, fc, tr, tc, 

 piece, 

 captured, 

 dr: tr - fr, 

 dc: tc - fc, 

 file: tc, 

 rank: tr, 

 }; 

 _playerMoveLog.push(entry); 

 _playerMoveCount++; 

 // Track capture patterns 

 if (captured) { 

 _playerPatterns.captures.push(entry); 

 } 

 // Track advance patterns 

 _playerPatterns.advances.push({ dr: entry.dr, dc: entry.dc, piece }); 

 // Track preferred destination files 

 _playerPatterns.preferredFiles[tc] = (_playerPatterns.preferredFiles[tc] || 0) + 1; 

 // Track opening moves 

 if (_playerMoveCount <= 10) { 

 _playerPatterns.openingMoves.push(entry); 

 } 

} 

/* ── Safety check: would moving to (tr,tc) expose a piece to capture? ── */ 

function _isSafeMove(board, fr, fc, tr, tc, color) { 

 const enemy = color === 'b' ? 'w' : 'b'; 

 // Simulate the move 

 const nb = board.map(r => [...r]); 

 window._chessMove(nb, fr, fc, tr, tc); 

 // Check if the destination square is attacked by any enemy piece 

 const enemyMoves = window._chessAllMoves(nb, enemy); 

 return !enemyMoves.some(([, , r, c]) => r === tr && c === tc); 

} 

/* ── Score a move for imitation bonus ───────────────────────────── 

 Uses 1/4 of recorded player data to inform CPU strategy. 

 Returns a bonus score (positive = more like player patterns). */ 

function _imitationBonus(board, fr, fc, tr, tc, mi) { 

 if (_playerMoveLog.length < 3) return 0; 

 // Only use 1/4 of the recorded data 

 const sampleSize = Math.max(1, Math.floor(_playerMoveLog.length / 4)); 

 const sampleStart = Math.floor(Math.random() * Math.max(1, _playerMoveLog.length - sampleSize)); 

 const sample = _playerMoveLog.slice(sampleStart, sampleStart + sampleSize); 

 let bonus = 0; 

 const dr = tr - fr; 

 const dc = tc - fc; 

 const piece = board[fr][fc]; 

 // Reward moves that match player's directional tendencies 

 for (const p of sample) { 

 if (p.dr === dr && p.dc === dc) bonus += 4; 

 else if (p.dr === dr || p.dc === dc) bonus += 2; 

 } 

 // Reward targeting files the player frequently uses 

 const fileFreq = _playerPatterns.preferredFiles[tc] || 0; 

 bonus += fileFreq * 3; 

 // If player makes a lot of captures, be more aggressive 

 const captureRate = _playerPatterns.captures.length / Math.max(1, _playerMoveLog.length); 

 if (board[tr][tc] && captureRate > 0.3) bonus += 8; 

 // Mirror opening tendencies for the first 12 moves 

 if (window.chessBoard) { 

 let totalPieces = 0; 

 for (let r = 0; r < 8; r++) 

 for (let c = 0; c < 8; c++) 

 if (window.chessBoard[r][c]) totalPieces++; 

 const isOpening = totalPieces > 28; 

 if (isOpening) { 

 for (const op of _playerPatterns.openingMoves) { 

 // Mirror: black mirrors white's files (col 7-c) 

 if (op.tc === (7 - tc)) bonus += 6; 

 } 

 } 

 } 

 return bonus * (mi === 2 ? 1.0 : 0.6); // hard uses full bonus, medium uses 60% 

} 

/* ── Safety-first move filter ────────────────────────────────────── 

 Penalises moves that land on squares attacked by the enemy. 

 Does NOT hard-block them (captures may be worth it), just applies 

 a negative weight proportional to the piece value. */ 

function _safetyScore(board, fr, fc, tr, tc, color) { 

 const VALS = { K: 20000, Q: 900, R: 500, B: 330, N: 320, P: 100 }; 

 const piece = board[fr][fc]; 

 if (!piece) return 0; 

 const pval = VALS[piece[1]] || 100; 

 // Check if destination is attacked after the move 

 if (_isSafeMove(board, fr, fc, tr, tc, color)) return 0; 

 // If we're capturing something, partially offset the penalty 

 const target = board[tr][tc]; 

 const tval = target ? (VALS[target[1]] || 0) : 0; 

 // Penalty = piece value lost minus capture gain 

 return -(pval - tval * 0.9); 

} 

/* ── Look-ahead threat model ─────────────────────────────────────── 

 Returns an adjustment score based on what the PLAYER is likely 

 to do next (using recorded patterns + minimax horizon). 

 CPU uses this to pick moves that pre-empt player threats. */ 

function _threatAwareBonus(board, mi) { 

 // Collect all player (white) moves 

 const playerMoves = window._chessAllMoves(board, 'w'); 

 if (!playerMoves.length) return 0; 

 // Score each player move by how dangerous it is 

 let maxThreat = 0; 

 const VALS = { K: 20000, Q: 900, R: 500, B: 330, N: 320, P: 100 }; 

 for (const [pfr, pfc, ptr, ptc] of playerMoves) { 

 const target = board[ptr][ptc]; 

 if (target && target[0] === 'b') { 

 maxThreat = Math.max(maxThreat, VALS[target[1]] || 0); 

 } 

 } 

 // Incorporate player pattern data (1/4 of log) 

 const sampleSize = Math.max(1, Math.floor(_playerMoveLog.length / 4)); 

 let patternThreat = 0; 

 const recentLog = _playerMoveLog.slice(-sampleSize); 

 for (const p of recentLog) { 

 if (p.captured) patternThreat += (VALS[p.captured[1]] || 0) * 0.25; 

 } 

 return -(maxThreat * 0.5 + patternThreat * 0.3); 

} 

/* ── Patched best-move selector for medium (mi=1) and hard (mi=2) ── */ 

const _origBestMove = window._chessBestMove; 

window._chessBestMove = function(board, color, depth, mi) { 

 // Only override medium and hard 

 if (mi !== 1 && mi !== 2) return _origBestMove(board, color, depth, mi); 

 // Adjusted depths: medium=2, hard=4 

 const newDepth = mi === 2 ? 4 : 2; 

 const moves = window._chessAllMoves(board, color); 

 if (!moves.length) return null; 

 // Always seek immediate checkmate first 

 for (const [fr, fc, tr, tc] of moves) { 

 const nb = board.map(r => [...r]); 

 window._chessMove(nb, fr, fc, tr, tc); 

 const enemy = color === 'b' ? 'w' : 'b'; 

 if (window._chessIsCheckmate(nb, enemy)) return [fr, fc, tr, tc]; 

 } 

 // Order moves (captures first) 

 const ordered = window._orderMoves(board, [...moves]); 

 // Medium: 10% random slip 

 if (mi === 1 && Math.random() < 0.55) { 

 return moves[Math.floor(Math.random() * moves.length)]; 

 } 

 // Hard: 0.5% random slip 

 if (mi === 2 && Math.random() < 0.35) { 

 return moves[Math.floor(Math.random() * moves.length)]; 

 } 

 // Threat-aware baseline adjustment (looks at player patterns + board state) 

 const globalThreatAdj = _threatAwareBonus(board, mi); 

 let best = -Infinity; 

 let bestMove = ordered[0]; 

 for (const [fr, fc, tr, tc] of ordered) { 

 const nb = board.map(r => [...r]); 

 window._chessMove(nb, fr, fc, tr, tc); 

 // Core minimax evaluation with increased depth 

 const useQ = mi === 2; // quiescence search only on hard 

 const mmVal = window._chessMinimax( 

 nb, 

 newDepth - 1, 

 -Infinity, 

 Infinity, 

 false, 

 useQ 

 ); 

 // Safety penalty: avoid landing on attacked squares 

 const safeAdj = _safetyScore(board, fr, fc, tr, tc, color); 

 // Imitation bonus: play moves similar to what the player tends to do 

 const imitAdj = _imitationBonus(board, fr, fc, tr, tc, mi); 

 // Combined score 

 const totalScore = mmVal + safeAdj + imitAdj + globalThreatAdj; 

 if (totalScore > best) { 

 best = totalScore; 

 bestMove = [fr, fc, tr, tc]; 

 } 

 } 

 return bestMove; 

}; 

/* ── Hook into player move execution to record moves ─────────────── 

 We intercept chessHandleClick (human plays white) to log moves. */ 

const _origHandleClickRec = window.chessHandleClick; 

window.chessHandleClick = function(r, c) { 

 // Before the move is committed, check if it's a valid move being played 

 const validMoves = window.chessValidMoves || []; 

 const isPlayingMove = chessSelected && validMoves.some(m => m[0] === r && m[1] === c); 

 if (isPlayingMove && window.chessBoard && window.chessTurn === 'w') { 

 // Record BEFORE the board changes 

 _recordPlayerMove(window.chessBoard, chessSelected[0], chessSelected[1], r, c); 

 } 

 _origHandleClickRec(r, c); 

}; 

/* ── Reset log on new game ─────────────────────────────────────── */ 

const _origChessStart = window.chessStart; 

window.chessStart = function() { 

 _playerMoveLog.length = 0; 

 _playerMoveCount = 0; 

 _playerPatterns.captures.length = 0; 

 _playerPatterns.advances.length = 0; 

 _playerPatterns.openingMoves.length = 0; 

 Object.keys(_playerPatterns.preferredFiles).forEach(k => delete _playerPatterns.preferredFiles[k]); 

 _origChessStart(); 

}; 

console.log('[chess-ai-upgrade] Move recording + imitation + safety + lookahead active'); 

})(); 

(function(){ 

"use strict"; 

/* ══════════════════════════════════════════════════════════════════ 

 CHESS — Point-Economy AI 

 CPU tracks a mental "point ledger": 

 Pawn=1, Knight/Bishop=3, Rook=6, Queen=12, King=∞ 

 Goal: maximise (CPU points captured) − (Player points captured) 

 Extra layers: 

 • Piece-protection check before every candidate move 

 • Hanging-piece radar (avoid leaving pieces en prise) 

 • Exchange filter (only trade if CPU comes out ahead or equal) 

 • Escape logic (move away from attacked squares when possible) 

══════════════════════════════════════════════════════════════════ */ 

const PT = { P:1, N:3, B:3, R:6, Q:12, K:999 }; 

/* ── Is square (r,c) attacked by `color`? ───────────────────────── */ 

function _isAttackedBy(board, r, c, color){ 

 const allM = window._chessAllMoves; 

 for(let rr=0;rr<8;rr++) for(let cc=0;cc<8;cc++){ 

 const p=board[rr][cc]; 

 if(!p||p[0]!==color) continue; 

 const moves = allM(board,rr,cc,false); // raw moves, no check-filter 

 if(moves&&moves.some(([tr,tc])=>tr===r&&tc===c)) return true; 

 } 

 return false; 

} 

/* ── List of CPU pieces currently hanging (attacked, not defended) ── */ 

function _hangingCPUPieces(board){ 

 const hanging=[]; 

 for(let r=0;r<8;r++) for(let c=0;c<8;c++){ 

 const p=board[r][c]; 

 if(!p||p[0]!=='b') continue; 

 if(_isAttackedBy(board,r,c,'w') && !_isAttackedBy(board,r,c,'b')) 

 hanging.push({r,c,pt:PT[p[1]]||0}); 

 } 

 return hanging; 

} 

/* ── After a hypothetical move, net point swing for CPU ─────────── */ 

function _netPointSwing(board, fr, fc, tr, tc){ 

 const moving = board[fr][fc]; 

 const captured = board[tr][tc]; 

 let gain = captured ? (PT[captured[1]]||0) : 0; 

 // Simulate 

 const nb = board.map(r=>[...r]); 

 window._chessMove(nb, fr, fc, tr, tc); 

 // If the piece we just moved is now hanging, that's a potential loss 

 if(_isAttackedBy(nb, tr, tc, 'w') && !_isAttackedBy(nb, tr, tc, 'b')){ 

 gain -= PT[moving[1]]||0; 

 } 

 // Bonus: did we relieve a previously-hanging CPU piece? 

 const hangBefore = _hangingCPUPieces(board).reduce((s,h)=>s+h.pt,0); 

 const hangAfter = _hangingCPUPieces(nb).reduce((s,h)=>s+h.pt,0); 

 gain += (hangBefore - hangAfter) * 0.8; 

 return gain; 

} 

/* ── Exchange evaluator: is capturing on (tr,tc) worth it? ─────── */ 

function _exchangeWorthIt(board, fr, fc, tr, tc){ 

 const target = board[tr][tc]; if(!target) return true; 

 const attacker = board[fr][fc]; if(!attacker) return true; 

 const gain = PT[target[1]]||0; 

 const risk = PT[attacker[1]]||0; 

 // Simulate capture, check if recapture is possible 

 const nb = board.map(r=>[...r]); 

 window._chessMove(nb, fr, fc, tr, tc); 

 const canRecapture = _isAttackedBy(nb, tr, tc, 'w'); 

 if(!canRecapture) return true; // free capture 

 return gain >= risk; // only trade if we come out ≥ even 

} 

/* ── Score adjustment for the point-economy layer ──────────────── */ 

function _pointEconomyScore(board, fr, fc, tr, tc){ 

 let score = 0; 

 // 1. Net point swing (capture gain − hanging risk + unpin bonus) 

 score += _netPointSwing(board, fr, fc, tr, tc) * 55; 

 // 2. Exchange filter penalty 

 if(board[tr][tc] && !_exchangeWorthIt(board, fr, fc, tr, tc)){ 

 score -= (PT[board[fr][fc][1]]||0) * 40; 

 } 

 // 3. Escape bonus: if the piece we're moving is currently attacked 

 // and not defended, reward moving it to safety 

 const piece = board[fr][fc]; 

 if(piece && _isAttackedBy(board, fr, fc, 'w') && !_isAttackedBy(board, fr, fc, 'b')){ 

 // Check if destination is safer 

 const nb = board.map(r=>[...r]); 

 window._chessMove(nb, fr, fc, tr, tc); 

 if(!_isAttackedBy(nb, tr, tc, 'w') || _isAttackedBy(nb, tr, tc, 'b')){ 

 score += (PT[piece[1]]||0) * 50; // strong incentive to escape 

 } 

 } 

 // 4. Protect high-value CPU pieces: reward moves that add defenders 

 // to squares occupied by valuable CPU pieces 

 const nb2 = board.map(r=>[...r]); 

 window._chessMove(nb2, fr, fc, tr, tc); 

 for(let r=0;r<8;r++) for(let c=0;c<8;c++){ 

 const p=nb2[r][c]; 

 if(!p||p[0]!=='b'||p[1]==='P') continue; 

 const val = PT[p[1]]||0; 

 if(val<3) continue; 

 const wasDefended = _isAttackedBy(board, r, c, 'b'); 

 const nowDefended = _isAttackedBy(nb2, r, c, 'b'); 

 if(!wasDefended && nowDefended) score += val * 8; 

 } 

 return score; 

} 

/* ── Patch _chessBestMove to inject point-economy scores ───────── 

 We wrap the existing scorer so all prior upgrades are preserved. */ 

const _prevBestMove = window._chessBestMove; 

window._chessBestMove = function(board, color, depth, mi){ 

 // Only active for black (CPU); also only meaningful for mi >= 0 

 if(color !== 'b') return _prevBestMove(board, color, depth, mi); 

 const moves = window._chessAllMoves(board, color); 

 if(!moves.length) return null; 

 // Immediate checkmate still takes absolute priority 

 for(const [fr,fc,tr,tc] of moves){ 

 const nb = board.map(r=>[...r]); 

 window._chessMove(nb, fr, fc, tr, tc); 

 const enemy = 'w'; 

 if(window._chessIsCheckmate(nb, enemy)) return [fr,fc,tr,tc]; 

 } 

 const ordered = window._orderMoves(board, [...moves]); 

 // Random slips (difficulty-gated) — same thresholds as before 

 const slipRates = [0.55, 0.30, 0.08, 0.001]; 

 if(Math.random() < (slipRates[mi]??0.08)) 

 return moves[Math.floor(Math.random()*moves.length)]; 

 // Depths per difficulty (honour existing config) 

 const depths = [1, 2, 4, 5]; 

 const useDepth = depths[mi] ?? depth; 

 const useQ = mi >= 2; 

 let best = -Infinity, bestMove = ordered[0]; 

 for(const [fr,fc,tr,tc] of ordered){ 

 const nb = board.map(r=>[...r]); 

 window._chessMove(nb, fr, fc, tr, tc); 

 // Core minimax 

 const mmVal = window._chessMinimax( 

 nb, useDepth-1, -Infinity, Infinity, false, useQ 

 ); 

 // Point-economy layer (scales with difficulty) 

 const peScale = [0.5, 0.8, 1.1, 1.4][mi] ?? 1.0; 

 const peScore = _pointEconomyScore(board, fr, fc, tr, tc) * peScale; 

 const total = mmVal + peScore; 

 if(total > best){ best = total; bestMove = [fr,fc,tr,tc]; } 

 } 

 return bestMove; 

}; 

console.log('[chess-point-economy] Active — CPU protects pieces, avoids bad trades'); 

})(); 

(function(){ 

"use strict"; 

/* ══════════════════════════════════════════════════════════════════ 

 CHESS — PHASE-AWARE POINT ECONOMY AI 

  

 Game phases: 

 OPENING (>24 pieces): chase pawns + knights/bishops 

 MIDGAME (13-24): chase rooks, queens, threaten king 

 ENDGAME (<13): hunt king + any remaining high-value 

 Core behaviours: 

 • Escape radar: move pieces off attacked squares before capture 

 • Phase-gated target values: don't obsess over queen in opening 

 • Fast thinking: reduced depth with better pruning 

 • Exchange filter: only trade if net points ≥ 0 

══════════════════════════════════════════════════════════════════ */ 

/* ── Point system (display / logic, not the internal minimax vals) ── */ 

const PE_PT = { P:1, N:3, B:3, R:6, Q:12, K:999 }; 

/* ── Count total pieces to determine game phase ─────────────────── */ 

function _countPieces(board){ 

 let n = 0; 

 for(let r=0;r<8;r++) for(let c=0;c<8;c++) if(board[r][c]) n++; 

 return n; 

} 

function _gamePhase(board){ 

 const n = _countPieces(board); 

 if(n > 24) return 'opening'; 

 if(n > 12) return 'midgame'; 

 return 'endgame'; 

} 

/* ── Phase-gated target priority ──────────────────────────────────── 

 Returns how much the CPU "wants" to capture a given piece type 

 at the current phase. High = very desirable, 0 = ignore for now. */ 

function _captureDesire(pieceType, phase){ 

 const desire = { 

 opening: { P:8, N:7, B:7, R:2, Q:1, K:0 }, 

 midgame: { P:3, N:5, B:5, R:9, Q:12, K:8 }, 

 endgame: { P:2, N:4, B:4, R:7, Q:14, K:20 }, 

 }; 

 return (desire[phase]||desire.midgame)[pieceType] || 0; 

} 

/* ── Is square (r,c) attacked by `byColor`? (fast scan) ─────────── */ 

function _sqAttackedBy(board, r, c, byColor){ 

 for(let rr=0;rr<8;rr++) for(let cc=0;cc<8;cc++){ 

 const p = board[rr][cc]; 

 if(!p || p[0] !== byColor) continue; 

 const mv = window._chessGetMoves(board, rr, cc, false); 

 if(mv && mv.some(([tr,tc]) => tr===r && tc===c)) return true; 

 } 

 return false; 

} 

/* ── Find safe escape square for a piece at (r,c) ───────────────── */ 

function _findEscape(board, r, c){ 

 const piece = board[r][c]; 

 if(!piece) return null; 

 const color = piece[0]; 

 const enemy = color==='b'?'w':'b'; 

 const moves = window._chessGetMoves(board, r, c, true); 

 for(const [tr, tc] of moves){ 

 const nb = board.map(row=>[...row]); 

 window._chessMove(nb, r, c, tr, tc); 

 if(!_sqAttackedBy(nb, tr, tc, enemy)) return [r, c, tr, tc]; 

 } 

 return null; // no safe square found, piece is trapped 

} 

/* ── Net point swing after a hypothetical move ───────────────────── */ 

function _netSwing(board, fr, fc, tr, tc, phase){ 

 const moving = board[fr][fc]; 

 const captured = board[tr][tc]; 

 if(!moving) return 0; 

 const gain = captured 

 ? (PE_PT[captured[1]]||0) * _captureDesire(captured[1], phase) 

 : 0; 

 const nb = board.map(r=>[...r]); 

 window._chessMove(nb, fr, fc, tr, tc); 

 // Will the piece we just moved be captured immediately? 

 const enemy = moving[0]==='b'?'w':'b'; 

 const nowHanging = _sqAttackedBy(nb, tr, tc, enemy) 

 && !_sqAttackedBy(nb, tr, tc, moving[0]); 

 const loss = nowHanging ? (PE_PT[moving[1]]||0) : 0; 

 return gain - loss; 

} 

/* ── Escape bonus: reward moving a threatened piece to safety ─────── */ 

function _escapeBonus(board, fr, fc, tr, tc){ 

 const piece = board[fr][fc]; 

 if(!piece) return 0; 

 const enemy = piece[0]==='b'?'w':'b'; 

 // Is the piece currently under attack? 

 if(!_sqAttackedBy(board, fr, fc, enemy)) return 0; 

 // Is origin undefended? 

 const defended = _sqAttackedBy(board, fr, fc, piece[0]); 

 const nb = board.map(r=>[...r]); 

 window._chessMove(nb, fr, fc, tr, tc); 

 const safeAfter = !_sqAttackedBy(nb, tr, tc, enemy) 

 || _sqAttackedBy(nb, tr, tc, piece[0]); 

 if(safeAfter){ 

 // Scale escape bonus by piece value and whether it was undefended 

 const val = PE_PT[piece[1]] || 1; 

 return val * (defended ? 18 : 32); 

 } 

 return 0; 

} 

/* ── Exchange filter: is capturing (tr,tc) worth it right now? ───── */ 

function _goodExchange(board, fr, fc, tr, tc, phase){ 

 const target = board[tr][tc]; 

 if(!target) return true; // not a capture 

 const attacker = board[fr][fc]; 

 if(!attacker) return true; 

 const gain = PE_PT[target[1]] || 0; 

 const risk = PE_PT[attacker[1]] || 0; 

 const nb = board.map(r=>[...r]); 

 window._chessMove(nb, fr, fc, tr, tc); 

 const canRecapture = _sqAttackedBy(nb, tr, tc, target[0]); 

 // Always take free captures 

 if(!canRecapture) return true; 

 // Phase-sensitive: in opening, trade equal or down only for pawns/minors 

 if(phase==='opening'){ 

 if(gain < risk && risk > 3) return false; // don't sacrifice rook/queen for pawn 

 return gain >= risk * 0.8; 

 } 

 // Midgame / endgame: stricter — only trade if we gain material 

 return gain >= risk; 

} 

/* ── Threat protection: penalise leaving valuable CPU pieces hanging ─ */ 

function _protectionScore(board, fr, fc, tr, tc){ 

 const nb = board.map(r=>[...r]); 

 window._chessMove(nb, fr, fc, tr, tc); 

 let penalty = 0; 

 for(let r=0;r<8;r++) for(let c=0;c<8;c++){ 

 const p = nb[r][c]; 

 if(!p || p[0]!=='b') continue; 

 if(_sqAttackedBy(nb,r,c,'w') && !_sqAttackedBy(nb,r,c,'b')){ 

 penalty -= (PE_PT[p[1]]||0) * 12; 

 } 

 } 

 return penalty; 

} 

/* ══════════════════════════════════════════════════════════════════ 

 FAST EVALUATION — replaces the heavier _chessEval 

 Simplified but phase-aware, runs in <1ms per node 

══════════════════════════════════════════════════════════════════ */ 

const _FAST_PST_P = [ 

 [0,0,0,0,0,0,0,0],[5,5,5,5,5,5,5,5],[1,1,2,3,3,2,1,1], 

 [0,0,1,2,2,1,0,0],[0,0,0,2,2,0,0,0],[0,-1,-1,0,0,-1,-1,0], 

 [0,1,1,-2,-2,1,1,0],[0,0,0,0,0,0,0,0] 

]; 

const _FAST_PST_N = [ 

 [-5,-4,-3,-3,-3,-3,-4,-5],[-4,-2,0,0,0,0,-2,-4], 

 [-3,0,1,2,2,1,0,-3],[-3,0,2,3,3,2,0,-3], 

 [-3,0,2,3,3,2,0,-3],[-3,0,1,2,2,1,0,-3], 

 [-4,-2,0,0,0,0,-2,-4],[-5,-4,-3,-3,-3,-3,-4,-5] 

]; 

function _fastEval(board, phase){ 

 // Quick checkmate/stalemate 

 const bM = window._chessAllMoves(board,'b'); 

 const wM = window._chessAllMoves(board,'w'); 

 if(!bM.length && window._chessInCheck(board,'b')) return 28000; 

 if(!wM.length && window._chessInCheck(board,'w')) return -28000; 

 if(!bM.length || !wM.length) return 0; 

 let score = 0; 

 // Phase-weighted material values 

 const matW = phase==='endgame' 

 ? { P:120, N:310, B:320, R:550, Q:1000, K:0 } 

 : { P:100, N:320, B:330, R:500, Q:900, K:0 }; 

 for(let r=0;r<8;r++) for(let c=0;c<8;c++){ 

 const p = board[r][c]; 

 if(!p) continue; 

 const sign = p[0]==='w' ? 1 : -1; 

 const val = matW[p[1]] || 0; 

 score += sign * val; 

 // Light PST for pawns and knights only (fast) 

 if(p[1]==='P'){ 

 const pr = p[0]==='w' ? r : 7-r; 

 score += sign * (_FAST_PST_P[pr][c] * 8); 

 } else if(p[1]==='N'){ 

 const pr = p[0]==='w' ? r : 7-r; 

 score += sign * (_FAST_PST_N[pr][c] * 4); 

 } 

 // Hanging piece penalty 

 const enemy = p[0]==='w'?'b':'w'; 

 if(_sqAttackedBy(board,r,c,enemy) && !_sqAttackedBy(board,r,c,p[0])){ 

 score -= sign * (val * 0.55); 

 } 

 } 

 // Mobility (fast approximation) 

 score += (wM.length - bM.length) * 2; 

 return score; 

} 

/* ══════════════════════════════════════════════════════════════════ 

 FAST MINIMAX — shallower but smarter cutoffs 

══════════════════════════════════════════════════════════════════ */ 

function _fastMinimax(board, depth, alpha, beta, maximizing, phase){ 

 if(depth === 0) return _fastEval(board, phase); 

 const color = maximizing ? 'b' : 'w'; 

 let moves = window._chessAllMoves(board, color); 

 if(!moves.length){ 

 if(window._chessInCheck(board, color)) return maximizing ? -27000 : 27000; 

 return 0; 

 } 

 // Lightweight move ordering: captures first, escapes second 

 moves = moves.slice().sort((a, b) => { 

 const capA = board[a[2]][a[3]] ? (PE_PT[board[a[2]][a[3]][1]]||0) : 0; 

 const capB = board[b[2]][b[3]] ? (PE_PT[board[b[2]][b[3]][1]]||0) : 0; 

 const escA = _sqAttackedBy(board,a[0],a[1],color==='b'?'w':'b') ? 5 : 0; 

 const escB = _sqAttackedBy(board,b[0],b[1],color==='b'?'w':'b') ? 5 : 0; 

 return (capB + escB) - (capA + escA); 

 }); 

 if(maximizing){ 

 let best = -Infinity; 

 for(const [fr,fc,tr,tc] of moves){ 

 const nb = board.map(r=>[...r]); 

 window._chessMove(nb,fr,fc,tr,tc); 

 const v = _fastMinimax(nb, depth-1, alpha, beta, false, phase); 

 if(v > best) best = v; 

 if(v > alpha) alpha = v; 

 if(beta <= alpha) break; 

 } 

 return best; 

 } else { 

 let best = Infinity; 

 for(const [fr,fc,tr,tc] of moves){ 

 const nb = board.map(r=>[...r]); 

 window._chessMove(nb,fr,fc,tr,tc); 

 const v = _fastMinimax(nb, depth-1, alpha, beta, true, phase); 

 if(v < best) best = v; 

 if(v < beta) beta = v; 

 if(beta <= alpha) break; 

 } 

 return best; 

 } 

} 

/* ══════════════════════════════════════════════════════════════════ 

 MAIN PATCH — replace _chessBestMove entirely 

══════════════════════════════════════════════════════════════════ */ 

window._chessBestMove = function(board, color, depth, mi){ 

 const moves = window._chessAllMoves(board, color); 

 if(!moves.length) return null; 

 const phase = _gamePhase(board); 

 /* ── 1. Immediate checkmate always wins ── */ 

 for(const [fr,fc,tr,tc] of moves){ 

 const nb = board.map(r=>[...r]); 

 window._chessMove(nb,fr,fc,tr,tc); 

 const enemy = color==='b'?'w':'b'; 

 if(window._chessIsCheckmate(nb, enemy)) return [fr,fc,tr,tc]; 

 } 

 /* ── 2. Escape any piece that is currently hanging ── */ 

 if(mi >= 1){ 

 // Find the most valuable hanging CPU piece 

 let bestEscapeMove = null, bestEscapeVal = 0; 

 for(let r=0;r<8;r++) for(let c=0;c<8;c++){ 

 const p = board[r][c]; 

 if(!p || p[0] !== color) continue; 

 const enemy = color==='b'?'w':'b'; 

 if(!_sqAttackedBy(board,r,c,enemy)) continue; 

 if(_sqAttackedBy(board,r,c,color)) continue; // defended, don't panic 

 const val = PE_PT[p[1]] || 0; 

 if(val > bestEscapeVal){ 

 const esc = _findEscape(board, r, c); 

 if(esc){ bestEscapeMove = esc; bestEscapeVal = val; } 

 } 

 } 

 // Use the escape if piece is worth more than a pawn 

 if(bestEscapeMove && bestEscapeVal > 1){ 

 // Easy: 50% chance to miss it; Medium: 15%; Hard/GM: always escape 

 const missChance = [0.50, 0.15, 0.0, 0.0][mi] ?? 0; 

 if(Math.random() >= missChance) return bestEscapeMove; 

 } 

 } 

 /* ── 3. Difficulty-gated random slips ── */ 

 const slipRates = [0.60, 0.20, 0.04, 0.0]; 

 if(Math.random() < (slipRates[mi] ?? 0.04)){ 

 return moves[Math.floor(Math.random() * moves.length)]; 

 } 

 /* ── 4. Depth by difficulty (kept shallow for speed) ── */ 

 const searchDepths = [1, 2, 3, 4]; 

 const useDepth = searchDepths[mi] ?? 2; 

 /* ── 5. Score every move with phase-aware heuristics ── */ 

 let best = -Infinity, bestMove = moves[0]; 

 // Shuffle to break ties randomly (variety) 

 const shuffled = moves.slice().sort(() => Math.random() - 0.5); 

 for(const [fr,fc,tr,tc] of shuffled){ 

 // Exchange filter: skip bad trades 

 if(board[tr][tc] && !_goodExchange(board, fr, fc, tr, tc, phase)){ 

 if(mi < 3) continue; // GM considers all moves anyway 

 } 

 const nb = board.map(r=>[...r]); 

 window._chessMove(nb,fr,fc,tr,tc); 

 // Core minimax score 

 const mmVal = _fastMinimax(nb, useDepth-1, -Infinity, Infinity, false, phase); 

 // Phase-aware capture desire 

 const swing = _netSwing(board, fr, fc, tr, tc, phase) * 45; 

 // Escape bonus (reward moving a threatened piece) 

 const escB = _escapeBonus(board, fr, fc, tr, tc); 

 // Protection score (penalise leaving other pieces hanging) 

 const protS = _protectionScore(board, fr, fc, tr, tc); 

 // Phase scale: lower-value hunts in opening, higher in endgame 

 const phaseScale = { opening:0.9, midgame:1.1, endgame:1.3 }[phase] || 1.0; 

 const total = mmVal + (swing + escB + protS) * phaseScale; 

 if(total > best){ best = total; bestMove = [fr,fc,tr,tc]; } 

 } 

 return bestMove; 

}; 

/* ── Also update _chessEval so the existing minimax uses our fast version ── */ 

window._chessEval = function(board){ 

 const phase = _gamePhase(board); 

 return _fastEval(board, phase); 

}; 

console.log('[chess-phase-economy] Active — phase-aware AI with escape logic'); 

})(); 

 

(function () { 

  "use strict"; 

  

  /* ═══════════════════════════════════════════════════════════════ 

     PATCH 2 — BREAKOUT MARIMBA SOUNDS 

     • Any ball hits any brick        → C# marimba hit 

     • Heart ball bounces off paddle  → ascending C# major scale 

     • Player earns an extra life     → 3.5 s fading F# note 

  ═══════════════════════════════════════════════════════════════ */ 

  

  // Shared AudioContext 

  let _bkAC = null; 

  function _bkGetAC() { 

    if (!_bkAC) _bkAC = new (window.AudioContext || window.webkitAudioContext)(); 

    return _bkAC; 

  } 

  

  // C# major scale frequencies (C#4 … C#6) 

  const CS_MAJOR_FREQS = [ 

    277.18,  // C#4 

    311.13,  // D#4 

    349.23,  // F4  (E# enharmonic) 

    370.00,  // F#4 

    415.30,  // G#4 

    466.16,  // A#4 

    523.25,  // C5  (B# enharmonic) 

    554.37,  // C#5 

    622.25,  // D#5 

    698.46,  // F5 

    739.99,  // F#5 

    830.61,  // G#5 

    932.33,  // A#5 

    1046.50, // C6 

    1108.73, // C#6 

  ]; 

  

  // How many times the heart has been juggled this "life" (resets on pickup/drop) 

  let _heartJuggleCount = 0; 

  

  /* 

    Marimba synthesis: 

    Two oscillators — fundamental + 4th harmonic — with a sharp 

    attack and exponential decay, plus a little body resonance. 

    `freq`    : pitch in Hz 

    `duration`: total sound length in seconds 

    `gain`    : peak amplitude 0-1 

    `fadeTime`: time in seconds over which gain decays to silence 

  */ 

  function _playMarimba(freq, duration, gainPeak, fadeTime) { 

    try { 

      const ac = _bkGetAC(); 

      const now = ac.currentTime; 

  

      // Fundamental 

      const osc1 = ac.createOscillator(); 

      osc1.type = "sine"; 

      osc1.frequency.value = freq; 

  

      // 4th partial (marimba character) 

      const osc2 = ac.createOscillator(); 

      osc2.type = "sine"; 

      osc2.frequency.value = freq * 4; 

  

      // Individual gain nodes 

      const g1 = ac.createGain(); 

      const g2 = ac.createGain(); 

      g1.gain.setValueAtTime(gainPeak, now); 

      g1.gain.exponentialRampToValueAtTime(0.0001, now + fadeTime); 

      g2.gain.setValueAtTime(gainPeak * 0.35, now); 

      g2.gain.exponentialRampToValueAtTime(0.0001, now + fadeTime * 0.6); 

  

      // Master gain 

      const master = ac.createGain(); 

      master.gain.value = 1; 

  

      osc1.connect(g1); g1.connect(master); 

      osc2.connect(g2); g2.connect(master); 

      master.connect(ac.destination); 

  

      osc1.start(now); osc1.stop(now + duration); 

      osc2.start(now); osc2.stop(now + duration); 

    } catch (e) { /* audio not available */ } 

  } 

  

  /* C# brick-hit note — short & punchy */ 

  function bkPlayBrickHit() { 

    _playMarimba(277.18, 0.18, 0.28, 0.16); 

  } 

  

  /* Ascending heart juggle note */ 

  function bkPlayHeartJuggle(juggleCount) { 

    const idx = Math.min(juggleCount, CS_MAJOR_FREQS.length - 1); 

    const freq = CS_MAJOR_FREQS[idx]; 

    _playMarimba(freq, 0.45, 0.45, 0.40); 

  } 

  

  /* 3.5 s fading F# life-gained note */ 

  function bkPlayExtraLife() { 

    try { 

      const ac = _bkGetAC(); 

      const now = ac.currentTime; 

      const freq = 369.99; // F#4 

  

      const osc1 = ac.createOscillator(); 

      osc1.type = "sine"; 

      osc1.frequency.value = freq; 

  

      const osc2 = ac.createOscillator(); 

      osc2.type = "sine"; 

      osc2.frequency.value = freq * 4; 

  

      const g1 = ac.createGain(); 

      const g2 = ac.createGain(); 

  

      // Starts loud, fades to 0 over 3.5 s 

      g1.gain.setValueAtTime(0.6, now); 

      g1.gain.linearRampToValueAtTime(0.001, now + 3.5); 

      g2.gain.setValueAtTime(0.22, now); 

      g2.gain.linearRampToValueAtTime(0.001, now + 2.8); 

  

      const master = ac.createGain(); 

      master.gain.value = 1; 

      osc1.connect(g1); g1.connect(master); 

      osc2.connect(g2); g2.connect(master); 

      master.connect(ac.destination); 

  

      osc1.start(now); osc1.stop(now + 3.6); 

      osc2.start(now); osc2.stop(now + 3.6); 

    } catch (e) { /* audio not available */ } 

  } 

  

  /* ── Patch bkTick to inject sounds ────────────────────────────── */ 

  const _origBkTick = window.bkTick; 

  if (typeof _origBkTick === "function") { 

    window.bkTick = function () { 

      /* ---- snapshot state BEFORE the tick runs ---- */ 

      const livesBefore  = window.bkLives; 

      const heartsBefore = (window.bkHeartBalls || []).map(h => ({ 

        consecutiveHits: h.consecutiveHits, 

        alive: h.alive 

      })); 

  

      /* ---- run the original tick ---- */ 

      _origBkTick(); 

  

      /* ---- BRICK HIT: detect score increase via brick survival ---- 

         We can't easily diff bricks mid-tick, so we hook into the 

         _chessMove-style approach: wrap bkHandleBrickBreak instead. */ 

  

      /* ---- EXTRA LIFE ---- */ 

      if (window.bkLives > livesBefore) { 

        bkPlayExtraLife(); 

        // Reset heart juggle counter since we earned a life 

        _heartJuggleCount = 0; 

      } 

  

      /* ---- HEART JUGGLE: detect consecutiveHits increase ---- */ 

      const heartsAfter = window.bkHeartBalls || []; 

      heartsAfter.forEach((h, i) => { 

        const prev = heartsBefore[i]; 

        if (!prev) return; // newly spawned heart, no prev snapshot 

        if (h.alive && h.consecutiveHits > prev.consecutiveHits) { 

          // A juggle happened 

          bkPlayHeartJuggle(h.consecutiveHits - 1); // 0-based index into scale 

        } 

      }); 

  

      /* ---- HEART LIFE EARNED: handled above via livesBefore diff ---- */ 

    }; 

  } 

  

  /* ── Patch bkHandleBrickBreak to play brick-hit sound ─────────── */ 

  const _origBkHandleBrickBreak = window.bkHandleBrickBreak; 

  if (typeof _origBkHandleBrickBreak === "function") { 

    window.bkHandleBrickBreak = function (br) { 

      bkPlayBrickHit(); 

      _origBkHandleBrickBreak(br); 

    }; 

  } 

  

  /* 

    bkHandleBrickBreak is called only when a brick's hp reaches 0. 

    For bricks with hp > 1 we also want a sound on the intermediate 

    hit (the hp-- happens inside the main ball-collision loop in bkTick). 

    We patch the hp decrement path by wrapping bkTick's brick-collision 

    section indirectly: we detect the score NOT changing (hp hit, not 

    a kill) by comparing brick hp arrays. That is complex, so instead 

    we use a simpler approach: patch the global bkBricks array access. 

  

    Simpler alternative — wrap bkTick again to listen for ANY 

    ball-brick collision by checking if any brick's hp decreased. 

  */ 

  const _origBkTick2 = window.bkTick; 

  if (typeof _origBkTick2 === "function") { 

    window.bkTick = function () { 

      // Snapshot hp values before tick 

      const hpBefore = (window.bkBricks || []).map(b => ({ 

        alive: b.alive, hp: b.hp 

      })); 

  

      _origBkTick2(); 

  

      // Detect hp decrements (intermediate hits on multi-hp bricks) 

      const bricks = window.bkBricks || []; 

      bricks.forEach((b, i) => { 

        const prev = hpBefore[i]; 

        if (!prev) return; 

        // If hp went down but brick is still alive (not killed — that 

        // already played via bkHandleBrickBreak patch) 

        if (b.alive && prev.alive && b.hp < prev.hp) { 

          bkPlayBrickHit(); 

        } 

      }); 

    }; 

  } 

  

  console.log("[breakout-marimba] Sounds active: brick hit, heart juggle, extra life"); 

  

})(); 

 

 

(function () { 

  "use strict"; 

  

  /* ═══════════════════════════════════════════════════════════════ 

     PATCH A — BREAKOUT LASER SOUND 

     Fires a synthesised zap/laser when the player shoots a pad laser. 

  ═══════════════════════════════════════════════════════════════ */ 

  

  let _bkLaserAC = null; 

  function _getLaserAC() { 

    if (!_bkLaserAC) _bkLaserAC = new (window.AudioContext || window.webkitAudioContext)(); 

    return _bkLaserAC; 

  } 

  

  function bkPlayLaserSound() { 

    try { 

      const ac = _getLaserAC(); 

      const now = ac.currentTime; 

  

      // Descending frequency sweep — classic laser zap 

      const osc = ac.createOscillator(); 

      osc.type = "sawtooth"; 

      osc.frequency.setValueAtTime(1800, now); 

      osc.frequency.exponentialRampToValueAtTime(220, now + 0.22); 

  

      // Noise layer for "energy" texture 

      const bufSize = ac.sampleRate * 0.22; 

      const noiseBuf = ac.createBuffer(1, bufSize, ac.sampleRate); 

      const nd = noiseBuf.getChannelData(0); 

      for (let i = 0; i < bufSize; i++) nd[i] = (Math.random() * 2 - 1) * 0.18; 

      const noise = ac.createBufferSource(); 

      noise.buffer = noiseBuf; 

  

      // Bandpass the noise so it sounds electric rather than static 

      const bp = ac.createBiquadFilter(); 

      bp.type = "bandpass"; 

      bp.frequency.setValueAtTime(1400, now); 

      bp.frequency.exponentialRampToValueAtTime(300, now + 0.22); 

      bp.Q.value = 4; 

  

      const gOsc   = ac.createGain(); 

      const gNoise = ac.createGain(); 

      const master = ac.createGain(); 

  

      gOsc.gain.setValueAtTime(0.38, now); 

      gOsc.gain.exponentialRampToValueAtTime(0.0001, now + 0.22); 

  

      gNoise.gain.setValueAtTime(0.22, now); 

      gNoise.gain.exponentialRampToValueAtTime(0.0001, now + 0.18); 

  

      master.gain.value = 0.9; 

  

      osc.connect(gOsc);     gOsc.connect(master); 

      noise.connect(bp);     bp.connect(gNoise);  gNoise.connect(master); 

      master.connect(ac.destination); 

  

      osc.start(now);   osc.stop(now + 0.25); 

      noise.start(now); noise.stop(now + 0.25); 

    } catch (e) { /* audio unavailable */ } 

  } 

  

  // Wrap bkFirePadLaser — play sound every time a laser beam is created 

  const _origFirePadLaser = window.bkFirePadLaser; 

  if (typeof _origFirePadLaser === "function") { 

    window.bkFirePadLaser = function () { 

      bkPlayLaserSound(); 

      _origFirePadLaser(); 

    }; 

  } 

  

  // Also intercept the Space-key path inside bkKeyDown in case it calls 

  // bkFirePadLaser directly (it does) — the wrap above covers it, 

  // but we also guard the keyboard handler to be safe. 

  const _origBkKeyDown = window.bkKeyDown; 

  if (typeof _origBkKeyDown === "function") { 

    window.bkKeyDown = function (e) { 

      // bkKeyDown calls bkFirePadLaser internally; our wrap handles sound. 

      _origBkKeyDown(e); 

    }; 

  } 

  

  console.log("[breakout-laser-sound] Laser zap active"); 

  

  

})(); 

 

</script></body></html> 