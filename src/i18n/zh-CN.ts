import { links } from './shared';
import type { Copy } from './en';

export const zhCN: Copy = {
  meta: {
    title: 'Digarr：自托管音乐发现，支持 Lidarr、Plex、Jellyfin',
    description: 'Digarr 是一款免费、自托管的音乐发现应用。它从你平时听的音乐出发，找出你还没听过的艺人和专辑。没有你的同意，它什么都不会添加。',
  },
  ui: {
    skip: '跳到正文', home: 'Digarr 首页', mainNav: '主导航', footerNav: '页脚', menu: '菜单', language: '语言',
    features: '功能', integrations: '集成', install: '安装', faq: 'FAQ',
    copy: '复制命令', copied: '已复制', selected: '已选中，请复制',
    source: '源代码', about: '关于', madeBy: '作者：Iulian Dita', otherProjects: '其他项目', artNote: '图片为插画，并非真实显微照片',
  },
  hero: { lines: ['细看之下', '别有洞天'], text: 'Digarr 是一款自托管的音乐发现应用。它仔细研究你平时听的音乐，找出你还没听过的艺人和专辑。', action: '安装 Digarr' },
  steps: [
    { title: '从你常听的音乐开始', text: '连接 ListenBrainz、Last.fm、Spotify、Plex、Jellyfin、Emby、Subsonic 或 Discogs。还没有收听记录？那就从一位喜欢的艺人找起。如果你使用 AI，也可以按心情搜索。' },
    { title: '不止一种找法', text: 'Digarr 沿着相似艺人、流派和心情去找，并给找到的结果打分。评分方式可以调整。拒绝过的艺人会消失一段时间，屏蔽的艺人则要等你解除屏蔽才会再出现。' },
    { title: '你不点头，就不添加', text: '先试听，再选择批准、跳过、拒绝或屏蔽。自动批准也有，但在你开启之前一直是关闭的。' },
    { title: '可以收藏，也可以只听', text: '批准的内容会送到 Lidarr 或 slskd，两者都不是必需的。播放列表无需批准，可以发送到 Spotify、Navidrome、Jellyfin、Emby、Plex 或 Music Assistant。' },
  ],
  queue: {
    title: '最后由你说了算',
    text: [
      '找到的每个结果都会在队列里等你决定。卡片上有匹配分数、流派，以及你已经拥有其中几张录音室专辑。',
      '点一下播放就能当场试听。队列可以用网格、列表浏览，也可以一张一张地看。',
    ],
    link: '查看全部功能',
    shotAlt: 'Digarr 队列（英文界面）：推荐艺人以网格排列，每位都有匹配分数、流派、播放按钮以及拒绝和批准按钮',
  },
  modes: {
    title: '选个方向',
    text: '扫描会一次询问所有已连接的来源，发现模式则只追一条线索。想起来时跑一次，或者设个定时计划。',
    items: [
      { name: '艺术家电台', text: '与你指定的艺人相近的艺人。' },
      { name: '标签电台', text: '混合多个流派标签，并决定各自的比重。' },
      { name: '新碟雷达', text: '与你关注的艺人有关联的新发行。' },
      { name: '补全音乐库', text: '你已有的艺人中，还缺哪些录音室专辑。' },
      { name: '艺术家关联', text: '乐队成员、合作者和支线项目。无需任何账号。' },
      { name: '相似用户', text: '与你品味相近的人在 ListenBrainz 上听什么。' },
      { name: '厂牌', text: '通过唱片厂牌联系在一起的艺人。' },
      { name: '排行榜', text: '全球或某个地区眼下流行什么。' },
    ],
    note: '有些模式需要先连接某项服务，Digarr 会告诉你是哪一项。',
  },
  score: {
    title: '推荐理由，一看便知',
    text: '打开一条推荐，就能看到分数是怎么来的。分数由五个部分组成，下面是它们的初始占比。想稳妥一点，或者想更出人意料，都可以自己调。还可以把热度加为第六项。',
    parts: [
      { name: '共识度', text: '有多少个不同来源推荐了这位艺人' },
      { name: '相似度', text: '这位艺人与你平时听的有多接近' },
      { name: '流派重合', text: '其中有多少流派已经在你的音乐库里' },
      { name: 'AI 置信度', text: '如果用了 AI，它有多大把握' },
      { name: '你的决定', text: '你批准这些流派的频率' },
    ],
  },
  works: {
    title: '和你现有的服务配合',
    text: 'Digarr 只做一件事：找出值得一听的音乐，留下什么由你决定。你的播放器、媒体服务器和下载工具都保持原样。',
    rows: [
      { label: '从这些服务了解你的品味', names: ['ListenBrainz', 'Last.fm', 'Spotify', 'Plex', 'Jellyfin', 'Emby', 'Subsonic', 'Discogs'] },
      { label: '把批准的内容送到', names: ['Lidarr', 'slskd'] },
      { label: '把播放列表发送到', names: ['Spotify', 'Navidrome', 'Jellyfin', 'Emby', 'Plex', 'Music Assistant'] },
      { label: '可以使用的 AI', names: ['Anthropic', 'OpenAI', 'Gemini', 'Ollama'] },
      { label: '通知方式', names: ['Discord', 'Telegram', 'ntfy', 'Apprise'] },
    ],
    note: 'Last.fm 需要付费的 Last.fm Pro 账号。ListenBrainz 免费。Spotify 需要你自己注册的免费开发者应用，应用所有者需要有 Premium。',
    link: '每项服务能做什么',
  },
  install: {
    title: '在自己的服务器上运行',
    before: '你需要 Docker 和 OpenSSL。下面的命令会启动一个自带数据库的容器，只有运行它的那台电脑能访问。',
    windows: { text: '在 Windows 上，请在 WSL 2 终端里运行，不要用 PowerShell。', link: 'Docker Desktop 指南', href: links.desktop },
    commandLabel: '安装命令',
    after: ['打开 127.0.0.1:3000，先创建你自己的账号。第一个账号就是管理员。', '请保留 digarr.env 和两个数据卷。这个文件里存着密钥，用来解开已保存的各项服务登录信息。'],
    backup: { text: '每次升级前都要备份。', link: '如何备份和更新', href: links.update },
    shotAlt: 'Digarr 仪表盘（英文界面）：一位推荐艺人、试听播放器，以及拒绝、跳过和批准按钮',
  },
  guides: {
    title: '其他环境',
    items: [
      { label: 'Docker Compose 与 PostgreSQL', href: links.docker },
      { label: '从其他设备访问', href: links.remote },
      { label: 'Windows 和 macOS 上的 Docker Desktop', href: links.desktop },
      { label: 'Unraid', href: links.unraid },
      { label: 'Synology', href: links.synology },
      { label: 'Kubernetes', href: links.kubernetes },
      { label: 'Home Assistant', href: links.homeAssistant },
    ],
  },
  ai: { title: 'AI，想用再用', text: '可以用 Anthropic、OpenAI、Gemini，或通过 Ollama 运行本地模型，也可以一直关着。使用云端 AI 时，发现音乐所用的提示词会发给对应的服务商；使用本地模型，提示词就留在你的网络里。' },
  privacy: { title: '哪些数据会离开服务器', text: '数据库始终在你手里。不过，已连接的服务仍会收到请求，元数据服务会收到查询，试听片段则从各自的提供方加载。你邀请的每个人都有自己的队列。' },
  notFound: { title: '页面不存在', text: '这个地址下什么都没有。', action: '回到首页' },

  features: {
    title: '功能', metaTitle: '功能：音乐发现、评分与播放列表',
    description: '了解 Digarr 如何发现音乐：发现模式、匹配分数、试听、心情、流派、播放列表、缺失专辑、多人共用、API 和通知，一页看完。',
    intro: 'Digarr 负责找音乐，怎么处理由你决定。它不是下载器，也不是完整的音乐播放器，而是与你已有的工具配合使用。',
    sections: [
      {
        id: 'review', title: '快速决定',
        text: [
          '每条推荐都附有匹配分数、流派、流媒体链接，以及你已拥有的录音室专辑数量。可以用网格或列表浏览，也可以像翻卡片一样：右滑批准，左滑拒绝。',
          '试听直接在卡片里播放，来源是 Spotify、Apple Music 或 Deezer，取决于艺人和你的设置。',
          '被拒绝的艺人 90 天内不会再出现，这个时长可以自己定。被屏蔽的艺人在你解除屏蔽之前都不会出现。理由可写可不写。',
        ],
        links: [], shotAlt: '以大卡片显示的一条推荐（英文界面），带有匹配分数、流媒体链接以及拒绝和批准按钮',
      },
      {
        id: 'modes', title: '只追一条线索',
        text: [
          '除了普通扫描，还有多种发现模式：艺术家电台和标签电台、新发行、乐队关系、唱片厂牌、排行榜、品味相近的人、你在 Spotify 保存的专辑、你在 Subsonic 服务器上加的星标，等等。',
          '可以立即运行，也可以设为每天、每周、每月，或用自己写的 cron 表达式。随时可以暂停。',
        ],
        links: [{ label: '发现音乐的实用配方', href: links.recipes }], shotAlt: '发现模式页面（英文界面），有两个已设定时的模式和几个最近运行过的模式',
      },
      {
        id: 'mood', title: '描述一种心情',
        text: ['写下你此刻想听的感觉，比如“雨夜里的爵士”，Digarr 就会请你设置的 AI 推荐合适的艺人。只有这一种搜索需要 AI。'],
        links: [], shotAlt: '',
      },
      {
        id: 'genres', title: '在流派间漫步',
        text: [
          '看看你的音乐库由哪些流派组成。每个流派都有自己的页面，列出你已有的艺人、新推荐、近期热门，以及不太为人所知的名字。',
          '告诉 Digarr 你最看重哪些流派，它们就会排到队列前面。还可以按艺人出道的年代筛选。',
        ],
        links: [], shotAlt: '流派页面（英文界面），列出音乐库中的流派及各自的艺人数量',
      },
      {
        id: 'playlists', title: '会自己更新的播放列表',
        text: [
          '做一份每周精选或心情组合，让它按计划自动刷新。可以发送到 Spotify、Navidrome、Jellyfin、Emby、Plex 或 Music Assistant，也可以下载为 M3U 或 XSPF。',
          '试听播放列表会从每位还在等你决定的艺人那里各取一首。先听，之后再批准。',
          '媒体服务器只能播放它已有的音乐，所以发送到那里的播放列表只用该音乐库里已有的曲目。',
        ],
        links: [{ label: '播放列表如何运作', href: links.notifications }], shotAlt: '心情组合播放列表（英文界面），包含曲目，以及生成和下载为 M3U 或 XSPF 的按钮',
      },
      {
        id: 'library', title: '找出缺的那几张',
        text: [
          '连接音乐库后，Digarr 就知道你有什么，并列出每位艺人你还缺的录音室专辑。勾选想要的，Lidarr 就只找这些，别的一概不碰。',
          '“资料库健康”页面还会指出缺失的元数据、丢失的文件和重复的艺人。',
        ],
        links: [], shotAlt: '资料库健康页面（英文界面），检查缺失的元数据、未监控的艺人、丢失的文件和重复项',
      },
      {
        id: 'import', title: '带上现成的清单',
        text: ['手上有 CSV、M3U 或 XSPF 文件，或者 Spotify 播放列表、Spotify 上点过赞的歌曲？导入进来，里面的艺人就会作为推荐加入你的队列。'],
        links: [], shotAlt: '',
      },
      {
        id: 'sharing', title: '一台服务器，大家一起用',
        text: [
          '每个人都有自己的队列、连接和设置。你可以让别人直接添加音乐，也可以让他们先提交请求由你批准，或者让高分推荐自动通过。',
          '可以用本地账号登录，也可以通过 OpenID Connect 单点登录。',
        ],
        links: [{ label: '批准请求如何运作', href: links.sharing }], shotAlt: '',
      },
      {
        id: 'automation', title: '接入其他工具',
        text: [
          '通过 Webhook、Discord、ntfy、Telegram 或 Apprise 接收通知。借助 Home Assistant，可以把待处理的推荐数量放到仪表盘上，或在手机上批准排在最前面的推荐。',
          '还有 REST API，个人令牌可以限制权限，也可以随时撤销。通过 MCP，AI 助手可以查看你的队列、启动扫描或批准推荐。',
        ],
        links: [{ label: 'Home Assistant 与仪表盘', href: links.dashboards }, { label: 'API', href: links.api }, { label: 'MCP', href: links.mcp }], shotAlt: '',
      },
      {
        id: 'yours', title: '调成你喜欢的样子',
        text: ['Digarr 支持 15 种语言，有浅色和深色主题。仪表盘上显示哪些卡片、多大、怎么排，都由你定。布局跟着账号走，在每台设备上都一样。'],
        links: [], shotAlt: '',
      },
    ],
  },

  integrations: {
    title: '集成', metaTitle: '集成：Lidarr、Plex、Jellyfin、Navidrome、Spotify',
    description: '集成说明：Lidarr、slskd、Plex、Jellyfin、Emby、Navidrome、Spotify、ListenBrainz、Last.fm、Music Assistant、Ollama 等',
    intro: '想连多少服务都行，也可以先从一个开始。没有哪一个是必需的。',
    table: {
      caption: '每项服务能做什么', service: '服务', yes: '是', no: '否', experimental: '实验性',
      columns: { listening: '了解你的品味', library: '知道你有什么', approved: '接收批准的内容', playlists: '接收播放列表', search: '搜索' },
    },
    sections: [
      { title: 'Lidarr', text: ['Lidarr 管理音乐收藏，Digarr 帮你决定该收些什么。批准一位艺人，Digarr 就会按你的质量配置和文件夹把它加进 Lidarr。批准一张专辑，Lidarr 就只找这一张。', '不用 Lidarr，也可以运行 Digarr。'], links: [{ label: '设置 Lidarr', href: links.lidarr }] },
      { title: 'slskd', text: ['把批准的艺人和专辑发送到 slskd，也就是面向服务器的 Soulseek 客户端。与 Lidarr 搭配时，Digarr 还能检查已完成的下载，并导入你的音乐库。'], links: [{ label: '设置 slskd', href: links.slskd }] },
      { title: 'Plex、Jellyfin 和 Emby', text: ['媒体服务器会告诉 Digarr 你听什么、有什么，也能接收播放列表。在 Plex 上，你可以指定哪位听众是你，这样家里其他人听的歌就不会影响你的品味。'], links: [{ label: '设置 Plex', href: links.plex }] },
      { title: 'Navidrome 和 Subsonic', text: ['Digarr 会读取你的音乐库、星标和播放记录，再把播放列表发送回去。匹配艺人时先看 MusicBrainz 标签，没有标签时再看完全一致的专辑。'], links: [{ label: '匹配如何运作', href: links.subsonic }] },
      { title: 'Music Assistant', text: ['以你的 Music Assistant 音乐库为起点，并把播放列表发送过去。'], links: [{ label: '设置 Music Assistant', href: links.musicAssistant }] },
      { title: 'ListenBrainz 和 Last.fm', text: ['这两项服务最能清楚反映你的品味，也知道哪些艺人听起来相似。如果你愿意，批准的曲目也会在那边标为喜爱。这项功能在你开启之前是关闭的。', 'Last.fm 只接受付费 Last.fm Pro 账号的 API 密钥。ListenBrainz 免费。'], links: [{ label: '会回传哪些内容', href: links.scrobblers }] },
      { title: 'Spotify', text: ['使用你的收听记录、保存的专辑、关注的艺人和播放列表，并把新的播放列表发送回去。Spotify 要求你注册一个自己的应用，注册免费。应用所有者需要有 Premium，最多五个人可以使用。', '在运行 Digarr 的电脑上，用 127.0.0.1 就能连接。要从其他设备使用，Spotify 要求 HTTPS 地址。'], links: [{ label: '设置 Spotify', href: links.spotify }] },
      { title: 'Deezer 和 Discogs', text: ['用你自己的 Deezer 应用，从 Deezer 的 Flow、收藏、关注的艺人和播放列表中发现音乐。Discogs 则带来你的收藏、愿望清单，以及同一厂牌的其他艺人。'], links: [{ label: '设置 Deezer', href: links.deezer }] },
      { title: 'AI 服务商', text: ['可以用 Anthropic、OpenAI、Gemini、Ollama，或任何提供 OpenAI 兼容接口的服务。AI 会推荐艺人，解释为什么适合你，也能理解心情。其余功能没有 AI 也照常工作。'], links: [{ label: '使用本地模型', href: links.localAi }] },
      { title: '仍在实验中', text: ['TIDAL、Bandcamp 和 AudioMuse-AI 默认隐藏，要等管理员开启实验性集成才会显示。AudioMuse-AI 比较的是你的音乐听起来如何。TIDAL 登录还没有用真实账号测试过，欢迎反馈使用情况。'], links: [{ label: '设置 AudioMuse-AI', href: links.audiomuse }, { label: '讨论区', href: links.discussions }] },
    ],
  },

  setup: {
    title: '安装 Digarr', metaTitle: '安装：Docker、Unraid、Synology、Kubernetes',
    description: '一条 Docker 命令即可安装 Digarr，也可使用 Docker Compose、Unraid、Synology、Kubernetes 或 Home Assistant。含入门、更新和备份。',
    intro: '一条命令，一个容器。镜像可在 64 位的 Intel、AMD 和 ARM 机器上运行。',
    quick: '最快的方式',
    methodsTitle: '其他方式',
    methods: [
      { title: 'Docker Compose', text: '服务器要长期运行，推荐用这种方式。可以选单个容器加内置数据库，也可以把 PostgreSQL 放在第二个容器里。', link: 'Docker 指南', href: links.docker },
      { title: 'Docker Desktop', text: '适合在 Windows 或 macOS 电脑上试用。', link: 'Docker Desktop 指南', href: links.desktop },
      { title: 'Unraid', text: '打开 Community Applications，搜索 Digarr。', link: 'Unraid 指南', href: links.unraid },
      { title: 'Synology', text: '适用于 DSM 7.1 及更新版本，可通过 Container Manager 或 SSH 安装。', link: 'Synology 指南', href: links.synology },
      { title: 'Kubernetes', text: '提供 Helm Chart，可用内置数据库、单独的 PostgreSQL，或你已在运行的 PostgreSQL。', link: 'Helm Chart', href: links.kubernetes },
      { title: 'Home Assistant', text: '适用于 Home Assistant OS 的应用，自带数据库。刚推出不久，仍属实验性。', link: 'Home Assistant 指南', href: links.homeAssistant },
    ],
    firstTitle: '拿到第一批推荐',
    first: [
      { title: '创建账号', text: '第一个账号会成为管理员。之后注册就会关闭。' },
      { title: '选择起点', text: '设置向导会问你用 Lidarr、Emby，还是都不用。AI 那一步可以跳过。' },
      { title: '连接你听歌的服务', text: '打开“设置”，再进入“连接”，至少添加一项服务。ListenBrainz 免费，很快就能给出不错的结果。Last.fm 也一样，但需要付费的 Pro 账号。' },
      { title: '运行扫描', text: '点击“开始扫描”。第一批推荐到了以后，听几首，再做决定。' },
    ],
    notes: [
      { title: '用手机访问', text: '按上面的命令安装，Digarr 只能在一台电脑上打开。想从其他设备访问，请把它放在启用 HTTPS 的反向代理后面，并在 Digarr 里填上它的公开地址。', link: '从其他设备访问', href: links.remote },
      { title: '更新', text: 'latest 标签是最新发布的版本。stable 标签会等一个版本发布满一周且没有出修复版，才会指向它。无论用哪个，都请先备份。', link: '如何备份和更新', href: links.update },
    ],
  },

  faq: {
    title: '常见问题', metaTitle: 'FAQ：Lidarr、AI、Spotify、隐私与费用',
    description: 'Digarr 会下载音乐吗？需要 Lidarr、AI 或 Spotify Premium 吗？哪些数据会离开服务器？关于自托管音乐发现的简短解答。',
    homeTitle: '你可能想问', more: '更多问题与解答',
    items: [
      { q: 'Digarr 会下载音乐吗？', a: '不会。它只负责寻找和整理推荐。你批准之后，Digarr 可以把它交给 Lidarr 或 slskd，接下来怎么处理取决于你的配置。' },
      { q: '需要 Lidarr 吗？', a: '不需要。没有它，你照样可以发现、试听和记录艺人，并把播放列表发送到媒体服务器或 Spotify。' },
      { q: '需要 AI 吗？', a: '不需要。Digarr 只靠 ListenBrainz、Last.fm 和你的音乐库就能工作。AI 会带来更多推荐、推荐理由和心情搜索。' },
      { q: '要花钱吗？', a: 'Digarr 免费，并以 MIT 许可证开源。没有付费版。如果你选用云端 AI，则按用量向对应的服务商付费。' },
      { q: 'Digarr 会取代我的播放器或 Lidarr 吗？', a: '不会。它和它们配合使用。Digarr 负责找音乐，留下什么由你决定。播放、下载和整理仍然交给你已经在用的应用。' },
      { q: 'Digarr 和 Lidarr 有什么区别？', a: 'Lidarr 照看的是已有的收藏：追踪艺人、查找发行版本、整理文件。Digarr 在它之前一步：找出哪些艺人可能值得加入，让你先听再决定。' },
      { q: '它能代替 Spotify 吗？', a: '只能代替发现音乐的那部分。Digarr 会推荐音乐、生成播放列表，但本身不提供完整歌曲的串流。听歌还是用你平时的播放器。' },
      { q: '需要 Spotify Premium 吗？', a: '只有想连接 Spotify 时才需要。Spotify 要求所注册应用的所有者拥有 Premium。其他服务都不需要它。' },
      { q: '我没有收听记录，也能用吗？', a: '可以。写下几位喜欢的艺人，导入一份清单，或者在启用 AI 后描述一种心情。随着收听记录增多，推荐会越来越准。' },
      { q: '它会不会趁我睡觉把硬盘塞满？', a: '除非你要求，否则不会。自动批准默认关闭。如果开启，最低多少分才能通过由你设定。' },
      { q: '哪些数据会离开我的服务器？', a: '数据库始终在你手里。已连接的服务会收到必要的请求，MusicBrainz 等服务会收到艺人查询，试听片段来自各自的提供方。云端 AI 会收到一份你的品味摘要，使用本地模型则连这份摘要也留在家里。' },
      { q: '推荐总是对的吗？', a: '不是。AI 可能会说出并不存在的艺人，艺人也可能匹配到错误的条目。批准之前，请核对名字，并听上一段。' },
      { q: '家人或朋友也能用吗？', a: '可以。每个人都有自己的账号和队列。谁可以直接添加音乐，谁要先提交请求，由你决定。' },
      { q: '能在 Raspberry Pi 或 NAS 上运行吗？', a: '有适用于 64 位 ARM 以及 Intel 和 AMD 的镜像，也有 Synology 和 Unraid 的指南。请预留约 1 GB 可用内存。' },
      { q: 'Digarr 是怎么做出来的？', a: '大部分代码和测试由 AI 生成，由人来把握方向并审查改动。源代码是公开的，你可以自己查看。' },
      { q: '有替代品吗？', a: '有，其中一些可能更适合你。文档里列出了其他自托管音乐项目，以及挑选时该看什么。' },
    ],
    links: [{ label: '去讨论区提问', href: links.discussions }, { label: '已知限制', href: links.limits }, { label: '其他自托管音乐项目', href: links.comparison }],
  },

  about: {
    title: '关于 Digarr', description: 'Digarr 由谁开发，如何构建，这个网站会记录哪些信息，遇到问题时又该去哪里求助或反馈，这一页都有简短的说明。',
    sections: [
      { title: '这个项目', text: ['Digarr 根据你的收听记录或心情寻找艺人和专辑。你逐条查看推荐，把喜欢的送到 Lidarr、slskd 或播放列表。它运行在你自己的服务器上，支持 15 种语言。', '它免费，并以 MIT 许可证开源。大部分代码和测试由 AI 生成，由人来把握方向并审查改动。'], links: [{ label: '源代码', href: links.project }, { label: '许可证', href: links.license }, { label: '文档（英文）', href: links.docs }] },
      { title: '帮助与联系', text: ['有问题请到讨论区提问，发现错误请提交 Issue。安全问题请私下报告。'], links: [{ label: '讨论区', href: links.discussions }, { label: 'Issue', href: links.issues }, { label: '报告安全问题', href: links.security }] },
      { title: '这个网站', text: ['本站由 Cloudflare 托管，所有访问请求都由它处理，其中包括你的 IP 地址。Cloudflare Web Analytics 在不使用 Cookie 的情况下统计页面浏览量并测量加载时间。', '这里没有账号、表单或广告。字体和图片都由本站提供。本站看不到你的 Digarr 服务器。', '首页的特写图是 AI 生成的插画，并非真实显微照片。应用图片则是真实截图。', '译文由机器翻译。如果哪里读着别扭，请告诉我们。'], links: [{ label: 'Cloudflare 隐私政策', href: links.cloudflarePrivacy }, { label: '网站源代码', href: links.siteSource }, { label: '报告错误', href: links.siteIssues }] },
      { title: '作者', text: ['Iulian Dita 开发了 Digarr 和其他几款自托管应用。'], links: [{ label: 'iuliandita.com', href: links.creator }, { label: '其他项目', href: links.otherProjects }] },
    ],
  },
};
