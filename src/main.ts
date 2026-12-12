import { enableGallery } from './components/modals';
import './styles/tokens.css';
import './styles/main.css';

const zh = document.documentElement.lang !== 'en';
const menu = document.querySelector<HTMLButtonElement>('.menu')!;
const nav = document.querySelector('nav')!;
const locale = document.querySelector<HTMLAnchorElement>('.locale')!;
const detail = !!document.querySelector('.detail');

function showMenu(open: boolean) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}

menu.onclick = () => showMenu(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', (e) => {
  if (e.target instanceof Element && !e.target.closest('.menu')) showMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    showMenu(false);
    menu.focus();
  }
});

document.querySelector<HTMLButtonElement>('.theme')!.onclick = () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try {
    localStorage.setItem('qiu-theme', root.dataset.theme);
  } catch {
    /* storage is optional */
  }
};

// Drop retired project filters from bookmarks before switching language.
const initial = new URL(location.href);
if (initial.searchParams.has('works')) {
  initial.searchParams.delete('works');
  history.replaceState(null, '', initial);
}

const groups = Array.from(document.querySelectorAll<HTMLElement>('.filters'));
function applyFilters() {
  const params = new URLSearchParams(location.search);
  groups.forEach((group) => {
    const section = group.closest('section')!;
    const buttons = Array.from(group.querySelectorAll('button'));
    const value = params.get(section.id);
    const selected = buttons.find((b) => b.dataset.filter === value) ?? buttons[0];
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(selected === b)));
    section.querySelectorAll<HTMLElement>('[data-group]').forEach((item) => {
      item.hidden = selected.dataset.filter !== 'all' && selected.dataset.filter !== item.dataset.group;
    });
  });
  locale.search = location.search;
  locale.hash = location.hash;
}
for (const group of groups) {
  group.addEventListener('click', (e) => {
    if (!(e.target instanceof Element)) return;
    const value = e.target.closest('button')?.dataset.filter;
    if (!value) return;
    const url = new URL(location.href);
    const name = group.closest('section')!.id;
    url.hash = name;
    if (value === 'all') url.searchParams.delete(name);
    else url.searchParams.set(name, value);
    history.replaceState(null, '', url);
    applyFilters();
  });
}
applyFilters();
window.addEventListener('hashchange', applyFilters);
window.addEventListener('pageshow', applyFilters);

if (!detail) {
  const links = Array.from(nav.querySelectorAll('a'));
  const sections = links.map((a) => document.querySelector<HTMLElement>(a.hash)!);
  const highlight = () => {
    let current = 0;
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top <= 115) current = i;
    });
    if (window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2) {
      const target = links.findIndex((link) => link.hash === location.hash);
      current = target >= 2 ? target : 3;
    }
    links.forEach((a, i) => {
      if (current === i) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  };
  window.addEventListener('scroll', highlight, { passive: true });
  window.addEventListener('hashchange', highlight);
  highlight();

  const email = document.querySelector<HTMLAnchorElement>('.contact a')!;
  const feedback = document.querySelector<HTMLElement>('.contact [role=status]')!;
  let timer: number;
  document.querySelector<HTMLButtonElement>('.copy')!.onclick = async () => {
    try {
      await navigator.clipboard.writeText(email.textContent!.trim());
      feedback.textContent = zh ? '已复制' : 'Copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(email);
      window.getSelection()?.removeAllRanges();
      window.getSelection()?.addRange(range);
      feedback.textContent = zh ? '请手动复制' : 'Copy manually';
    }
    window.clearTimeout(timer);
    timer = window.setTimeout(() => (feedback.textContent = ''), 2600);
  };
}

enableGallery();
