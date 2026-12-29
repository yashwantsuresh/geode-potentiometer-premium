import { radial, line } from "./geometry.js";
export class Effects {
  constructor() {
    this.particles = [];
    this.flash = 0;
    this.color = "#82e8ff";
  }
  burst(x, y, color, count = 22) {
    this.flash = 1;
    this.color = color;
    for (let n = 0; n < count; n++) {
      const a = Math.random() * Math.PI * 2,
        s = 35 + Math.random() * 130;
      this.particles.push({
        x,
        y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s,
        life: 0.3 + Math.random() * 0.55,
        color,
      });
    }
  }
  draw(ctx, dt, time, puzzle) {
    const rgb = puzzle.level.rgb;
    for (let i = 0; i < 30; i++) {
      const x = (i * 137.31 + Math.sin(time * 0.00016 + i) * 43) % 1000,
        y = (i * 91.17 + 540 - ((time * 0.012 + i * 13) % 540)) % 540;
      radial(
        ctx,
        x,
        y,
        2 + (i % 3),
        "rgb(" + rgb + " / " + (0.1 + 0.09 * Math.sin(time * 0.002 + i)) + ")",
      );
    }
    this.particles = this.particles.filter((p) => p.life > 0);
    for (const p of this.particles) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 50 * dt;
      p.life -= dt;
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life * 2));
      line(
        ctx,
        [
          [p.x, p.y],
          [p.x - p.vx * 0.035, p.y - p.vy * 0.035],
        ],
        p.color,
        1.8,
        8,
      );
      ctx.restore();
    }
    if (this.flash > 0) {
      ctx.save();
      ctx.globalAlpha = this.flash * 0.12;
      ctx.fillStyle = this.color;
      ctx.fillRect(0, 0, 1000, 540);
      ctx.restore();
      this.flash = Math.max(0, this.flash - dt * 3.5);
    }
  }
}
