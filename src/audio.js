export class Sound {
  constructor(muted = false) {
    this.muted = muted;
    this.context = null;
  }
  play(kind) {
    if (this.muted) return;
    try {
      this.context ||= new (window.AudioContext || window.webkitAudioContext)();
      const ctx = this.context;
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      const tone = (
        frequency,
        end,
        duration,
        delay = 0,
        type = "sine",
        volume = 0.08,
      ) => {
        const start = ctx.currentTime + delay,
          osc = ctx.createOscillator(),
          gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(frequency, start);
        osc.frequency.exponentialRampToValueAtTime(end, start + duration);
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.exponentialRampToValueAtTime(volume, start + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
        osc.connect(gain).connect(ctx.destination);
        osc.start(start);
        osc.stop(start + duration);
      };
      if (kind === "collision") {
        tone(135, 58, 0.28, 0, "sawtooth", 0.055);
        tone(220, 76, 0.12, 0, "triangle");
      } else if (kind === "refund") {
        tone(620, 930, 0.16);
        tone(930, 1240, 0.2, 0.1);
      } else if (kind === "won") {
        tone(392, 392, 0.22);
        tone(523, 523, 0.25, 0.12);
        tone(659, 659, 0.36, 0.24);
        tone(784, 784, 0.5, 0.38);
      } else if (kind === "lost") {
        tone(250, 120, 0.4, 0, "triangle");
        tone(140, 65, 0.35, 0.15);
      } else if (kind === "wait") {
        tone(260, 160, 0.13, 0, "triangle");
      } else {
        tone(430, 300, 0.09, 0, "triangle", 0.045);
        tone(900, 650, 0.05, 0, "sine", 0.025);
      }
    } catch {}
  }
}
