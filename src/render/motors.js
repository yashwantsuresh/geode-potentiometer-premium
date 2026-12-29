import { panel, radial, line, text } from "./geometry.js";
export function drawMotor(
  ctx,
  x,
  y,
  value,
  target,
  accent,
  rgb,
  angle,
  image,
  label,
) {
  const active = value === target;
  radial(ctx, x, y, 120, "rgb(" + rgb + " / " + (0.05 + value * 0.002) + ")");
  if (image?.complete && image.naturalWidth)
    ctx.drawImage(image, x - 82, y - 82, 164, 164);
  else {
    ctx.save();
    ctx.translate(x, y);
    for (let i = 0; i < 8; i++) {
      ctx.rotate(Math.PI / 4);
      panel(ctx, -11, -78, 22, 24, "#1f3441", "#56717e", 3);
    }
    ctx.beginPath();
    ctx.arc(0, 0, 67, 0, Math.PI * 2);
    const body = ctx.createRadialGradient(-18, -24, 8, 0, 0, 73);
    body.addColorStop(0, "#557585");
    body.addColorStop(0.55, "#1b313e");
    body.addColorStop(1, "#070e17");
    ctx.fillStyle = body;
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();
  }
  ctx.save();
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.arc(0, 0, 42, 0, Math.PI * 2);
  ctx.fillStyle = "#071421e8";
  ctx.fill();
  ctx.strokeStyle = "#7397aa";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.rotate(angle);
  for (let i = 0; i < 6; i++) {
    ctx.rotate(Math.PI / 3);
    ctx.beginPath();
    ctx.moveTo(4, -7);
    ctx.lineTo(34, -17);
    ctx.lineTo(39, -2);
    ctx.lineTo(14, 10);
    ctx.closePath();
    const g = ctx.createLinearGradient(0, -17, 40, 10);
    g.addColorStop(0, "#d7f5ff");
    g.addColorStop(0.35, accent);
    g.addColorStop(1, "#243a48");
    ctx.fillStyle = g;
    ctx.shadowColor = accent;
    ctx.shadowBlur = value / 9;
    ctx.fill();
    ctx.shadowBlur = 0;
  }
  ctx.beginPath();
  ctx.arc(0, 0, 10, 0, Math.PI * 2);
  ctx.fillStyle = "#d6e9ed";
  ctx.fill();
  ctx.strokeStyle = "#425c6b";
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.restore();
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, 88, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * value) / 100);
  ctx.strokeStyle = active ? "#91ffc2" : accent;
  ctx.lineWidth = 3;
  ctx.shadowColor = ctx.strokeStyle;
  ctx.shadowBlur = 13;
  ctx.stroke();
  ctx.restore();
  panel(
    ctx,
    x - 77,
    y + 70,
    154,
    61,
    "#07131eeb",
    active ? "#91ffc2" : "#47616e",
    5,
  );
  text(ctx, label, x, y + 80, 10, "#a5bcc9");
  text(
    ctx,
    value + " V",
    x,
    y + 103,
    27,
    active ? "#a2ffc6" : accent,
    "center",
    700,
  );
  text(ctx, "TARGET " + target + " V", x, y + 122, 10, "#b5c7d0");
}
