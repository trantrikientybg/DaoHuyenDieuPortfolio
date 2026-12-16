// Intro Overlay Controller — JS Timeline State Machine (4 pha chuẩn ~5.2s, không phụ thuộc CSS delay hay prefers-reduced-motion):
// - Pha 1 (0.0s – 1.4s): Nền giấy xuyến chỉ #F9F4EA (z-index 9999), logo-truong.jpg (~144px) xoay 360° êm ái trong vòng vàng đồng/mực;
//                        đĩa tròn đặc #F9F4EA ngay sau logo che kín tuyệt đối ảnh Diệu (opacity 0).
// - Pha 2 (1.4s – 2.6s): Logo dừng thẳng đứng (0deg) trượt sang TRÁI (~104px); ảnh tròn avatar-dieu.jpg MÀU GỐC (viền vàng đồng mảnh)
//                        trượt từ sau logo sang PHẢI (~104px) và hiện rõ (opacity 1).
// - Pha 3 (2.6s – 4.5s): Logo mờ dần, ảnh Diệu trượt về giữa và phóng to (~280px), biến đổi mượt trong ~1.1s bằng 2 lớp ảnh chồng nhau
//                        (lớp dưới ảnh màu gốc, lớp trên bản tranh thủy mặc offscreen <canvas> mở dần bằng mặt nạ loang tròn mực thấm giấy),
//                        hiện thư pháp 陶玄妙 bên cạnh + dấu triện đỏ 陶 đóng xuống (scale 1.4 -> 1), giữ trưng bày ~0.8s.
// - Pha 4 (4.5s – 5.2s): Toàn bộ màn Intro tan mờ (opacity 0 + blur 8px) lộ ra nền shanshui WebGL2 & Tab Mở đầu.

const PAPER_HEX = '#F9F4EA';
const PAPER_RGB = [249, 244, 234];

// Mốc thời gian cố định (ms) — tổng 5200ms
const T_P1_END = 1400; // 0.0s -> 1.4s
const T_P2_END = 2600; // 1.4s -> 2.6s
const T_P3_END = 4500; // 2.6s -> 4.5s
const T_P4_END = 5200; // 4.5s -> 5.2s

const clamp = (v, lo = 0, hi = 1) => (v < lo ? lo : v > hi ? hi : v);
const smoothstep = (e0, e1, x) => {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
};
const easeOutCubic = (x) => 1 - Math.pow(1 - clamp(x), 3);
const easeInOutCubic = (x) => {
  const t = clamp(x);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};
const easeInOutSine = (x) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(x));
const easeOutBackLite = (x) => {
  const t = clamp(x);
  const c1 = 1.25;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {}).finally(() => resolve(img));
      } else {
        resolve(img);
      }
    };
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });
}

/**
 * Tạo bản tranh thủy mặc nghệ thuật (dàn cǎi / shui-mo ấm trên giấy xuyến chỉ #F9F4EA)
 * bằng <canvas> offscreen, khớp chính xác tỉ lệ crop (object-fit: cover; object-position: 50% 42%)
 * với ảnh gốc để morph 2 lớp mượt tuyệt đối không giật cục.
 */
function buildArtisticInkWashCanvas(img, size = 560) {
  const iw = img.naturalWidth || img.width;
  const ih = img.naturalHeight || img.height;
  const scale = Math.max(size / iw, size / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  const dx = (size - dw) * 0.5;
  const dy = (size - dh) * 0.42;

  // 1. Canvas gốc đúng khung hình crop
  const srcCanvas = document.createElement('canvas');
  srcCanvas.width = size;
  srcCanvas.height = size;
  const srcCtx = srcCanvas.getContext('2d', { willReadFrequently: true });
  srcCtx.drawImage(img, dx, dy, dw, dh);
  const origData = srcCtx.getImageData(0, 0, size, size).data;

  // 2. Canvas làm mềm kiểu mực loang nước
  const washCanvas = document.createElement('canvas');
  washCanvas.width = size;
  washCanvas.height = size;
  const washCtx = washCanvas.getContext('2d', { willReadFrequently: true });
  washCtx.filter = 'blur(2.2px)';
  washCtx.drawImage(srcCanvas, 0, 0);
  washCtx.filter = 'none';
  const washData = washCtx.getImageData(0, 0, size, size).data;

  // 3. Mảng độ sáng gốc để tính nét phác thảo cọ mềm (Sobel)
  const total = size * size;
  const luma = new Float32Array(total);
  for (let i = 0, p = 0; i < total; i++, p += 4) {
    luma[i] = (0.299 * origData[p] + 0.587 * origData[p + 1] + 0.114 * origData[p + 2]) / 255;
  }

  // 4. Xuất tranh thủy mặc tông mực ấm sepia / nâu khói hòa giấy #F9F4EA, viền nhòe tự nhiên
  const outCanvas = document.createElement('canvas');
  outCanvas.width = size;
  outCanvas.height = size;
  const outCtx = outCanvas.getContext('2d');
  const outImg = outCtx.createImageData(size, size);
  const out = outImg.data;

  // Bảng màu thủy mặc ấm (không xám xịt lạnh):
  // Đậm: mực tùng yên nâu trầm (#2D221D), Trung: nâu khói trà (#8C7565), Sáng: giấy xuyến chỉ (#F9F4EA)
  const darkR = 45, darkG = 34, darkB = 29;
  const midR = 148, midG = 126, midB = 111;
  const papR = PAPER_RGB[0], papG = PAPER_RGB[1], papB = PAPER_RGB[2];

  const invHalf = 2 / size;

  for (let y = 0; y < size; y++) {
    const ny = y * invHalf - 1;
    const ym1 = y > 0 ? y - 1 : 0;
    const yp1 = y < size - 1 ? y + 1 : size - 1;

    for (let x = 0; x < size; x++) {
      const idx = y * size + x;
      const p = idx * 4;
      const nx = x * invHalf - 1;

      // Tính nét phác thảo Sobel mềm
      const xm1 = x > 0 ? x - 1 : 0;
      const xp1 = x < size - 1 ? x + 1 : size - 1;
      const tl = luma[ym1 * size + xm1];
      const tc = luma[ym1 * size + x];
      const tr = luma[ym1 * size + xp1];
      const ml = luma[y * size + xm1];
      const mr = luma[y * size + xp1];
      const bl = luma[yp1 * size + xm1];
      const bc = luma[yp1 * size + x];
      const br = luma[yp1 * size + xp1];

      const gx = -tl - 2 * ml - bl + tr + 2 * mr + br;
      const gy = -tl - 2 * tc - tr + bl + 2 * bc + br;
      const edge = Math.min(1, Math.hypot(gx, gy) * 1.15);
      const stroke = smoothstep(0.11, 0.42, edge);

      // Pha trộn độ sáng giữa lớp loang mềm & lớp chi tiết để giữ thần thái khuôn mặt
      const wr = washData[p];
      const wg = washData[p + 1];
      const wb = washData[p + 2];
      const washLuma = (0.299 * wr + 0.587 * wg + 0.114 * wb) / 255;
      const baseL = washLuma * 0.65 + luma[idx] * 0.35;

      // Đẩy sáng nhẹ vùng sáng vào giấy xuyến chỉ, giữ độ sâu mềm cho tóc & ngũ quan
      let tone = Math.pow(clamp(baseL * 1.07 + 0.03), 0.94);
      // Chấm nét cọ mực nâu khói nhẹ dọc theo biên nét
      tone = clamp(tone - stroke * 0.27);

      // Nội suy 3 điểm: mực đậm -> nâu khói -> giấy xuyến chỉ
      let r, g, b;
      if (tone < 0.5) {
        const k = tone * 2;
        r = darkR + (midR - darkR) * k;
        g = darkG + (midG - darkG) * k;
        b = darkB + (midB - darkB) * k;
      } else {
        const k = (tone - 0.5) * 2;
        r = midR + (papR - midR) * k;
        g = midG + (papG - midG) * k;
        b = midB + (papB - midB) * k;
      }

      // Giữ ~18% hơi ấm màu khoáng gốc (kiểu tranh đạm thái cổ phong) để khuôn mặt hồng hào, không xám lạnh
      const colorTint = 0.18 * (1 - stroke * 0.5);
      r = r * (1 - colorTint) + (wr * 0.96 + 8) * colorTint;
      g = g * (1 - colorTint) + (wg * 0.94 + 6) * colorTint;
      b = b * (1 - colorTint) + (wb * 0.88 + 4) * colorTint;

      // Vân sợi giấy xuyến chỉ siêu mảnh
      const fiber =
        (Math.sin(x * 0.17 + y * 0.05) * 0.5 + Math.cos(y * 0.23 - x * 0.04) * 0.5) * 3.2;
      r = clamp(r + fiber, 0, 255);
      g = clamp(g + fiber * 0.95, 0, 255);
      b = clamp(b + fiber * 0.85, 0, 255);

      // Viền nhòe mực tự nhiên hòa vào giấy #F9F4EA (không cắt viền tròn cứng)
      const rad = Math.hypot(nx, ny);
      const ang = Math.atan2(ny, nx);
      const organicEdge =
        0.84 +
        0.045 * Math.sin(ang * 3 + 0.6) +
        0.032 * Math.cos(ang * 5 - 1.2) +
        0.02 * Math.sin(ang * 8 + 2.1);

      const paperBleed = smoothstep(organicEdge - 0.24, organicEdge + 0.06, rad);
      const alphaFade = 1 - smoothstep(organicEdge - 0.07, organicEdge + 0.11, rad);

      out[p] = Math.round(r + (papR - r) * paperBleed);
      out[p + 1] = Math.round(g + (papG - g) * paperBleed);
      out[p + 2] = Math.round(b + (papB - b) * paperBleed);
      out[p + 3] = Math.round(clamp(alphaFade, 0, 1) * 255);
    }
  }

  outCtx.putImageData(outImg, 0, 0);
  return outCanvas;
}

export class IntroOverlay {
  constructor({ logoSrc, avatarSrc, onStart, onComplete } = {}) {
    this.logoSrc = logoSrc;
    this.avatarSrc = avatarSrc;
    this.onStart = onStart || null;
    this.onComplete = onComplete || null;

    this.root = null;
    this.els = null;
    this.active = false;
    this.runId = 0;
    this.rafId = 0;
    this.phase = 'idle';

    this.inkCanvasReady = false;
    this.assetsPromise = null;

    this.handleKeyDown = this.handleKeyDown.bind(this);
  }

  mount() {
    if (this.root) return;

    const el = document.createElement('div');
    el.id = 'intro-overlay';
    el.className = 'intro-overlay';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', 'Màn hình mở đầu Portfolio Đào Huyền Diệu');
    el.setAttribute('aria-hidden', 'true');

    el.innerHTML = `
      <div class="intro-paper-grain" aria-hidden="true"></div>
      <div class="intro-mist-wash" aria-hidden="true"></div>

      <div class="intro-stage">
        <div class="intro-showcase-row">
          <div class="intro-centerpiece">
            <!-- Vòng tròn nét vàng đồng / mực mảnh xoay nhẹ ở Pha 1 -->
            <svg class="intro-ring" viewBox="0 0 240 240" aria-hidden="true">
              <defs>
                <linearGradient id="introRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#C9A96E" stop-opacity="0.95" />
                  <stop offset="52%" stop-color="#A85D5B" stop-opacity="0.62" />
                  <stop offset="100%" stop-color="#2C221E" stop-opacity="0.20" />
                </linearGradient>
              </defs>
              <circle
                cx="120"
                cy="120"
                r="108"
                fill="none"
                stroke="rgba(201, 169, 110, 0.45)"
                stroke-width="1.2"
                stroke-dasharray="4 6"
              />
              <circle
                cx="120"
                cy="120"
                r="98"
                fill="none"
                stroke="url(#introRingGrad)"
                stroke-width="2.4"
                stroke-linecap="round"
                stroke-dasharray="205 108 46 250"
              />
            </svg>

            <!-- Lớp Ảnh Diệu: ẩn kín (opacity 0) sau logo ở Pha 1, tách phải MÀU GỐC ở Pha 2, phóng to & hóa tranh thủy mặc 2 lớp ở Pha 3 -->
            <div class="intro-avatar-actor" aria-hidden="true">
              <div class="intro-avatar-frame">
                <img
                  src="${this.avatarSrc}"
                  alt="Chân dung Đào Huyền Diệu"
                  class="intro-avatar-photo"
                />
                <canvas
                  class="intro-avatar-ink-canvas"
                  width="560"
                  height="560"
                  aria-hidden="true"
                ></canvas>
              </div>
            </div>

            <!-- Lớp Logo Trường: có đĩa tròn đặc #F9F4EA ngay phía sau che kín tuyệt đối ảnh Diệu ở Pha 1 -->
            <div class="intro-logo-actor">
              <div class="intro-logo-shield" aria-hidden="true"></div>
              <img
                src="${this.logoSrc}"
                alt="Logo Trường Đại học Ngoại ngữ – ĐHQGHN"
                class="intro-logo-img"
              />
            </div>
          </div>

          <!-- Thư pháp dọc 陶玄妙 + dấu triện đỏ 陶 xuất hiện bên cạnh bức thủy mặc ở Pha 3 -->
          <div class="intro-calligraphy-aside" aria-hidden="true">
            <div class="intro-calligraphy-text">陶玄妙</div>
            <span class="intro-seal-stamp" title="Ấn triện: 陶">陶</span>
          </div>
        </div>

        <p class="intro-caption" aria-hidden="true">Đang khai mở họa quyển thủy mặc…</p>
      </div>

      <button type="button" id="btn-skip-intro" class="intro-skip-btn">
        Bỏ qua intro
      </button>
    `;

    document.body.appendChild(el);
    this.root = el;
    this.els = {
      mistWash: el.querySelector('.intro-mist-wash'),
      ring: el.querySelector('.intro-ring'),
      logoActor: el.querySelector('.intro-logo-actor'),
      logoShield: el.querySelector('.intro-logo-shield'),
      logoImg: el.querySelector('.intro-logo-img'),
      avatarActor: el.querySelector('.intro-avatar-actor'),
      avatarFrame: el.querySelector('.intro-avatar-frame'),
      avatarPhoto: el.querySelector('.intro-avatar-photo'),
      avatarInkCanvas: el.querySelector('.intro-avatar-ink-canvas'),
      calligraphyAside: el.querySelector('.intro-calligraphy-aside'),
      calligraphyText: el.querySelector('.intro-calligraphy-text'),
      sealStamp: el.querySelector('.intro-seal-stamp'),
      caption: el.querySelector('.intro-caption'),
      skipBtn: el.querySelector('#btn-skip-intro'),
    };

    this.els.skipBtn.addEventListener('click', () => this.skip());
  }

  ensureAssets() {
    if (this.assetsPromise) return this.assetsPromise;
    this.assetsPromise = Promise.all([
      loadImage(this.logoSrc),
      loadImage(this.avatarSrc),
    ])
      .then(([, avatarImg]) => {
        if (!this.inkCanvasReady && this.els?.avatarInkCanvas) {
          const painted = buildArtisticInkWashCanvas(avatarImg, 560);
          const ctx = this.els.avatarInkCanvas.getContext('2d');
          ctx.clearRect(0, 0, 560, 560);
          ctx.drawImage(painted, 0, 0);
          this.inkCanvasReady = true;
        }
      })
      .catch((err) => {
        console.error('[Intro] Asset load error:', err);
      });
    return this.assetsPromise;
  }

  cancelLoop() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
  }

  handleKeyDown(e) {
    if (e.key === 'Escape' && this.active) {
      e.stopPropagation();
      this.skip();
    }
  }

  /**
   * Đặt chính xác toàn bộ trạng thái hình ảnh theo thời điểm t (0 .. 5200ms).
   * Điều khiển 100% bằng JS timeline — tuyệt đối không chồng chéo CSS delay hay bị khóa bởi prefers-reduced-motion.
   */
  applyTimeline(t) {
    const els = this.els;
    if (!els || !this.root) return;

    const isNarrow = window.innerWidth < 640;
    const sepX = isNarrow ? 78 : 104;
    const baseAvatarScale = 0.56; // 280px * 0.56 ≈ 157px ở Pha 2 -> phóng to thành 280px ở Pha 3

    // Xác định pha hiện tại cho debug / attribute
    const phase =
      t < T_P1_END
        ? 'phase-1'
        : t < T_P2_END
          ? 'phase-2'
          : t < T_P3_END
            ? 'phase-3'
            : 'phase-4';

    if (this.phase !== phase) {
      this.phase = phase;
      this.root.dataset.phase = phase;
    }

    // ---- PHA 1 (0.0s – 1.4s): Logo xoay 360° tải assets, đĩa #F9F4EA che kín tuyệt đối ảnh Diệu ----
    if (t < T_P1_END) {
      const p1 = clamp(t / T_P1_END);
      const logoDeg = easeInOutCubic(p1) * 360;
      const ringDeg = p1 * 210;

      this.root.style.opacity = '1';
      this.root.style.filter = 'none';
      this.root.style.transform = 'none';
      this.root.style.pointerEvents = 'auto';

      els.mistWash.style.opacity = '0';
      els.mistWash.style.transform = 'scale(0.92)';

      els.ring.style.opacity = String(smoothstep(0, 0.14, p1));
      els.ring.style.transform = `rotate(${ringDeg.toFixed(2)}deg) scale(1)`;

      els.logoActor.style.opacity = '1';
      els.logoActor.style.transform = 'translate3d(0px, 0px, 0px) scale(1)';
      els.logoShield.style.opacity = '1';
      els.logoImg.style.transform = `rotate(${logoDeg.toFixed(2)}deg)`;

      // Ảnh Diệu ẩn hoàn toàn ở tâm phía sau đĩa #F9F4EA
      els.avatarActor.style.visibility = 'hidden';
      els.avatarActor.style.opacity = '0';
      els.avatarActor.style.transform = `translate3d(0px, 0px, 0px) scale(${baseAvatarScale})`;
      els.avatarFrame.style.borderColor = 'rgba(201, 169, 110, 0.92)';
      els.avatarFrame.style.backgroundColor = PAPER_HEX;
      els.avatarFrame.style.boxShadow =
        '0 14px 34px rgba(44, 34, 30, 0.13), 0 0 0 5px rgba(249, 244, 234, 0.9)';
      els.avatarPhoto.style.opacity = '1';
      els.avatarInkCanvas.style.opacity = '0';
      els.avatarInkCanvas.style.webkitMaskImage = 'none';
      els.avatarInkCanvas.style.maskImage = 'none';

      els.calligraphyAside.style.opacity = '0';
      els.calligraphyText.style.clipPath = 'inset(0 0 100% 0)';
      els.sealStamp.style.opacity = '0';
      els.sealStamp.style.transform = 'scale(1.4) rotate(-8deg)';

      els.caption.style.opacity = String(0.88 * smoothstep(0, 0.18, p1));
      return;
    }

    // ---- PHA 2 (1.4s – 2.6s): Logo dừng thẳng (0deg) trượt TRÁI, ảnh Diệu MÀU GỐC trượt PHẢI ----
    if (t < T_P2_END) {
      const p2 = clamp((t - T_P1_END) / (T_P2_END - T_P1_END));
      const e2 = easeInOutCubic(p2);

      this.root.style.opacity = '1';
      this.root.style.filter = 'none';
      this.root.style.transform = 'none';
      this.root.style.pointerEvents = 'auto';

      // Vòng xoay & caption mờ dần êm ái
      const ringFade = 1 - easeOutCubic(clamp(p2 / 0.42));
      els.ring.style.opacity = String(ringFade);
      els.ring.style.transform = `rotate(${(210 + p2 * 45).toFixed(2)}deg) scale(${(1 + 0.12 * p2).toFixed(3)})`;
      els.caption.style.opacity = String(0.88 * (1 - clamp(p2 / 0.35)));

      // Logo đứng thẳng (0deg) trượt mượt sang trái
      const logoX = -sepX * e2;
      els.logoActor.style.opacity = '1';
      els.logoActor.style.transform = `translate3d(${logoX.toFixed(2)}px, 0px, 0px) scale(1)`;
      els.logoImg.style.transform = 'rotate(0deg)';
      // Đĩa nền giữ kín trong lúc 2 hình còn chồng nhau, rồi mờ nhẹ sau khi đã tách
      els.logoShield.style.opacity = String(1 - smoothstep(0.32, 0.72, p2));

      // Ảnh Diệu MÀU GỐC (chưa có bất kỳ filter thủy mặc nào) trượt từ sau logo sang phải và hiện rõ
      const avX = sepX * e2;
      const avOpacity = easeOutCubic(clamp(p2 / 0.52));
      const avScale = 0.50 + (baseAvatarScale - 0.50) * e2;
      els.avatarActor.style.visibility = 'visible';
      els.avatarActor.style.opacity = String(avOpacity);
      els.avatarActor.style.transform = `translate3d(${avX.toFixed(2)}px, 0px, 0px) scale(${avScale.toFixed(4)})`;

      els.avatarFrame.style.borderColor = 'rgba(201, 169, 110, 0.92)';
      els.avatarFrame.style.backgroundColor = PAPER_HEX;
      els.avatarFrame.style.boxShadow =
        '0 14px 34px rgba(44, 34, 30, 0.13), 0 0 0 5px rgba(249, 244, 234, 0.9)';
      els.avatarPhoto.style.opacity = '1';
      els.avatarInkCanvas.style.opacity = '0';
      els.avatarInkCanvas.style.webkitMaskImage = 'none';
      els.avatarInkCanvas.style.maskImage = 'none';

      els.mistWash.style.opacity = '0';
      els.calligraphyAside.style.opacity = '0';
      els.calligraphyText.style.clipPath = 'inset(0 0 100% 0)';
      els.sealStamp.style.opacity = '0';
      els.sealStamp.style.transform = 'scale(1.4) rotate(-8deg)';
      return;
    }

    // ---- PHA 3 (2.6s – 4.5s): Phóng to về giữa + Hóa tranh thủy mặc 2 lớp (~1.1s) + 陶玄妙 + 陶 (giữ ~0.8s) ----
    const t3 = t - T_P2_END;

    // Logo bên trái mờ dần (2.6s -> 3.15s)
    const pLogoOut = easeOutCubic(clamp(t3 / 550));
    els.logoActor.style.opacity = String(1 - pLogoOut);
    els.logoActor.style.transform = `translate3d(${(-sepX - 44 * pLogoOut).toFixed(2)}px, 0px, 0px) scale(${(1 - 0.1 * pLogoOut).toFixed(3)})`;
    els.logoShield.style.opacity = '0';
    els.ring.style.opacity = '0';
    els.caption.style.opacity = '0';

    // Ảnh Diệu trượt về chính giữa và phóng to thành chân dung trưng bày ~280px (2.6s -> 3.38s)
    const pMove = easeInOutCubic(clamp(t3 / 780));
    const avX = sepX * (1 - pMove);
    const avScale = baseAvatarScale + (1 - baseAvatarScale) * pMove;
    els.avatarActor.style.visibility = 'visible';
    els.avatarActor.style.opacity = '1';
    els.avatarActor.style.transform = `translate3d(${avX.toFixed(2)}px, 0px, 0px) scale(${avScale.toFixed(4)})`;

    // Hiệu ứng biến đổi MƯỢT 2 lớp trong ~1.1s (2.62s -> 3.72s) bằng mặt nạ loang tròn kiểu mực thấm giấy
    const pInk = clamp((t3 - 20) / 1100);
    const eInk = easeInOutSine(pInk);

    // Mặt nạ radial-gradient loang từ tâm ra ngoài viền mượt mà
    const innerR = Math.max(0, eInk * 124 - 24).toFixed(1);
    const outerR = Math.min(145, eInk * 138 + 8).toFixed(1);
    const maskGrad = `radial-gradient(circle at 50% 45%, rgba(0,0,0,1) ${innerR}%, rgba(0,0,0,0) ${outerR}%)`;
    els.avatarInkCanvas.style.opacity = String(easeOutCubic(clamp(pInk / 0.35)));
    els.avatarInkCanvas.style.webkitMaskImage = pInk >= 0.999 ? 'none' : maskGrad;
    els.avatarInkCanvas.style.maskImage = pInk >= 0.999 ? 'none' : maskGrad;

    // Khi lớp thủy mặc phủ đầy, ảnh gốc & viền khung cứng tan nhẹ để biên mực hòa vào giấy #F9F4EA
    const photoFade = 1 - smoothstep(0.45, 0.96, pInk);
    els.avatarPhoto.style.opacity = String(photoFade);
    const borderAlpha = (0.92 * (1 - smoothstep(0.3, 0.88, pInk))).toFixed(3);
    const shadowAlpha = (0.13 * (1 - smoothstep(0.35, 0.92, pInk))).toFixed(3);
    els.avatarFrame.style.borderColor = `rgba(201, 169, 110, ${borderAlpha})`;
    els.avatarFrame.style.backgroundColor = 'transparent';
    els.avatarFrame.style.boxShadow = `0 14px 36px rgba(44, 34, 30, ${shadowAlpha})`;

    // Sương giấy ấm nhẹ tỏa ra phía sau bức tranh
    const mistIn = easeOutCubic(clamp(t3 / 900));
    els.mistWash.style.opacity = String(0.75 * mistIn);
    els.mistWash.style.transform = `scale(${(0.92 + 0.08 * mistIn).toFixed(3)})`;

    // Thư pháp 陶玄妙 hiện lên bên cạnh (3.40s -> 3.74s) -> giữ trưng bày ~0.76s–0.8s đến 4.50s
    const pCalli = easeOutCubic(clamp((t - 3400) / 340));
    els.calligraphyAside.style.opacity = String(pCalli);
    const revealBottom = ((1 - pCalli) * 100).toFixed(1);
    els.calligraphyText.style.clipPath = `inset(0 0 ${revealBottom}% 0)`;

    // Dấu triện đỏ 陶 đóng xuống nhẹ scale 1.4 -> 1.0 (3.56s -> 3.82s)
    const pSeal = clamp((t - 3560) / 260);
    const eSeal = easeOutBackLite(pSeal);
    const sealScale = 1.4 - 0.4 * eSeal;
    els.sealStamp.style.opacity = String(easeOutCubic(clamp(pSeal / 0.55)));
    els.sealStamp.style.transform = `scale(${sealScale.toFixed(4)}) rotate(${(-8 + 4 * eSeal).toFixed(2)}deg)`;

    if (t < T_P3_END) {
      this.root.style.opacity = '1';
      this.root.style.filter = 'none';
      this.root.style.transform = 'none';
      this.root.style.pointerEvents = 'auto';
      return;
    }

    // ---- PHA 4 (4.5s – 5.2s): Toàn bộ màn Intro tan mờ mượt mà (opacity 0 + blur 8px) ----
    const p4 = clamp((t - T_P3_END) / (T_P4_END - T_P3_END));
    const e4 = easeInOutCubic(p4);
    this.root.style.opacity = String((1 - e4).toFixed(4));
    this.root.style.filter = `blur(${(e4 * 8).toFixed(2)}px)`;
    this.root.style.transform = `scale(${(1 + e4 * 0.028).toFixed(4)})`;
    this.root.style.pointerEvents = 'none';
  }

  /**
   * Bắt đầu hoặc phát lại toàn bộ kịch bản Intro từ Pha 1 (0.0s -> 5.2s).
   * Xử lý sạch runId & rAF để an toàn khi bấm "Xem lại Intro" nhiều lần hoặc gọi kép.
   */
  play({ readyPromise = null } = {}) {
    this.mount();
    this.cancelLoop();

    const myRunId = ++this.runId;
    this.active = true;
    this.phase = 'phase-1';

    // Chuẩn bị tải ảnh & tạo bản tranh thủy mặc offscreen (không chặn khung hình đầu tiên)
    this.ensureAssets();
    if (readyPromise) {
      Promise.resolve(readyPromise).catch(() => {});
    }

    // Reset DOM sạch về đúng t = 0 trước khi hiện
    this.root.classList.remove('is-done');
    this.root.classList.add('is-visible');
    this.root.dataset.phase = 'phase-1';
    this.root.setAttribute('aria-hidden', 'false');
    this.applyTimeline(0);

    window.removeEventListener('keydown', this.handleKeyDown, true);
    window.addEventListener('keydown', this.handleKeyDown, true);
    this.onStart?.();

    let elapsed = 0;
    let lastNow = performance.now();

    const tick = (now) => {
      if (!this.active || myRunId !== this.runId) return;
      // Giới hạn mỗi bước dt <= 100ms để không nhảy cóc pha khi GPU bake cảnh đầu, vẫn giữ đúng tốc độ ~5.2s
      const rawDt = Math.max(0, now - lastNow);
      lastNow = now;
      elapsed += Math.min(rawDt, 100);
      this.applyTimeline(elapsed);

      if (elapsed >= T_P4_END) {
        this.finish();
        return;
      }
      this.rafId = requestAnimationFrame(tick);
    };

    this.rafId = requestAnimationFrame(tick);
  }

  skip() {
    if (!this.active) return;
    this.cancelLoop();
    const myRunId = ++this.runId;
    const startOpacity = parseFloat(this.root?.style.opacity || '1') || 1;
    const startedAt = performance.now();
    const dur = 260;

    if (this.root) {
      this.root.style.pointerEvents = 'none';
      this.root.dataset.phase = 'phase-4';
    }

    const fadeOut = (now) => {
      if (!this.active || myRunId !== this.runId) return;
      const p = clamp((now - startedAt) / dur);
      const e = easeOutCubic(p);
      if (this.root) {
        this.root.style.opacity = String((startOpacity * (1 - e)).toFixed(4));
        this.root.style.filter = `blur(${(e * 8).toFixed(2)}px)`;
      }
      if (p >= 1) {
        this.finish();
        return;
      }
      this.rafId = requestAnimationFrame(fadeOut);
    };

    this.rafId = requestAnimationFrame(fadeOut);
  }

  finish() {
    if (!this.active) return;
    this.cancelLoop();
    this.active = false;
    this.phase = 'done';
    window.removeEventListener('keydown', this.handleKeyDown, true);
    if (this.root) {
      this.root.classList.remove('is-visible');
      this.root.classList.add('is-done');
      this.root.setAttribute('aria-hidden', 'true');
      this.root.style.opacity = '0';
      this.root.style.filter = 'none';
      this.root.style.transform = 'none';
      this.root.style.pointerEvents = 'none';
    }
    this.onComplete?.();
  }

  isActive() {
    return this.active;
  }

  getPhase() {
    return this.phase;
  }
}
