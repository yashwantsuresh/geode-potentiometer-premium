import { WIDTH, HEIGHT, railLayout, nodeX, text } from "./geometry.js";
import { paintScene } from "./scene.js";
import { drawMotor } from "./motors.js";
import { drawRails } from "./rails.js";
import { drawHazards } from "./hazards.js";
import { Effects } from "./effects.js";
import { voltage } from "../voltage.js";
export const artPaths = {
  quartz: "./assets/quartz.webp",
  amethyst: "./assets/amethyst.webp",
  reactor: "./assets/reactor.webp",
  motor: "./assets/motor.webp",
};
export async function loadArt(onProgress = () => {}) {
  const art = {};
  let count = 0;
  await Promise.all(
    Object.entries(artPaths).map(
      ([key, path]) =>
        new Promise((resolve) => {
          const image = new Image();
          art[key] = image;
          image.onload = image.onerror = () => {
            onProgress(++count / Object.keys(artPaths).length);
            resolve();
          };
          image.src = path;
        }),
    ),
  );
  return art;
}
export class Renderer {
  constructor(canvas, puzzle, state, art) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.puzzle = puzzle;
    this.state = state;
    this.art = art;
    this.selected = 0;
    this.visual = [...state.nodes];
    this.angles = [0, 0];
    this.effects = new Effects();
    const dpr = Math.min(2, Math.max(1.5, window.devicePixelRatio || 1));
    canvas.width = WIDTH * dpr;
    canvas.height = HEIGHT * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.lastAction = 0;
    this.last = performance.now();
    this.frame = requestAnimationFrame(this.draw);
  }
  update(state, selected, action) {
    this.state = state;
    this.selected = selected;
    if (action) {
      this.lastAction = performance.now();
      const rail = railLayout(this.puzzle)[action.index ?? selected];
      const color =
        state.last === "collision"
          ? "#ff6478"
          : state.lastRefund
            ? "#9dffc7"
            : this.puzzle.level.accent;
      this.effects.burst(
        nodeX(rail, state.nodes[rail.index]),
        rail.y,
        color,
        state.lastRefund ? 32 : 14,
      );
    }
  }
  draw = (time) => {
    const dt = Math.min(0.05, (time - this.last) / 1000);
    this.last = time;
    const { ctx, puzzle, state } = this;
    const [a, b] = voltage(puzzle, state.nodes);
    this.visual = this.visual.map(
      (previous, index) =>
        previous + (state.nodes[index] - previous) * (1 - Math.exp(-dt * 18)),
    );
    this.angles[0] += dt * a * 0.085;
    this.angles[1] -= dt * b * 0.085;
    paintScene(ctx, puzzle, this.art[puzzle.level.id], time);
    drawMotor(
      ctx,
      250,
      113,
      a,
      puzzle.target,
      puzzle.level.accent,
      puzzle.level.rgb,
      this.angles[0],
      this.art.motor,
      "MOTOR A",
    );
    drawMotor(
      ctx,
      750,
      113,
      b,
      100 - puzzle.target,
      puzzle.level.accent,
      puzzle.level.rgb,
      this.angles[1],
      this.art.motor,
      "MOTOR B",
    );
    text(
      ctx,
      "Δ " + Math.abs(a - puzzle.target) + " V",
      500,
      205,
      14,
      a === puzzle.target ? "#92ffc1" : puzzle.level.accent,
    );
    drawRails(ctx, puzzle, state, this.visual, this.selected);
    drawHazards(
      ctx,
      puzzle,
      state,
      time,
      Math.min(1, (time - this.lastAction) / 180),
    );
    this.effects.draw(ctx, dt, time, puzzle);
    this.frame = requestAnimationFrame(this.draw);
  };
  stop() {
    cancelAnimationFrame(this.frame);
  }
}
