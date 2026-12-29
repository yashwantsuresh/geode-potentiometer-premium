import { puzzles, getPuzzle } from "./campaign.js";
import { initialState } from "./state.js";
import { transition, score } from "./rules.js";
import { loadProgress, saveProgress, recordWin, unlocked } from "./save.js";
import { Sound } from "./audio.js";
import { mount, boardMarkup } from "./ui/shell.js";
import { menuMarkup, resultMarkup } from "./ui/menu.js";
import { bindHud } from "./ui/hud.js";
import { showGuide } from "./ui/guide.js";
import { Renderer, loadArt } from "./render/renderer.js";
import { bindInput } from "./input.js";
for (const name of ["menu", "guide"]) {
  const style = document.createElement("link");
  style.rel = "stylesheet";
  style.href = "./styles/" + name + ".css";
  document.head.append(style);
}
const ui = mount(document.querySelector("#game")),
  progress = loadProgress(),
  sound = new Sound(progress.muted);
let art = {},
  puzzle = null,
  state = null,
  selected = 0,
  renderer = null,
  unbind = null,
  hud = null,
  resultTimer = null,
  mode = "loading";
function audioLabel() {
  ui.audio.textContent = progress.muted ? "Sound off" : "Sound on";
  ui.audio.setAttribute("aria-pressed", String(!progress.muted));
}
function theme(level) {
  document.documentElement.style.setProperty(
    "--accent",
    level?.accent || "#83e5ff",
  );
  document.documentElement.style.setProperty(
    "--accent-rgb",
    level?.rgb || "131 229 255",
  );
}
function cleanup() {
  clearTimeout(resultTimer);
  renderer?.stop();
  unbind?.();
  renderer = null;
  unbind = null;
  ui.overlay.hidden = true;
  ui.overlay.innerHTML = "";
}
function menu() {
  cleanup();
  mode = "menu";
  puzzle = null;
  state = null;
  theme();
  ui.screen.innerHTML = menuMarkup(progress);
  for (const button of ui.screen.querySelectorAll("[data-puzzle]"))
    button.addEventListener("click", () => start(button.dataset.puzzle));
  ui.screen.querySelector("#menu-guide").addEventListener("click", guide);
  window.scrollTo({ top: 0, behavior: "instant" });
}
function guide() {
  if (mode === "loading") return;
  showGuide(ui.overlay, () => {
    progress.seenTutorial = true;
    saveProgress(progress);
    ui.overlay.hidden = true;
    ui.overlay.innerHTML = "";
    ui.screen.querySelector("#board")?.focus({ preventScroll: true });
  });
}
function select(index) {
  selected = index;
  hud.update(state, selected);
  renderer.update(state, selected);
}
function move(action) {
  if (mode !== "playing" || !ui.overlay.hidden) return;
  const next = transition(puzzle, state, action);
  if (next === state) {
    hud.limit();
    return;
  }
  state = next;
  renderer.update(state, selected, action);
  hud.update(state, selected);
  sound.play(state.last);
  if (state.status !== "playing") {
    mode = "finished";
    const points = score(state);
    if (state.status === "won") recordWin(progress, puzzle.id, points);
    sound.play(state.status);
    resultTimer = setTimeout(() => showResult(points), 420);
  }
}
function start(id) {
  const next = getPuzzle(id),
    index = puzzles.indexOf(next);
  if (!next || !unlocked(puzzles, progress, index)) return;
  cleanup();
  puzzle = next;
  state = initialState(puzzle);
  selected = 0;
  mode = "playing";
  theme(puzzle.level);
  ui.screen.innerHTML = boardMarkup(puzzle, index);
  const canvas = ui.screen.querySelector("#board");
  const callbacks = {
    move,
    select,
    restart: () => start(puzzle.id),
    back: menu,
    selected: () => selected,
    state: () => state,
    blocked: () => mode !== "playing" || !ui.overlay.hidden,
  };
  renderer = new Renderer(canvas, puzzle, state, art);
  hud = bindHud(ui.screen, puzzle, callbacks);
  hud.update(state, selected);
  unbind = bindInput(canvas, puzzle, callbacks);
  canvas.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: "instant" });
}
function showResult(points) {
  if (!puzzle || mode !== "finished") return;
  const index = puzzles.indexOf(puzzle);
  ui.overlay.hidden = false;
  ui.overlay.innerHTML = resultMarkup(puzzle, state, points, index);
  ui.overlay.querySelector("#result-map").addEventListener("click", menu);
  ui.overlay
    .querySelector("#result-retry")
    .addEventListener("click", () => start(puzzle.id));
  ui.overlay
    .querySelector("#result-next")
    ?.addEventListener("click", () =>
      index === puzzles.length - 1 ? menu() : start(puzzles[index + 1].id),
    );
  (
    ui.overlay.querySelector("#result-next") ||
    ui.overlay.querySelector("#result-retry")
  ).focus();
}
ui.home.addEventListener("click", () => {
  if (mode !== "loading") menu();
});
ui.help.addEventListener("click", guide);
ui.audio.addEventListener("click", () => {
  progress.muted = !progress.muted;
  sound.muted = progress.muted;
  saveProgress(progress);
  audioLabel();
  sound.play("step");
});
document.addEventListener("keydown", (event) => {
  if (ui.overlay.hidden) return;
  if (event.key === "Escape") {
    event.preventDefault();
    if (mode === "finished") menu();
    else {
      ui.overlay.hidden = true;
      ui.overlay.innerHTML = "";
    }
  }
  if (event.key.toLowerCase() === "r" && mode === "finished") {
    event.preventDefault();
    start(puzzle.id);
  }
});
audioLabel();
ui.screen.innerHTML =
  '<div class="loading"><div class="loading-gem">◇</div><p class="eyebrow">Calibrating crystalline network</p><h1>Geode Potentiometer</h1><div class="loading-bar"><i id="load-fill" style="width:0%"></i></div><p class="muted" id="load-label">Loading environment assets</p></div>';
const started = performance.now();
art = await loadArt((value) => {
  ui.screen.querySelector("#load-fill").style.width = value * 100 + "%";
  ui.screen.querySelector("#load-label").textContent =
    "Initializing geode · " + Math.round(value * 100) + "%";
});
await new Promise((resolve) =>
  setTimeout(resolve, Math.max(0, 950 - (performance.now() - started))),
);
menu();
