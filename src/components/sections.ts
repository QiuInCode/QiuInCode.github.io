import { inDevelopment, notes, projects, released, siteConfig, works } from '../data/site';
import type { Lang, Project, WorkProject } from '../types';
import { esc, resolveShotSrc } from './helpers';
import { icons } from './icons';
import { island } from './island';
import { cover } from './covers';

export function route(lang: Lang, p?: Project) {
  return (lang === 'en' ? '/en/' : '/') + (p ? `apps/${p.slug}.html` : '');
}

const labels = {
  zh: {
    home: '首页',
    works: '作品',
    notes: '手记',
    about: '关于我',
    support: '应用支持',
    released: '已发布',
    development: '开发中',
    all: '全部',
  },
  en: {
    home: 'Home',
    works: 'Projects',
    notes: 'Notes',
    about: 'About',
    support: 'Support',
    released: 'Released',
    development: 'In development',
    all: 'All',
  },
};
const logo = `<img src="/favicon.svg" width="34" height="34" alt="">QiuInCode`;
const globe = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9.3"/><ellipse cx="12" cy="12" rx="4.2" ry="9.3"/><path d="M3 12h18"/></svg>`;
const folder = `<svg viewBox="0 0 24 21" shape-rendering="crispEdges" aria-hidden="true"><path fill="#293755" d="M1 2h9v1h2v2h10v2h1v12h-1v1H1v-1H0V3h1z"/><path fill="#ec9d36" d="M2 4h7v1h2v2h10v10H2z"/><path fill="#ffda64" d="M2 10h10V8h9v10H2z"/><path fill="#fff3a1" d="M2 10h10v1H2zm10-2h9v1h-9z"/></svg>`;

function header(lang: Lang, p?: Project) {
  const zh = lang === 'zh';
  const l = labels[lang];
  const home = p ? route(lang) : '';
  const other = zh ? 'en' : 'zh';
  return `<a class="skip" href="#main">${zh ? '跳到正文' : 'Skip to content'}</a>
    <header class="site-header"><div class="wrap bar">
      <a class="brand" href="${route(lang)}">${logo}</a>
      <nav id="navigation" aria-label="${zh ? '主导航' : 'Main'}">
        ${(['home', 'works', 'notes', 'about', 'support'] as const)
          .map(
            (id) =>
              `<a href="${home}#${id}" ${id === (p ? 'works' : 'home') ? 'aria-current="location"' : ''}>${l[id]}</a>`,
          )
          .join('')}
      </nav>
      <div class="controls">
        <a class="locale" hreflang="${other}" lang="${other}" href="${route(other, p)}" aria-label="${zh ? 'English' : '简体中文'}">${globe}${zh ? 'EN' : '中文'}</a>
        <button class="theme" aria-label="${zh ? '切换深浅色' : 'Switch theme'}">${icons.moon}${icons.sun}</button>
        <button class="menu" aria-expanded="false" aria-controls="navigation" aria-label="${zh ? '导航菜单' : 'Menu'}">${icons.menu}${icons.close}</button>
      </div>
    </div></header>`;
}

function footer(lang: Lang) {
  return `<footer><div class="wrap foot">
    <span>© 2026 QiuInCode</span>
    <div><a href="/llms.txt">llms.txt</a><a href="/llms-full.txt">llms-full.txt</a><a href="/products.json">products.json</a><a href="/sitemap.xml">${lang === 'zh' ? '站点地图' : 'Sitemap'}</a></div>
    <a href="#home">${lang === 'zh' ? '回到顶部' : 'Back to top'} ↑</a>
  </div></footer>`;
}

function intro(lang: Lang) {
  const zh = lang === 'zh';
  return `<section class="hero" aria-labelledby="intro">
    <div class="clouds" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
    <div class="wrap horizon">
      <div class="greeting">
        <p class="kicker"><span aria-hidden="true">&lt;/&gt;</span> INDIE DEVELOPER</p>
        <h1 id="intro">${zh ? '你好，我是' : 'Hi, I’m'} <span>Qiu<span class="cursor"></span></span></h1>
        <p class="intro-text">${zh ? '一名喜欢做游戏、写应用的独立开发者。<br>这里也有我写的开源工具和开发手记。' : 'I’m an indie developer making playful games,<br> useful apps and open-source tools.'}</p>
        <div class="actions"><a href="#works" class="btn primary">${zh ? '浏览作品' : 'Explore projects'} ${icons.arrowDown}</a>
        <a class="btn" href="${siteConfig.githubUrl}" target="_blank" rel="noopener">${icons.github} GitHub</a></div>
      </div>
      ${island()}
    </div>
  </section>`;
}

function filters(choices: [string, string, number?][], label: string) {
  return `<div class="filters" role="group" aria-label="${label}">${choices
    .map(
      ([value, text, n]) =>
        `<button data-filter="${value}" aria-pressed="${value === 'all'}">${text}${n === undefined ? '' : ` <small>${n}</small>`}</button>`,
    )
    .join('')}</div>`;
}

function projectCard(p: Project, lang: Lang) {
  const status = p.kind === 'development' ? 'development' : 'released';
  const url = route(lang, p);
  return `<article class="project" data-group="${status}" id="work-${p.id}">
    <div class="art">${cover(p)}<span class="badge ${status}">${labels[lang][status]}</span></div>
    <div class="card-body">
      <h3><a href="${url}">${esc(p.name[lang])} ${icons.arrowUpRight}</a></h3>
      <p>${esc(p.tagline[lang])}</p>
      <div class="card-foot"><span>${esc(p.category[lang])}</span>${
        p.kind === 'app'
          ? `<a href="${p.links.appStoreUrl}" target="_blank" rel="noopener">${icons.apple}App Store</a>`
          : p.kind === 'open-source'
            ? `<a href="${p.repo}" target="_blank" rel="noopener">${icons.github}GitHub</a>`
            : `<span>${p.platforms.join(' · ')}</span>`
      }</div>
    </div></article>`;
}

function collection(lang: Lang) {
  const l = labels[lang];
  return `<section class="block wrap" id="works" aria-labelledby="gallery">
    <div class="section-head"><h2 id="gallery">${folder}${lang === 'zh' ? '我的作品' : 'My projects'}</h2>
    ${filters(
      [
        ['all', l.all, projects.length],
        ['released', l.released, released.length],
        ['development', l.development, inDevelopment.length],
      ],
      l.works,
    )}</div>
    <div class="grid" aria-live="polite">${projects.map((p) => projectCard(p, lang)).join('')}</div>
    </section>`;
}

function journal(lang: Lang) {
  const zh = lang === 'zh';
  return `<section class="block wrap" id="notes">
    <div class="section-head"><h2>${zh ? '开发手记' : 'Field notes'}</h2>
    ${filters(
      [
        ['all', labels[lang].all],
        ['ai', zh ? 'AI 科普' : 'AI'],
        ['dev', zh ? '独立开发' : 'Development'],
      ],
      labels[lang].notes,
    )}</div>
    ${notes
      .map(
        (note) => `<details class="note" data-group="${note.category}">
      <summary><span>${note.date[lang]}</span><strong>${esc(note.title[lang])}</strong>${icons.chevronRight}</summary>
      <div><small>${note.categoryLabel[lang]} · ${note.status[lang]}</small>
        <p>${esc(note.excerpt[lang])}</p>
        <ul>${note.outline.map((item) => `<li>${esc(item[lang])}</li>`).join('')}</ul>
        ${note.url ? `<a href="${esc(note.url)}">${zh ? '阅读全文' : 'Read more'} ↗</a>` : ''}
      </div>
    </details>`,
      )
      .join('')}</section>`;
}

function about(lang: Lang) {
  const zh = lang === 'zh';
  return `<div class="wrap info">
    <section id="about"><h2>${labels[lang].about}</h2>
    <p>${
      zh
        ? '我是 Qiu，也用 QiuInCode 这个名字写代码。我喜欢琢磨那些反复用得到的小细节，比如翻转方块时的手感，或是读完一首诗后，能不能顺手在地图上找到诗人当时所在的城市。'
        : 'I’m Qiu, also known as QiuInCode. I care about small details, like the feel of a tumbling puzzle or the ease of finding a poet’s city on a map right after reading a verse.'
    }</p>
    <div class="contact" id="contact"><a href="mailto:${siteConfig.primaryEmail}">${icons.mail}${siteConfig.primaryEmail}</a>
    <button class="copy" title="${zh ? '复制邮箱' : 'Copy email'}" aria-label="${zh ? '复制邮箱' : 'Copy email'}">${icons.copy}</button><span role="status"></span></div>
    </section>
    <section id="support"><h2>${labels[lang].support}</h2>
      ${works
        .map(
          (w) => `<div class="support-row">
        <img src="${w.icon}" alt="" width="32" height="32" loading="lazy">
        <strong>${w.name[lang]}</strong><a href="${w.links.support[lang]}">${zh ? '技术支持' : 'Help'}</a>
        <a href="${w.links.privacy[lang]}">${zh ? '隐私政策' : 'Privacy'}</a>
      </div>`,
        )
        .join('')}
      <a class="ads" href="/app-ads.txt">app-ads.txt ↗</a>
    </section>
  </div>`;
}

export function renderPageShell(lang: Lang) {
  return `${header(lang)}<main id="main">${intro(lang)}${collection(lang)}${journal(lang)}${about(lang)}</main>${footer(lang)}`;
}

function appDetails(p: WorkProject, lang: Lang) {
  const zh = lang === 'zh';
  const m = p.agentMeta;
  return `<section class="reading">
    <h2>${zh ? '实机截图' : 'Screenshots'}</h2>
    <div class="shots">${p.screenshots
      .map(
        (shot) => `
      <figure>
        <a class="shot" href="${resolveShotSrc(shot, lang)}">
          <img src="${resolveShotSrc(shot, lang)}" alt="${esc(shot.label[lang])}">${icons.expand}
        </a>
        <figcaption>${esc(shot.caption[lang])}</figcaption>
      </figure>`,
      )
      .join('')}
    </div>
    <dialog aria-label="${zh ? '查看截图' : 'Screenshot viewer'}"><div class="viewer">
      <button data-close aria-label="${zh ? '关闭' : 'Close'}">${icons.close}</button>
      <button data-prev aria-label="${zh ? '上一张' : 'Previous'}">${icons.chevronLeft}</button>
      <figure><img alt=""><figcaption aria-live="polite"></figcaption></figure>
      <button data-next aria-label="${zh ? '下一张' : 'Next'}">${icons.chevronRight}</button>
    </div></dialog>
    <h2>${zh ? '版本与隐私' : 'Version and privacy'}</h2>
    <p>${esc(m.monetization[lang])}</p><p>${esc(m.privacySummary[lang])}</p>
    <p>${p.version} · ${m.operatingSystems.join(' / ')} · ${m.bundleIds.join(' / ')}</p>
    <div class="actions"><a class="btn" href="${p.links.support[lang]}">${zh ? '技术支持' : 'Support'}</a>
    <a class="btn" href="${p.links.privacy[lang]}">${zh ? '隐私政策' : 'Privacy policy'}</a></div>
    <h2 id="faq">${zh ? '常见问题' : 'Frequently asked questions'}</h2>
    ${m.faqs.map((q) => `<details class="note"><summary><strong>${esc(q.question[lang])}</strong>${icons.chevronRight}</summary><p>${esc(q.answer[lang])}</p></details>`).join('')}
  </section>`;
}

export function renderDetail(lang: Lang, p: Project) {
  const zh = lang === 'zh';
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  const other = p.name[zh ? 'en' : 'zh'];
  return `${header(lang, p)}
    <main id="main" class="wrap detail">
      <a class="back" href="${route(lang)}#works">← ${zh ? '全部作品' : 'All projects'}</a>
      <div class="overview"><div>
        <div class="overline">${p.status[lang]} · ${p.category[lang]}</div>
        <h1>${esc(p.name[lang])}</h1>
        <div class="platforms">${other !== p.name[lang] ? esc(other) + ' · ' : ''}${p.platforms.join(' · ')}</div>
        <p>${esc(p.summary[lang])}</p>
        ${
          p.kind === 'app'
            ? `<a class="btn primary" href="${p.links.appStoreUrl}">${icons.apple} ${zh ? '前往 App Store' : 'View on App Store'} ${icons.arrowUpRight}</a>`
            : p.kind === 'open-source'
              ? `<a class="btn primary" href="${p.repo}">${icons.github} ${zh ? '在 GitHub 查看' : 'View on GitHub'} ${icons.arrowUpRight}</a>`
              : `<span class="dev-note">${zh ? '项目仍在开发中，尚未公开发布。' : 'In development, with no public release yet.'}</span>`
        }
      </div>${cover(p)}</div>
      <section class="reading"><h2>${zh ? (p.kind === 'development' ? '设计方向' : '主要功能') : p.kind === 'development' ? 'What I’m building' : 'Highlights'}</h2>
        <ul>${p.highlights.map((h) => `<li>${esc(h[lang])}</li>`).join('')}</ul>
      </section>
      ${p.kind === 'app' ? appDetails(p, lang) : ''}
      <div class="next"><a href="${route(lang)}#works">← ${labels[lang].works}</a>
        <a href="${route(lang, next)}">${esc(next.name[lang])} →</a></div>
    </main>${footer(lang)}`;
}
