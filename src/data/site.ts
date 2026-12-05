import type {
  CraftPrinciple,
  LabProject,
  LegalAppEntry,
  LocalizedText,
  NoteItem,
  SocialItem,
  WorkProject,
} from '../types';

/**
 * 站点唯一内容配置源（单文件维护所有文案、作品、商店链接与社媒账号）。
 * 后续补充 App Store / Google Play 链接或社媒主页时，直接修改本文件即可。
 */
export const siteConfig = {
  brand: 'QiuInCode',
  developerName: {
    zh: 'QiuInCode · 独立开发工作室',
    en: 'QiuInCode · Independent Studio',
  } satisfies LocalizedText,
  siteTitle: {
    zh: 'QiuInCode — 独立应用与游戏作品集',
    en: 'QiuInCode — Independent Apps & Games',
  } satisfies LocalizedText,
  primaryEmail: 'fangqiuuu123@gmail.com',
  githubUrl: 'https://github.com/QiuInCode',
  siteUrl: 'https://qiuincode.github.io/',

  nav: {
    works: { zh: '作品', en: 'Works' },
    lab: { zh: '孵化中', en: 'Lab' },
    notes: { zh: 'AI 与随笔', en: 'Notes' },
    about: { zh: '关于', en: 'About' },
    support: { zh: '支持与隐私', en: 'Support' },
    contact: { zh: '联系', en: 'Contact' },
  },

  hero: {
    eyebrow: {
      zh: '独立开发者 · iOS / Android / AI 内容',
      en: 'Independent Developer · iOS / Android / AI',
    },
    title: {
      zh: '打造安静、耐玩、\n离线也能安心打开的作品。',
      en: 'Crafting quiet, durable\napps and games built to last.',
    },
    subtitle: {
      zh: '我是 QiuInCode，专注独立移动端游戏与历史人文工具。目前已有两款原生作品正式上线，也在持续实验新玩法与零门槛 AI 科普。',
      en: 'I am QiuInCode, an independent maker building tactile mobile puzzles, offline history readers, and accessible AI explainers.',
    },
    primaryCta: {
      zh: '浏览上线作品',
      en: 'Explore Launched Works',
    },
    secondaryCta: {
      zh: '了解创作理念',
      en: 'About the Studio',
    },
    dockLabel: {
      zh: '当前已上线',
      en: 'Now Available',
    },
  },

  sections: {
    works: {
      eyebrow: { zh: '作品展示', en: 'Featured Works' },
      title: { zh: '已上线的独立作品', en: 'Launched Apps & Games' },
      subtitle: {
        zh: '从可握在掌心翻滚的 3D 立体解谜，到跨越千年的离线历史地图与诗词书库。点击手机屏幕可放大浏览完整细节。',
        en: 'From a 3D gravity puzzle you roll in your hands to an offline historical atlas and classical poetry reader. Click any screen to inspect full-size.',
      },
    },
    lab: {
      eyebrow: { zh: '实验室', en: 'In the Lab' },
      title: { zh: '孵化中的下一站', en: 'Incubating Experiments' },
      subtitle: {
        zh: '正在内部原型验证与玩法打磨阶段的三款新方向，涵盖微缩城市建造、治愈系经营与架空历史策略卡牌。',
        en: 'Three early-stage projects under active prototyping—spanning miniature city building, cozy simulation, and alternate-history card strategy.',
      },
    },
    notes: {
      eyebrow: { zh: '写作与科普', en: 'Notes & AI Series' },
      title: { zh: 'AI 科普与开发随笔', en: 'AI Explainers & Dev Notes' },
      subtitle: {
        zh: '把复杂的前沿 AI 架构与独立开发实战拆解成清晰、零门槛的图解与笔记。',
        en: 'Breaking down modern AI workflows and indie engineering decisions into clear, jargon-free notes and visual guides.',
      },
    },
    about: {
      eyebrow: { zh: '关于我', en: 'About' },
      title: { zh: '克制设计，长期打磨', en: 'Restrained craft, built for the long run' },
      paragraphs: [
        {
          zh: '作为独立开发者，我习惯把每一个项目当成一件会反复拿起来使用的实体器物来打磨——无论是 3D 棋盘转动时的重力阻尼，还是历史地图上每一条经过核查的纪年与诗文出处。',
          en: 'As an independent developer, I treat every app like a physical object meant to be picked up again and again—from the weight of rolling a 3D puzzle mountain to verifying dates and literary sources across centuries.',
        },
        {
          zh: '除了持续迭代《翻转消消乐》和《山河纪》，我也正在用视频与图文整理《零门槛看懂 AI》系列，记录一个人借助 AI 工具从构想到上线 App 的真实方法论。',
          en: 'Alongside evolving Flippop Isles and Shanheji, I document practical AI concepts and solo-shipping lessons—bridging thoughtful native design with modern AI-assisted creation.',
        },
      ],
    },
    support: {
      eyebrow: { zh: '应用支持与合规中心', en: 'Support & Legal Hub' },
      title: { zh: '隐私政策、技术支持与商店校验', en: 'Privacy, Support & Store Compliance' },
      subtitle: {
        zh: '所有已上线应用的公开支持入口、隐私说明及根域名 app-ads.txt 均汇集于此，便于玩家反馈与应用商店审核核验。',
        en: 'Direct access to published privacy policies, player support pages, and root-domain app-ads.txt verification for every launched app.',
      },
    },
    contact: {
      eyebrow: { zh: '保持联系', en: 'Contact & Socials' },
      title: { zh: '交流合作、问题反馈或关注更新', en: 'Say hello or follow along' },
      subtitle: {
        zh: '欢迎通过邮件反馈产品建议、历史勘误或交流独立开发与 AI 创作。社媒矩阵账号正陆续开启，后续将同步更新入口。',
        en: 'Reach out anytime for app support, historical corrections, or indie dev & AI conversations. Social channels are rolling out soon.',
      },
    },
  },

  ui: {
    downloadAppStore: { zh: 'App Store 下载', en: 'Download on App Store' },
    downloadGooglePlay: { zh: 'Google Play', en: 'Google Play' },
    previewGallery: { zh: '浏览实机截图', en: 'Inspect Screenshots' },
    privacyPolicy: { zh: '隐私政策', en: 'Privacy Policy' },
    supportPage: { zh: '技术支持', en: 'Support' },
    tapToZoom: { zh: '点击放大预览', en: 'Click to zoom' },
    copyEmail: { zh: '复制邮箱', en: 'Copy Email' },
    copied: { zh: '已复制', en: 'Copied' },
    sendEmail: { zh: '发送邮件', en: 'Send Email' },
    comingSoon: { zh: '即将公布', en: 'Coming Soon' },
    readOutline: { zh: '查看提纲', en: 'Read Outline' },
    close: { zh: '关闭', en: 'Close' },
    allFilter: { zh: '全部', en: 'All' },
    aiFilter: { zh: 'AI 科普', en: 'AI Series' },
    devFilter: { zh: '独立开发', en: 'Indie Dev' },
    switchLangLabel: { zh: '切换语言', en: 'Switch language' },
    switchThemeLabel: { zh: '切换浅色或深色外观', en: 'Toggle light or dark appearance' },
    rootAdsVerify: { zh: '开发者站点根路径 app-ads.txt 已就绪', en: 'Root-domain app-ads.txt verified' },
    footerNote: {
      zh: '用克制的设计做经得起时间检验的独立作品。',
      en: 'Crafted independently with restraint and care.',
    },
  },
};

export const works: WorkProject[] = [
  {
    id: 'flippop',
    accentClass: 'accent-flippop',
    name: { zh: '翻转消消乐', en: 'Flippop Isles' },
    secondaryName: 'Flippop Isles · 3D Gravity Puzzle',
    category: { zh: '3D 立体消除解谜', en: '3D Gravity Puzzle' },
    status: { zh: '已上线 · iOS & iPadOS', en: 'Available · iOS & iPadOS' },
    version: 'v1.0',
    platforms: ['iPhone', 'iPad', 'Offline'],
    icon: '/media/flippop-icon.png',
    tagline: {
      zh: '翻滚立体小山，让分散的同色重新相遇。',
      en: 'Turn a mountain in your hands. Roll gravity, match colors.',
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
    links: {
      // 上架后把真实链接填在这里，例如：'https://apps.apple.com/app/id6831534972'
      appStoreUrl: '',
      privacy: { zh: '/privacy.html', en: '/privacy-en.html' },
      support: { zh: '/support.html', en: '/support-en.html' },
    },
  },
  {
    id: 'shanheji',
    accentClass: 'accent-shanheji',
    name: { zh: '山河纪', en: 'Shanheji' },
    secondaryName: 'Shanheji · Historical Atlas & Literature',
    category: { zh: '离线历史地图与文学阅读', en: 'Historical Atlas & Literature' },
    status: { zh: 'App Store 已上架 · v1.0', en: 'Live on App Store · v1.0' },
    version: 'v1.0',
    platforms: ['iPhone', 'iPad', 'Android'],
    icon: '/media/shanheji-icon.png',
    tagline: {
      zh: '在山河版图与时间轴之间，读懂历史与诗文。',
      en: 'Read history and classical literature across living maps and timelines.',
    },
    summary: {
      zh: '一款安静、完全离线的历史地图与古典文学阅读应用。拖动时间轴跨越千年，在地图上定位关键历史事件、政权演进与战役脉络，并随时切入同时代的诗词原文与作品导读。',
      en: 'A serene, offline-first historical map and literature reader covering history through September 30, 1949. Scrub through centuries, locate historical events on the map, and read classical poetry anchored to the same era.',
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
    links: {
      // 上架后可把 App Store 完整直链填在此处，例如：'https://apps.apple.com/app/idXXXXXXXXXX'
      appStoreUrl: '',
      googlePlayUrl: '',
      privacy: {
        zh: 'https://qiuincode.github.io/shanheji-privacy/',
        en: 'https://qiuincode.github.io/shanheji-privacy/#en',
        external: true,
      },
      support: {
        zh: 'https://qiuincode.github.io/shanheji-privacy/support.html',
        en: 'https://qiuincode.github.io/shanheji-privacy/support.html#en',
        external: true,
      },
    },
  },
];

export const labProjects: LabProject[] = [
  {
    id: 'pixel-city',
    name: { zh: '晴屿 · 像素城记 3D', en: 'Pixel City Chronicles 3D' },
    subtitle: { zh: '微缩岛屿城市建造模拟', en: 'Miniature 3D Island City Builder' },
    stage: { zh: '原型迭代中', en: 'Prototyping' },
    platforms: 'Godot · iOS / iPadOS',
    description: {
      zh: '在七座可自由旋转缩放的 3D 微缩海岛上铺路、分区、搭建供水供电与农业供应链，看居民来信与城市昼夜生长。',
      en: 'Build roads, districts, utilities, and supply chains across seven rotatable 3D diorama islands—fully offline.',
    },
    tags: [
      { zh: '3D 微缩城市', en: '3D Diorama' },
      { zh: '模拟经营', en: 'City Sim' },
      { zh: '离线单机', en: 'Offline' },
    ],
    emblem: 'city',
  },
  {
    id: 'cozy-crumbs',
    name: { zh: 'Cozy Crumbs', en: 'Cozy Crumbs' },
    subtitle: { zh: '治愈系烘焙餐车巡游经营', en: 'Cozy Mobile Bakery Tour' },
    stage: { zh: '玩法打磨中', en: 'In Progress' },
    platforms: 'PixiJS · Mobile',
    description: {
      zh: '开着暖烘烘的小烘焙车穿行四季站台，收集装饰物件、结识常客故事，在轻快节奏里烤出每日招牌甜点。',
      en: 'Travel across seasonal town stops in a warm bakery truck—collect decor, meet regular guests, and bake daily specials.',
    },
    tags: [
      { zh: '治愈画风', en: 'Cozy Art' },
      { zh: '四季巡游', en: 'Seasonal Tour' },
      { zh: '轻度经营', en: 'Light Sim' },
    ],
    emblem: 'bakery',
  },
  {
    id: 'what-if-chronicle',
    name: { zh: '如果历史有如果', en: 'What-If Chronicle' },
    subtitle: { zh: '架空历史因果链策略卡牌', en: 'Alternate-History Strategy CCG' },
    stage: { zh: '早期孵化', en: 'Early Concept' },
    platforms: 'SwiftUI · Metal · iPhone',
    description: {
      zh: '把蒸汽机塞进罗马时代，在四时代共享世界线上用超前穿越与因果链连携改写历史，体验快节奏策略卡牌与 Roguelike 闯关。',
      en: 'Drop a steam engine into ancient Rome. Chain historical causes across four eras in a fast-paced native iOS card battler.',
    },
    tags: [
      { zh: '策略卡牌', en: 'Strategy CCG' },
      { zh: '架空历史', en: 'Alt-History' },
      { zh: '原生 Swift', en: 'Native Swift' },
    ],
    emblem: 'cards',
  },
];

export const notes: NoteItem[] = [
  {
    id: 'ai-series-s1',
    category: 'ai',
    categoryLabel: { zh: 'AI 科普系列', en: 'AI Explainer Series' },
    date: { zh: '系列总纲 · 第一季', en: 'Series · Season 1' },
    status: { zh: '连载筹备中', en: 'In Production' },
    title: {
      zh: '《零门槛看懂 AI》：从对话模型到多 Agent 智能体协同',
      en: 'AI Without Jargon: From Chat Models to Multi-Agent Systems',
    },
    excerpt: {
      zh: '不写一行代码，用生活化类比和逐镜图解讲清 Agent、工具调用、上下文记忆与多智能体分工。',
      en: 'A visual, zero-code guide unpacking how modern AI agents use tools, manage memory, and coordinate complex work.',
    },
    outline: [
      { zh: '01 · 为什么现在的 AI 不只是“聊天机器人”：感知—规划—行动闭环', en: '01 · Beyond chat: the perceive-plan-act loop of modern agents' },
      { zh: '02 · 拆解 5 种常见多 Agent 协作架构与适用边界', en: '02 · Breaking down 5 practical multi-agent orchestration patterns' },
      { zh: '03 · 普通人与独立创作者如何把 AI 变成可靠的工作流伙伴', en: '03 · Turning AI into a dependable everyday workflow for solo makers' },
    ],
  },
  {
    id: 'devlog-flippop',
    category: 'dev',
    categoryLabel: { zh: '独立开发手记', en: 'Indie Dev Note' },
    date: { zh: '开发复盘', en: 'Engineering Note' },
    status: { zh: '笔记整理中', en: 'Drafting' },
    title: {
      zh: '《翻转消消乐》400 关背后：离线求解器、冻结基线与跨端体验取舍',
      en: 'Behind 400 Levels of Flippop Isles: Solvers, Frozen Baselines & Native Feel',
    },
    excerpt: {
      zh: '记录如何在保证每一道 3D 谜题可解且手感顺滑的前提下，兼顾 UIKit 原生界面质感与离线单机体验。',
      en: 'Notes on verifying every 3D gravity puzzle with automated solvers while blending native UIKit controls with tactile 3D rendering.',
    },
    outline: [
      { zh: '01 · 用求解器与内容工作台认证 400 道固定关卡，拒绝“无解随机盘”', en: '01 · Certifying 400 handcrafted puzzles with a solver workbench' },
      { zh: '02 · 色觉友好几何符号 + 免费撤回：让解谜回到专注思考本身', en: '02 · Color-safe geometric symbols and free undo for calm play' },
      { zh: '03 · 零横幅零插屏：克制的激励视频与一次性买断设计', en: '03 · Zero banners or interstitials: respectful one-time unlocks' },
    ],
  },
  {
    id: 'devlog-shanheji',
    category: 'dev',
    categoryLabel: { zh: '独立开发手记', en: 'Indie Dev Note' },
    date: { zh: '产品架构', en: 'Architecture Note' },
    status: { zh: '笔记整理中', en: 'Drafting' },
    title: {
      zh: '《山河纪》离线内容工程：史料核查、版权边界与多端共用数据流',
      en: 'Building Shanheji Offline-First: Source Verification & Shared Data Pipelines',
    },
    excerpt: {
      zh: '做一款历史与古典文学 App，比写代码更难的是保持出处透明、离线检索流畅以及保护用户隐私。',
      en: 'Why transparent source attribution, copyright hygiene, and fast on-device search matter most in a history & poetry app.',
    },
    outline: [
      { zh: '01 · 同一套内容清单同时驱动原生 SwiftUI 与 Android，避免两端分叉', en: '01 · Driving native SwiftUI and Android apps from one canonical content manifest' },
      { zh: '02 · 严格区分公版原文、节选与导读，逐条保留可定位出处', en: '02 · Clear boundaries between public-domain texts, excerpts, and study guides' },
      { zh: '03 · 零云端依赖：收藏、书签与全文检索全部在设备本地完成', en: '03 · Zero cloud lock-in: bookmarks and full-text search stay 100% local' },
    ],
  },
];

export const craftPrinciples: CraftPrinciple[] = [
  {
    title: { zh: '离线优先，隐私归你', en: 'Offline-first & private by default' },
    body: {
      zh: '核心体验不依赖登录与云端账号，存档、收藏与阅读进度保存在你的设备本地，打开即用。',
      en: 'Core experiences work smoothly without sign-in or constant connectivity—your saves and bookmarks stay on your device.',
    },
  },
  {
    title: { zh: '原生手感与克制界面', en: 'Native feel & calm restraint' },
    body: {
      zh: '尊重不同屏幕的交互直觉，留出足够呼吸感，让内容和玩法本身成为视觉焦点。',
      en: 'Respecting platform ergonomics on iPhone, iPad, and Android with generous whitespace so the work speaks first.',
    },
  },
  {
    title: { zh: '清晰、不打扰的商业化', en: 'Honest, non-intrusive monetization' },
    body: {
      zh: '不做强制插屏和诱导弹窗，优先采用纯净体验或清晰透明的一次性买断权益。',
      en: 'No intrusive banners or dark patterns—just clean apps and transparent, optional one-time unlocks where applicable.',
    },
  },
];

export const legalApps: LegalAppEntry[] = [
  {
    id: 'flippop-legal',
    name: { zh: '翻转消消乐 · Flippop Isles', en: 'Flippop Isles · 翻转消消乐' },
    icon: '/media/flippop-icon.png',
    operator: 'QiuInCode',
    email: 'fangqiuuu123@gmail.com',
    bundleSummary: 'iOS / iPadOS · com.qiuincode.colorquarry',
    links: [
      { label: { zh: '隐私政策（中文）', en: 'Privacy Policy (ZH)' }, href: '/privacy.html' },
      { label: { zh: 'Privacy Policy (EN)', en: 'Privacy Policy (EN)' }, href: '/privacy-en.html' },
      { label: { zh: '技术支持（中文）', en: 'Support (ZH)' }, href: '/support.html' },
      { label: { zh: 'Support (EN)', en: 'Support (EN)' }, href: '/support-en.html' },
      { label: { zh: 'app-ads.txt', en: 'app-ads.txt' }, href: '/app-ads.txt' },
    ],
  },
  {
    id: 'shanheji-legal',
    name: { zh: '山河纪 · Shanheji', en: 'Shanheji · 山河纪' },
    icon: '/media/shanheji-icon.png',
    operator: 'fangqiuuu',
    email: 'fangqiuuu124@gmail.com',
    bundleSummary: 'iOS / iPadOS / Android · com.youzi.shanheji.ios',
    links: [
      {
        label: { zh: '隐私政策（中 / EN）', en: 'Privacy Policy (ZH / EN)' },
        href: 'https://qiuincode.github.io/shanheji-privacy/',
        external: true,
      },
      {
        label: { zh: '联系与技术支持', en: 'Support & Feedback' },
        href: 'https://qiuincode.github.io/shanheji-privacy/support.html',
        external: true,
      },
    ],
  },
];

export const socials: SocialItem[] = [
  {
    id: 'github',
    name: { zh: 'GitHub', en: 'GitHub' },
    handle: { zh: '@QiuInCode', en: '@QiuInCode' },
    description: { zh: '开源项目、网站与工程仓库', en: 'Repositories & developer profile' },
    href: 'https://github.com/QiuInCode',
    icon: 'github',
  },
  {
    id: 'xiaohongshu',
    name: { zh: '小红书', en: 'Xiaohongshu' },
    handle: { zh: '账号筹备中', en: 'Launching Soon' },
    description: { zh: 'AI 知识图解卡片与独立开发日常', en: 'Visual AI guides & indie maker notes' },
    // 填写主页链接后自动激活点击跳转
    href: '',
    icon: 'xiaohongshu',
  },
  {
    id: 'youtube',
    name: { zh: 'YouTube', en: 'YouTube' },
    handle: { zh: '频道筹备中', en: 'Launching Soon' },
    description: { zh: '《零门槛看懂 AI》深度科普视频', en: 'Deep-dive AI explainers & walkthroughs' },
    href: '',
    icon: 'youtube',
  },
  {
    id: 'x',
    name: { zh: 'X (Twitter)', en: 'X (Twitter)' },
    handle: { zh: '账号筹备中', en: 'Launching Soon' },
    description: { zh: '出海独立开发记录与 AI 趋势点评', en: 'Build-in-public updates & AI takes' },
    href: '',
    icon: 'x',
  },
  {
    id: 'short-video',
    name: { zh: '抖音 / 微信视频号', en: 'Douyin / Channels' },
    handle: { zh: '账号筹备中', en: 'Launching Soon' },
    description: { zh: '60 秒精华切片与实用 AI 工具实测', en: '60s AI highlights & tool demos' },
    href: '',
    icon: 'video',
  },
];
