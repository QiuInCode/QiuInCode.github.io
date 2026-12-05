import {
  craftPrinciples,
  labProjects,
  legalApps,
  notes,
  siteConfig,
  socials,
  works,
} from '../data/site';
import type { Lang, NoteCategory, Theme, WorkProject } from '../types';
import { esc, multiline, resolveShotSrc, t } from './helpers';
import { icons } from './icons';

export interface RenderState {
  lang: Lang;
  theme: Theme;
  activeShots: Record<WorkProject['id'], number>;
  noteFilter: NoteCategory;
  mobileMenuOpen: boolean;
  copiedEmail: boolean;
}

export function renderHeader(state: RenderState): string {
  const { lang, theme, mobileMenuOpen } = state;
  const nav = siteConfig.nav;
  const navItems: Array<{ href: string; label: string }> = [
    { href: '#works', label: t(nav.works, lang) },
    { href: '#lab', label: t(nav.lab, lang) },
    { href: '#notes', label: t(nav.notes, lang) },
    { href: '#about', label: t(nav.about, lang) },
    { href: '#support', label: t(nav.support, lang) },
    { href: '#contact', label: t(nav.contact, lang) },
  ];

  return `
    <header class="site-header">
      <div class="container header-inner">
        <a class="brand-mark" href="#top" aria-label="${esc(siteConfig.brand)}">
          <span class="brand-glyph" aria-hidden="true">Q</span>
          <span class="brand-name">${esc(siteConfig.brand)}</span>
        </a>

        <nav class="desktop-nav" aria-label="Primary">
          ${navItems
            .map((item) => `<a class="nav-link" href="${item.href}">${esc(item.label)}</a>`)
            .join('')}
        </nav>

        <div class="header-controls">
          <div class="lang-switch" role="group" aria-label="${esc(t(siteConfig.ui.switchLangLabel, lang))}">
            <button
              type="button"
              class="lang-btn ${lang === 'zh' ? 'is-active' : ''}"
              data-action="set-lang"
              data-lang="zh"
              aria-pressed="${lang === 'zh'}"
            >中文</button>
            <button
              type="button"
              class="lang-btn ${lang === 'en' ? 'is-active' : ''}"
              data-action="set-lang"
              data-lang="en"
              aria-pressed="${lang === 'en'}"
            >EN</button>
          </div>

          <button
            type="button"
            class="icon-btn"
            data-action="toggle-theme"
            aria-label="${esc(t(siteConfig.ui.switchThemeLabel, lang))}"
            title="${esc(t(siteConfig.ui.switchThemeLabel, lang))}"
          >
            ${theme === 'dark' ? icons.sun : icons.moon}
          </button>

          <button
            type="button"
            class="icon-btn mobile-menu-btn"
            data-action="toggle-menu"
            aria-expanded="${mobileMenuOpen}"
            aria-label="Menu"
          >
            ${mobileMenuOpen ? icons.close : icons.menu}
          </button>
        </div>
      </div>

      ${
        mobileMenuOpen
          ? `<nav class="mobile-drawer" aria-label="Mobile Navigation">
              <div class="container mobile-drawer-inner">
                ${navItems
                  .map(
                    (item) =>
                      `<a class="mobile-nav-link" href="${item.href}" data-action="close-menu">${esc(item.label)}</a>`,
                  )
                  .join('')}
              </div>
            </nav>`
          : ''
      }
    </header>
  `;
}

export function renderHero(state: RenderState): string {
  const { lang } = state;
  const hero = siteConfig.hero;

  return `
    <section id="top" class="hero-section">
      <div class="container hero-inner">
        <div class="hero-copy reveal">
          <p class="eyebrow">${esc(t(hero.eyebrow, lang))}</p>
          <h1 class="hero-title">${multiline(t(hero.title, lang))}</h1>
          <p class="hero-subtitle">${esc(t(hero.subtitle, lang))}</p>

          <div class="hero-actions">
            <a class="btn btn-primary" href="#works">
              <span>${esc(t(hero.primaryCta, lang))}</span>
              <span class="btn-icon">${icons.arrowDown}</span>
            </a>
            <a class="btn btn-secondary" href="#about">
              <span>${esc(t(hero.secondaryCta, lang))}</span>
            </a>
          </div>
        </div>

        <div class="hero-dock reveal" style="--reveal-delay: 80ms;">
          <span class="dock-caption">${esc(t(hero.dockLabel, lang))}</span>
          <div class="dock-apps">
            ${works
              .map(
                (work) => `
                  <a class="dock-app-card" href="#work-${work.id}">
                    <img
                      class="app-icon app-icon-sm"
                      src="${work.icon}"
                      alt="${esc(t(work.name, lang))}"
                      width="56"
                      height="56"
                    />
                    <div class="dock-app-meta">
                      <span class="dock-app-name">${esc(t(work.name, lang))}</span>
                      <span class="dock-app-cat">${esc(t(work.category, lang))}</span>
                    </div>
                    <span class="dock-app-arrow">${icons.arrowUpRight}</span>
                  </a>
                `,
              )
              .join('')}
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderWorkCard(work: WorkProject, state: RenderState, index: number): string {
  const { lang } = state;
  const activeIndex = state.activeShots[work.id] ?? 0;
  const activeShot = work.screenshots[activeIndex] ?? work.screenshots[0];
  const activeSrc = resolveShotSrc(activeShot, lang);
  const privacyHref = work.links.privacy[lang];
  const supportHref = work.links.support[lang];
  const externalAttrs = work.links.privacy.external ? ' target="_blank" rel="noopener noreferrer"' : '';
  const supportExternalAttrs = work.links.support.external
    ? ' target="_blank" rel="noopener noreferrer"'
    : '';
  const isReversed = index % 2 === 1;

  return `
    <article
      id="work-${work.id}"
      class="work-stage ${work.accentClass} ${isReversed ? 'is-reversed' : ''} reveal"
    >
      <div class="work-info">
        <div class="work-header">
          <img
            class="app-icon app-icon-lg"
            src="${work.icon}"
            alt="${esc(t(work.name, lang))}"
            width="76"
            height="76"
          />
          <div class="work-titles">
            <div class="work-badge-row">
              <span class="status-pill">
                <span class="status-dot" aria-hidden="true"></span>
                ${esc(t(work.status, lang))}
              </span>
              <span class="meta-pill">${esc(work.version)}</span>
            </div>
            <h3 class="work-name">${esc(t(work.name, lang))}</h3>
            <p class="work-secondary">${esc(work.secondaryName)}</p>
          </div>
        </div>

        <p class="work-tagline">${esc(t(work.tagline, lang))}</p>
        <p class="work-summary">${esc(t(work.summary, lang))}</p>

        <div class="work-stats" aria-label="Highlights">
          ${work.stats
            .map(
              (stat) => `
                <div class="stat-cell">
                  <span class="stat-value">${esc(t(stat.value, lang))}</span>
                  <span class="stat-label">${esc(t(stat.label, lang))}</span>
                </div>
              `,
            )
            .join('')}
        </div>

        <ul class="work-highlights">
          ${work.highlights
            .map(
              (item) => `
                <li>
                  <span class="highlight-check" aria-hidden="true">${icons.check}</span>
                  <span>${esc(t(item, lang))}</span>
                </li>
              `,
            )
            .join('')}
        </ul>

        <div class="work-platforms">
          ${work.platforms.map((p) => `<span class="platform-chip">${esc(p)}</span>`).join('')}
        </div>

        <div class="work-actions">
          ${
            work.links.appStoreUrl
              ? `<a
                  class="btn btn-primary"
                  href="${esc(work.links.appStoreUrl)}"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span class="btn-icon">${icons.apple}</span>
                  <span>${esc(t(siteConfig.ui.downloadAppStore, lang))}</span>
                </a>`
              : `<button
                  type="button"
                  class="btn btn-primary"
                  data-action="open-lightbox"
                  data-work="${work.id}"
                  data-shot="${activeIndex}"
                >
                  <span class="btn-icon">${icons.expand}</span>
                  <span>${esc(t(siteConfig.ui.previewGallery, lang))}</span>
                </button>`
          }
          ${
            work.links.googlePlayUrl
              ? `<a
                  class="btn btn-secondary"
                  href="${esc(work.links.googlePlayUrl)}"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>${esc(t(siteConfig.ui.downloadGooglePlay, lang))}</span>
                  <span class="btn-icon">${icons.arrowUpRight}</span>
                </a>`
              : ''
          }
          <a class="btn btn-ghost" href="${esc(supportHref)}"${supportExternalAttrs}>
            <span>${esc(t(siteConfig.ui.supportPage, lang))}</span>
            <span class="btn-icon">${icons.arrowUpRight}</span>
          </a>
          <a class="btn btn-ghost" href="${esc(privacyHref)}"${externalAttrs}>
            <span>${esc(t(siteConfig.ui.privacyPolicy, lang))}</span>
            <span class="btn-icon">${icons.arrowUpRight}</span>
          </a>
        </div>
      </div>

      <div class="work-showcase">
        <div class="showcase-ambient" aria-hidden="true"></div>
        <div class="iphone-stage">
          <button
            type="button"
            class="iphone-frame"
            data-action="open-lightbox"
            data-work="${work.id}"
            data-shot="${activeIndex}"
            aria-label="${esc(t(work.name, lang))} — ${esc(t(activeShot.label, lang))} (${esc(t(siteConfig.ui.tapToZoom, lang))})"
          >
            <span class="iphone-side-btn btn-vol-up" aria-hidden="true"></span>
            <span class="iphone-side-btn btn-vol-down" aria-hidden="true"></span>
            <span class="iphone-side-btn btn-power" aria-hidden="true"></span>
            <span class="iphone-bezel">
              <span class="iphone-island" aria-hidden="true"></span>
              <img
                class="iphone-screen"
                src="${activeSrc}"
                alt="${esc(t(work.name, lang))} — ${esc(t(activeShot.label, lang))}"
                loading="${index === 0 && activeIndex === 0 ? 'eager' : 'lazy'}"
              />
              <span class="iphone-zoom-hint" aria-hidden="true">
                ${icons.expand}
                <span>${esc(t(siteConfig.ui.tapToZoom, lang))}</span>
              </span>
            </span>
          </button>
        </div>

        <div class="shot-controls">
          <div class="shot-tabs" role="tablist" aria-label="${esc(t(work.name, lang))}">
            ${work.screenshots
              .map(
                (shot, sIndex) => `
                  <button
                    type="button"
                    role="tab"
                    aria-selected="${sIndex === activeIndex}"
                    class="shot-tab ${sIndex === activeIndex ? 'is-active' : ''}"
                    data-action="select-shot"
                    data-work="${work.id}"
                    data-shot="${sIndex}"
                  >${esc(t(shot.label, lang))}</button>
                `,
              )
              .join('')}
          </div>
          <p class="shot-caption">${esc(t(activeShot.caption, lang))}</p>
        </div>
      </div>
    </article>
  `;
}

export function renderWorks(state: RenderState): string {
  const { lang } = state;
  const meta = siteConfig.sections.works;

  return `
    <section id="works" class="section section-tinted">
      <div class="container">
        <header class="section-head reveal">
          <p class="eyebrow">${esc(t(meta.eyebrow, lang))}</p>
          <h2 class="section-title">${esc(t(meta.title, lang))}</h2>
          <p class="section-subtitle">${esc(t(meta.subtitle, lang))}</p>
        </header>

        <div class="works-stack">
          ${works.map((work, idx) => renderWorkCard(work, state, idx)).join('')}
        </div>
      </div>
    </section>
  `;
}

export function renderLab(state: RenderState): string {
  const { lang } = state;
  const meta = siteConfig.sections.lab;

  return `
    <section id="lab" class="section">
      <div class="container">
        <header class="section-head reveal">
          <p class="eyebrow">${esc(t(meta.eyebrow, lang))}</p>
          <h2 class="section-title">${esc(t(meta.title, lang))}</h2>
          <p class="section-subtitle">${esc(t(meta.subtitle, lang))}</p>
        </header>

        <div class="lab-grid">
          ${labProjects
            .map(
              (item, idx) => `
                <article class="bento-card lab-card reveal" style="--reveal-delay: ${idx * 70}ms;">
                  <div class="lab-card-top">
                    <span class="lab-emblem" aria-hidden="true">${icons[item.emblem]}</span>
                    <span class="stage-pill">${esc(t(item.stage, lang))}</span>
                  </div>
                  <h3 class="lab-title">${esc(t(item.name, lang))}</h3>
                  <p class="lab-sub">${esc(t(item.subtitle, lang))}</p>
                  <p class="lab-desc">${esc(t(item.description, lang))}</p>
                  <div class="lab-foot">
                    <div class="tag-row">
                      ${item.tags.map((tag) => `<span class="tag-pill">${esc(t(tag, lang))}</span>`).join('')}
                    </div>
                    <span class="lab-platforms">${esc(item.platforms)}</span>
                  </div>
                </article>
              `,
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

export function renderNotes(state: RenderState): string {
  const { lang, noteFilter } = state;
  const meta = siteConfig.sections.notes;
  const filtered = noteFilter === 'all' ? notes : notes.filter((n) => n.category === noteFilter);

  const filters: Array<{ key: NoteCategory; label: string }> = [
    { key: 'all', label: t(siteConfig.ui.allFilter, lang) },
    { key: 'ai', label: t(siteConfig.ui.aiFilter, lang) },
    { key: 'dev', label: t(siteConfig.ui.devFilter, lang) },
  ];

  return `
    <section id="notes" class="section section-tinted">
      <div class="container">
        <div class="section-head-row reveal">
          <header class="section-head">
            <p class="eyebrow">${esc(t(meta.eyebrow, lang))}</p>
            <h2 class="section-title">${esc(t(meta.title, lang))}</h2>
            <p class="section-subtitle">${esc(t(meta.subtitle, lang))}</p>
          </header>

          <div class="filter-bar" role="group" aria-label="Filter notes">
            ${filters
              .map(
                (f) => `
                  <button
                    type="button"
                    class="filter-pill ${noteFilter === f.key ? 'is-active' : ''}"
                    data-action="filter-notes"
                    data-filter="${f.key}"
                    aria-pressed="${noteFilter === f.key}"
                  >${esc(f.label)}</button>
                `,
              )
              .join('')}
          </div>
        </div>

        <div class="notes-grid">
          ${filtered
            .map(
              (item, idx) => `
                <article class="bento-card note-card reveal" style="--reveal-delay: ${idx * 60}ms;">
                  <div class="note-meta">
                    <span class="note-cat">${esc(t(item.categoryLabel, lang))}</span>
                    <span class="note-dot" aria-hidden="true">·</span>
                    <span class="note-date">${esc(t(item.date, lang))}</span>
                    <span class="note-status">${esc(t(item.status, lang))}</span>
                  </div>
                  <h3 class="note-title">${esc(t(item.title, lang))}</h3>
                  <p class="note-excerpt">${esc(t(item.excerpt, lang))}</p>
                  <div class="note-footer">
                    ${
                      item.url
                        ? `<a class="text-link" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">
                            <span>${esc(t(siteConfig.ui.readOutline, lang))}</span>
                            <span class="btn-icon">${icons.arrowUpRight}</span>
                          </a>`
                        : `<button
                            type="button"
                            class="text-link"
                            data-action="open-note"
                            data-note="${item.id}"
                          >
                            <span>${esc(t(siteConfig.ui.readOutline, lang))}</span>
                            <span class="btn-icon">${icons.chevronRight}</span>
                          </button>`
                    }
                  </div>
                </article>
              `,
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

export function renderAbout(state: RenderState): string {
  const { lang } = state;
  const meta = siteConfig.sections.about;

  return `
    <section id="about" class="section">
      <div class="container">
        <div class="about-layout">
          <div class="about-copy reveal">
            <p class="eyebrow">${esc(t(meta.eyebrow, lang))}</p>
            <h2 class="section-title">${esc(t(meta.title, lang))}</h2>
            <div class="about-prose">
              ${meta.paragraphs.map((p) => `<p>${esc(t(p, lang))}</p>`).join('')}
            </div>
          </div>

          <div class="principles-stack">
            ${craftPrinciples
              .map(
                (item, idx) => `
                  <div class="bento-card principle-card reveal" style="--reveal-delay: ${idx * 70}ms;">
                    <span class="principle-num">0${idx + 1}</span>
                    <div>
                      <h3 class="principle-title">${esc(t(item.title, lang))}</h3>
                      <p class="principle-body">${esc(t(item.body, lang))}</p>
                    </div>
                  </div>
                `,
              )
              .join('')}
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderLegalHub(state: RenderState): string {
  const { lang } = state;
  const meta = siteConfig.sections.support;

  return `
    <section id="support" class="section section-tinted">
      <div class="container">
        <header class="section-head reveal">
          <p class="eyebrow">${esc(t(meta.eyebrow, lang))}</p>
          <h2 class="section-title">${esc(t(meta.title, lang))}</h2>
          <p class="section-subtitle">${esc(t(meta.subtitle, lang))}</p>
        </header>

        <div class="legal-grid">
          ${legalApps
            .map(
              (app, idx) => `
                <article class="bento-card legal-card reveal" style="--reveal-delay: ${idx * 70}ms;">
                  <div class="legal-head">
                    <img
                      class="app-icon app-icon-sm"
                      src="${app.icon}"
                      alt="${esc(t(app.name, lang))}"
                      width="48"
                      height="48"
                    />
                    <div>
                      <h3 class="legal-title">${esc(t(app.name, lang))}</h3>
                      <p class="legal-bundle">${esc(app.bundleSummary)}</p>
                    </div>
                  </div>

                  <div class="legal-links">
                    ${app.links
                      .map((link) => {
                        const attrs = link.external
                          ? ' target="_blank" rel="noopener noreferrer"'
                          : '';
                        return `
                          <a class="legal-link-pill" href="${esc(link.href)}"${attrs}>
                            <span>${esc(t(link.label, lang))}</span>
                            <span class="btn-icon">${icons.arrowUpRight}</span>
                          </a>
                        `;
                      })
                      .join('')}
                  </div>

                  <div class="legal-meta">
                    <span>${esc(app.operator)}</span>
                    <a href="mailto:${esc(app.email)}">${esc(app.email)}</a>
                  </div>
                </article>
              `,
            )
            .join('')}
        </div>

        <div class="ads-verify-bar reveal">
          <span class="ads-verify-icon" aria-hidden="true">${icons.shield}</span>
          <span>${esc(t(siteConfig.ui.rootAdsVerify, lang))}</span>
          <a class="text-link" href="/app-ads.txt">
            <span>/app-ads.txt</span>
            <span class="btn-icon">${icons.arrowUpRight}</span>
          </a>
        </div>
      </div>
    </section>
  `;
}

export function renderContact(state: RenderState): string {
  const { lang, copiedEmail } = state;
  const meta = siteConfig.sections.contact;

  return `
    <section id="contact" class="section">
      <div class="container">
        <header class="section-head reveal">
          <p class="eyebrow">${esc(t(meta.eyebrow, lang))}</p>
          <h2 class="section-title">${esc(t(meta.title, lang))}</h2>
          <p class="section-subtitle">${esc(t(meta.subtitle, lang))}</p>
        </header>

        <div class="contact-layout">
          <div class="bento-card contact-primary reveal">
            <div class="contact-icon-wrap" aria-hidden="true">${icons.mail}</div>
            <p class="contact-label">${lang === 'zh' ? '开发者联系邮箱' : 'Direct Email'}</p>
            <a class="contact-email" href="mailto:${esc(siteConfig.primaryEmail)}">
              ${esc(siteConfig.primaryEmail)}
            </a>
            <div class="contact-actions">
              <a class="btn btn-primary" href="mailto:${esc(siteConfig.primaryEmail)}">
                <span>${esc(t(siteConfig.ui.sendEmail, lang))}</span>
                <span class="btn-icon">${icons.arrowUpRight}</span>
              </a>
              <button type="button" class="btn btn-secondary" data-action="copy-email">
                <span class="btn-icon">${copiedEmail ? icons.check : icons.copy}</span>
                <span>${esc(t(copiedEmail ? siteConfig.ui.copied : siteConfig.ui.copyEmail, lang))}</span>
              </button>
            </div>
          </div>

          <div class="social-grid">
            ${socials
              .map((social, idx) => {
                const isLive = Boolean(social.href);
                const inner = `
                  <div class="social-top">
                    <span class="social-icon" aria-hidden="true">${icons[social.icon]}</span>
                    ${
                      isLive
                        ? `<span class="social-arrow" aria-hidden="true">${icons.arrowUpRight}</span>`
                        : `<span class="soon-pill">${esc(t(siteConfig.ui.comingSoon, lang))}</span>`
                    }
                  </div>
                  <div class="social-body">
                    <h3 class="social-name">${esc(t(social.name, lang))}</h3>
                    <p class="social-handle">${esc(t(social.handle, lang))}</p>
                    <p class="social-desc">${esc(t(social.description, lang))}</p>
                  </div>
                `;
                if (isLive) {
                  return `
                    <a
                      class="bento-card social-card is-live reveal"
                      style="--reveal-delay: ${idx * 45}ms;"
                      href="${esc(social.href ?? '')}"
                      target="_blank"
                      rel="noopener noreferrer"
                    >${inner}</a>
                  `;
                }
                return `
                  <div
                    class="bento-card social-card is-pending reveal"
                    style="--reveal-delay: ${idx * 45}ms;"
                  >${inner}</div>
                `;
              })
              .join('')}
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderFooter(state: RenderState): string {
  const { lang } = state;
  return `
    <footer class="site-footer">
      <div class="container footer-inner">
        <div class="footer-left">
          <span class="footer-brand">${esc(siteConfig.brand)}</span>
          <span class="footer-sep" aria-hidden="true">·</span>
          <span class="footer-note">${esc(t(siteConfig.ui.footerNote, lang))}</span>
        </div>
        <div class="footer-right">
          <a href="#works">${esc(t(siteConfig.nav.works, lang))}</a>
          <a href="#support">${esc(t(siteConfig.nav.support, lang))}</a>
          <a href="${esc(siteConfig.githubUrl)}" target="_blank" rel="noopener noreferrer">GitHub</a>
          <span>© 2026 ${esc(siteConfig.brand)}</span>
        </div>
      </div>
    </footer>
  `;
}
