# QiuInCode.github.io

QiuInCode 个人网站与独立作品展示主站，采用 **Vite + TypeScript** 与极简 Apple 独立开发者视觉语言构建，支持 **中英双语切换**、**浅/深色外观** 与 **Titanium iPhone 实机截图展示**，同时完整兼容现有根域名合规路径与 `app-ads.txt`。

- **在线主站（GitHub Pages）**：https://qiuincode.github.io/
- **独立云主机镜像（HTTPS）**：https://fangqiu.duckdns.org/

---

## 核心栏目

- **作品展示（Works）**：展示当前已上线的两款原生作品——**《翻转消消乐 / Flippop Isles》** 与 **《山河纪 / Shanheji》**，内置 Titanium iPhone 实机样机、分屏切换标签、全屏截图灯箱，且切换中英语言时会自动联动切换实机截图。
- **孵化中（In the Lab）**：预告迭代中的三款实验方向（`晴屿 · 像素城记 3D`、`Cozy Crumbs`、`如果历史有如果`）。
- **AI 科普与随笔（Notes & AI）**：支持按「全部 / AI 科普 / 独立开发」筛选，内置内容提纲弹窗，便于后续挂载文章或视频合集。
- **关于我（About）**：工作室理念与创作原则。
- **应用支持与合规中心（Support & Legal Hub）**：聚合两款已上线应用的隐私政策、技术支持与根路径 `/app-ads.txt`。
- **联系与社媒（Contact & Socials）**：一键复制邮箱、GitHub 与预留的小红书 / YouTube / X / 抖音·视频号入口。

---

## 本地开发与校验

```bash
npm install
npm run dev        # 启动本地开发服务（默认 http://127.0.0.1:5173/）
npm run check      # 执行 tsc --noEmit + vite build + 根合规路径与媒体资产校验
npm run preview    # 本地预览 dist/ 生产构建（默认 http://127.0.0.1:4173/）
```

### 内容维护入口

所有页面文案、作品数据、商店链接、孵化项目、随笔与社媒账号集中在单一配置文件 [`src/data/site.ts`](./src/data/site.ts)：

- **补充 App Store / Google Play 正式直链**：在 `works` 对应项填入 `links.appStoreUrl` / `links.googlePlayUrl`，卡片主按钮将自动切换为官方样式的商店下载按钮。
- **启用社媒主页**：在 `socials` 对应项填入 `href` 并更新 `handle`，卡片会自动由「即将公布」切换为可点击外链。
- **发布新随笔或视频链接**：在 `notes` 数组新增条目并填写 `url`（未填 `url` 时展示内置提纲弹窗）。

---

## 根路径合规页与 GitHub Pages 部署

### 合规路径保护
`public/` 保留以下根路径文件，构建时会原样输出至 `dist/` 根目录，确保 App Store / Google Play 与 AdMob 核验零中断：

- `/app-ads.txt`（Google AdMob 发布商校验）
- `/privacy.html`、`/privacy-en.html`、`/support.html`、`/support-en.html`（《翻转消消乐 / Flippop Isles》最新双语隐私与支持页）
- `/.nojekyll`

> 《山河纪 / Shanheji》的隐私与支持页直接链接至独立项目页 `https://qiuincode.github.io/shanheji-privacy/`，避免在本仓库创建同名子目录引发 GitHub Pages 路由冲突。

### GitHub Actions 自动部署
仓库内置 [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml)。在 GitHub 仓库 **Settings → Pages → Source** 选择 **GitHub Actions** 后，每次推送 `main` 分支都会自动执行 `npm run build`、`npm run verify:legal` 并将 `dist/` 发布到 `https://qiuincode.github.io/`。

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
3. **双站同步与内容完善**：
   - 编辑 `src/data/site.ts` 补全《翻转消消乐》和《山河纪》的正式 App Store / Google Play 链接以及社媒账号后，推送 `main` 会自动更新 GitHub Pages（`https://qiuincode.github.io/`），同时按上方步骤覆盖 `/var/www/fangqiu` 即可同步云主机版本。
   - 若未来需要只更新一次即可双站生效，也可在 GitHub Actions 或云主机侧增加自动同步脚本。
