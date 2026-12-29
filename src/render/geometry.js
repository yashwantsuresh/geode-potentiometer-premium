export const WIDTH = 1000,
  HEIGHT = 540;
export function railLayout(puzzle) {
  return puzzle.weights.map((weight, index) => ({
    index,
    weight,
    x0: 245,
    x1: 755,
    y: 310 + (3 - puzzle.weights.length) * 29 + index * 75,
  }));
}
export const nodeX = (rail, node) =>
  rail.x0 + ((rail.x1 - rail.x0) * node) / 10;
export function text(
  ctx,
  value,
  x,
  y,
  size = 14,
  color = "#d7e7ed",
  align = "center",
  weight = 600,
) {
  ctx.font = weight + " " + size + "px Barlow, Arial, sans-serif";
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillStyle = color;
  ctx.fillText(value, x, y);
}
export function panel(ctx, x, y, w, h, fill, stroke, radius = 8) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, radius);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1;
    ctx.stroke();
  }
}
export function line(ctx, points, color, width = 1, glow = 0) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(...points[0]);
  for (const point of points.slice(1)) ctx.lineTo(...point);
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.strokeStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = glow;
  ctx.stroke();
  ctx.restore();
}
export function radial(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, "transparent");
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}
