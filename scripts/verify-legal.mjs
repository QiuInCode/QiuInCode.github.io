import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { relative, resolve, sep } from 'node:path';

const root = resolve(process.env.SITE_OUT_DIR || 'dist');
const base = 'https://qiuincode.github.io';
const file = (path) => resolve(root, path.replace(/^\//, '') + (path.endsWith('/') ? 'index.html' : ''));
function read(path) {
  const text = readFileSync(file(path), 'utf8');
  assert.ok(text.length || path === '.nojekyll', `Empty output: ${path}`);
  return text;
}
for (const path of [
  '.nojekyll',
  'app-ads.txt',
  'privacy.html',
  'privacy-en.html',
  'support.html',
  'support-en.html',
]) {
  assert.equal(read(path), readFileSync('public/' + path, 'utf8'), 'Changed compliance file: ' + path);
}
assert.match(read('app-ads.txt'), /pub-9480875669355585/);
const robots = read('robots.txt');
for (const bot of [
  '*',
  'OAI-SearchBot',
  'ChatGPT-User',
  'Claude-SearchBot',
  'PerplexityBot',
  'Googlebot',
  'Bingbot',
]) {
  assert.ok(robots.includes(`User-agent: ${bot}\nAllow: /`), bot);
}
assert.ok(robots.includes(`Sitemap: ${base}/sitemap.xml`));
const sitemap = read('sitemap.xml');
const locations = Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g), (m) => m[1]);
assert.equal(new Set(locations).size, locations.length);
for (const href of locations) {
  const u = new URL(href);
  assert.equal(u.origin, base);
  read(u.pathname);
}
const documents = [read('llms.txt'), read('llms-full.txt')];
const catalog = JSON.parse(read('products.json'));
const live = catalog.launchedProducts;
const approved = ['flippop-isles', 'qa-skill-forge', 'shanheji'];
assert.deepEqual(live.map((p) => p.slug).sort(), approved);
assert.ok(live.every((p) => p.releaseStatus === 'released' && p.links));
assert.deepEqual(Object.keys(catalog).sort(), [
  'agentEndpoints', 'developer', 'launchedProducts', 'schemaVersion', 'updatedAt',
]);

// Allow only the files needed by the published portfolio, including unlinked assets.
const pages = ['index.html', 'en/index.html', ...approved.flatMap((slug) => [
  `apps/${slug}.html`, `en/apps/${slug}.html`,
])];
const publicFiles = [
  'app-ads.txt', 'privacy.html', 'privacy-en.html', 'support.html', 'support-en.html',
  'favicon.svg', '.nojekyll', 'llms.txt', 'llms-full.txt', 'products.json', 'sitemap.xml', 'robots.txt',
  'media/qiuincode.png', 'media/shanheji-icon.png', 'media/flippop-icon.png',
  'media/shanheji-01-map.jpg', 'media/shanheji-02-library.jpg',
  'media/shanheji-03-literature.jpg', 'media/shanheji-04-history.jpg',
  ...['zh', 'en'].flatMap((lang) =>
    ['01-board', '02-map', '03-themes'].map((shot) => `media/flippop-${lang}-${shot}.jpg`)),
];
const bundles = Array.from(read('index.html').matchAll(/(?:src|href)="\/(assets\/index-[\w-]+\.(?:css|js))"/g), (m) => m[1]);
assert.equal(bundles.length, 2);
const expected = [...pages, ...publicFiles, ...bundles].sort();
const files = readdirSync(root, {recursive: true, withFileTypes: true})
  .filter((f) => !f.isDirectory() && !f.name.startsWith('._'))
  .map((f) => relative(root, resolve(f.parentPath ?? f.path, f.name)).split(sep).join('/'));
assert.deepEqual(files.sort(), expected, 'Build contains unexpected or missing files');
const indexed = [...pages.map((path) => path.replace(/index\.html$/, '')),
  'privacy.html', 'privacy-en.html', 'support.html', 'support-en.html',
  'llms.txt', 'llms-full.txt', 'products.json'];
assert.deepEqual(locations.sort(), indexed.map((path) => base + '/' + path).sort());
for (const doc of documents) {
  const links = Array.from(doc.matchAll(/\((https:\/\/qiuincode\.github\.io\/(?:en\/)?apps\/[^)]+)\)/g), (m) => m[1]);
  assert.deepEqual(links.sort(),live.flatMap(p=>[p.url, p.englishUrl]).sort());
}
const home = { zh: '/', en: '/en/' };
const checked = new Set();
function checkPage(path, lang, alternates) {
  const html = read(path);
  const url = base + path;
  assert.ok(locations.includes(url), url);
  assert.ok(html.includes(`<html lang="${lang === 'zh' ? 'zh-CN' : 'en'}"`), url);
  assert.ok(html.includes(`rel="canonical" href="${url}"`), url);
  assert.ok(html.includes(`hreflang="zh-CN" href="${base + alternates.zh}"`), url);
  assert.ok(html.includes(`hreflang="en" href="${base + alternates.en}"`), url);
  const preview = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
  assert.ok(preview && statSync(file(new URL(preview).pathname)).size > 0);
  assert.match(html, /<title>[^<]+<\/title>/);
  assert.match(html, /<meta name="description" content="[^"]+"/);
  assert.match(html, /<script [^>]*src="\/assets\/[^"]+\.js"/);
  assert.match(html, /<link [^>]*href="\/assets\/[^"]+\.css"/);
  assert.doesNotMatch(html, /PAGE_BODY|PAGE_HEAD|\/Users\/|\/Volumes\/|localhost|127\.0\.0\.1|\/src\/main/);
  for (const [, ref] of html.matchAll(/(?:src|href)="(\/[^"]+)"/g)) {
    const local = new URL(ref, base).pathname;
    assert.ok(statSync(file(local)).size > 0, local);
  }
  for (const doc of ['llms.txt', 'llms-full.txt', 'products.json'])
    assert.ok(html.includes(`href="/${doc}"`));
  const json = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
  const graph = JSON.parse(json)['@graph'];
  assert.ok(graph.some((g) => g['@type'] === 'Person' && g.name === 'QiuInCode'));
  assert.ok(graph.some((g) => g['@id'] === url + '#page'));
  checked.add(path);
  return { body: html.split('<body')[1], graph };
}
for (const lang of ['zh', 'en']) {
  const { body, graph } = checkPage(home[lang], lang, home);
  assert.match(body, /<h1/);
  assert.match(body, /id="lab"/);
  assert.equal((body.match(/<article class="project"/g) || []).length, live.length);
  const lists = graph.filter((g) => g['@type'] === 'ItemList');
  assert.deepEqual(
    lists.map((l) => l.itemListElement.length),
    [live.length],
  );
  for (const p of live) {
    const routes = { zh: `/apps/${p.slug}.html`, en: `/en/apps/${p.slug}.html` };
    const path = routes[lang];
    const href = base + path;
    assert.equal(lang === 'zh' ? p.url : p.englishUrl, href);
    assert.ok(body.includes(`href="${path}"`) && body.includes(p.name[lang]), href);
    assert.ok(
      documents.every((doc) => doc.includes(href) && doc.includes(p.name[lang])),
      href,
    );
    const list = lists[0];
    assert.ok(
      list.itemListElement.some((i) => i.item.url === href && i.item.name === p.name[lang]),
      href,
    );
    const page = checkPage(path, lang, routes);
    assert.ok(page.body.includes(`<h1>${p.name[lang]}</h1>`), href);
    assert.ok(page.body.includes(p.status[lang]), href);
    const item = page.graph.find((g) => g['@id'] === p.url + '#project');
    assert.equal(item.url, href);
    if (p.kind === 'app') {
      assert.match(p.links.appStoreUrl, /^https:\/\/apps\.apple\.com\/app\/id\d+$/);
      assert.ok(page.body.includes(p.links.appStoreUrl));
      assert.ok(page.body.includes(p.bundleIds[0]));
      assert.equal(item.offers.price, p.basePrice);
      assert.equal(item.isAccessibleForFree, Number(p.basePrice) === 0);
      const faq = page.graph.find((g) => g['@type'] === 'FAQPage');
      assert.equal(faq.mainEntity.length, p.faqs.length);
      for (const f of faq.mainEntity) assert.ok(page.body.includes(f.name), f.name);
    } else {
      assert.equal(p.kind, 'open-source');
      assert.equal(item.codeRepository, p.links.repository);
      assert.ok(page.body.includes(p.links.repository));

    }
  }
}
console.log(
  `Verified ${checked.size} static pages, ${locations.length} sitemap entries, ${live.length} approved projects, ${files.length} files, internal assets, JSON-LD, agent indexes, robots and compliance files.`,
);
