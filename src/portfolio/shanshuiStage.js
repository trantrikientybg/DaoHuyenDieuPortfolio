// ShanshuiStage: cầu nối tận dụng engine WebGL2 + thư viện transition gốc của shanshui
// làm lớp nền động toàn màn hình cho 5 tab Portfolio (không hiện UI demo gốc).

import { Engine } from '../engine/engine.js';
import { compile, setUniforms, createTarget, bindTarget, drawQuad } from '../engine/gl.js';
import { HEADER, NOISE, INK } from '../engine/glsl.js';
import { SCENES } from '../scenes/index.js';
import { TRANSITIONS, TRANS_HEAD, EASE } from '../transitions/index.js';
import { PAPER_RGB } from '../film.js';

const FULL_VS = HEADER + /* glsl */ `
in vec2 aPos; out vec2 vUV; out vec2 vP;
void main() { vUV = aPos; vP = vec2(aPos.x, 1.0 - aPos.y) * vec2(1920.0, 1080.0); gl_Position = vec4(aPos * 2.0 - 1.0, 0.0, 1.0); }`;

// Màu giấy xuyến chỉ kem ấm hơi sáng hơn một chút để hợp tông sáng dịu
const WARM_PAPER = [245 / 255, 239 / 255, 230 / 255];

// Cache tối đa 5 scene (đủ 5 tab Portfolio) để chuyển qua lại mượt tức thì không phải bake lại
const MAX_CACHED_SCENES = 5;

/**
 * Chuẩn hóa chuyển động scene để chạy vòng lặp mượt vô hạn khi người dùng ở lại lâu trên 1 tab:
 * - Camera thở nhẹ quanh bố cục chuẩn thay vì trôi mãi ra ngoài khung tranh.
 * - Đàn hạc (s01, s09) bay lặp nhịp nhàng qua bầu trời.
 * - Mặt trời đỏ (s05) lơ lửng dịu nhẹ gần chân trời thay vì chìm khỏi khung hình.
 */
function adaptSceneForAmbientLoop(scene, sceneId) {
  scene.camera = (t) => ({
    x: Math.sin(t * 0.14) * 24,
    y: Math.cos(t * 0.1) * 5,
    dolly: 0.007 * Math.sin(t * 0.12),
    zoom: 1,
    roll: 0,
  });

  // Giữ đàn hạc bay vòng lặp thanh thoát trên bầu trời (-3.5s .. 13.5s)
  for (const layer of scene.layers) {
    if (layer.name === 'cranes' && typeof layer.draw === 'function') {
      const origDraw = layer.draw;
      const origRect = layer.rect;
      const wrapT = (t) => (((t + 3.5) % 17.0) + 17.0) % 17.0 - 3.5;
      layer.draw = (ctx, t, L) => origDraw(ctx, wrapT(t), L);
      if (typeof origRect === 'function') {
        layer.rect = (t, L) => origRect(wrapT(t), L);
      }
    }
  }

  // Giữ vầng hồng dương ở s05 lơ lửng dịu nhẹ gần chân trời
  if (sceneId === 's05') {
    for (const layer of scene.layers) {
      if (typeof layer.update === 'function' && Array.isArray(layer.rect) && layer.rect[0] > 1500) {
        const baseRect = layer.rect.slice();
        layer.update = (t, l) => {
          l.rect = [baseRect[0], baseRect[1] + 2.5 + Math.sin(t * 0.18) * 3.5, baseRect[2], baseRect[3]];
        };
      }
    }
  }

  return scene;
}

export class ShanshuiStage {
  constructor(canvas, { onSceneReady, onTransitionState } = {}) {
    this.canvas = canvas;
    this.onSceneReady = onSceneReady || null;
    this.onTransitionState = onTransitionState || null;

    // Dùng scale = 0.5 (960x540, giống hệt live viewer mặc định của shanshui) để build cảnh nhanh & mượt 60fps trên mọi GPU
    const isSmallScreen = window.innerWidth < 640;
    const targetScale = isSmallScreen ? 0.42 : 0.5;

    this.engine = new Engine(canvas, { scale: targetScale });
    const gl = this.engine.gl;

    // Hai framebuffer trung gian giống hệt Film.js để chạy GLSL transitions gốc của shanshui
    this.gA = createTarget(gl, this.engine.pw, this.engine.ph);
    this.gB = createTarget(gl, this.engine.pw, this.engine.ph);

    // Biên dịch shader chuyển cảnh gốc từ src/transitions/index.js theo nhu cầu & cache (tránh nghẽn startup D3D11/ANGLE)
    this.progs = {};

    this.cache = new Map();       // sceneId -> builtScene (LRU order)
    this.building = new Map();    // sceneId -> Promise<builtScene>
    this.isBuilding = false;
    this.currentId = null;
    this.currentScene = null;
    this.sceneElapsed = 3.0;      // bắt đầu tại t=3 (bố cục cân đối nhất)

    this.transition = null;       // { fromScene, fromId, toScene, toId, type, params, startedAt, dur, fromElapsed, toElapsed }
    this.pendingSwitch = null;

    this.running = false;
    this.paused = false;
    this.rafId = 0;
    this.lastFrame = 0;
    this.globalTime = 0;

    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      this.running = false;
      cancelAnimationFrame(this.rafId);
    });
  }

  getTransitionProg(type) {
    const key = TRANSITIONS[type] ? type : 'mist';
    if (!this.progs[key]) {
      const def = TRANSITIONS[key];
      const fs = HEADER + NOISE + INK + TRANS_HEAD + def.frag + /* glsl */ `
      in vec2 vUV; in vec2 vP; out vec4 o;
      void main() { o = transition(vP, vUV); }`;
      this.progs[key] = compile(this.engine.gl, FULL_VS, fs, 'transition-' + key);
    }
    return { key, prog: this.progs[key] };
  }

  setPaused(flag) {
    this.paused = Boolean(flag);
    if (!this.paused) {
      this.lastFrame = performance.now();
    }
  }

  /**
   * Giải phóng bớt scene cũ khỏi VRAM để giữ bộ nhớ GPU gọn nhẹ (tránh vượt ngưỡng TDR trên GPU tích hợp).
   */
  pruneCache(keepIds = []) {
    const keep = new Set(keepIds.filter(Boolean));
    for (const [id, sc] of [...this.cache.entries()]) {
      if (this.cache.size <= MAX_CACHED_SCENES) break;
      if (keep.has(id)) continue;
      this.cache.delete(id);
      this.engine.disposeScene(sc);
    }
  }

  async ensureScene(sceneId) {
    if (this.cache.has(sceneId)) {
      // Đưa lên cuối Map để đánh dấu vừa dùng gần nhất (LRU)
      const sc = this.cache.get(sceneId);
      this.cache.delete(sceneId);
      this.cache.set(sceneId, sc);
      return sc;
    }
    if (this.building.has(sceneId)) return this.building.get(sceneId);

    const loader = SCENES[sceneId];
    if (!loader) throw new Error(`Unknown shanshui scene: ${sceneId}`);

    const task = (async () => {
      // Dọn bớt scene không dùng trước khi bake cảnh mới
      this.pruneCache([this.currentId, this.transition?.fromId, this.transition?.toId, sceneId]);
      const mod = await loader();
      // Tạm ngừng rAF trong tích tắc đang bake shader nặng để không nghẽn hàng đợi GPU
      this.isBuilding = true;
      try {
        await new Promise((r) => setTimeout(r, 16));
        const built = await this.engine.buildScene(mod, {});
        adaptSceneForAmbientLoop(built, sceneId);
        this.cache.set(sceneId, built);
        if (this.onSceneReady) this.onSceneReady(sceneId, built);
        return built;
      } finally {
        this.isBuilding = false;
        this.building.delete(sceneId);
      }
    })();

    this.building.set(sceneId, task);
    return task;
  }

  /**
   * Khởi động sân khấu với cảnh đầu tiên (chạy hiệu ứng ink bloom từ giấy xuyến chỉ).
   */
  async start(initialSceneId, initialTransition) {
    const firstScene = await this.ensureScene(initialSceneId);
    this.currentId = initialSceneId;
    this.currentScene = firstScene;
    this.sceneElapsed = 3.0;

    if (initialTransition) {
      const trType = initialTransition.type || 'bloom';
      const dur = initialTransition.dur || 1.4;
      this.transition = {
        fromScene: null, // null = giấy xuyến chỉ trống
        fromId: null,
        toScene: firstScene,
        toId: initialSceneId,
        type: trType,
        params: initialTransition,
        startedAt: performance.now(),
        dur,
        fromElapsed: 3.0,
        toElapsed: 3.0,
      };
      this.onTransitionState?.(true, initialSceneId, { dur, type: trType });
    }

    this.running = true;
    this.lastFrame = performance.now();
    // Vẽ ngay frame đầu tiên để canvas có hình tức thì
    this.renderFrame(this.lastFrame);

    const tick = (now) => {
      if (!this.running) return;
      if (!this.isBuilding && !this.paused) this.renderFrame(now);
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  /**
   * Chuyển cảnh mượt sang một scene mới bằng shader transition gốc của shanshui (Film.composite pipeline).
   */
  async switchToScene(sceneId, transitionOpts = { type: 'mist', dur: 0.88 }, { onStart } = {}) {
    if (sceneId === this.currentId && !this.transition) {
      onStart?.({ dur: 0, type: 'none' });
      return;
    }
    if (this.transition && this.transition.toId === sceneId) {
      onStart?.({ dur: this.transition.dur, type: this.transition.type });
      return;
    }

    this.pendingSwitch = { sceneId, transitionOpts };
    const targetScene = await this.ensureScene(sceneId);

    // Nếu người dùng bấm nhanh sang tab khác trong lúc đang dựng cảnh, bỏ qua yêu cầu cũ
    if (!this.pendingSwitch || this.pendingSwitch.sceneId !== sceneId) return;
    this.pendingSwitch = null;

    let fromScene = this.currentScene;
    let fromId = this.currentId;
    let fromElapsed = this.sceneElapsed;

    if (this.transition) {
      const elapsedP = Math.min(1, (performance.now() - this.transition.startedAt) / (this.transition.dur * 1000));
      if (elapsedP >= 0.5 || !this.transition.fromScene) {
        fromScene = this.transition.toScene;
        fromId = this.transition.toId;
        fromElapsed = this.transition.toElapsed;
      } else {
        fromScene = this.transition.fromScene;
        fromId = this.transition.fromId;
        fromElapsed = this.transition.fromElapsed;
      }
    }

    if (!fromScene) {
      this.currentId = sceneId;
      this.currentScene = targetScene;
      this.sceneElapsed = 3.0;
      this.transition = null;
      this.renderFrame(performance.now());
      onStart?.({ dur: 0, type: 'none' });
      this.onTransitionState?.(false, sceneId);
      return;
    }

    const { key: type } = this.getTransitionProg(transitionOpts.type);
    const dur = transitionOpts.dur || 0.88;

    this.transition = {
      fromScene,
      fromId,
      toScene: targetScene,
      toId: sceneId,
      type,
      params: transitionOpts,
      startedAt: performance.now(),
      dur,
      fromElapsed,
      toElapsed: 3.0,
    };
    onStart?.({ dur, type });
    this.onTransitionState?.(true, sceneId, { dur, type });
  }

  renderSceneToGraded(scene, localT, rawTarget, gradedTarget, camAdd) {
    const eng = this.engine;
    if (!scene) {
      eng.clear(gradedTarget, [...WARM_PAPER, 1]);
      return eng.defaultGrade;
    }
    eng.renderScene(scene, localT, rawTarget, camAdd);
    const g = eng.gradeAt(scene, localT);
    eng.postPass(rawTarget, gradedTarget, g, { doGrade: true, doFinal: false });
    return g;
  }

  renderFrame(now) {
    const dt = Math.min(0.05, Math.max(0, (now - this.lastFrame) / 1000));
    this.lastFrame = now;
    const timeStep = dt;
    this.globalTime += timeStep;

    const eng = this.engine;
    const gl = eng.gl;
    if (gl.isContextLost()) return;

    if (this.transition) {
      const tr = this.transition;
      tr.fromElapsed += timeStep;
      tr.toElapsed += timeStep;
      const p = Math.min(1, (now - tr.startedAt) / (tr.dur * 1000));
      const def = TRANSITIONS[tr.type];
      const easeFn = EASE[tr.params.ease || def.ease] || EASE.smooth;
      const e = easeFn(p);
      const cams = def.cam ? def.cam(e, tr.params) : { a: null, b: null };

      const gA = this.renderSceneToGraded(tr.fromScene, tr.fromElapsed, eng.targets.sceneA, this.gA, cams.a);
      const gB = this.renderSceneToGraded(tr.toScene, tr.toElapsed, eng.targets.sceneB, this.gB, cams.b);

      const { prog } = this.getTransitionProg(tr.type);
      bindTarget(gl, eng.targets.comp);
      gl.disable(gl.BLEND);
      gl.useProgram(prog.prog);

      const d = def.defaults || {};
      setUniforms(gl, prog, {
        uA: this.gA.tex,
        uB: this.gB.tex,
        uP: p,
        uE: e,
        uT: this.globalTime,
        uK: tr.params.k || d.k || [0, 0, 0, 0],
        uK2: tr.params.k2 || d.k2 || [0, 0, 0, 0],
        uC: tr.params.c || d.c || [960, 540],
        uC2: tr.params.c2 || d.c2 || [960, 540],
        uPaperC: tr.params.paper || PAPER_RGB,
      });
      drawQuad(gl);

      const finalG = {
        ...gB,
        paper: gA.paper + (gB.paper - gA.paper) * e,
        vignette: Math.min(0.06, gA.vignette + (gB.vignette - gA.vignette) * e),
        dither: 1,
      };
      eng.postPass(eng.targets.comp, null, finalG, { doGrade: false, doFinal: true });

      if (p >= 1) {
        this.currentId = tr.toId;
        this.currentScene = tr.toScene;
        this.sceneElapsed = tr.toElapsed;
        this.transition = null;
        this.pruneCache([this.currentId, tr.fromId]);
        this.onTransitionState?.(false, this.currentId);
      }
      return;
    }

    if (!this.currentScene) return;
    this.sceneElapsed += timeStep;
    const g = this.renderSceneToGraded(this.currentScene, this.sceneElapsed, eng.targets.sceneB, eng.targets.comp, null);
    // Giảm vignette nhẹ để tông sáng ấm thoáng đãng trên toàn màn hình
    eng.postPass(eng.targets.comp, null, { ...g, vignette: Math.min(0.05, g.vignette) }, { doGrade: false, doFinal: true });
  }

  getCurrentScene() {
    return this.currentId;
  }

  destroy() {
    this.running = false;
    cancelAnimationFrame(this.rafId);
    for (const sc of this.cache.values()) this.engine.disposeScene(sc);
    this.cache.clear();
  }
}
