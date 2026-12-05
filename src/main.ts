import './styles/tokens.css';
import './styles/main.css';

import { resolveShotSrc, t } from './components/helpers';
import { icons } from './components/icons';
import { renderLightbox, renderNoteModal, type LightboxState } from './components/modals';
import {
  renderAbout,
  renderContact,
  renderFooter,
  renderHeader,
  renderHero,
  renderLab,
  renderLegalHub,
  renderNotes,
  renderWorks,
  type RenderState,
} from './components/sections';
import { siteConfig, works } from './data/site';
import type { Lang, NoteCategory, Theme, WorkProject } from './types';

function readInitialLang(): Lang {
  try {
    const saved = localStorage.getItem('qiu-lang');
    if (saved === 'zh' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }
  return 'zh';
}

function readInitialTheme(): Theme {
  const attr = document.documentElement.dataset.theme;
  if (attr === 'dark' || attr === 'light') return attr;
  return 'light';
}

const state: RenderState & {
  lightbox: LightboxState | null;
  activeNoteId: string | null;
} = {
  lang: readInitialLang(),
  theme: readInitialTheme(),
  activeShots: {
    flippop: 0,
    shanheji: 0,
  },
  noteFilter: 'all',
  mobileMenuOpen: false,
  copiedEmail: false,
  lightbox: null,
  activeNoteId: null,
};

let copyTimer: number | undefined;
let revealObserver: IntersectionObserver | null = null;
let hasMounted = false;

function syncDocumentChrome(): void {
  document.documentElement.lang = state.lang === 'en' ? 'en' : 'zh-CN';
  document.documentElement.dataset.theme = state.theme;
  document.title = t(siteConfig.siteTitle, state.lang);
  document.body.classList.toggle('modal-open', Boolean(state.lightbox || state.activeNoteId));
}

function setupRevealObserver(revealImmediately: boolean): void {
  if (revealObserver) {
    revealObserver.disconnect();
  }
  const elements = document.querySelectorAll<HTMLElement>('.reveal');
  if (revealImmediately || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver?.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.08, rootMargin: '0px 0px -32px 0px' },
  );

  elements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      el.classList.add('is-visible');
    } else {
      revealObserver?.observe(el);
    }
  });
}

function renderModals(): void {
  syncDocumentChrome();
  const modalRoot = document.getElementById('modal-root');
  if (!modalRoot) return;
  modalRoot.innerHTML = `
    ${renderLightbox(state.lightbox, state.lang)}
    ${renderNoteModal(state.activeNoteId, state.lang)}
  `;
}

function updateWorkShotInPlace(workId: WorkProject['id'], shotIdx: number): void {
  const work = works.find((w) => w.id === workId);
  if (!work) return;
  const shot = work.screenshots[shotIdx] ?? work.screenshots[0];
  if (!shot) return;

  const card = document.getElementById(`work-${workId}`);
  if (!card) return;

  const img = card.querySelector<HTMLImageElement>('.iphone-screen');
  if (img) {
    img.src = resolveShotSrc(shot, state.lang);
    img.alt = `${t(work.name, state.lang)} — ${t(shot.label, state.lang)}`;
  }

  const caption = card.querySelector<HTMLElement>('.shot-caption');
  if (caption) {
    caption.textContent = t(shot.caption, state.lang);
  }

  card.querySelectorAll<HTMLElement>('[data-action="open-lightbox"]').forEach((btn) => {
    btn.dataset.shot = String(shotIdx);
    if (btn.classList.contains('iphone-frame')) {
      btn.setAttribute(
        'aria-label',
        `${t(work.name, state.lang)} — ${t(shot.label, state.lang)} (${t(siteConfig.ui.tapToZoom, state.lang)})`,
      );
    }
  });

  card.querySelectorAll<HTMLButtonElement>('[data-action="select-shot"]').forEach((tab) => {
    const isActive = Number(tab.dataset.shot) === shotIdx;
    tab.classList.toggle('is-active', isActive);
    tab.setAttribute('aria-selected', String(isActive));
  });
}

function updateThemeInPlace(): void {
  syncDocumentChrome();
  const themeBtn = document.querySelector<HTMLButtonElement>('[data-action="toggle-theme"]');
  if (themeBtn) {
    themeBtn.innerHTML = state.theme === 'dark' ? icons.sun : icons.moon;
  }
}

function updateCopyButtonInPlace(): void {
  const copyBtn = document.querySelector<HTMLButtonElement>('[data-action="copy-email"]');
  if (!copyBtn) return;
  copyBtn.innerHTML = `
    <span class="btn-icon">${state.copiedEmail ? icons.check : icons.copy}</span>
    <span>${t(state.copiedEmail ? siteConfig.ui.copied : siteConfig.ui.copyEmail, state.lang)}</span>
  `;
}

function render(): void {
  const root = document.getElementById('app');
  if (!root) return;

  syncDocumentChrome();

  root.innerHTML = `
    ${renderHeader(state)}
    <main>
      ${renderHero(state)}
      ${renderWorks(state)}
      ${renderLab(state)}
      ${renderNotes(state)}
      ${renderAbout(state)}
      ${renderLegalHub(state)}
      ${renderContact(state)}
    </main>
    ${renderFooter(state)}
    <div id="modal-root"></div>
  `;

  renderModals();
  setupRevealObserver(hasMounted);
  hasMounted = true;
}

function stepLightbox(delta: number): void {
  if (!state.lightbox) return;
  const work = works.find((w) => w.id === state.lightbox?.workId);
  if (!work) return;
  const count = work.screenshots.length;
  const nextIndex = (state.lightbox.shotIndex + delta + count) % count;
  state.lightbox = { workId: work.id, shotIndex: nextIndex };
  state.activeShots[work.id] = nextIndex;
  updateWorkShotInPlace(work.id, nextIndex);
  renderModals();
}

async function copyPrimaryEmail(): Promise<void> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(siteConfig.primaryEmail);
    } else {
      const input = document.createElement('input');
      input.value = siteConfig.primaryEmail;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
    state.copiedEmail = true;
    updateCopyButtonInPlace();
    window.clearTimeout(copyTimer);
    copyTimer = window.setTimeout(() => {
      state.copiedEmail = false;
      updateCopyButtonInPlace();
    }, 2200);
  } catch {
    window.location.href = `mailto:${siteConfig.primaryEmail}`;
  }
}

document.addEventListener('click', (event) => {
  const target = event.target as HTMLElement | null;
  if (!target) return;

  if (target.dataset.action === 'backdrop-close') {
    state.lightbox = null;
    state.activeNoteId = null;
    renderModals();
    return;
  }

  const trigger = target.closest<HTMLElement>('[data-action]');
  if (!trigger) return;

  const action = trigger.dataset.action;

  switch (action) {
    case 'set-lang': {
      const next = trigger.dataset.lang;
      if ((next === 'zh' || next === 'en') && next !== state.lang) {
        state.lang = next;
        try {
          localStorage.setItem('qiu-lang', next);
        } catch {
          // ignore
        }
        render();
      }
      break;
    }
    case 'toggle-theme': {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('qiu-theme', state.theme);
      } catch {
        // ignore
      }
      updateThemeInPlace();
      break;
    }
    case 'toggle-menu': {
      state.mobileMenuOpen = !state.mobileMenuOpen;
      render();
      break;
    }
    case 'close-menu': {
      if (state.mobileMenuOpen) {
        state.mobileMenuOpen = false;
        render();
      }
      break;
    }
    case 'select-shot': {
      const workId = trigger.dataset.work as WorkProject['id'] | undefined;
      const shotIdx = Number(trigger.dataset.shot);
      if (workId && Number.isInteger(shotIdx)) {
        state.activeShots[workId] = shotIdx;
        updateWorkShotInPlace(workId, shotIdx);
      }
      break;
    }
    case 'open-lightbox': {
      const workId = trigger.dataset.work as WorkProject['id'] | undefined;
      const shotIdx = Number(trigger.dataset.shot);
      if (workId && Number.isInteger(shotIdx)) {
        state.lightbox = { workId, shotIndex: shotIdx };
        state.activeShots[workId] = shotIdx;
        updateWorkShotInPlace(workId, shotIdx);
        renderModals();
      }
      break;
    }
    case 'lightbox-prev': {
      stepLightbox(-1);
      break;
    }
    case 'lightbox-next': {
      stepLightbox(1);
      break;
    }
    case 'lightbox-goto': {
      const shotIdx = Number(trigger.dataset.shot);
      if (state.lightbox && Number.isInteger(shotIdx)) {
        state.lightbox = { ...state.lightbox, shotIndex: shotIdx };
        state.activeShots[state.lightbox.workId] = shotIdx;
        updateWorkShotInPlace(state.lightbox.workId, shotIdx);
        renderModals();
      }
      break;
    }
    case 'filter-notes': {
      const nextFilter = trigger.dataset.filter as NoteCategory | undefined;
      if (nextFilter === 'all' || nextFilter === 'ai' || nextFilter === 'dev') {
        state.noteFilter = nextFilter;
        render();
      }
      break;
    }
    case 'open-note': {
      const noteId = trigger.dataset.note;
      if (noteId) {
        state.activeNoteId = noteId;
        renderModals();
      }
      break;
    }
    case 'close-modal': {
      state.lightbox = null;
      state.activeNoteId = null;
      renderModals();
      break;
    }
    case 'copy-email': {
      void copyPrimaryEmail();
      break;
    }
    default:
      break;
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    if (state.lightbox || state.activeNoteId) {
      state.lightbox = null;
      state.activeNoteId = null;
      renderModals();
      return;
    }
    if (state.mobileMenuOpen) {
      state.mobileMenuOpen = false;
      render();
    }
    return;
  }

  if (state.lightbox) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      stepLightbox(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      stepLightbox(1);
    }
  }
});

render();
