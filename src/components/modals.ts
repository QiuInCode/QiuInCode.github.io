import { notes, siteConfig, works } from '../data/site';
import type { Lang, WorkProject } from '../types';
import { esc, resolveShotSrc, t } from './helpers';
import { icons } from './icons';

export interface LightboxState {
  workId: WorkProject['id'];
  shotIndex: number;
}

export function renderLightbox(lightbox: LightboxState | null, lang: Lang): string {
  if (!lightbox) return '';
  const work = works.find((w) => w.id === lightbox.workId);
  if (!work) return '';
  const shot = work.screenshots[lightbox.shotIndex] ?? work.screenshots[0];
  const src = resolveShotSrc(shot, lang);
  const total = work.screenshots.length;

  return `
    <div
      class="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="${esc(t(work.name, lang))} — ${esc(t(shot.label, lang))}"
      data-action="backdrop-close"
    >
      <div class="lightbox-panel">
        <header class="lightbox-header">
          <div class="lightbox-title-group">
            <img class="app-icon app-icon-xs" src="${work.icon}" alt="" width="32" height="32" />
            <div>
              <strong>${esc(t(work.name, lang))}</strong>
              <span>${esc(t(shot.label, lang))} · ${lightbox.shotIndex + 1} / ${total}</span>
            </div>
          </div>
          <button
            type="button"
            class="icon-btn modal-close-btn"
            data-action="close-modal"
            aria-label="${esc(t(siteConfig.ui.close, lang))}"
          >
            ${icons.close}
          </button>
        </header>

        <div class="lightbox-stage">
          <button
            type="button"
            class="lightbox-nav-btn"
            data-action="lightbox-prev"
            aria-label="Previous screenshot"
          >
            ${icons.chevronLeft}
          </button>

          <figure class="lightbox-figure">
            <img src="${src}" alt="${esc(t(work.name, lang))} — ${esc(t(shot.label, lang))}" />
            <figcaption>${esc(t(shot.caption, lang))}</figcaption>
          </figure>

          <button
            type="button"
            class="lightbox-nav-btn"
            data-action="lightbox-next"
            aria-label="Next screenshot"
          >
            ${icons.chevronRight}
          </button>
        </div>

        <div class="lightbox-dots" role="tablist">
          ${work.screenshots
            .map(
              (item, idx) => `
                <button
                  type="button"
                  class="shot-tab ${idx === lightbox.shotIndex ? 'is-active' : ''}"
                  data-action="lightbox-goto"
                  data-shot="${idx}"
                >${esc(t(item.label, lang))}</button>
              `,
            )
            .join('')}
        </div>
      </div>
    </div>
  `;
}

export function renderNoteModal(noteId: string | null, lang: Lang): string {
  if (!noteId) return '';
  const note = notes.find((n) => n.id === noteId);
  if (!note) return '';

  return `
    <div
      class="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="${esc(t(note.title, lang))}"
      data-action="backdrop-close"
    >
      <div class="note-modal-panel">
        <header class="note-modal-head">
          <div class="note-meta">
            <span class="note-cat">${esc(t(note.categoryLabel, lang))}</span>
            <span class="note-dot" aria-hidden="true">·</span>
            <span class="note-status">${esc(t(note.status, lang))}</span>
          </div>
          <button
            type="button"
            class="icon-btn modal-close-btn"
            data-action="close-modal"
            aria-label="${esc(t(siteConfig.ui.close, lang))}"
          >
            ${icons.close}
          </button>
        </header>

        <h3 class="note-modal-title">${esc(t(note.title, lang))}</h3>
        <p class="note-modal-excerpt">${esc(t(note.excerpt, lang))}</p>

        <div class="note-outline-box">
          <p class="note-outline-label">${lang === 'zh' ? '内容提纲' : 'Outline'}</p>
          <ul class="note-outline-list">
            ${note.outline.map((line) => `<li>${esc(t(line, lang))}</li>`).join('')}
          </ul>
        </div>
      </div>
    </div>
  `;
}
