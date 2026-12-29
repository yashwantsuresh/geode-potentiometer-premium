import { WIDTH, HEIGHT, panel, radial, line, text } from "./geometry.js";
export function paintScene(ctx, puzzle, background, time) {
  const { accent, rgb } = puzzle.level;
  ctx.fillStyle = "#081019";
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  if (background?.complete && background.naturalWidth)
    ctx.drawImage(background, 0, 0, WIDTH, HEIGHT);
  const shade = ctx.createLinearGradient(0, 0, 0, HEIGHT);
  shade.addColorStop(0, "#03080a33");
  shade.addColorStop(0.45, "#03080a66");
  shade.addColorStop(1, "#03080a30");
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  radial(ctx, 500, 130, 270, "rgb(" + rgb + " / 0.12)");
  panel(
    ctx,
    120,
    258,
    760,
    260,
    "rgba(5,12,19,.85)",
    "rgb(" + rgb + " / 0.35)",
    10,
  );
  text(ctx, "POTENTIOMETER ARRAY", 145, 279, 11, "#9aafb9", "left", 700);
  text(ctx, "11 NOTCHES PER RAIL", 855, 279, 10, "#8ca3ad", "right");
  line(
    ctx,
    [
      [145, 291],
      [855, 291],
    ],
    "rgb(" + rgb + " / .18)",
  );
  for (const side of [-1, 1]) {
    const x = 500 + side * 250;
    line(
      ctx,
      [
        [500 + side * 52, 116],
        [500 + side * 95, 116],
        [500 + side * 95, 100],
        [x - side * 75, 100],
      ],
      "#12232a",
      12,
    );
    line(
      ctx,
      [
        [500 + side * 52, 116],
        [500 + side * 95, 116],
        [500 + side * 95, 100],
        [x - side * 75, 100],
      ],
      accent,
      2,
      10,
    );
    const f = (time * 0.0006 + (side === 1 ? 0.5 : 0)) % 1;
    radial(ctx, 500 + side * (54 + f * 118), 116, 12, "rgb(" + rgb + " / .6)");
    line(
      ctx,
      [
        [x, 185],
        [x, 233],
        [500 + side * 35, 233],
        [500 + side * 35, 258],
      ],
      "#182b35",
      7,
    );
    line(
      ctx,
      [
        [x, 185],
        [x, 233],
        [500 + side * 35, 233],
        [500 + side * 35, 258],
      ],
      "rgb(" + rgb + " / .45)",
      1.5,
      5,
    );
  }
  ctx.save();
  ctx.translate(500, 106);
  ctx.rotate(Math.PI / 4);
  panel(ctx, -39, -39, 78, 78, "#091720", accent, 4);
  ctx.rotate(-Math.PI / 4);
  radial(ctx, 0, 0, 46, "rgb(" + rgb + " / .21)");
  text(ctx, "100 V", 0, -4, 23, accent);
  text(ctx, "SUPPLY", 0, 17, 9, "#a3bccb");
  ctx.restore();
  text(ctx, "CONSTANT INPUT", 500, 175, 10, "#a6b8c5");
}
