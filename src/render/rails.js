import { railLayout, nodeX, panel, line, text, radial } from "./geometry.js";
import { voltage } from "../voltage.js";
export function drawRails(ctx, puzzle, state, visual, selected) {
  const { accent, rgb } = puzzle.level;
  for (const rail of railLayout(puzzle)) {
    const { index, x0, x1, y, weight } = rail;
    const active = selected === index;
    if (active)
      panel(
        ctx,
        134,
        y - 14,
        730,
        54,
        "rgb(" + rgb + " / .08)",
        "rgb(" + rgb + " / .3)",
        4,
      );
    text(
      ctx,
      "RAIL " + String.fromCharCode(65 + index),
      150,
      y + 3,
      12,
      active ? accent : "#b9cfdb",
      "left",
      700,
    );
    text(ctx, weight + " V / NOTCH", 150, y + 20, 10, "#8ca3b0", "left");
    panel(ctx, x0 - 10, y - 7, x1 - x0 + 20, 14, "#08141c", "#425866", 7);
    line(
      ctx,
      [
        [x0, y],
        [nodeX(rail, visual[index]), y],
      ],
      accent,
      4,
      10,
    );
    for (let n = 0; n <= 10; n++) {
      const x = nodeX(rail, n);
      line(
        ctx,
        [
          [x, y - 5],
          [x, y + 6],
        ],
        n === state.nodes[index] ? accent : "#78909d",
        1.3,
      );
      text(
        ctx,
        String(n),
        x,
        y + 18,
        10,
        n === state.nodes[index] ? accent : "#8096a2",
      );
    }
    const x = nodeX(rail, visual[index]);
    radial(ctx, x, y, 36, "rgb(" + rgb + " / .27)");
    ctx.save();
    ctx.translate(x, y);
    ctx.beginPath();
    ctx.moveTo(0, -20);
    ctx.lineTo(15, -9);
    ctx.lineTo(15, 9);
    ctx.lineTo(0, 20);
    ctx.lineTo(-15, 9);
    ctx.lineTo(-15, -9);
    ctx.closePath();
    const g = ctx.createLinearGradient(-14, -20, 15, 19);
    g.addColorStop(0, "#f5ffff");
    g.addColorStop(0.24, accent);
    g.addColorStop(0.54, "#5b819c");
    g.addColorStop(1, "#102c3d");
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = "#dbf8ff";
    ctx.lineWidth = 1.2;
    ctx.stroke();
    line(
      ctx,
      [
        [0, -19],
        [0, 18],
      ],
      "#ffffff99",
    );
    ctx.restore();
    text(
      ctx,
      String(state.nodes[index]).padStart(2, "0"),
      812,
      y + 1,
      22,
      active ? accent : "#adbecc",
      "center",
      700,
    );
  }
  for (const link of puzzle.links || []) {
    const rails = railLayout(puzzle),
      a = rails[link.source],
      b = rails[link.target];
    const x = 843;
    line(
      ctx,
      [
        [833, a.y],
        [x, a.y],
        [x, b.y],
        [833, b.y],
      ],
      accent,
      1.6,
      5,
    );
    panel(ctx, x - 9, (a.y + b.y) / 2 - 9, 18, 18, "#09151e", accent, 5);
    text(ctx, link.ratio === -1 ? "−" : "+", x, (a.y + b.y) / 2, 13, accent);
  }
  if (puzzle.weights.length < 3) {
    const [a, b] = voltage(puzzle, state.nodes),
      x = 245,
      y = 473,
      width = 510;
    text(ctx, "LIVE POWER SPLIT", 150, y + 4, 11, "#9ab0bc", "left");
    panel(ctx, x, y, width, 12, "#263b49", "#4b6573", 6);
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x, y, width, 12, 6);
    ctx.clip();
    ctx.fillStyle = accent;
    ctx.fillRect(x, y, (width * a) / 100, 12);
    ctx.fillStyle = "#7993a5";
    ctx.fillRect(x + (width * a) / 100, y, (width * b) / 100, 12);
    ctx.restore();
    text(ctx, "A · " + a + " V", x, y + 25, 11, accent, "left");
    text(ctx, "B · " + b + " V", x + width, y + 25, 11, "#b2c5d1", "right");
  }
}
export function hitRail(puzzle, x, y) {
  return (
    railLayout(puzzle).find(
      (rail) =>
        x >= rail.x0 - 24 && x <= rail.x1 + 24 && Math.abs(y - rail.y) <= 31,
    ) || null
  );
}
export function pointerNode(rail, x) {
  return Math.max(
    0,
    Math.min(10, Math.round(((x - rail.x0) / (rail.x1 - rail.x0)) * 10)),
  );
}
