import { esc, resolveShotSrc } from '../components/helpers';
import { renderPageShell, renderDetail, route } from '../components/sections';
import { inDevelopment, projects, released, siteConfig as site } from '../data/site';
import type { Lang, Project } from '../types';

const base = site.siteUrl;
const absolute = (path: string) => new URL(path, base).href;
const url = (lang: Lang, p?: Project) => absolute(route(lang, p));
const name = (p: Project) => (p.name.zh === p.name.en ? p.name.zh : `${p.name.zh} / ${p.name.en}`);
const developer = { '@id': base + '/#developer' };
const identity = {
  ...developer,
  '@type': 'Person',
  name: site.brand,
  alternateName: 'Qiu',
  url: base + '/',
  sameAs: [site.githubUrl],
  email: 'mailto:' + site.primaryEmail,
  knowsAbout: ['Indie game development', 'iOS', 'Historical maps', 'Chinese poetry', 'AI agent testing'],
};
const website = {
  '@type': 'WebSite',
  '@id': base + '/#website',
  url: base + '/',
  name: site.brand,
  inLanguage: ['zh-CN', 'en'],
  publisher: developer,
};

export interface Page {
  lang: Lang;
  project?: Project;
}
export const pages = new Map<string, Page>();
for (const lang of ['zh', 'en'] as const) {
  pages.set(route(lang), { lang });
  for (const project of projects) pages.set(route(lang, project), { lang, project });
}

function entity(p: Project, lang: Lang) {
  const main = {
    '@id': url('zh', p) + '#project',
    url: url(lang, p),
    name: p.name[lang],
    alternateName: p.name[lang === 'zh' ? 'en' : 'zh'],
    author: developer,
    description: p.summary[lang],
    creativeWorkStatus: p.status[lang],
    ...('icon' in p && p.icon ? { image: absolute(p.icon) } : {}),
  };
  if (p.kind === 'development') return { ...main, '@type': 'CreativeWork', genre: p.category[lang] };
  if (p.kind === 'open-source')
    return {
      ...main,
      '@type': 'SoftwareSourceCode',
      codeRepository: p.repo,
      programmingLanguage: 'Python',
      version: p.version,
      sameAs: p.repo,
    };
  const m = p.agentMeta;
  return {
    ...main,
    '@type': m.schemaType === 'VideoGame' ? ['VideoGame', 'MobileApplication'] : 'MobileApplication',
    applicationCategory: m.applicationCategory,
    operatingSystem: m.operatingSystems,
    softwareVersion: p.version.slice(1),
    inLanguage: m.languages,
    installUrl: p.links.appStoreUrl,
    isAccessibleForFree: Number(m.basePrice) === 0,
    offers: {
      '@type': 'Offer',
      url: p.links.appStoreUrl,
      price: m.basePrice,
      priceCurrency: m.priceCurrency,
      eligibleRegion: 'US',
    },
    screenshot: p.screenshots.map((s) => absolute(resolveShotSrc(s, lang))),
    keywords: m.keywords[lang],
    featureList: p.highlights.map((h) => h[lang]),
    ...(m.genre
      ? { genre: m.genre, playMode: 'https://schema.org/SinglePlayer', gamePlatform: m.operatingSystems }
      : {}),
  };
}

function structured({ lang, project: p }: Page) {
  const canonical = url(lang, p);
  const graph: object[] = [
    identity,
    website,
    {
      '@type': p ? 'WebPage' : 'CollectionPage',
      '@id': canonical + '#page',
      url: canonical,
      isPartOf: { '@id': website['@id'] },
      inLanguage: lang === 'zh' ? 'zh-CN' : 'en',
      name: p ? p.name[lang] : site.siteTitle[lang],
      dateModified: site.lastUpdated,
      mainEntity: p
        ? { '@id': url('zh', p) + '#project' }
        : [{ '@id': canonical + '#released' }, { '@id': canonical + '#development' }],
    },
  ];
  if (!p) {
    for (const [id, list] of [
      ['released', released],
      ['development', inDevelopment],
    ] as const) {
      graph.push({
        '@type': 'ItemList',
        '@id': canonical + '#' + id,
        name:
          id === 'released'
            ? lang === 'zh'
              ? '已发布'
              : 'Released'
            : lang === 'zh'
              ? '开发中'
              : 'In development',
        numberOfItems: list.length,
        itemListElement: list.map((item, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: entity(item, lang),
        })),
      });
    }
  } else {
    graph.push(entity(p, lang), {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: site.brand, item: url(lang) },
        { '@type': 'ListItem', position: 2, name: p.name[lang], item: canonical },
      ],
    });
    if (p.kind === 'app')
      graph.push({
        '@type': 'FAQPage',
        '@id': canonical + '#faq',
        mainEntity: p.agentMeta.faqs.map((f) => ({
          '@type': 'Question',
          name: f.question[lang],
          acceptedAnswer: { '@type': 'Answer', text: f.answer[lang] },
        })),
      });
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c');
}

export function renderHtml(template: string, page: Page) {
  const { lang, project: p } = page;
  const title = esc(p ? `${p.name[lang]} · ${p.category[lang]} | ${site.brand}` : site.siteTitle[lang]);
  const description = esc(
    p ? `${name(p)} · ${p.status[lang]} · ${p.tagline[lang]} ${p.summary[lang]}` : site.siteDescription[lang],
  );
  const canonical = url(lang, p);
  const image = p && 'icon' in p && p.icon ? p.icon : '/media/qiuincode.png';
  const head = `<title>${title}</title>
    <meta name="description" content="${description}">
    <meta name="author" content="${site.brand}">
    <link rel="canonical" href="${canonical}">
    <link rel="alternate" hreflang="zh-CN" href="${url('zh', p)}">
    <link rel="alternate" hreflang="en" href="${url('en', p)}">
    <link rel="alternate" hreflang="x-default" href="${url('zh', p)}">
    <link rel="alternate" type="text/plain" href="/llms.txt" title="Project index">
    <link rel="alternate" type="text/plain" href="/llms-full.txt" title="Detailed project reference">
    <link rel="alternate" type="application/json" href="/products.json" title="Project catalog">
    <meta property="og:type" content="website">
    <meta property="og:url" content="${canonical}">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${description}">
    <meta property="og:image" content="${absolute(image)}">
    <meta property="og:site_name" content="QiuInCode">
    <meta property="og:locale" content="${lang === 'zh' ? 'zh_CN' : 'en_US'}">
    <meta name="twitter:card" content="${image === '/media/qiuincode.png' ? 'summary_large_image' : 'summary'}">
    <script type="application/ld+json">${structured(page)}</script>`;
  return template
    .replace('lang="zh-CN"', lang === 'en' ? 'lang="en"' : 'lang="zh-CN"')
    .replace('<!--PAGE_HEAD-->', () => head)
    .replace('<!--PAGE_BODY-->', () => (p ? renderDetail(lang, p) : renderPageShell(lang)));
}

function catalogEntry(p: Project) {
  const common = {
    id: p.id,
    slug: p.slug,
    name: p.name,
    kind: p.kind,
    status: p.status,
    releaseStatus: p.kind === 'development' ? 'in-development' : 'released',
    url: url('zh', p),
    englishUrl: url('en', p),
    category: p.category,
    platforms: p.platforms,
    tagline: p.tagline,
    summary: p.summary,
    highlights: p.highlights,
    ...('icon' in p && p.icon ? { iconUrl: absolute(p.icon) } : {}),
  };
  if (p.kind === 'development') return common;
  if (p.kind === 'open-source') return { ...common, version: p.version, links: { repository: p.repo } };
  return {
    ...common,
    version: p.version,
    stats: p.stats,
    ...p.agentMeta,
    priceRegion: 'US',
    links: {
      appStoreUrl: p.links.appStoreUrl,
      googlePlayUrl: p.links.googlePlayUrl || null,
      privacy: { zh: absolute(p.links.privacy.zh), en: absolute(p.links.privacy.en) },
      support: { zh: absolute(p.links.support.zh), en: absolute(p.links.support.en) },
    },
  };
}

function catalog() {
  return (
    JSON.stringify(
      {
        schemaVersion: '2.0',
        updatedAt: site.lastUpdated,
        developer: {
          brand: site.brand,
          canonicalUrl: base + '/',
          githubUrl: site.githubUrl,
          contactEmail: site.primaryEmail,
        },
        agentEndpoints: {
          llmsTxt: absolute('/llms.txt'),
          llmsFullTxt: absolute('/llms-full.txt'),
          productsJson: absolute('/products.json'),
          sitemapXml: absolute('/sitemap.xml'),
        },
        launchedProducts: released.map(catalogEntry),
        incubatingProjects: inDevelopment.map(catalogEntry),
      },
      null,
      2,
    ) + '\n'
  );
}

function reference(full: boolean) {
  const lines = [
    '# QiuInCode — 独立开发者 / Indie developer',
    '',
    '> Official bilingual portfolio of QiuInCode (Qiu). Games, mobile apps and open-source tools. Updated ' +
      site.lastUpdated +
      '.',
    '',
    `- [中文首页](${url('zh')})`,
    `- [English portfolio](${url('en')})`,
    `- [GitHub](${site.githubUrl})`,
    `- [Contact](mailto:${site.primaryEmail})`,
    '',
  ];
  function describe(p: Project) {
    const links = `[${name(p)}](${url('zh', p)}) · [English](${url('en', p)})`;
    const status = `${p.status.zh} / ${p.status.en} · ${p.platforms.join(', ')}`;
    if (!full) {
      lines.push(`- ${links}: ${status}. ${p.tagline.zh} ${p.tagline.en}`);
      return;
    }
    lines.push(
      `### ${links}`,
      '',
      status,
      '',
      p.summary.zh,
      p.summary.en,
      '',
      ...p.highlights.map((h) => `- ${h.zh} ${h.en}`),
      '',
    );
    if (p.kind === 'open-source') lines.push(`- [GitHub · ${p.version}](${p.repo})`, '');
    if (p.kind !== 'app') return;
    const m = p.agentMeta;
    lines.push(
      `- [App Store · ${p.version}](${p.links.appStoreUrl})`,
      `- Languages: ${m.languages.join(', ')}`,
      `- Identifiers: ${m.bundleIds.join(', ')}`,
      `- ${m.monetization.zh} ${m.monetization.en}`,
      `- ${m.privacySummary.zh} ${m.privacySummary.en}`,
      `- [隐私](${absolute(p.links.privacy.zh)}) · [Privacy](${absolute(p.links.privacy.en)}) · [技术支持](${absolute(p.links.support.zh)}) · [Support](${absolute(p.links.support.en)})`,
      '',
      '#### 适用场景 / Best for',
      '',
      ...m.bestFor.map((x) => `- ${x.zh} ${x.en}`),
      '',
      '#### 使用范围 / Limitations',
      '',
      ...m.notFor.map((x) => `- ${x.zh} ${x.en}`),
      '',
      '#### 常见问题 / FAQ',
      '',
      ...m.faqs.flatMap((q) => [q.question.zh, q.answer.zh, '', q.question.en, q.answer.en, '']),
    );
  }
  lines.push('## 已发布 / Released', '');
  released.forEach(describe);
  lines.push('', '## 开发中 / In development — no public releases', '');
  inDevelopment.forEach(describe);
  lines.push(
    '',
    '## Resources',
    '',
    `- [JSON catalog](${base}/products.json)`,
    full ? `- [Short index](${base}/llms.txt)` : `- [Detailed reference and FAQs](${base}/llms-full.txt)`,
    `- [Sitemap](${base}/sitemap.xml)`,
    '',
  );
  return lines.join('\n');
}

function sitemap() {
  const entries = [...pages].map(
    ([path, { project }]) =>
      `  <url><loc>${absolute(path)}</loc><lastmod>${site.lastUpdated}</lastmod>
    <xhtml:link rel="alternate" hreflang="zh-CN" href="${url('zh', project)}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${url('en', project)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${url('zh', project)}"/></url>`,
  );
  for (const file of [
    'privacy.html',
    'privacy-en.html',
    'support.html',
    'support-en.html',
    'llms.txt',
    'llms-full.txt',
    'products.json',
  ]) {
    entries.push(`  <url><loc>${absolute(file)}</loc></url>`);
  }
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;
}

const crawlers = [
  '*',
  'OAI-SearchBot',
  'ChatGPT-User',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Googlebot',
  'Bingbot',
  'Applebot',
  'DuckAssistBot',
];
export const resources: Record<string, string> = {
  '/llms.txt': reference(false),
  '/llms-full.txt': reference(true),
  '/products.json': catalog(),
  '/robots.txt':
    crawlers.map((bot) => `User-agent: ${bot}\nAllow: /\n`).join('\n') + `\nSitemap: ${base}/sitemap.xml\n`,
  '/sitemap.xml': sitemap(),
};
