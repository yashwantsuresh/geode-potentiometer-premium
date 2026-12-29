export function mount(root) {
  root.innerHTML = `<div class="app">
  <header class="topbar"><button id="home" class="brand" aria-label="Campaign menu"><span class="brand-gem">◇</span><span>GEODE <small>POTENTIOMETER</small></span></button><span class="top-status"><i></i> GEODE SYSTEM ONLINE</span><div class="top-actions"><button id="help" class="ghost">Guide</button><button id="audio" class="ghost" aria-label="Toggle sound">Sound on</button></div></header>
  <section id="screen" class="screen"></section>
  <footer class="footer"><span>GEODE POTENTIOMETER</span><span>100 V · 3 CHAMBERS · 9 CIRCUITS</span><span>V1.0</span></footer>
  <div id="overlay" class="overlay" hidden></div>
 </div>`;
  return Object.fromEntries(
    ["home", "help", "audio", "screen", "overlay"].map((id) => [
      id,
      root.querySelector("#" + id),
    ]),
  );
}
export function boardMarkup(puzzle, index) {
  return `<div class="gameplay">
  <div class="game-head"><div><button id="back" class="text-button">← Chamber map</button><p class="eyebrow">CHAMBER 0${puzzle.level.number} / CIRCUIT 0${puzzle.number}</p><h1>${puzzle.name}</h1><p class="muted">${puzzle.level.name} · ${puzzle.level.subtitle}</p></div><div class="game-meta"><div class="meter"><span>Moves remaining</span><strong id="moves">—</strong><div id="move-pips" class="pips"></div></div><div class="meter"><span>Circuit</span><strong>0${index + 1}<small> / 09</small></strong><div id="progress-label" class="small">POTENTIOMETER</div></div></div></div>
  <div class="arena"><canvas id="board" width="1000" height="540" tabindex="0" aria-label="Interactive potentiometer board. Use arrow keys to select and move the rails."></canvas><div class="arena-tag"><i></i> LIVE CURRENT</div><div class="arena-tag right">100 V CONSTANT</div></div>
  <div class="control-deck"><div class="rail-controls" id="rail-controls"></div><div class="utility"><button id="wait" class="ghost"><kbd>SPACE</kbd> Wait turn</button><button id="restart" class="ghost"><kbd>R</kbd> Restart</button></div></div>
  <div class="info-deck"><section class="objective"><p class="eyebrow">Circuit objective</p><p id="objective"></p><div id="refunds" class="refunds"></div></section><section class="objective"><p class="eyebrow">Field notes</p><p id="tip">${puzzle.tip}</p><p id="feedback" class="feedback" role="status" aria-live="polite">Ready to tune.</p></section></div>
 </div>`;
}
