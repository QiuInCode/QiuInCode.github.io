# QiuInCode.github.io

[中文首页](https://qiuincode.github.io/) · [English](https://qiuincode.github.io/en/) · [开发中](https://qiuincode.github.io/?works=development#works) · [应用支持](https://qiuincode.github.io/#support)

这是 QiuInCode 的个人作品集。站点用 Vite 和 TypeScript 构建，首页的像素小岛和作品封面使用手写 SVG 与应用图标。页面支持深浅色切换、按发布状态筛选、手记分类、截图缩放与键盘浏览。

## 作品与内容

| 已发布 | 公开入口 |
| --- | --- |
| [翻转消消乐 · Flippop Isles](https://qiuincode.github.io/apps/flippop-isles.html) | [App Store](https://apps.apple.com/app/id6831534972) |
| [山河纪 · Shanheji](https://qiuincode.github.io/apps/shanheji.html) | [App Store](https://apps.apple.com/app/id6831505724) |
| [QA Skill Forge](https://qiuincode.github.io/apps/qa-skill-forge.html) | [GitHub 开源预览](https://github.com/QiuInCode/qa-skill-forge) |

开发中的项目包括晴屿 · 像素城记 3D、暖暖小街、如果历史有如果、住口、链脉和 Omni Media Workbench。站点只展示项目介绍，不提供未发布版本的安装地址。商店价格和可用性因地区而异。

产品介绍、版本、平台、公开链接、常见问题和手记维护在 [src/data/site.ts](./src/data/site.ts)。更新项目时核对商店或公开仓库，调整类型和版本，更新 `lastUpdated`，并同步修改 [校验清单](./scripts/verify-legal.mjs) 中预期的分类。维护页面布局和像素插画请从 [src/components](./src/components/) 开始。

## 搜索和 AI 访问

构建时从同一份内容生成中文和英文首页、每个项目的双语独立页面，以及下列索引。所有页面正文与导航均可直接读取，无需执行 JavaScript。

- [llms.txt](https://qiuincode.github.io/llms.txt) 提供中英双语项目摘要、状态和链接。
- [llms-full.txt](https://qiuincode.github.io/llms-full.txt) 补充功能说明、适用范围、使用限制与问答。
- [products.json](https://qiuincode.github.io/products.json) 按 `launchedProducts` 和 `incubatingProjects` 区分发布状态，`kind` 区分应用、开源工具和开发项目。
- [robots.txt](https://qiuincode.github.io/robots.txt) 允许公开抓取并指向 [sitemap.xml](https://qiuincode.github.io/sitemap.xml)。
- [生成器](./src/seo/agentSeo.ts) 为各语言输出 canonical、hreflang、Open Graph 和 Schema.org JSON-LD，应用问答与可见正文共用数据。

## 本地开发与校验

```sh
npm ci
npm run dev
npm run check
npm run preview
```

`npm run check` 执行类型检查、生产构建和静态校验。校验覆盖项目分类、页面正文、语言互链、结构化数据、索引和合规文件。默认输出到 `dist/`。可用 `SITE_OUT_DIR` 为本地构建、预览和校验指定同一个专用输出目录。要清空专用目录后重建，可在确认没有其他使用者后执行 `npm run build -- --emptyOutDir`。

## 发布与合规

推送到 `main` 后，[GitHub Actions](./.github/workflows/deploy.yml) 构建并校验 `dist/`，成功后发布至 [GitHub Pages 主站](https://qiuincode.github.io/)。独立云主机镜像采用单独的发布流程。

`public/` 下的 `app-ads.txt`、`privacy.html`、`privacy-en.html`、`support.html`、`support-en.html` 与 `.nojekyll` 必须原样输出。《山河纪》的支持与隐私说明由[独立站点](https://qiuincode.github.io/shanheji-privacy/) 提供，注意避免同名目录冲突。

---


## 云服务器独立部署架构与运维说明（脱敏参考）

> **安全约定**：本仓库为公开仓库，本文仅记录通用的隔离部署架构、Nginx/Certbot 配置模板与运维流程，不包含具体云项目 ID、实例 IP、防火墙实名或服务器上其他非网站任务的细节；包含本机真实参数的私有备忘请保存在已加入 `.gitignore` 的本地 `DEPLOY.local.md`。

### 1. 与服务器既有服务零冲突的隔离原则
当同一台 Linux 云主机（Debian 12）已运行其他占用 **IPv6 `:443`** 的常驻服务时，本网站严格遵循 **IPv4-Only 地址族隔离**：

- **Web 引擎**：使用轻量级 `nginx-light`，站点静态文件放置在 `/var/www/fangqiu`，并移除 Debian 默认的 `/etc/nginx/sites-enabled/default`（防止默认配置监听 `[::]:80`）。
- **监听隔离**：Nginx 仅显式监听 `0.0.0.0:80` 与 `0.0.0.0:443 ssl`，**严禁出现任何 `[::]` 监听指令**，与 IPv6 `:443` 服务彻底互不干扰。
- **VPC 防火墙隔离（只新增、不改原有规则）**：
  - 管理通道：仅放行 Google IAP 代理网段 `35.235.240.0/20` 访问 `tcp:22`，不向公网暴露 SSH 端口；
  - 网站访问：仅新增 IPv4（`0.0.0.0/0`）的 `tcp:80,tcp:443` 入站放行规则，不触碰原有 IPv6 规则。
- **系统防火墙与启动脚本**：不改动宿主机既有 `nftables` 规则与实例 `startup-script`。

### 2. Nginx（严格 IPv4）参考配置
`/etc/nginx/sites-available/fangqiu`（软链至 `/etc/nginx/sites-enabled/fangqiu`）：

```nginx
# 域名 HTTP：保留 ACME 校验路径，其余 301 跳转 HTTPS
server {
    listen 0.0.0.0:80;
    server_name fangqiu.duckdns.org;

    location ^~ /.well-known/acme-challenge/ {
        root /var/www/fangqiu;
        default_type "text/plain";
        try_files $uri =404;
    }

    location / {
        return 301 https://fangqiu.duckdns.org$request_uri;
    }
}

# IPv4 直连 HTTP 兜底
server {
    listen 0.0.0.0:80 default_server;
    server_name _;
    root /var/www/fangqiu;
    index index.html;

    gzip on;
    gzip_types text/plain text/css application/javascript application/json image/svg+xml;
    gzip_min_length 512;

    location /assets/ { expires 30d; add_header Cache-Control "public, immutable"; }
    location /media/ { expires 7d; add_header Cache-Control "public"; }
    location / { try_files $uri $uri/ =404; }
}

# 域名 HTTPS（仅 IPv4 443，不监听 [::]:443）
server {
    listen 0.0.0.0:443 ssl http2 default_server;
    server_name fangqiu.duckdns.org;

    ssl_certificate /etc/letsencrypt/live/fangqiu.duckdns.org/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/fangqiu.duckdns.org/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_prefer_server_ciphers off;

    root /var/www/fangqiu;
    index index.html;

    gzip on;
    gzip_types text/plain text/css application/javascript application/json image/svg+xml;
    gzip_min_length 512;

    location /assets/ { expires 30d; add_header Cache-Control "public, immutable"; }
    location /media/ { expires 7d; add_header Cache-Control "public"; }
    location / { try_files $uri $uri/ =404; }
}
```

### 3. HTTPS 证书签发与自动续期
- 证书通过 `certbot certonly --webroot -w /var/www/fangqiu -d fangqiu.duckdns.org` 签发（不启用 `--nginx` 自动改写，避免意外写入 `[::]:443`）。
- 续期由 Debian `certbot.timer` 自动调度，建议保留 deploy hook 自动重载 Nginx：
  ```sh
  # /etc/letsencrypt/renewal-hooks/deploy/reload-nginx.sh (chmod +x)
  #!/bin/sh
  nginx -t && systemctl reload nginx
  ```
- 可随时用 `sudo certbot renew --dry-run` 测试续期链路是否畅通。

### 4. 日常更新上线流程
1. 修改文案或素材（如 `src/data/site.ts`）后，在本地执行构建与合规检查：
   ```bash
   npm run check
   COPYFILE_DISABLE=1 tar -czf /tmp/qiuincode-site.tar.gz -C dist .
   ```
2. 通过 IAP 通道上传压缩包并原子替换 `/var/www/fangqiu`（将 `<...>` 替换为 `DEPLOY.local.md` 中的真实参数）：
   ```bash
   gcloud compute scp /tmp/qiuincode-site.tar.gz <VM_NAME>:/tmp/qiuincode-site.tar.gz \
     --project=<GCP_PROJECT_ID> --zone=<ZONE> --tunnel-through-iap
   gcloud compute ssh <VM_NAME> --project=<GCP_PROJECT_ID> --zone=<ZONE> --tunnel-through-iap --command='
     sudo find /var/www/fangqiu -mindepth 1 -maxdepth 1 ! -name ".well-known" -exec rm -rf {} + &&
     sudo tar -xzf /tmp/qiuincode-site.tar.gz -C /var/www/fangqiu &&
     rm -f /tmp/qiuincode-site.tar.gz &&
     sudo nginx -t && sudo systemctl reload nginx
   '
   ```
3. 上线后核验 `curl -sI https://fangqiu.duckdns.org/` 返回 `200 OK`，并确认 `sudo ss -tulpn` 中原有服务的监听与 PID 未受影响。

---

## 后续运维建议

1. **关注外部 IPv4 稳定性（临时 IP 提醒）**：若云主机外部 IPv4 仍为临时 IP，实例持续运行时不会变化；但若日后关机或重启，建议在云控制台将外部 IPv4 升级为**静态 IP**，或在重启后前往 DuckDNS 更新 `fangqiu.duckdns.org` 的 A 记录（如未来改用独立顶级域名，如 `.dev` / `.com`，配合 Cloudflare 代理可进一步隐藏源站 IP 并提供全球 CDN 加速）。
2. **证书自动续期抽检**：Certbot 证书每 90 天有效期、到期前 30 天自动续期；可在上线后择机运行一次 `sudo certbot renew --dry-run` 确认 deploy hook 正常重载 Nginx。
3. **双站同步**。GitHub Pages 部署完成后，若要同步独立镜像，按上述独立部署流程核对同一版本。
