import type { NoteItem, Project, StudioProject, WorkProject } from '../types';

export const siteConfig = {
  brand: 'QiuInCode',
  siteTitle: {
    zh: 'QiuInCode · 独立开发者的游戏、应用与开源工具',
    en: 'QiuInCode · Indie Games, Apps & Open Source',
  },
  siteDescription: {
    zh: '独立开发者 QiuInCode 的作品集。玩立体重力解谜《翻转消消乐》，用《山河纪》离线读历史地图与诗词，或用开源工具 QA Skill Forge 为代码仓库生成测试技能。这里也记录正在开发的新项目。',
    en: 'Explore QiuInCode’s indie projects, including Flippop Isles, a 3D gravity puzzle, Shanheji, an offline atlas of Chinese history and poetry, and QA Skill Forge, an open-source testing tool for coding agents.',
  },
  primaryEmail: 'fangqiuuu123@gmail.com',
  githubUrl: 'https://github.com/QiuInCode',
  siteUrl: 'https://qiuincode.github.io',
  lastUpdated: '2026-12-12',
};

export const works: WorkProject[] = [
  {
    id: 'flippop',
    slug: 'flippop-isles',
    kind: 'app',
    name: { zh: '翻转消消乐', en: 'Flippop Isles' },
    category: { zh: '3D 立体消除解谜', en: '3D Gravity Puzzle' },
    status: { zh: '已发布 · 部分地区可用', en: 'Released in select regions' },
    version: 'v1.0.2',
    platforms: ['iPhone', 'iPad'],
    icon: '/media/flippop-icon.png',
    tagline: {
      zh: '转动方块山，翻转重力，让同色方块落在一起。',
      en: 'Spin a mountain of blocks and flip gravity to bring matching colors together.',
    },
    summary: {
      zh: '一座可以自由转动观察的立体方块小山。点选三块及以上同色相连方块消除，再翻滚整座小山改变重力方向，让散落的彩块落到一起。没有倒计时，撤回始终免费，离线随时畅玩。',
      en: 'Every puzzle is a tactile 3D mountain floating above the clouds. Drag freely to inspect all sides, tap matching groups of three or more, and roll the mountain to shift gravity. No timer, free undo, built offline-first.',
    },
    highlights: [
      {
        zh: '400 道手工打磨关卡 × 40 座主题浮岛，逐步解锁木箱、冰层、万能块、嵌套核与多面块',
        en: '400 handcrafted puzzles across 40 floating islands with crates, ice, wildcards, nested cores, and multi-face blocks',
      },
      {
        zh: '观察与旋转不扣步数，无倒计时压迫，支持长按预览消除结果与免费无限撤回',
        en: 'Zero timer pressure, free rotation to inspect every face, tap-and-hold preview, and always-free undo',
      },
      {
        zh: '内置每日轮换谜题与 4 套免费主题（含深色星际磁场），无横幅无插屏广告',
        en: 'Daily rotating puzzle, 4 free themes including Cosmos dark mode, and zero banner or interstitial ads',
      },
    ],
    stats: [
      { value: { zh: '400', en: '400' }, label: { zh: '手工关卡', en: 'Handcrafted Levels' } },
      { value: { zh: '40', en: '40' }, label: { zh: '主题浮岛', en: 'Floating Islands' } },
      { value: { zh: '4 套', en: '4' }, label: { zh: '免费主题', en: 'Free Themes' } },
      { value: { zh: '100%', en: '100%' }, label: { zh: '离线可玩', en: 'Offline Play' } },
    ],
    screenshots: [
      {
        id: 'board',
        label: { zh: '3D 棋盘', en: '3D Board' },
        caption: {
          zh: '清新浮岛棋盘：自由拖动环视，轻点消除，四向弯箭头翻滚改变重力。',
          en: 'Floating island board: drag to look around, tap to clear, and roll along four gravity axes.',
        },
        src: {
          zh: '/media/flippop-zh-01-board.jpg',
          en: '/media/flippop-en-01-board.jpg',
        },
      },
      {
        id: 'map',
        label: { zh: '小岛旅程', en: 'Islands' },
        caption: {
          zh: '40 座云端浮岛串联成旅程路线，清楚标示机关玩法，随时进入每日挑战。',
          en: 'Journey across 40 floating islands with clear mechanic badges and quick access to the Daily Puzzle.',
        },
        src: {
          zh: '/media/flippop-zh-02-map.jpg',
          en: '/media/flippop-en-02-map.jpg',
        },
      },
      {
        id: 'themes',
        label: { zh: '免费主题', en: 'Themes' },
        caption: {
          zh: '悬浮山谷、软糖工坊、山海手帐与星际磁场（深色），四套主题全部免费切换。',
          en: 'Four free visual themes—including Cosmos dark mode—paired with color-safe geometric symbols.',
        },
        src: {
          zh: '/media/flippop-zh-03-themes.jpg',
          en: '/media/flippop-en-03-themes.jpg',
        },
      },
    ],
    agentMeta: {
      schemaType: 'VideoGame',
      applicationCategory: 'GameApplication',
      genre: ['Puzzle', '3D Logic Puzzle', 'Casual', 'Single-player'],
      operatingSystems: ['iOS', 'iPadOS'],
      bundleIds: ['com.qiuincode.colorquarry'],
      languages: ['en', 'zh-Hans'],
      offlineCapable: true,
      accountRequired: false,
      hasBannerOrInterstitialAds: false,
      priceCurrency: 'USD',
      basePrice: '0',
      monetization: {
        zh: '免费下载，全部 400 道主线关卡、每日谜题与 4 套主题均免费且不看广告也可拿满三星。全游戏零横幅、零强制插屏广告；仅提供自愿激励视频领取额外提示/道具，或可选一次性非消耗型买断（价格以当地商店显示为准），不卖体力、步数或订阅。',
        en: 'Free to download with all 400 main puzzles, daily puzzles, and 4 visual themes playable for free—every 3-star rating is achievable without watching ads. Zero banner or forced interstitial ads. Optional rewarded videos grant extra hints/tools, or players can unlock Ad-free Forever, two block skins, or the Collector Pack at local store prices as one-time non-consumable purchases. No stamina, paid moves, or subscriptions.',
      },
      privacySummary: {
        zh: '纯离线单机运行，无需注册登录，存档保存在设备本地；不请求 ATT/IDFA 跨应用跟踪，激励视频仅在成年设置与合规同意下请求非个性化广告。',
        en: 'Runs offline without sign-in; progress stays locally on-device. Does not request ATT/IDFA cross-app tracking; optional rewarded ads use non-personalized requests gated by age and consent.',
      },
      bestFor: [
        {
          zh: '寻找可在飞机、地铁等无网络环境下安静游玩的 iPhone / iPad 离线单机益智解谜玩家',
          en: 'Players looking for an offline iPhone or iPad puzzle game for flights, commutes, and no-signal travel',
        },
        {
          zh: '讨厌倒计时压迫、体力限制与强制弹窗插屏广告，偏爱慢节奏空间思考的解谜爱好者',
          en: 'Puzzle fans who dislike countdown timers, energy bars, and forced interstitial ads, preferring calm spatial logic',
        },
        {
          zh: '需要色觉友好设计（每种颜色均配有高辨识度几何符号）与随时免费撤回容错的玩家',
          en: 'Players who appreciate colorblind-safe geometric block symbols, tap-and-hold move previews, and unlimited free undo',
        },
      ],
      notFor: [
        {
          zh: '非快节奏限时反应类传统二维三消，无连击爽感轰炸或多人联机排行榜竞技',
          en: 'Not a fast-paced timed 2D match-3 arcade game, and has no competitive PvP multiplayer',
        },
        {
          zh: '非随机无限刷分盘：400 道主线均为经求解器认证可解的固定手工关卡，侧重空间推理与重力规划',
          en: 'Not an endless random-board score chaser: all 400 campaign levels are fixed, solver-verified spatial puzzles',
        },
      ],
      keywords: {
        zh: [
          '翻转消消乐',
          'Flippop Isles',
          '3D消除',
          '立体解谜',
          '重力解谜',
          '离线单机游戏',
          '无插屏广告手游',
          'iOS益智游戏',
          '空间推理',
        ],
        en: [
          'Flippop Isles',
          '3D puzzle game iOS',
          'offline puzzle game iPhone',
          'gravity block puzzle',
          'no timer puzzle game',
          'ad-free option puzzle',
          'colorblind friendly puzzle',
        ],
      },
      faqs: [
        {
          question: {
            zh: '《翻转消消乐（Flippop Isles）》没网能玩吗？需要注册账号吗？',
            en: 'Can I play Flippop Isles completely offline without creating an account?',
          },
          answer: {
            zh: '可以。全部 400 道主线关卡与 30 道离线轮换每日谜题均内置在安装包中，无需登录账号、无需联网即可完整游玩，进度保存在本机。',
            en: 'Yes. All 400 handcrafted campaign levels and the rotating 30-board Daily Puzzle run 100% offline with no account or sign-in required. Progress is saved locally on your device.',
          },
        },
        {
          question: {
            zh: '游戏里有倒计时、体力限制或突然弹出的插屏广告吗？',
            en: 'Are there countdown timers, energy limits, or forced interstitial ads?',
          },
          answer: {
            zh: '均没有。局内没有倒计时，转动视角观察不扣任何步数，撤回始终免费，也没有体力条、横幅或强制插屏广告。',
            en: 'None of those. There is no timer, no stamina/energy system, and zero banner or forced interstitial ads. Rotating the 3D mountain to inspect costs nothing, and undo is always free.',
          },
        },
        {
          question: {
            zh: '《翻转消消乐》和普通三消有什么核心区别？',
            en: 'How is Flippop Isles different from a traditional match-3 game?',
          },
          answer: {
            zh: '棋盘是一座可 360° 环视的立体方块小山。消除三块及以上同色面相连的方块后，你可以向四个方向翻滚整座小山改变重力朝向，让原本分散的彩块重新聚拢，消除步数与翻滚次数分开计数。',
            en: 'Instead of swapping tiles on a flat 2D grid, you inspect a 3D stack of blocks, tap exposed face-connected groups of 3+, and roll the entire mountain in four directions to shift gravity so remaining blocks fall into new formations.',
          },
        },
        {
          question: {
            zh: '色弱或色盲玩家容易分辨方块颜色吗？',
            en: 'Is Flippop Isles accessible to colorblind players?',
          },
          answer: {
            zh: '友好。每一类颜色方块表面都印有独立的几何图形符号，并支持长按预览即将消除与受影响的木箱、冰层和内核，不单纯依赖颜色区分。',
            en: 'Yes. Every block color carries a distinct geometric symbol on its faces, and holding any group previews the exact clear and nearby crate/ice effects before you commit.',
          },
        },
      ],
    },
    links: {
      appStoreUrl: 'https://apps.apple.com/app/id6831534972',
      privacy: { zh: '/privacy.html', en: '/privacy-en.html' },
      support: { zh: '/support.html', en: '/support-en.html' },
    },
  },
  {
    id: 'shanheji',
    slug: 'shanheji',
    kind: 'app',
    name: { zh: '山河纪', en: 'Shanheji' },
    category: { zh: '离线历史地图与文学阅读', en: 'Historical Atlas & Literature' },
    status: { zh: '已发布 · 部分地区可用', en: 'Released in select regions' },
    version: 'v1.1.0',
    platforms: ['iPhone', 'iPad'],
    icon: '/media/shanheji-icon.png',
    tagline: {
      zh: '拖动时间轴，读一座城的千年历史与诗词。',
      en: 'Travel through the history of a city and read the poetry of each era.',
    },
    summary: {
      zh: '一款支持简繁中文的历史地图与古典文学阅读应用，基础内容可离线使用。拖动时间轴跨越千年，在地图上定位关键历史事件、政权演进与战役脉络，并随时切入同时代的诗词原文与作品导读。',
      en: 'An offline atlas and literature reader in Simplified and Traditional Chinese covering history through September 30, 1949. Scrub through centuries, locate historical events on the map, and read classical poetry anchored to the same era.',
    },
    highlights: [
      {
        zh: '历史地图与时间轴联动，清晰呈现政权主干、事件分布与战争脉络（涵盖至 1949-09-30）',
        en: 'Interactive historical map paired with timeline scrubbing across regimes, events, and campaigns (up to Sep 30, 1949)',
      },
      {
        zh: '内置离线古典书库，收录唐诗、宋词、诗经、楚辞等经典篇目，支持按年代、作者与诗句检索',
        en: 'Offline classical library spanning Tang & Song poetry and classics, with fast local search by era, author, or verse',
      },
      {
        zh: '原生 SwiftUI 与 Android 构建，无需注册账号，零广告、零追踪，阅读收藏安全留在本地',
        en: 'Native SwiftUI and Android builds with no sign-in, zero ads, and zero tracking—your bookmarks stay strictly on-device',
      },
    ],
    stats: [
      { value: { zh: '—1949', en: '–1949' }, label: { zh: '历史跨度', en: 'Historical Span' } },
      { value: { zh: '三端', en: 'Native' }, label: { zh: 'iPhone/iPad/Android', en: 'iOS & Android' } },
      { value: { zh: '离线', en: 'Offline' }, label: { zh: '全本检索', en: 'Local Search' } },
      { value: { zh: '零广告', en: 'Zero Ads' }, label: { zh: '纯净阅读', en: 'No Tracking' } },
    ],
    screenshots: [
      {
        id: 'map',
        label: { zh: '历史地图', en: 'Atlas' },
        caption: {
          zh: '滑动年份轴定位公元 1076 年等历史截面，在地图上一览同期政权与关键事件。',
          en: 'Scrub the timeline to explore historical snapshots on the map—regimes, clusters, and era boundaries at a glance.',
        },
        src: '/media/shanheji-01-map.jpg',
      },
      {
        id: 'library',
        label: { zh: '古典书库', en: 'Library' },
        caption: {
          zh: '从作品读懂时代：支持唐诗、宋诗、宋词、诗经、楚辞分类浏览，并与当前地图年份一键联动。',
          en: 'Browse classical literature by genre and jump straight into works written during the year pinned on your map.',
        },
        src: '/media/shanheji-02-library.jpg',
      },
      {
        id: 'literature',
        label: { zh: '诗词阅读', en: 'Reading' },
        caption: {
          zh: '纸感排版与清晰出处标注，静心品读《水调歌头》等名篇原文与写作系年。',
          en: 'Calm paper-inspired typography with clear provenance notes, composition year, and uncluttered reading flow.',
        },
        src: '/media/shanheji-03-literature.jpg',
      },
      {
        id: 'history',
        label: { zh: '史实脉络', en: 'History' },
        caption: {
          zh: '结构化呈现事件概要、背景、经过与影响，并说明地图定位参照与史料边界。',
          en: 'Structured historical dossiers breaking down context, sequence, impact, and geographic reference notes.',
        },
        src: '/media/shanheji-04-history.jpg',
      },
    ],
    agentMeta: {
      schemaType: 'MobileApplication',
      applicationCategory: 'ReferenceApplication',
      operatingSystems: ['iOS', 'iPadOS', 'Android'],
      bundleIds: ['com.youzi.shanheji.ios', 'com.youzi.history'],
      languages: ['zh-Hans', 'zh-Hant'],
      offlineCapable: true,
      accountRequired: false,
      hasBannerOrInterstitialAds: false,
      priceCurrency: 'USD',
      basePrice: '1.99',
      monetization: {
        zh: '美区 App Store 售价 1.99 美元，其他地区以商店显示为准。纯净阅读工具，当前版本无任何广告、无内购诱导、无第三方行为统计 SDK。',
        en: 'US App Store price is $1.99. Availability and pricing vary by region. A reference and reading app with zero advertising, zero dark-pattern prompts, and no third-party behavioral analytics SDKs.',
      },
      privacySummary: {
        zh: '无需注册登录，不收集或上传检索词、收藏与阅读进度，不读取设备实时 GPS 定位、相机、麦克风或通讯录权限；数据全部保存在本机。',
        en: 'No account required. Does not collect or upload search queries, bookmarks, or reading progress, and never requests device GPS location, camera, microphone, or contacts.',
      },
      bestFor: [
        {
          zh: '希望把「历史事件地图 + 朝代时间轴 + 同期古诗词文学」串联起来对照阅读的历史与人文爱好者',
          en: 'History and classical literature readers who want an integrated historical atlas, year-by-year timeline, and era-linked Chinese poetry corpus',
        },
        {
          zh: '需要随时离线检索唐诗、宋诗、宋词、诗经、楚辞及 1949-09-30 以前历史脉络的学生、教师与研究者',
          en: 'Students, educators, and travelers needing fast offline full-text search across Tang/Song poetry, classics, and pre-Oct-1949 historical events',
        },
        {
          zh: '看重出处透明、版权边界清晰且零广告、零追踪、免登录的原生阅读工具用户',
          en: 'Readers seeking a calm, native SwiftUI / Android reference app with transparent source attribution, zero ads, and strict on-device privacy',
        },
      ],
      notFor: [
        {
          zh: '历史收录范围截止于 1949 年 9 月 30 日（含，且无公元 0 年），不涵盖 1949 年 10 月及以后的现代当代事件',
          en: 'Historical coverage ends at September 30, 1949 (with astronomical-free historical dating: no Year 0); it does not cover events after Sep 30, 1949',
        },
        {
          zh: '非现代出行 GPS 导航地图，也不包含社交社区、打卡排行榜或账号云同步服务',
          en: 'Not a modern turn-by-turn GPS navigation app, and intentionally omits social feeds or cloud-account lock-in',
        },
      ],
      keywords: {
        zh: [
          '山河纪',
          'Shanheji',
          '历史地图App',
          '中国历史时间轴',
          '离线古诗词App',
          '唐诗宋词离线检索',
          '无广告诗词阅读',
          '文史对照工具',
        ],
        en: [
          'Shanheji',
          'Chinese historical atlas app',
          'offline Chinese history timeline',
          'classical Chinese poetry reader',
          'Tang Song poetry offline app',
          'privacy-first history app',
        ],
      },
      faqs: [
        {
          question: {
            zh: '《山河纪》涵盖哪些历史时期和文学内容？',
            en: 'What historical timeframe and literary works does Shanheji cover?',
          },
          answer: {
            zh: '历史时间轴与地图事件涵盖至 1949 年 9 月 30 日（含，遵循史学纪年无公元 0 年），呈现政权主干、历史事件与战争脉络；书库内置唐诗、宋诗、宋词、诗经、楚辞及公版经典作品导读，支持地图所停年份与同期文学作品一键联动。',
            en: 'Shanheji covers historical events, regimes, and campaigns through September 30, 1949 (with no Year 0), paired with an offline classical library of Tang poetry, Song poetry, Song ci, Shijing, Chuci, and public-domain literary guides linked to the timeline.',
          },
        },
        {
          question: {
            zh: '《山河纪》不联网可以使用吗？支持哪些设备？',
            en: 'Does Shanheji work offline, and which devices are supported?',
          },
          answer: {
            zh: 'App Store 版支持 iPhone 和 iPad。另有 Android 构建，本站暂未提供公开下载。基础历史资料与原诗库均随应用安装资源离线交付，安装展开后无需联网即可浏览地图、时间轴并全文检索诗词（繁体显示资源支持按需可选下载）。',
            en: 'The App Store version supports iPhone and iPad. There is also an Android build with no public download listed here. Core historical data and the classical poetry corpus ship with the app for full offline browsing and on-device search (with optional on-demand Traditional Chinese display packs).',
          },
        },
        {
          question: {
            zh: '应用会收集我的阅读记录或获取手机实时定位吗？',
            en: 'Does Shanheji track my reading history or access my live GPS location?',
          },
          answer: {
            zh: '不会。应用无需注册登录，没有广告和行为分析服务；地图坐标全部来自历史资料，绝不读取设备实时位置，收藏、检索与阅读进度仅保存在你自己的设备本地。',
            en: 'No. No account is required, and there are zero ads or analytics trackers. Map pins come strictly from historical records—the app never requests live GPS location, and all bookmarks and searches stay locally on your device.',
          },
        },
        {
          question: {
            zh: '《山河纪》中的史料和诗文出处如何核查？',
            en: 'How does Shanheji handle historical accuracy and copyright attribution?',
          },
          answer: {
            zh: '每条历史事件结构化梳理概要、背景、经过、影响与地理定位参照说明；文学篇目明确区分公版全文、节选与作品导读，并标注固定底本来源，方便读者溯源与勘误反馈。',
            en: 'Historical entries present structured summaries, context, course, impact, and geographic reference notes, while literary entries clearly distinguish public-domain texts, short excerpts, and reading guides with verifiable source citations.',
          },
        },
      ],
    },
    links: {
      appStoreUrl: 'https://apps.apple.com/app/id6831505724',
      privacy: {
        zh: 'https://qiuincode.github.io/shanheji-privacy/',
        en: 'https://qiuincode.github.io/shanheji-privacy/#en',
      },
      support: {
        zh: 'https://qiuincode.github.io/shanheji-privacy/support.html',
        en: 'https://qiuincode.github.io/shanheji-privacy/support.html#en',
      },
    },
  },
];

const developing = { zh: '开发中', en: 'In development' };
const studioProjects: StudioProject[] = [
  {
    id: 'qa-skill-forge',
    slug: 'qa-skill-forge',
    kind: 'open-source',
    name: { zh: 'QA Skill Forge', en: 'QA Skill Forge' },
    category: { zh: '开发工具', en: 'Developer tool' },
    status: { zh: '开源预览版', en: 'Open-source preview' },
    repo: 'https://github.com/QiuInCode/qa-skill-forge',
    version: 'v0.1.0',
    platforms: ['Python', 'CLI'],
    tagline: {
      zh: '为代码仓库生成专属测试技能，让 AI 知道改完代码该测什么。',
      en: 'Give coding agents a testing guide tailored to your repository.',
    },
    summary: {
      zh: '把项目里的测试命令、业务规则和验证步骤整理成 AI 编程助手能读懂的技能文件。下一次改动时，可以从上次记录的规则继续检查。',
      en: 'Turn test commands, business rules and verification steps into reusable skill files for coding agents. Future changes can build on what the team has already learned.',
    },
    highlights: [
      {
        zh: '从仓库本身梳理项目结构和现有的测试入口。',
        en: 'Identify existing test entry points and the structure of the repository.',
      },
      {
        zh: '记录业务规则和回归检查步骤，保留可供人工复查的文件。',
        en: 'Keep rules and regression checks in files that a human can review.',
      },
      {
        zh: '项目变化后，重新核对受影响的测试说明。',
        en: 'Revisit affected testing instructions when the project changes.',
      },
    ],
  },
  {
    id: 'pixel-city',
    slug: 'pixel-city-chronicles',
    kind: 'development',
    name: { zh: '晴屿 · 像素城记 3D', en: 'Pixel City Chronicles 3D' },
    category: { zh: '城市建造', en: 'City builder' },
    status: developing,
    platforms: ['iPhone', 'iPad'],
    icon: '/media/pixel-city.webp',
    tagline: {
      zh: '铺路、通水电，用桥梁和轮渡把七座小岛连成一座城。',
      en: 'Build roads and utilities, then connect seven islands with bridges and ferries.',
    },
    summary: {
      zh: '从海边的一小片空地开工。转动微缩岛屿，选好第一条街道的位置，慢慢为新搬来的居民安排住房、工作和出行。',
      en: 'Start on a small plot beside the sea. Turn the miniature island, place your first street and plan homes, jobs and transport for the people who move in.',
    },
    highlights: [
      {
        zh: '旋转和缩放 3D 岛屿，在街区和全城视角之间切换。',
        en: 'Rotate and zoom from a neighborhood to the whole 3D island.',
      },
      {
        zh: '把居民来信当作线索，找出城市里缺水、缺电或出行不便的地方。',
        en: 'Use letters from residents to spot gaps in utilities and transport.',
      },
    ],
  },
  {
    id: 'cozy-crumbs',
    slug: 'cozy-crumbs',
    kind: 'development',
    name: { zh: '暖暖小街', en: 'Cozy Crumbs' },
    category: { zh: '合并经营', en: 'Merge game' },
    status: developing,
    platforms: ['Mobile'],
    icon: '/media/cozy-crumbs.webp',
    tagline: {
      zh: '合并食材，烤出邻居点的甜点，一间店一间店地修复海边小镇。',
      en: 'Merge ingredients, bake for neighbors and restore a seaside town one shop at a time.',
    },
    summary: {
      zh: '在海边接手一家小小的烘焙店。读一读今天的订单，在棋盘上凑齐食材，等第一炉面包出炉，就有机会认识新邻居。',
      en: 'Take over a little seaside bakery. Read today’s orders, piece together ingredients on the board and meet the neighbors as the first batch comes out of the oven.',
    },
    highlights: [
      {
        zh: '从简单的食材开始，一步步合成更复杂的甜点。',
        en: 'Combine simple ingredients into increasingly elaborate treats.',
      },
      {
        zh: '完成常客的订单，把收益带回小街，修复沿街的店铺。',
        en: 'Use the proceeds from orders to restore shops along the street.',
      },
    ],
  },
  {
    id: 'what-if-chronicle',
    slug: 'what-if-chronicle',
    kind: 'development',
    name: { zh: '如果历史有如果', en: 'What-If Chronicle' },
    category: { zh: '策略卡牌', en: 'Strategy cards' },
    status: developing,
    platforms: ['iPhone'],
    icon: '/media/chronicle.webp',
    tagline: {
      zh: '如果古罗马有了蒸汽机？用一手牌改写四个时代的历史。',
      en: 'What if Rome had steam engines? Change four eras of history with a hand of cards.',
    },
    summary: {
      zh: '在一条共享的时间线上，出牌的先后顺序会改变后来发生的事。把一项发明提前几个世纪，看看它会引出怎样的连锁反应。',
      en: 'Card order matters on a shared timeline. Introduce an invention centuries early and see which later events it sets in motion.',
    },
    highlights: [
      {
        zh: '跨越四个时代组合卡牌，利用事件之间的因果关系。',
        en: 'Combine cards from four eras by following links between historical events.',
      },
      {
        zh: '在每次闯关中尝试不同的出牌顺序，找出新的组合。',
        en: 'Discover new combinations by changing the order of play from run to run.',
      },
    ],
  },
  {
    id: 'eat-less',
    slug: 'eat-less',
    kind: 'development',
    name: { zh: '住口', en: 'EatLess' },
    category: { zh: '生活习惯', en: 'Daily habits' },
    status: developing,
    platforms: ['iPhone', 'Apple Watch'],
    icon: '/media/eat-less.webp',
    tagline: {
      zh: '自定义饭点提醒，餐后抬腕记录饱腹感。',
      en: 'Set mealtime reminders in your own words and log fullness from your wrist.',
    },
    summary: {
      zh: '从每天最容易匆忙吃完的那一餐开始。提前在手机上写好想对自己说的话，饭点到了看看手表，吃完再回想一下身体的感受。',
      en: 'Start with the meal you tend to rush. Write a note to yourself on iPhone, see it at mealtime and pause afterward to check how you feel.',
    },
    highlights: [
      {
        zh: '按自己的作息安排用餐提醒，自定义提醒文案。',
        en: 'Schedule prompts around your routine with a message of your choice.',
      },
      {
        zh: '通过 Apple Watch 记录一餐后的饱腹感。',
        en: 'Record a quick check-in on Apple Watch after a meal.',
      },
    ],
  },
  {
    id: 'chainpulse',
    slug: 'chainpulse',
    kind: 'development',
    name: { zh: '链脉', en: 'ChainPulse' },
    category: { zh: '数据可视化', en: 'Data visualization' },
    status: developing,
    platforms: ['Web'],
    tagline: {
      zh: '沿着供应链和股权图谱探索企业关系，点开连线查阅公开来源。',
      en: 'Trace company connections through supply chains and ownership links to public sources.',
    },
    summary: {
      zh: '从一家企业出发，沿着图谱追踪上下游。把关系和出处放在一起，方便读者回到原始资料核对信息。',
      en: 'Start with a company and trace its suppliers and customers. Each relationship sits alongside its sources so readers can verify the evidence.',
    },
    highlights: [
      {
        zh: '用不同的连线区分供应关系和股权关系。',
        en: 'Distinguish supply relationships from ownership ties.',
      },
      {
        zh: '基于公开信息聚合估算，不构成事实认定或投资建议。',
        en: 'Estimates draw on public sources and should not be treated as established facts or investment advice.',
      },
    ],
  },
  {
    id: 'omni-media-workbench',
    slug: 'omni-media-workbench',
    kind: 'development',
    name: { zh: 'Omni Media Workbench', en: 'Omni Media Workbench' },
    category: { zh: '创作工具', en: 'Creator tool' },
    status: developing,
    platforms: ['Local'],
    tagline: {
      zh: '用一份原稿准备多种尺寸的图文和视频，逐一预览后再发布。',
      en: 'Turn one draft into images and videos in different formats, ready for review.',
    },
    summary: {
      zh: '一套给独立创作者用的本地工具。围绕同一份原稿准备各平台需要的图文和视频，在交付前集中检查不同画幅下的内容。',
      en: 'A local workspace for solo creators. Prepare images and videos for multiple platforms from one source, then review the results side by side.',
    },
    highlights: [
      {
        zh: '复用原稿，减少在不同画幅间反复排版的时间。',
        en: 'Reuse source material across different aspect ratios.',
      },
      {
        zh: '保留待审核的草稿，发布前检查每个版本。',
        en: 'Keep drafts for manual review before publication.',
      },
    ],
  },
];

export const projects: Project[] = [...works, ...studioProjects];
export const released = projects.filter((p) => p.kind !== 'development');
export const inDevelopment = projects.filter((p) => p.kind === 'development');

export const notes: NoteItem[] = [
  {
    id: 'ai-series-s1',
    category: 'ai',
    categoryLabel: { zh: 'AI 科普系列', en: 'AI Explainer Series' },
    date: { zh: '系列总纲 · 第一季', en: 'Series · Season 1' },
    status: { zh: '连载筹备中', en: 'In Production' },
    title: {
      zh: '从聊天到分工协作，AI 智能体是怎么工作的？',
      en: 'AI Without Jargon: From Chat Models to Multi-Agent Systems',
    },
    excerpt: {
      zh: '不写一行代码，用生活化类比和逐镜图解讲清 Agent、工具调用、上下文记忆与多智能体分工。',
      en: 'A visual, zero-code guide unpacking how modern AI agents use tools, manage memory, and coordinate complex work.',
    },
    outline: [
      {
        zh: '01 · 为什么现在的 AI 不只是“聊天机器人”：感知—规划—行动闭环',
        en: '01 · Beyond chat: the perceive-plan-act loop of modern agents',
      },
      {
        zh: '02 · 拆解 5 种常见多 Agent 协作架构与适用边界',
        en: '02 · Breaking down 5 practical multi-agent orchestration patterns',
      },
      {
        zh: '03 · 普通人与独立创作者如何把 AI 变成可靠的工作流伙伴',
        en: '03 · Turning AI into a dependable everyday workflow for solo makers',
      },
    ],
  },
  {
    id: 'devlog-flippop',
    category: 'dev',
    categoryLabel: { zh: '独立开发手记', en: 'Indie Dev Note' },
    date: { zh: '开发复盘', en: 'Engineering Note' },
    status: { zh: '笔记整理中', en: 'Drafting' },
    title: {
      zh: '如何验证《翻转消消乐》的 400 道关卡都有解？',
      en: 'How do you know all 400 puzzles in Flippop Isles can be solved?',
    },
    excerpt: {
      zh: '记录如何在保证每一道 3D 谜题可解且手感顺滑的前提下，兼顾 UIKit 原生界面质感与离线单机体验。',
      en: 'Notes on verifying every 3D gravity puzzle with automated solvers while blending native UIKit controls with tactile 3D rendering.',
    },
    outline: [
      {
        zh: '01 · 用求解器与内容工作台认证 400 道固定关卡，拒绝“无解随机盘”',
        en: '01 · Certifying 400 handcrafted puzzles with a solver workbench',
      },
      {
        zh: '02 · 色觉友好几何符号 + 免费撤回：让解谜回到专注思考本身',
        en: '02 · Color-safe geometric symbols and free undo for calm play',
      },
      {
        zh: '03 · 零横幅零插屏：克制的激励视频与一次性买断设计',
        en: '03 · Zero banners or interstitials: respectful one-time unlocks',
      },
    ],
  },
  {
    id: 'devlog-shanheji',
    category: 'dev',
    categoryLabel: { zh: '独立开发手记', en: 'Indie Dev Note' },
    date: { zh: '产品架构', en: 'Architecture Note' },
    status: { zh: '笔记整理中', en: 'Drafting' },
    title: {
      zh: '《山河纪》如何把史料与诗词装进一部离线可用的手机？',
      en: 'Building Shanheji Offline-First: Source Verification & Shared Data Pipelines',
    },
    excerpt: {
      zh: '做一款历史与古典文学 App，比写代码更难的是保持出处透明、离线检索流畅以及保护用户隐私。',
      en: 'Why transparent source attribution, copyright hygiene, and fast on-device search matter most in a history & poetry app.',
    },
    outline: [
      {
        zh: '01 · 同一套内容清单同时驱动原生 SwiftUI 与 Android，避免两端分叉',
        en: '01 · Driving native SwiftUI and Android apps from one canonical content manifest',
      },
      {
        zh: '02 · 严格区分公版原文、节选与导读，逐条保留可定位出处',
        en: '02 · Clear boundaries between public-domain texts, excerpts, and study guides',
      },
      {
        zh: '03 · 零云端依赖：收藏、书签与全文检索全部在设备本地完成',
        en: '03 · Zero cloud lock-in: bookmarks and full-text search stay 100% local',
      },
    ],
  },
];
