// Hiệu ứng cánh hoa đào hồng rơi chậm nhẹ trên toàn trang.
// Tự tắt khi prefers-reduced-motion: reduce và có thể bật/tắt qua nút hoa đào trên Navbar.

const PETAL_COLORS = [
  'rgba(244, 198, 206, 0.78)',
  'rgba(248, 214, 220, 0.72)',
  'rgba(235, 178, 188, 0.66)',
  'rgba(252, 228, 232, 0.76)',
];

function createPetal(width, height, randomY = false) {
  const size = 6 + Math.random() * 8;
  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -size * 2 - Math.random() * 80,
    size,
    vy: 14 + Math.random() * 20,          // rơi chậm, thư thái
    vx: -6 + Math.random() * 14,          // gió nhẹ
    swayAmp: 14 + Math.random() * 22,
    swaySpeed: 0.55 + Math.random() * 0.65,
    swayPhase: Math.random() * Math.PI * 2,
    rot: Math.random() * Math.PI * 2,
    vrot: (Math.random() - 0.5) * 0.9,
    tiltPhase: Math.random() * Math.PI * 2,
    tiltSpeed: 0.9 + Math.random() * 1.1,
    color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
  };
}

function drawPetal(ctx, p, time) {
  const tilt = 0.45 + 0.55 * Math.abs(Math.cos(time * p.tiltSpeed + p.tiltPhase));
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  ctx.scale(1, tilt);

  const s = p.size;
  ctx.fillStyle = p.color;
  ctx.beginPath();
  // Hình cánh hoa đào mềm mại có khía nhẹ ở đầu cánh
  ctx.moveTo(0, s * 0.65);
  ctx.bezierCurveTo(-s * 0.75, s * 0.35, -s * 0.8, -s * 0.55, -s * 0.16, -s * 0.85);
  ctx.quadraticCurveTo(0, -s * 0.62, s * 0.16, -s * 0.85);
  ctx.bezierCurveTo(s * 0.8, -s * 0.55, s * 0.75, s * 0.35, 0, s * 0.65);
  ctx.closePath();
  ctx.fill();

  // Gân cánh siêu mảnh tạo độ trong trẻo
  ctx.strokeStyle = 'rgba(214, 138, 150, 0.25)';
  ctx.lineWidth = 0.6;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.5);
  ctx.lineTo(0, -s * 0.35);
  ctx.stroke();

  ctx.restore();
}

export class PeachPetals {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.petals = [];
    this.enabled = false;
    this.running = false;
    this.rafId = 0;
    this.last = 0;
    this.time = 0;

    this.resize = this.resize.bind(this);
    this.tick = this.tick.bind(this);

    this.resize();
    window.addEventListener('resize', this.resize, { passive: true });
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = window.innerWidth;
    this.h = window.innerHeight;
    this.canvas.width = Math.floor(this.w * dpr);
    this.canvas.height = Math.floor(this.h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetCount = this.w < 640 ? 14 : 24;
    while (this.petals.length < targetCount) {
      this.petals.push(createPetal(this.w, this.h, true));
    }
    if (this.petals.length > targetCount) {
      this.petals.length = targetCount;
    }
  }

  setEnabled(flag) {
    this.enabled = Boolean(flag);
    this.canvas.classList.toggle('is-hidden', !this.enabled);

    if (this.enabled && !this.running) {
      this.running = true;
      this.last = performance.now();
      this.rafId = requestAnimationFrame(this.tick);
    } else if (!this.enabled && this.running) {
      this.running = false;
      cancelAnimationFrame(this.rafId);
      this.ctx.clearRect(0, 0, this.w, this.h);
    }
  }

  isEnabled() {
    return this.enabled;
  }

  tick(now) {
    if (!this.running) return;
    const dt = Math.min(0.05, Math.max(0, (now - this.last) / 1000));
    this.last = now;
    this.time += dt;

    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.w, this.h);

    for (let i = 0; i < this.petals.length; i++) {
      const p = this.petals[i];
      p.y += p.vy * dt;
      p.x += (p.vx + Math.sin(this.time * p.swaySpeed + p.swayPhase) * p.swayAmp * 0.45) * dt;
      p.rot += p.vrot * dt;

      if (p.y > this.h + p.size * 2 || p.x < -60 || p.x > this.w + 60) {
        this.petals[i] = createPetal(this.w, this.h, false);
      }
      drawPetal(ctx, this.petals[i], this.time);
    }

    this.rafId = requestAnimationFrame(this.tick);
  }

  destroy() {
    this.setEnabled(false);
    window.removeEventListener('resize', this.resize);
  }
}
