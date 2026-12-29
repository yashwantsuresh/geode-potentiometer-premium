import { hazardPositions } from "../hazards.js";
import { railLayout, nodeX, radial, line, text } from "./geometry.js";
export function drawHazards(ctx, puzzle, state, time, progress = 1) {
  const rails = railLayout(puzzle);
  const previous = hazardPositions(puzzle, Math.max(0, state.turn - 1));
  for (const [index, hazard] of hazardPositions(puzzle, state.turn).entries()) {
    const rail = rails[hazard.index],
      x = nodeX(rail, hazard.node),
      y = rail.y;
    const color = "#ff8290";
    ctx.save();
    ctx.globalAlpha = 0.85 + 0.15 * Math.sin(time * 0.008);
    radial(ctx, x, y, 28, "#ff30444d");
    line(
      ctx,
      [
        [x - 9, y - 11],
        [x + 9, y + 11],
      ],
      color,
      3,
      8,
    );
    line(
      ctx,
      [
        [x + 9, y - 11],
        [x - 9, y + 11],
      ],
      color,
      3,
      8,
    );
    const oldX = nodeX(rail, previous[index].node),
      glyphX = oldX + (x - oldX) * (1 - Math.pow(1 - progress, 3));
    ctx.translate(glyphX, y - 27);
    if (hazard.kind === "gate") {
      ctx.rotate(time * 0.003);
      ctx.beginPath();
      ctx.arc(0, 0, 12, 0, Math.PI * 2);
      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      ctx.stroke();
      for (let i = 0; i < 4; i++) {
        ctx.rotate(Math.PI / 2);
        line(
          ctx,
          [
            [0, -4],
            [0, -13],
          ],
          color,
          3,
          6,
        );
      }
      ctx.rotate(-time * 0.003);
    } else {
      ctx.translate(0, Math.sin(time * 0.005) * 3);
      ctx.beginPath();
      ctx.moveTo(0, -13);
      ctx.lineTo(8, -2);
      ctx.lineTo(3, 12);
      ctx.lineTo(-7, 3);
      ctx.closePath();
      ctx.fillStyle = "#ff6584";
      ctx.shadowColor = color;
      ctx.shadowBlur = 12;
      ctx.fill();
      ctx.strokeStyle = "#ffd2dd";
      ctx.stroke();
      ctx.shadowBlur = 0;
      line(
        ctx,
        [
          [0, -12],
          [3, 12],
        ],
        "#ffdbe3",
      );
    }
    ctx.restore();
    text(
      ctx,
      hazard.kind === "gate" ? "GATE" : "SHARD",
      glyphX + 16,
      y - 28,
      9,
      color,
      "left",
    );
  }
}
