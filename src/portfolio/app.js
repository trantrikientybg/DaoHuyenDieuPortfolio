// Entry chính cho Portfolio Đào Huyền Diệu (Bước 2: Nội dung thật & tương tác đầy đủ cho 5 Tab + Modal báo cáo)

import '../styles/design-system.css';
import { PORTFOLIO_TABS, TAB_BY_ID } from './config.js';
import { PORTFOLIO_DATA } from '../data/portfolioData.js';
import { ShanshuiStage } from './shanshuiStage.js';
import { ShanshuiAudio } from './audio.js';
import { PeachPetals } from './petals.js';
import { IntroOverlay } from './intro.js';
import {
  renderIntroTab,
  renderAboutTab,
  renderJourneyTab,
  renderStageDetailInner,
  renderReflectTab,
  renderContactTab,
  renderReportModalSections,
} from './views.js';

const ICON_BLOSSOM = `
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 3.2c1.45 0 2.65 1.4 2.4 3.15-.18 1.2-.98 2.25-2.4 3.1-1.42-.85-2.22-1.9-2.4-3.1-.25-1.75.95-3.15 2.4-3.15Z" fill="#E89AA8" stroke="#A85D5B" stroke-width="1.15"/>
    <path d="M20.3 9.25c.45 1.38-.52 2.95-2.25 3.25-1.2.21-2.45-.22-3.7-1.3.37-1.62 1.12-2.7 2.2-3.24 1.58-.78 3.3-.08 3.75 1.29Z" fill="#F1B7C1" stroke="#A85D5B" stroke-width="1.15"/>
    <path d="M17.15 19.2c-1.18.85-2.96.4-3.78-1.15-.57-1.08-.56-2.42.08-3.93 1.65-.15 2.92.22 3.77 1.1 1.22 1.26 1.1 3.13-.07 3.98Z" fill="#E89AA8" stroke="#A85D5B" stroke-width="1.15"/>
    <path d="M6.85 19.2c-1.17-.85-1.29-2.72-.07-3.98.85-.88 2.12-1.25 3.77-1.1.64 1.51.65 2.85.08 3.93-.82 1.55-2.6 2-3.78 1.15Z" fill="#F1B7C1" stroke="#A85D5B" stroke-width="1.15"/>
    <path d="M3.7 9.25c.45-1.37 2.17-2.07 3.75-1.29 1.08.54 1.83 1.62 2.2 3.24-1.25 1.08-2.5 1.51-3.7 1.3-1.73-.3-2.7-1.87-2.25-3.25Z" fill="#E89AA8" stroke="#A85D5B" stroke-width="1.15"/>
    <circle cx="12" cy="12.1" r="1.8" fill="#C9A96E"/>
  </svg>
`;

const ICON_SOUND_OFF = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M11 5L6 9H3v6h3l5 4V5z"/>
    <line x1="22" y1="9" x2="16" y2="15"/>
    <line x1="16" y1="9" x2="22" y2="15"/>
  </svg>
`;

const ICON_SOUND_ON = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M11 5L6 9H3v6h3l5 4V5z"/>
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
  </svg>
`;

const ICON_MENU = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true">
    <line x1="4" y1="7" x2="20" y2="7"/>
    <line x1="4" y1="12" x2="20" y2="12"/>
    <line x1="4" y1="17" x2="20" y2="17"/>
  </svg>
`;

const ICON_CLOSE = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true">
    <line x1="6" y1="6" x2="18" y2="18"/>
    <line x1="18" y1="6" x2="6" y2="18"/>
  </svg>
`;

const TAB_RENDERERS = {
  intro: { render: renderIntroTab, centered: true },
  about: { render: renderAboutTab, centered: false },
  journey: { render: renderJourneyTab, centered: false },
  reflect: { render: renderReflectTab, centered: false },
  contact: { render: renderContactTab, centered: true },
};

function renderAllTabPanels() {
  const viewport = document.getElementById('tab-viewport');
  viewport.innerHTML = PORTFOLIO_TABS.map((tab) => {
    const cfg = TAB_RENDERERS[tab.id];
    const centeredCls = cfg.centered ? 'tab-panel--centered' : '';
    return `
      <section
        id="panel-${tab.id}"
        class="tab-panel ${centeredCls}"
        role="tabpanel"
        aria-labelledby="tab-btn-${tab.id}"
        data-tab-panel="${tab.id}"
      >
        <div class="tab-container">
          ${cfg.render()}
        </div>
      </section>
    `;
  }).join('');
}

function renderNavMenus() {
  const desktopMenu = document.getElementById('navbar-menu');
  const mobileList = document.getElementById('mobile-drawer-list');

  desktopMenu.innerHTML = PORTFOLIO_TABS.map(
    (tab) => `
      <li>
        <button
          type="button"
          id="tab-btn-${tab.id}"
          class="nav-tab"
          role="tab"
          aria-selected="false"
          aria-controls="panel-${tab.id}"
          data-tab-id="${tab.id}"
        >${tab.label}</button>
      </li>
    `
  ).join('');

  mobileList.innerHTML = PORTFOLIO_TABS.map(
    (tab) => `
      <li>
        <button
          type="button"
          class="mobile-drawer__item"
          data-tab-id="${tab.id}"
        >
          <span>${tab.label}</span>
          <span class="mobile-drawer__hanzi">${tab.hanzi}</span>
        </button>
      </li>
    `
  ).join('');
}

async function bootstrap() {
  renderNavMenus();
  renderAllTabPanels();

  const btnPetals = document.getElementById('btn-petals');
  const btnAudio = document.getElementById('btn-audio');
  const btnMenu = document.getElementById('btn-menu');
  const btnCloseDrawer = document.getElementById('btn-close-drawer');
  const drawer = document.getElementById('mobile-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const brandBtn = document.getElementById('navbar-brand');
  const hudZh = document.getElementById('scene-hud-zh');
  const hudVi = document.getElementById('scene-hud-vi');

  // Phần tử Modal xem chi tiết báo cáo
  const reportModal = document.getElementById('report-modal');
  const reportModalBackdrop = document.getElementById('report-modal-backdrop');
  const reportModalCloseTop = document.getElementById('report-modal-close-top');
  const reportModalCloseFoot = document.getElementById('report-modal-close-foot');
  const reportModalBadge = document.getElementById('report-modal-badge');
  const reportModalTitle = document.getElementById('report-modal-title');
  const reportModalSub = document.getElementById('report-modal-sub');
  const reportModalBody = document.getElementById('report-modal-body');
  const reportModalFile = document.getElementById('report-modal-file');
  const toastEl = document.getElementById('toast-notice');

  btnPetals.innerHTML = ICON_BLOSSOM;
  btnAudio.innerHTML = ICON_SOUND_OFF;
  btnMenu.innerHTML = ICON_MENU;
  btnCloseDrawer.innerHTML = ICON_CLOSE;
  reportModalCloseTop.innerHTML = ICON_CLOSE;

  let toastTimer = null;
  const showToast = (msg) => {
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2800);
  };

  // 1. Khởi tạo cánh hoa đào rơi (mặc định BẬT, chỉ tắt thủ công qua nút trên Navbar)
  const petals = new PeachPetals(document.getElementById('petals-canvas'));
  petals.setEnabled(true);
  btnPetals.classList.add('is-active');
  btnPetals.setAttribute('aria-pressed', 'true');
  btnPetals.title = 'Tắt hiệu ứng hoa đào rơi';

  // 2. Khởi tạo bộ âm thanh cổ phong (mặc định tắt)
  const audio = new ShanshuiAudio();
  btnAudio.setAttribute('aria-pressed', 'false');

  // 3. Khởi tạo nền WebGL2 Shanshui với luồng chuyển cảnh gốc (không khóa theo prefers-reduced-motion)
  const mistSweepEl = document.getElementById('scene-mist-sweep');
  let mistSweepTimer = null;

  const triggerMistSweep = (direction = 1, durMs = 880) => {
    if (!mistSweepEl) return;
    clearTimeout(mistSweepTimer);
    mistSweepEl.classList.remove('is-sweeping', 'is-sweeping-rev');
    mistSweepEl.style.setProperty('--sweep-dur', `${durMs}ms`);
    void mistSweepEl.offsetWidth;
    mistSweepEl.classList.add(direction >= 0 ? 'is-sweeping' : 'is-sweeping-rev');
    mistSweepTimer = setTimeout(() => {
      mistSweepEl.classList.remove('is-sweeping', 'is-sweeping-rev');
    }, durMs + 60);
  };

  const stage = new ShanshuiStage(document.getElementById('shanshui-canvas'), {
    onTransitionState: (isTransitioning) => {
      document.body.classList.toggle('is-scene-transitioning', Boolean(isTransitioning));
    },
  });

  // Quản lý Drawer trên mobile
  const setDrawerOpen = (open) => {
    drawer.classList.toggle('is-open', open);
    drawerBackdrop.classList.toggle('is-open', open);
    btnMenu.setAttribute('aria-expanded', String(open));
    drawer.setAttribute('aria-hidden', String(!open));
  };

  btnMenu.addEventListener('click', () => setDrawerOpen(true));
  btnCloseDrawer.addEventListener('click', () => setDrawerOpen(false));
  drawerBackdrop.addEventListener('click', () => setDrawerOpen(false));

  // Quản lý Modal xem chi tiết báo cáo (Tab 3)
  let lastFocusBeforeModal = null;

  const openReportModal = (stageId) => {
    const st = PORTFOLIO_DATA.journey.stages.find((s) => s.id === stageId);
    if (!st) return;

    lastFocusBeforeModal = document.activeElement;
    reportModalBadge.textContent = `${st.shortLabel} • ${st.weekTag}`;
    reportModalTitle.textContent = st.report.title;
    reportModalSub.textContent = st.report.subtitle;
    reportModalFile.textContent = `Tài liệu gốc: ${st.sourceFile}`;
    reportModalBody.innerHTML = renderReportModalSections(st);
    reportModalBody.scrollTop = 0;

    reportModal.classList.add('is-open');
    reportModal.setAttribute('aria-hidden', 'false');
    reportModalCloseTop.focus();
  };

  const closeReportModal = () => {
    if (!reportModal.classList.contains('is-open')) return;
    reportModal.classList.remove('is-open');
    reportModal.setAttribute('aria-hidden', 'true');
    if (lastFocusBeforeModal && typeof lastFocusBeforeModal.focus === 'function') {
      lastFocusBeforeModal.focus();
    }
  };

  reportModalBackdrop.addEventListener('click', closeReportModal);
  reportModalCloseTop.addEventListener('click', closeReportModal);
  reportModalCloseFoot.addEventListener('click', closeReportModal);

  // Quản lý chuyển 6 chặng trong Tab 3 – Hành trình (mượt, không reload)
  let activeStageId = PORTFOLIO_DATA.journey.stages[0].id;

  const selectJourneyStage = (stageId) => {
    if (stageId === activeStageId) return;
    const st = PORTFOLIO_DATA.journey.stages.find((s) => s.id === stageId);
    if (!st) return;
    activeStageId = st.id;

    document.querySelectorAll('[data-stage-id]').forEach((btn) => {
      const match = btn.dataset.stageId === st.id;
      btn.classList.toggle('is-active', match);
      btn.setAttribute('aria-pressed', String(match));
    });

    const slot = document.getElementById('stage-detail-slot');
    if (slot) {
      slot.innerHTML = renderStageDetailInner(st);
    }
  };

  // Quản lý chuyển 5 Tab độc lập + đồng bộ chuyển cảnh WebGL2 Shanshui (220ms rời đi -> shanshui chuyển -> 350ms hiện lên)
  let activeTabId = null;
  let tabSwitchSeq = 0;
  let tabExitTimer = null;
  let tabEnterTimer = null;

  const TAB_INDEX_BY_ID = Object.fromEntries(PORTFOLIO_TABS.map((t, idx) => [t.id, idx]));

  const activateTab = (tabId, { isInitial = false } = {}) => {
    const tab = TAB_BY_ID[tabId] || PORTFOLIO_TABS[0];
    if (tab.id === activeTabId && !isInitial) {
      setDrawerOpen(false);
      return;
    }

    const prevTabId = activeTabId;
    const prevIdx = prevTabId ? TAB_INDEX_BY_ID[prevTabId] ?? 0 : 0;
    const nextIdx = TAB_INDEX_BY_ID[tab.id] ?? 0;
    const direction = nextIdx >= prevIdx ? 1 : -1;

    activeTabId = tab.id;
    const seq = ++tabSwitchSeq;
    clearTimeout(tabExitTimer);
    clearTimeout(tabEnterTimer);
    closeReportModal();

    // Bật/tắt lớp gradient nâu tím đậm bán trong suốt cho Tab 5 – Liên hệ
    document.body.classList.toggle('is-contact-tab', tab.id === 'contact');

    // Cập nhật trạng thái Navbar (desktop + mobile)
    document.querySelectorAll('[data-tab-id]').forEach((el) => {
      const match = el.dataset.tabId === tab.id;
      el.classList.toggle('is-active', match);
      if (el.getAttribute('role') === 'tab') {
        el.setAttribute('aria-selected', String(match));
      }
    });

    // Cập nhật nhãn tên cảnh thủy mặc nhỏ ở góc dưới phải
    hudZh.textContent = tab.sceneTitleZh;
    hudVi.textContent = tab.sceneTitleVi;

    if (location.hash !== `#${tab.id}`) {
      history.replaceState(null, '', `#${tab.id}`);
    }

    setDrawerOpen(false);

    const panels = [...document.querySelectorAll('[data-tab-panel]')];
    const nextPanel = panels.find((p) => p.dataset.tabPanel === tab.id);

    if (isInitial) {
      panels.forEach((panel) => {
        const match = panel === nextPanel;
        panel.classList.remove('is-leaving', 'is-entering');
        panel.classList.toggle('is-active', match);
        if (match) panel.scrollTop = 0;
      });
      return;
    }

    // Bước 1 (~220ms): Nội dung tab cũ mờ + trượt nhẹ đi
    panels.forEach((panel) => {
      if (panel !== nextPanel && (panel.classList.contains('is-active') || panel.classList.contains('is-entering'))) {
        panel.classList.remove('is-active', 'is-entering');
        panel.classList.add('is-leaving');
      } else if (panel !== nextPanel) {
        panel.classList.remove('is-active', 'is-leaving', 'is-entering');
      }
    });

    const durMs = Math.round((tab.transition?.dur || 0.88) * 1000);
    let exitDone = false;
    let sceneStarted = false;

    const tryEnterNextPanel = () => {
      if (seq !== tabSwitchSeq || !exitDone || !sceneStarted) return;
      // Giữ một nhịp thở ngắn (~120ms) sau khi tab cũ ẩn hẳn để mắt thấy rõ nền shanshui đang chuyển cảnh
      tabEnterTimer = setTimeout(() => {
        if (seq !== tabSwitchSeq) return;
        panels.forEach((panel) => {
          if (panel !== nextPanel) {
            panel.classList.remove('is-active', 'is-leaving', 'is-entering');
          }
        });
        if (nextPanel) {
          nextPanel.scrollTop = 0;
          nextPanel.classList.remove('is-leaving', 'is-active');
          nextPanel.classList.add('is-entering');
          void nextPanel.offsetWidth;
          nextPanel.classList.add('is-active');
          nextPanel.classList.remove('is-entering');
        }
      }, 120);
    };

    // Hoàn tất pha ẩn tab cũ sau 220ms
    tabExitTimer = setTimeout(() => {
      if (seq !== tabSwitchSeq) return;
      panels.forEach((panel) => {
        if (panel !== nextPanel) panel.classList.remove('is-leaving');
      });
      exitDone = true;
      tryEnterNextPanel();
    }, 220);

    // Bước 2 (~850–900ms): Kích hoạt shader transition gốc của shanshui + sương mực loang
    audio.playTransitionChime();
    stage
      .switchToScene(tab.sceneId, tab.transition, {
        onStart: ({ dur }) => {
          if (seq !== tabSwitchSeq) return;
          const actualDurMs = dur > 0 ? Math.round(dur * 1000) : durMs;
          triggerMistSweep(direction, actualDurMs);
          sceneStarted = true;
          tryEnterNextPanel();
        },
      })
      .catch((err) => {
        console.error('[Portfolio] Scene transition failed:', err);
        if (seq === tabSwitchSeq) {
          sceneStarted = true;
          tryEnterNextPanel();
        }
      });
  };

  // 4. Khởi tạo Intro Overlay (State Machine JS 4 pha ~5.2s & nối vào nút "Xem lại Intro")
  let resumeStageTimer = null;
  const introOverlay = new IntroOverlay({
    logoSrc: PORTFOLIO_DATA.profile.logo,
    avatarSrc: PORTFOLIO_DATA.profile.avatar,
    onStart: () => {
      // Tạm nghỉ vòng lặp rAF WebGL trong Pha 1–3 (kể cả lần tải đầu và khi Xem lại Intro) để Intro đạt 60fps tuyệt đối
      stage.setPaused(true);
      clearTimeout(resumeStageTimer);
      // Đánh thức lại WebGL trước Pha 4 (4.5s) để cảnh thủy mặc sống động ngay khi Intro tan mờ
      resumeStageTimer = setTimeout(() => stage.setPaused(false), 4100);
    },
    onComplete: () => {
      clearTimeout(resumeStageTimer);
      stage.setPaused(false);
    },
  });

  // Nối sự kiện trực tiếp cho nút "Xem lại Intro" ở Tab Mở đầu
  let replayIntroHandler = () => {
    closeReportModal();
    setDrawerOpen(false);
    introOverlay.play();
  };

  // Ủy quyền sự kiện click cho Navbar, Drawer, 6 nút Chặng, nút Xem báo cáo & nút Xem lại Intro
  document.addEventListener('click', (e) => {
    const tabBtn = e.target.closest('[data-tab-id]');
    if (tabBtn) {
      activateTab(tabBtn.dataset.tabId);
      return;
    }

    const stageBtn = e.target.closest('[data-stage-id]');
    if (stageBtn) {
      selectJourneyStage(stageBtn.dataset.stageId);
      return;
    }

    const reportBtn = e.target.closest('[data-open-report]');
    if (reportBtn) {
      openReportModal(reportBtn.dataset.openReport);
      return;
    }

    const introBtn = e.target.closest('#btn-replay-intro');
    if (introBtn) {
      if (typeof replayIntroHandler === 'function') {
        replayIntroHandler();
      } else {
        showToast('Hiệu ứng Intro mở màn sẽ được kích hoạt ở bước tiếp theo.');
      }
    }
  });

  brandBtn.addEventListener('click', () => activateTab('intro'));

  // Bật / tắt cánh hoa đào rơi
  btnPetals.addEventListener('click', () => {
    const next = !petals.isEnabled();
    petals.setEnabled(next);
    btnPetals.classList.toggle('is-active', next);
    btnPetals.setAttribute('aria-pressed', String(next));
    btnPetals.title = next ? 'Tắt hiệu ứng hoa đào rơi' : 'Bật hiệu ứng hoa đào rơi';
  });

  // Bật / tắt âm thanh cổ phong (mặc định tắt)
  btnAudio.addEventListener('click', async () => {
    const on = await audio.toggle();
    btnAudio.innerHTML = on ? ICON_SOUND_ON : ICON_SOUND_OFF;
    btnAudio.classList.toggle('is-active', on);
    btnAudio.setAttribute('aria-pressed', String(on));
    btnAudio.title = on ? 'Tắt âm thanh cổ phong' : 'Bật âm thanh cổ phong';
  });

  // Đóng Modal báo cáo hoặc Mobile Drawer bằng phím Escape
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (reportModal.classList.contains('is-open')) {
        closeReportModal();
      } else {
        setDrawerOpen(false);
      }
    }
  });

  // Khởi đầu từ hash URL (mặc định 'intro')
  const hashTab = location.hash.replace(/^#/, '');
  const initialTab = TAB_BY_ID[hashTab] || PORTFOLIO_TABS[0];
  activateTab(initialTab.id, { isInitial: true });

  // Phát Intro phủ toàn màn hình NGAY LẬP TỨC trước khi bake cảnh WebGL để Pha 1 xoay logo tức thì ở 0.0s
  introOverlay.play();

  // Dựng cảnh nền shanshui đầu tiên trong nền (trễ 120ms để khung hình Pha 1 kịp vẽ êm ái)
  const stageReady = new Promise((resolve) => {
    setTimeout(() => {
      stage
        .start(initialTab.sceneId, null)
        .then(resolve)
        .catch((err) => {
          console.error('[Portfolio] Initial scene load error:', err);
          resolve();
        });
    }, 120);
  });

  // Expose API sạch ngay lập tức phục vụ điều khiển & kiểm thử
  window.__portfolio = {
    switchTab: (id) => activateTab(id),
    selectStage: (id) => selectJourneyStage(id),
    openReport: (id) => openReportModal(id),
    closeReport: () => closeReportModal(),
    replayIntro: () => replayIntroHandler(),
    skipIntro: () => introOverlay.skip(),
    registerIntroHandler: (fn) => {
      replayIntroHandler = fn;
    },
    switchScene: (sceneId, tr) => stage.switchToScene(sceneId, tr),
    toggleAudio: () => btnAudio.click(),
    togglePetals: () => btnPetals.click(),
    stage,
    audio,
    petals,
    intro: introOverlay,
  };

  await stageReady;
}

bootstrap().catch((err) => {
  console.error('[Portfolio] Failed to initialize:', err);
});
