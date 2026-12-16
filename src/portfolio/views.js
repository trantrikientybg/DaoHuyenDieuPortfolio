// Các hàm render giao diện cho 5 Tab độc lập và Modal "Xem chi tiết báo cáo".

import { PORTFOLIO_DATA } from '../data/portfolioData.js';

const ICONS = {
  book: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
  compass: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
  sprout: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/></svg>`,
  folder: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  spark: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z"/></svg>`,
  users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  palette: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".8" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".8" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".8" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".8" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.43-.18-.84-.44-1.13-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.56-2.5 5.56-5.55C22 6.01 17.5 2 12 2z"/></svg>`,
  scale: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18"/><path d="M5 7h14"/><path d="M3 14h6l-3-7-3 7z"/><path d="M15 14h6l-3-7-3 7z"/><path d="M8 21h8"/></svg>`,
  play: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>`,
  doc: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="22,6 12,13 2,6"/></svg>`,
  facebook: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`,
  blossomMini: `<svg class="goal-blossom" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3.4c1.4 0 2.5 1.3 2.3 3-.2 1.1-.9 2.1-2.3 2.9-1.4-.8-2.1-1.8-2.3-2.9-.2-1.7.9-3 2.3-3Z" fill="#ECA3B0" stroke="#A85D5B" stroke-width="1.1"/><path d="M19.8 9.2c.4 1.3-.5 2.8-2.1 3.1-1.1.2-2.3-.2-3.5-1.2.4-1.5 1.1-2.5 2.1-3.1 1.5-.7 3.1-.1 3.5 1.2Z" fill="#F4C0C9" stroke="#A85D5B" stroke-width="1.1"/><path d="M16.9 18.8c-1.1.8-2.8.4-3.6-1.1-.5-1-.5-2.3.1-3.7 1.6-.1 2.8.2 3.6 1 1.1 1.2 1 3-.1 3.8Z" fill="#ECA3B0" stroke="#A85D5B" stroke-width="1.1"/><path d="M7.1 18.8c-1.1-.8-1.2-2.6-.1-3.8.8-.8 2-1.1 3.6-1 .6 1.4.6 2.7.1 3.7-.8 1.5-2.5 1.9-3.6 1.1Z" fill="#F4C0C9" stroke="#A85D5B" stroke-width="1.1"/><path d="M4.2 9.2c.4-1.3 2-1.9 3.5-1.2 1 .6 1.7 1.6 2.1 3.1-1.2 1-2.4 1.4-3.5 1.2-1.6-.3-2.5-1.8-2.1-3.1Z" fill="#ECA3B0" stroke="#A85D5B" stroke-width="1.1"/><circle cx="12" cy="12" r="1.7" fill="#C9A96E"/></svg>`,
};

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function linkifyText(str = '') {
  const safe = escapeHtml(str);
  return safe.replace(
    /(https?:\/\/[^\s<]+)/g,
    '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>'
  );
}

function renderDivider(left = false) {
  return `
    <div class="section-divider ${left ? 'section-divider--left' : ''}" aria-hidden="true">
      <span class="section-divider__line section-divider__line--rev"></span>
      <span class="section-divider__ornament">✿</span>
      <span class="section-divider__line"></span>
    </div>
  `;
}

/* ==========================================================================
   TAB 1 — MỞ ĐẦU
   ========================================================================== */
export function renderIntroTab() {
  const { profile, intro } = PORTFOLIO_DATA;
  return `
    <div class="hero-grid">
      <article class="xuan-card hero-card">
        <span class="xuan-corners" aria-hidden="true"></span>

        <span class="sage-pill">
          <span>${escapeHtml(intro.badgeVi)}</span>
          <span aria-hidden="true">/</span>
          <span class="sage-pill__zh">${escapeHtml(intro.badgeZh)}</span>
        </span>

        <h1 class="hero-title">${escapeHtml(intro.title)}</h1>

        <div class="hero-identity">
          <p class="hero-identity__name">${escapeHtml(profile.fullName)}</p>
          <p class="hero-identity__major">${escapeHtml(profile.major)}</p>
          <p class="hero-identity__school">
            ${escapeHtml(profile.university)} &nbsp;|&nbsp; MSV: ${escapeHtml(profile.studentId)}
          </p>
        </div>

        <div class="hero-quote-wrap">
          <p class="hero-quote">${escapeHtml(intro.quote)}</p>
        </div>
      </article>

      <aside class="hero-aside">
        <div class="avatar-frame">
          <img
            src="${profile.avatar}"
            alt="Chân dung Đào Huyền Diệu"
            class="avatar-frame__img"
          />
          <span class="seal-stamp avatar-frame__seal" title="Ấn triện cổ phong: ${profile.sealChar}" aria-hidden="true">
            ${profile.sealChar}
          </span>
          <span class="avatar-frame__tag">${escapeHtml(profile.shortName)}</span>
        </div>

        <button type="button" id="btn-replay-intro" class="btn-outline hero-intro-btn">
          ${ICONS.play}
          <span>${escapeHtml(intro.replayIntroLabel)}</span>
        </button>
      </aside>
    </div>
  `;
}

/* ==========================================================================
   TAB 2 — MÌNH LÀ AI (Bento Grid)
   ========================================================================== */
export function renderAboutTab() {
  const { about } = PORTFOLIO_DATA;
  return `
    <header class="tab-header">
      <span class="eyebrow-tag">${escapeHtml(about.eyebrow)}</span>
      <h1 class="section-heading">${escapeHtml(about.heading)}</h1>
      ${renderDivider()}
    </header>

    <div class="bento-grid">
      <article class="xuan-card bento-greeting">
        <span class="xuan-corners" aria-hidden="true"></span>
        <h2 class="sub-heading">${escapeHtml(about.greetingTitle)}</h2>
        ${renderDivider(true)}
        ${about.greetingParagraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
      </article>

      <article class="xuan-card">
        <span class="xuan-corners" aria-hidden="true"></span>
        <h2 class="sub-heading">${escapeHtml(about.beliefsTitle)}</h2>
        ${renderDivider(true)}
        <div class="beliefs-grid">
          ${about.beliefs
            .map(
              (b) => `
            <div class="belief-item">
              <div class="belief-item__head">
                <span class="belief-item__icon">${ICONS[b.icon] || ICONS.spark}</span>
                <h3 class="belief-item__title">${escapeHtml(b.title)}</h3>
              </div>
              <p class="belief-item__desc">${escapeHtml(b.desc)}</p>
            </div>
          `
            )
            .join('')}
        </div>
      </article>

      <article class="xuan-card">
        <span class="xuan-corners" aria-hidden="true"></span>
        <h2 class="sub-heading">${escapeHtml(about.goalsTitle)}</h2>
        ${renderDivider(true)}
        <ul class="goals-list">
          ${about.goals
            .map((g) => `<li>${ICONS.blossomMini}<span>${escapeHtml(g)}</span></li>`)
            .join('')}
        </ul>
      </article>

      <article class="xuan-card bento-mission">
        <span class="xuan-corners" aria-hidden="true"></span>
        <h2 class="sub-heading">${escapeHtml(about.missionTitle)}</h2>
        ${renderDivider(true)}
        <p class="mission-lead">${escapeHtml(about.missionLead)}</p>
        <ul class="mission-grid">
          ${about.missionPoints.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
        </ul>
      </article>
    </div>
  `;
}

/* ==========================================================================
   TAB 3 — HÀNH TRÌNH (Master-Detail 6 Chặng)
   ========================================================================== */
export function renderStageDetailInner(stage) {
  return `
    <div class="stage-detail-anim">
      <div class="stage-detail__top">
        <span class="sage-pill">${escapeHtml(stage.weekTag)}</span>
        <span class="eyebrow-tag" style="margin:0;">${escapeHtml(stage.shortLabel)} / 6</span>
      </div>

      <h2 class="stage-detail__title">${escapeHtml(stage.shortLabel)}: ${escapeHtml(stage.name)}</h2>
      <p class="stage-detail__assignment">${escapeHtml(stage.assignmentTitle)}</p>
      ${renderDivider(true)}

      <div class="stage-blocks">
        <div class="stage-block">
          <h3 class="stage-block__label">Mục tiêu</h3>
          <p class="stage-block__body">${escapeHtml(stage.goal)}</p>
        </div>
        <div class="stage-block">
          <h3 class="stage-block__label">Quá trình thực hiện</h3>
          <p class="stage-block__body">${escapeHtml(stage.process)}</p>
        </div>
        <div class="stage-block">
          <h3 class="stage-block__label">Điều đáng nhớ nhất</h3>
          <p class="stage-block__body">${escapeHtml(stage.memorable)}</p>
        </div>
        <div class="stage-block">
          <h3 class="stage-block__label">Giá trị mình mang theo</h3>
          <p class="stage-block__body">${escapeHtml(stage.value)}</p>
        </div>
      </div>

      <div class="stage-detail__footer">
        <span class="stage-source-hint">Nguồn minh chứng: ${escapeHtml(stage.sourceFile)}</span>
        <button type="button" class="btn-primary" data-open-report="${escapeHtml(stage.id)}">
          ${ICONS.doc}
          <span>Xem chi tiết báo cáo</span>
        </button>
      </div>
    </div>
  `;
}

export function renderJourneyTab(initialStageId = PORTFOLIO_DATA.journey.stages[0].id) {
  const { journey } = PORTFOLIO_DATA;
  const activeStage =
    journey.stages.find((s) => s.id === initialStageId) || journey.stages[0];

  return `
    <header class="tab-header">
      <span class="eyebrow-tag">${escapeHtml(journey.eyebrow)}</span>
      <h1 class="section-heading">${escapeHtml(journey.heading)}</h1>
      ${renderDivider()}
      <p class="tab-quote">${escapeHtml(journey.quote)}</p>
    </header>

    <div class="journey-layout">
      <nav class="stage-nav" aria-label="6 chặng hành trình học tập">
        ${journey.stages
          .map((s) => {
            const isAct = s.id === activeStage.id;
            return `
              <button
                type="button"
                class="stage-btn ${isAct ? 'is-active' : ''}"
                data-stage-id="${escapeHtml(s.id)}"
                aria-pressed="${isAct}"
              >
                <span class="stage-btn__text">
                  <span class="stage-btn__num">${escapeHtml(s.shortLabel)}</span>
                  <span class="stage-btn__name">${escapeHtml(s.name)}</span>
                </span>
                <span class="stage-btn__arrow" aria-hidden="true">→</span>
              </button>
            `;
          })
          .join('')}
      </nav>

      <article id="stage-detail-card" class="xuan-card stage-detail-card" aria-live="polite">
        <span class="xuan-corners" aria-hidden="true"></span>
        <div id="stage-detail-slot">
          ${renderStageDetailInner(activeStage)}
        </div>
      </article>
    </div>
  `;
}

/* ==========================================================================
   TAB 4 — NHÌN LẠI
   ========================================================================== */
export function renderReflectTab() {
  const { reflect } = PORTFOLIO_DATA;
  return `
    <header class="tab-header">
      <span class="eyebrow-tag">${escapeHtml(reflect.eyebrow)}</span>
      <h1 class="section-heading">${escapeHtml(reflect.heading)}</h1>
      ${renderDivider()}
    </header>

    <div class="reflect-stack">
      <!-- 2 thẻ song song: Ngày đầu tiên vs Hiện tại -->
      <div class="two-col-grid">
        <article class="xuan-card compare-card compare-card--before">
          <span class="xuan-corners" aria-hidden="true"></span>
          <span class="compare-card__tag">${escapeHtml(reflect.compare.before.tag)}</span>
          <h2 class="sub-heading">${escapeHtml(reflect.compare.before.title)}</h2>
          <ul class="compare-list">
            ${reflect.compare.before.points.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}
          </ul>
        </article>

        <article class="xuan-card compare-card compare-card--after">
          <span class="xuan-corners" aria-hidden="true"></span>
          <span class="compare-card__tag">${escapeHtml(reflect.compare.after.tag)}</span>
          <h2 class="sub-heading">${escapeHtml(reflect.compare.after.title)}</h2>
          <ul class="compare-list">
            ${reflect.compare.after.points.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}
          </ul>
        </article>
      </div>

      <!-- Dấu ấn học tập: 6 kỹ năng số lưới 3 cột -->
      <section>
        <h2 class="sub-heading reflect-section-head">${escapeHtml(reflect.skillsHeading)}</h2>
        ${renderDivider(true)}
        <div class="skills-grid">
          ${reflect.skills
            .map(
              (sk) => `
            <article class="xuan-card skill-card">
              <span class="xuan-corners" aria-hidden="true"></span>
              <span class="skill-card__icon">${ICONS[sk.icon] || ICONS.spark}</span>
              <h3 class="skill-card__title">${escapeHtml(sk.name)}</h3>
              <p class="skill-card__desc">${escapeHtml(sk.desc)}</p>
            </article>
          `
            )
            .join('')}
        </div>
      </section>

      <!-- Bảng: Những người bạn AI đồng hành -->
      <article class="xuan-card">
        <span class="xuan-corners" aria-hidden="true"></span>
        <h2 class="sub-heading">${escapeHtml(reflect.aiToolsHeading)}</h2>
        ${renderDivider(true)}
        <div class="table-wrap">
          <table class="ai-table">
            <thead>
              <tr>
                <th>Công cụ AI</th>
                <th>Vai trò</th>
                <th>Ứng dụng nổi bật</th>
              </tr>
            </thead>
            <tbody>
              ${reflect.aiTools
                .map(
                  (row) => `
                <tr>
                  <td class="ai-table__tool">${escapeHtml(row.tool)}</td>
                  <td>${escapeHtml(row.role)}</td>
                  <td>${escapeHtml(row.highlight)}</td>
                </tr>
              `
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </article>

      <!-- Quá trình hoàn thiện Portfolio: 2 thẻ song song -->
      <section>
        <h2 class="sub-heading reflect-section-head">${escapeHtml(reflect.portfolioProcessHeading)}</h2>
        ${renderDivider(true)}
        <div class="two-col-grid">
          <article class="xuan-card">
            <span class="xuan-corners" aria-hidden="true"></span>
            <h3 class="skill-card__title">${escapeHtml(reflect.portfolioProcess.proudest.title)}</h3>
            <p class="stage-block__body">${escapeHtml(reflect.portfolioProcess.proudest.content)}</p>
          </article>

          <article class="xuan-card">
            <span class="xuan-corners" aria-hidden="true"></span>
            <h3 class="skill-card__title">${escapeHtml(reflect.portfolioProcess.challenges.title)}</h3>
            <p class="stage-block__body">${escapeHtml(reflect.portfolioProcess.challenges.content)}</p>
          </article>
        </div>
      </section>

      <!-- Khung Lời kết nền hồng phấn nhạt + dấu triện đỏ nhỏ ở góc -->
      <article class="closing-card">
        <h2 class="closing-card__title">${escapeHtml(reflect.closing.title)}</h2>
        <p class="closing-card__text">${escapeHtml(reflect.closing.text)}</p>
        <span class="seal-stamp seal-stamp--sm closing-card__seal" aria-hidden="true">
          ${reflect.closing.seal}
        </span>
      </article>
    </div>
  `;
}

/* ==========================================================================
   TAB 5 — LIÊN HỆ
   ========================================================================== */
export function renderContactTab() {
  const { contact } = PORTFOLIO_DATA;
  return `
    <div class="contact-stage">
      <span class="contact-eyebrow">${escapeHtml(contact.eyebrow)}</span>
      <p class="contact-quote">${escapeHtml(contact.quote)}</p>

      ${renderDivider()}

      <h1 class="contact-heading">${escapeHtml(contact.heading)}</h1>

      <div class="contact-links">
        <a class="contact-link" href="mailto:${escapeHtml(contact.email)}">
          ${ICONS.mail}
          <span>${escapeHtml(contact.email)}</span>
        </a>

        <a
          class="contact-link"
          href="${escapeHtml(contact.facebookUrl)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          ${ICONS.facebook}
          <span>${escapeHtml(contact.facebookDisplay)}</span>
        </a>
      </div>

      <p class="contact-footer">${escapeHtml(contact.footerLine)}</p>
    </div>
  `;
}

/* ==========================================================================
   MODAL "XEM CHI TIẾT BÁO CÁO"
   ========================================================================== */
export function renderReportModalSections(stage) {
  return stage.report.sections
    .map((sec) => {
      const paras = (sec.paragraphs || [])
        .map((p) => `<p>${linkifyText(p)}</p>`)
        .join('');

      const list = sec.list?.length
        ? `<ul>${sec.list.map((li) => `<li>${linkifyText(li)}</li>`).join('')}</ul>`
        : '';

      const table = sec.table
        ? `
          <div class="table-wrap" style="margin-top:10px;">
            <table class="ai-table">
              <thead>
                <tr>
                  ${sec.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}
                </tr>
              </thead>
              <tbody>
                ${sec.table.rows
                  .map(
                    (r) =>
                      `<tr>${r.map((cell) => `<td>${linkifyText(cell)}</td>`).join('')}</tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        `
        : '';

      return `
        <section class="report-section">
          <h3 class="report-section__h">${escapeHtml(sec.heading)}</h3>
          ${paras}
          ${list}
          ${table}
        </section>
      `;
    })
    .join('');
}
