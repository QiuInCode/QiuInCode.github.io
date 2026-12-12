import { defineConfig, loadEnv, type Plugin } from 'vite';
import { pages, renderHtml, resources } from './src/seo/agentSeo';

const portfolio: Plugin = {
  name: 'portfolio-static-pages',
  configureServer(server) {
    server.middlewares.use((req: { originalUrl?: string; url?: string }, res, next) => {
      const path = (req.originalUrl || req.url || '').split('?')[0];
      if (Object.hasOwn(resources, path)) {
        const mime = path.endsWith('.json')
          ? 'application/json'
          : path.endsWith('.xml')
            ? 'application/xml'
            : 'text/plain';
        res.setHeader('Content-Type', mime + '; charset=utf-8');
        res.end(resources[path]);
        return;
      }
      if (pages.has(path) || path === '/en' || path === '/en/index.html') req.url = '/index.html';
      next();
    });
  },
  transformIndexHtml(html, ctx) {
    if (!ctx.server) return html;
    const path = (ctx.originalUrl ?? ctx.path).split('?')[0].replace(/index\.html$/, '');
    return renderHtml(html, pages.get(path === '/en' ? '/en/' : path) ?? pages.get('/')!);
  },
  generateBundle: {
    order: 'post',
    handler(_options, bundle) {
      const index = bundle['index.html'];
      if (!index || index.type !== 'asset') this.error('Missing index.html');
      const template = String(index.source);
      for (const [path, page] of pages) {
        const source = renderHtml(template, page);
        if (path === '/') index.source = source;
        else
          this.emitFile({
            type: 'asset',
            fileName: path.slice(1) + (path.endsWith('/') ? 'index.html' : ''),
            source,
          });
      }
      for (const [path, source] of Object.entries(resources)) {
        this.emitFile({ type: 'asset', fileName: path.slice(1), source });
      }
    },
  },
};

export default defineConfig({
  plugins: [portfolio],
  build: { outDir: loadEnv('production', '.', 'SITE_OUT_DIR').SITE_OUT_DIR || 'dist' },
  server: { host: '127.0.0.1', port: 5173 },
});
