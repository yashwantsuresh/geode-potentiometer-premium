import { levels, puzzles } from "../campaign.js";
import { unlocked, totalScore } from "../save.js";
export function menuMarkup(progress) {
  const completed = puzzles.filter((p) => progress.best[p.id]).length;
  const next = puzzles.find((p) => !progress.best[p.id]) || puzzles[0];
  return `<div class="menu">
 <section class="hero"><div class="hero-content"><p class="eyebrow"><span class="hero-dot"></span> CRYSTALLINE CIRCUITRY</p><h1>GEODE<span>POTENTIOMETER</span></h1><p class="hero-copy">Deep beneath the surface, twin motors guard the heart of the geode. Balance their current. Bend the crystal mechanisms. Restore the frequency.</p><div class="hero-actions"><button class="primary" data-puzzle="${next.id}">${completed === 0 ? "Begin descent" : completed === 9 ? "Replay the campaign" : "Continue descent"} <span>→</span></button><button class="ghost" id="menu-guide">How to play</button></div></div><div class="hero-stats"><div><span>CHAMBERS</span><strong>03</strong></div><div><span>CIRCUITS RESTORED</span><strong>${String(completed).padStart(2, "0")}<small>/09</small></strong></div><div><span>BEST TOTAL</span><strong>${totalScore(progress).toLocaleString()}</strong></div></div></section>
 <section class="chambers"><div class="section-head"><div><p class="eyebrow">Campaign</p><h2>Choose your chamber</h2></div><span class="muted">${completed}/9 circuits complete</span></div><div class="chamber-grid">${levels
   .map((level) => {
     const cards = puzzles.filter((p) => p.level.id === level.id);
     return `<article class="chamber" style="--zone:${level.accent};--zone-rgb:${level.rgb}"><div class="chamber-art" style="background-image:linear-gradient(0deg,#060b12,transparent 90%),url('./assets/${level.id}.webp')"><span>CHAMBER 0${level.number}</span><h3>${level.name}</h3></div><div class="chamber-body"><p>${level.description}</p><div class="circuit-grid">${cards
       .map((p) => {
         const i = puzzles.indexOf(p),
           open = unlocked(puzzles, progress, i);
         return `<button data-puzzle="${p.id}" ${open ? "" : "disabled"} class="circuit" title="${p.name}"><span>${progress.best[p.id] ? "✓" : open ? "◇" : "⊘"} 0${p.number}</span><strong>${p.name}</strong><small>${progress.best[p.id] ? "BEST " + progress.best[p.id] : open ? "AVAILABLE" : "LOCKED"}</small></button>`;
       })
       .join("")}</div></div></article>`;
   })
   .join("")}</div></section></div>`;
}
export function resultMarkup(puzzle, state, points, index) {
  const won = state.status === "won",
    finished = won && index === puzzles.length - 1,
    chamber = won && puzzle.number === 3;
  return `<section class="modal result" role="dialog" aria-modal="true" aria-labelledby="result-title"><div class="result-gem ${won ? "" : "failed"}">${won ? "◇" : "×"}</div><p class="eyebrow">${finished ? "CAMPAIGN COMPLETE" : chamber ? "CHAMBER RESTORED" : won ? "CIRCUIT RESTORED" : "CIRCUIT OFFLINE"}</p><h2 id="result-title">${finished ? "Geode awakened" : won ? "Synchronized" : "Power depleted"}</h2><p>${won ? "Both motors achieved their exact target voltages. The crystal network is stable." : "The move budget has been exhausted. Reset the circuit to try a different route."}</p><div class="result-stats"><div><span>Score</span><strong id="result-score">${points}</strong></div><div><span>Actions</span><strong>${state.moves}</strong></div><div><span>Moves left</span><strong>${state.remaining}</strong></div></div><div class="modal-actions"><button class="ghost" id="result-map">Chamber map</button><button class="ghost" id="result-retry">Restart</button>${won && !finished ? '<button class="primary" id="result-next">Next circuit →</button>' : finished ? '<button class="primary" id="result-next">Finish campaign →</button>' : ""}</div></section>`;
}
