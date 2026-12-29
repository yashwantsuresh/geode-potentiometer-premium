import { voltage } from "../voltage.js";
import { hazardPositions } from "../hazards.js";
export function bindHud(screen, puzzle, callbacks) {
  const get = (id) => screen.querySelector("#" + id);
  const controls = get("rail-controls");
  controls.innerHTML = puzzle.weights
    .map(
      (_, i) =>
        `<div class="rail-control" data-rail="${i}"><button data-step="-1" data-index="${i}" aria-label="Decrease rail ${String.fromCharCode(65 + i)}">−</button><button data-select="${i}" class="rail-select" aria-label="Select rail ${String.fromCharCode(65 + i)}">RAIL ${String.fromCharCode(65 + i)}<small class="rail-readout"></small><small class="rail-warning" hidden></small></button><button data-step="1" data-index="${i}" aria-label="Increase rail ${String.fromCharCode(65 + i)}">+</button></div>`,
    )
    .join("");
  controls.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.dataset.select !== undefined)
      callbacks.select(Number(button.dataset.select));
    else {
      const index = Number(button.dataset.index);
      callbacks.select(index);
      callbacks.move({
        type: "step",
        index,
        delta: Number(button.dataset.step),
      });
    }
  });
  get("wait").addEventListener("click", () => callbacks.move({ type: "wait" }));
  get("restart").addEventListener("click", callbacks.restart);
  get("back").addEventListener("click", callbacks.back);
  get("objective").innerHTML =
    `Motor A <b>${puzzle.target} V</b> · Motor B <b>${100 - puzzle.target} V</b><br><span class="muted">Current <strong id="current-a"></strong> / <strong id="current-b"></strong></span>`;
  return {
    update(state, selected) {
      const [a, b] = voltage(puzzle, state.nodes);
      get("current-a").textContent = a + " V";
      get("current-b").textContent = b + " V";
      get("moves").textContent = state.remaining;
      get("moves").style.color = state.remaining <= 1 ? "#ff8291" : "";
      get("move-pips").innerHTML = Array.from(
        { length: puzzle.budget },
        (_, i) => `<i class="pip ${i < state.remaining ? "on" : ""}"></i>`,
      ).join("");
      get("refunds").innerHTML =
        (puzzle.refunds || [])
          .map(
            (value) =>
              `<span class="refund ${state.hits.includes(value) ? "used" : ""}">+1 move at ${value} V</span>`,
          )
          .join("") +
        '<span class="refund ' +
        (state.status === "won" ? "used" : "") +
        '">+1 exact target</span>';
      for (const row of controls.querySelectorAll("[data-rail]")) {
        const index = Number(row.dataset.rail);
        row.classList.toggle("active", index === selected);
        row
          .querySelector("[data-select]")
          .setAttribute("aria-pressed", String(index === selected));
        row.querySelector(".rail-readout").textContent =
          "N" + state.nodes[index] + " · " + puzzle.weights[index] + " V";
        const hazards = hazardPositions(puzzle, state.turn).filter(
            (hazard) => hazard.index === index,
          ),
          warning = row.querySelector(".rail-warning");
        warning.hidden = hazards.length === 0;
        warning.textContent = hazards
          .map((hazard) => hazard.kind.toUpperCase() + " " + hazard.node)
          .join(" / ");
      }
      const messages = {
        ready: "Ready to tune.",
        step: "Current redistributed.",
        wait: "Turn advanced. Obstacles have moved.",
        collision: "Collision! One move lost.",
        refund: "Exact voltage! +1 move restored.",
      };
      get("feedback").textContent =
        state.status === "won"
          ? "Both motors synchronized."
          : state.status === "lost"
            ? "Move budget exhausted."
            : messages[state.last];
      get("feedback").classList.toggle(
        "error",
        state.last === "collision" || state.status === "lost",
      );
      for (const button of controls.querySelectorAll("button"))
        button.disabled = state.status !== "playing";
      get("wait").disabled = state.status !== "playing";
    },
    limit() {
      get("feedback").textContent = "Mechanical limit reached. No move spent.";
      get("feedback").classList.add("error");
    },
  };
}
