import { links } from './shared';

export const en = {
  meta: {
    title: 'Digarr - self-hosted music discovery for Lidarr, Plex and Jellyfin',
    description: "Digarr is free, self-hosted music discovery. It looks at what you already play, finds artists and albums you haven't heard, and adds nothing without you.",
  },
  ui: {
    skip: 'Skip to content', home: 'Digarr homepage', mainNav: 'Main', footerNav: 'Footer', menu: 'Menu', language: 'Language',
    features: 'Features', integrations: 'Integrations', install: 'Install', faq: 'FAQ',
    copy: 'Copy the command', copied: 'Copied', selected: 'Selected, now copy it',
    source: 'Source code', about: 'About', madeBy: 'Made by Iulian Dita', otherProjects: 'Other projects', artNote: 'Illustrations, not real micrographs',
  },
  hero: { lines: ['There is more', 'in there'], text: "Digarr is self-hosted music discovery. It looks closely at what you already play and finds artists and albums you haven't heard.", action: 'Install Digarr' },
  steps: [
    { title: 'It starts with what you play', text: 'Connect ListenBrainz, Last.fm, Spotify, Plex, Jellyfin, Emby, Subsonic or Discogs. With no history yet, start from an artist you like. If you use AI, you can also search by mood.' },
    { title: 'Several ways to look', text: 'Digarr follows similar artists, genres and moods, and scores what it finds. You can tune the scoring. Rejected artists stay away for a while, blocked ones until you unblock them.' },
    { title: 'Nothing is added without you', text: 'Play a preview, then approve, skip, reject or block. Automatic approval exists, and it is off until you turn it on.' },
    { title: 'Keep it, or just listen', text: 'Approved picks go to Lidarr or slskd, and neither is required. Playlists need no approval. They go to Spotify, Navidrome, Jellyfin, Emby, Plex or Music Assistant.' },
  ],
  queue: {
    title: 'You have the last word',
    text: [
      'Every find waits in a queue until you decide. The card shows a match score, the genres, and how many of the studio albums you already own.',
      'Press play to hear a preview right there. Go through the queue as a grid, a list, or one card at a time.',
    ],
    link: 'See everything it does',
    shotAlt: 'The Digarr queue with suggested artists in a grid, each with a match score, genres, a play button, and Reject and Approve buttons',
  },
  modes: {
    title: 'Pick a direction',
    text: 'A scan asks all your connected sources at once. A discovery mode follows one lead. Run it when you feel like it, or put it on a schedule.',
    items: [
      { name: 'Artist Radio', text: 'Artists close to one you name.' },
      { name: 'Tag Radio', text: 'Mix genre tags and decide how much each one counts.' },
      { name: 'Release Radar', text: 'New releases connected to artists you follow.' },
      { name: 'Library Gap-Fill', text: 'Studio albums you are missing from artists you own.' },
      { name: 'Artist Relationships', text: 'Band members, collaborators and side projects. Works without any account.' },
      { name: 'Similar Users', text: 'What people with your taste play on ListenBrainz.' },
      { name: 'Labels', text: 'Artists connected through their record labels.' },
      { name: 'Charts', text: 'What is popular right now, worldwide or in one region.' },
    ],
    note: 'Some modes need a connected service. Digarr tells you which one.',
  },
  score: {
    title: 'You can see why',
    text: 'Open a suggestion to see what its score is made of. There are five parts, and these are the shares they start with. Shift them if you want safer picks, or stranger ones. You can add popularity as a sixth.',
    parts: [
      { name: 'Consensus', text: 'How many different sources suggested the artist' },
      { name: 'Similarity', text: 'How close the artist is to what you play' },
      { name: 'Genre overlap', text: 'How many of the genres are already in your library' },
      { name: 'AI confidence', text: 'How sure the AI was, if you use one' },
      { name: 'Your decisions', text: 'How often you approve these genres' },
    ],
  },
  works: {
    title: 'Works with what you run',
    text: 'Digarr does one job: it finds music worth hearing and lets you decide what to keep. Your player, media server and downloader stay as they are.',
    rows: [
      { label: 'Learns from', names: ['ListenBrainz', 'Last.fm', 'Spotify', 'Plex', 'Jellyfin', 'Emby', 'Subsonic', 'Discogs'] },
      { label: 'Sends approved picks to', names: ['Lidarr', 'slskd'] },
      { label: 'Sends playlists to', names: ['Spotify', 'Navidrome', 'Jellyfin', 'Emby', 'Plex', 'Music Assistant'] },
      { label: 'Can use AI from', names: ['Anthropic', 'OpenAI', 'Gemini', 'Ollama'] },
      { label: 'Notifies you through', names: ['Discord', 'Telegram', 'ntfy', 'Apprise'] },
    ],
    note: 'Last.fm needs a paid Last.fm Pro account. ListenBrainz is free. Spotify needs your own free developer app, and its owner needs Premium.',
    link: 'What each service can do',
  },
  install: {
    title: 'Run your own',
    before: 'You need Docker and OpenSSL. This starts one container with the database included, and only the computer it runs on can reach it.',
    windows: { text: 'On Windows, run it in a WSL 2 shell, not in PowerShell.', link: 'Docker Desktop guide', href: links.desktop },
    commandLabel: 'Install command',
    after: ['Open 127.0.0.1:3000 and create your account first. It becomes the admin.', 'Keep digarr.env and both volumes. The file holds the key to your saved service logins.'],
    backup: { text: 'Back up before every upgrade.', link: 'How to back up and update', href: links.update },
    shotAlt: 'The Digarr dashboard with one suggested artist, a preview player, and Reject, Skip and Approve buttons',
  },
  guides: {
    title: 'Another setup',
    items: [
      { label: 'Docker Compose and PostgreSQL', href: links.docker },
      { label: 'Access from other devices', href: links.remote },
      { label: 'Docker Desktop on Windows and macOS', href: links.desktop },
      { label: 'Unraid', href: links.unraid },
      { label: 'Synology', href: links.synology },
      { label: 'Kubernetes', href: links.kubernetes },
      { label: 'Home Assistant', href: links.homeAssistant },
    ],
  },
  ai: { title: 'AI if you want it', text: 'Use Anthropic, OpenAI, Gemini or a local model through Ollama, or leave AI off. A hosted provider receives the discovery prompts. A local model keeps them on your network.' },
  privacy: { title: 'What leaves your server', text: 'Your database stays with you. The services you connect still receive requests, metadata services receive lookups, and previews load from their providers. Everyone you invite gets their own queue.' },
  notFound: { title: 'Page not found', text: 'There is nothing at this address.', action: 'Go to the homepage' },

  features: {
    title: 'Features', metaTitle: 'Features: music discovery, scoring and playlists',
    description: 'How Digarr finds music: discovery modes, match scores, previews, moods, genres, playlists, missing albums, shared servers, API and notifications.',
    intro: 'Digarr finds music, and you decide what happens to it. It is not a downloader and not a full music player. It works with the ones you have.',
    sections: [
      {
        id: 'review', title: 'Decide quickly',
        text: [
          'Each suggestion comes with a match score, genres, streaming links and the number of studio albums you already own. Go through them in a grid or a list, or as a stack: swipe right to approve, left to reject.',
          'Previews play in the card, from Spotify, Apple Music or Deezer, depending on the artist and your settings.',
          'A rejected artist stays away for 90 days, or as long as you set. A blocked artist stays away until you unblock them. You can give a reason, or skip it.',
        ],
        links: [], shotAlt: 'One suggestion shown as a large card with a match score, streaming links, and Reject and Approve buttons',
      },
      {
        id: 'modes', title: 'Follow one lead',
        text: [
          'Beyond the normal scan there are discovery modes: artist and tag radio, new releases, band relationships, record labels, charts, people with similar taste, your saved albums on Spotify, your stars on a Subsonic server, and more.',
          'Run one now, or schedule it daily, weekly, monthly or with your own cron expression. Pause it whenever you like.',
        ],
        links: [{ label: 'Discovery recipes', href: links.recipes }], shotAlt: 'The Discovery Modes page with two scheduled modes and several that ran recently',
      },
      {
        id: 'mood', title: 'Describe a mood',
        text: ['Type what you feel like hearing, such as rainy late night jazz, and Digarr asks your AI provider for artists that fit. This is the one search that needs AI.'],
        links: [], shotAlt: '',
      },
      {
        id: 'genres', title: 'Walk through genres',
        text: [
          'See which genres your library is made of. Every genre has its own page with the artists you own, new suggestions, what is trending, and lesser-known names.',
          'Tell Digarr which genres matter most and they move to the front of the queue. You can also filter by the decade an artist started in.',
        ],
        links: [], shotAlt: 'The Genres page with the genres of a library, each with its number of artists',
      },
      {
        id: 'playlists', title: 'Playlists that renew themselves',
        text: [
          'Build a weekly digest or a mood mix and have it refreshed on a schedule. Send it to Spotify, Navidrome, Jellyfin, Emby, Plex or Music Assistant, or download it as M3U or XSPF.',
          'An Audition playlist takes one track from each artist still waiting for your decision. Listen first, approve later.',
          'A media server can only play what it has, so playlists sent there use music already in that library.',
        ],
        links: [{ label: 'How playlists work', href: links.notifications }], shotAlt: 'A mood mix playlist with its tracks and buttons to generate it or download it as M3U or XSPF',
      },
      {
        id: 'library', title: 'Find the gaps',
        text: [
          'Connect your library and Digarr knows what you own. It lists the studio albums you are missing from an artist. Tick the ones you want, and Lidarr looks for those and nothing else.',
          'Library Health also points out missing metadata, missing files and duplicate artists.',
        ],
        links: [], shotAlt: 'The Library Health page with checks for missing metadata, unmonitored artists, missing files and duplicates',
      },
      {
        id: 'import', title: 'Bring a list',
        text: ['Have a CSV, M3U or XSPF file, a Spotify playlist, or liked songs on Spotify? Import it, and its artists join your queue as suggestions.'],
        links: [], shotAlt: '',
      },
      {
        id: 'sharing', title: 'Share one server',
        text: [
          'Everyone gets their own queue, connections and settings. Let people add music directly, have them send requests for you to approve, or let high scores through on their own.',
          'Sign in with a local account or with single sign-on through OpenID Connect.',
        ],
        links: [{ label: 'How approval requests work', href: links.sharing }], shotAlt: '',
      },
      {
        id: 'automation', title: 'Connect it to the rest',
        text: [
          'Get notified through webhooks, Discord, ntfy, Telegram or Apprise. Put the number of waiting suggestions on a dashboard, or approve the top pick from your phone with Home Assistant.',
          'There is a REST API with personal tokens you can limit and revoke. Over MCP, an AI assistant can look through your queue, start a scan or approve a pick.',
        ],
        links: [{ label: 'Home Assistant and dashboards', href: links.dashboards }, { label: 'API', href: links.api }, { label: 'MCP', href: links.mcp }], shotAlt: '',
      },
      {
        id: 'yours', title: 'Make it yours',
        text: ['Digarr speaks 15 languages and has light and dark themes. Choose which cards appear on your dashboard, how large they are, and in what order. The layout follows your account to every device.'],
        links: [], shotAlt: '',
      },
    ],
  },

  integrations: {
    title: 'Integrations', metaTitle: 'Integrations: Lidarr, Plex, Jellyfin, Navidrome, Spotify',
    description: 'What Digarr does with Lidarr, slskd, Plex, Jellyfin, Emby, Navidrome, Spotify, ListenBrainz, Last.fm, Music Assistant and AI providers such as Ollama.',
    intro: 'Connect as many services as you like, or start with one. None of them is required.',
    table: {
      caption: 'What each service can do', service: 'Service', yes: 'Yes', no: 'No', experimental: 'experimental',
      columns: { listening: 'Learns your taste', library: 'Knows your library', approved: 'Gets approved picks', playlists: 'Gets playlists', search: 'Search' },
    },
    sections: [
      { title: 'Lidarr', text: ['Lidarr manages a music collection. Digarr helps you decide what belongs in it. Approve an artist and Digarr adds it to Lidarr with your quality profile and folder. Approve an album and Lidarr looks for that album only.', 'You can also run Digarr without Lidarr.'], links: [{ label: 'Set up Lidarr', href: links.lidarr }] },
      { title: 'slskd', text: ['Send approved artists and albums to slskd, the Soulseek client for servers. Together with Lidarr, Digarr can check finished downloads and import them into your library.'], links: [{ label: 'Set up slskd', href: links.slskd }] },
      { title: 'Plex, Jellyfin and Emby', text: ['Your media server tells Digarr what you play and what you own, and it can receive playlists. On Plex you choose which listener is you, so other people in your home do not change your taste.'], links: [{ label: 'Set up Plex', href: links.plex }] },
      { title: 'Navidrome and Subsonic', text: ['Digarr reads your library, your stars and what you play, and sends playlists back. It matches artists by their MusicBrainz tags first, and by exact albums when tags are missing.'], links: [{ label: 'How matching works', href: links.subsonic }] },
      { title: 'Music Assistant', text: ['Use your Music Assistant library as a starting point and send playlists to it.'], links: [{ label: 'Set up Music Assistant', href: links.musicAssistant }] },
      { title: 'ListenBrainz and Last.fm', text: ['These give Digarr the clearest picture of your taste, and they know which artists sound alike. If you want, tracks you approve are also loved there. That is off until you turn it on.', 'Last.fm only accepts API keys from paid Last.fm Pro accounts. ListenBrainz is free.'], links: [{ label: 'What gets sent back', href: links.scrobblers }] },
      { title: 'Spotify', text: ['Use your listening history, saved albums, followed artists and playlists, and send new playlists back. Spotify asks you to register your own free app. Its owner needs Premium, and up to five people can use it.', 'It works at 127.0.0.1 on the computer that runs Digarr. From other devices, Spotify needs an HTTPS address.'], links: [{ label: 'Set up Spotify', href: links.spotify }] },
      { title: 'Deezer and Discogs', text: ['Discover from your Deezer Flow, favorites, followed artists and playlists with your own Deezer app. Discogs adds your collection, your wantlist, and other artists on the same labels.'], links: [{ label: 'Set up Deezer', href: links.deezer }] },
      { title: 'AI providers', text: ['Anthropic, OpenAI, Gemini, Ollama, or any service with an OpenAI-compatible interface. AI suggests artists, explains why they fit and understands moods. Everything else works without it.'], links: [{ label: 'Use a local model', href: links.localAi }] },
      { title: 'Still experimental', text: ['TIDAL, Bandcamp and AudioMuse-AI are hidden until an admin turns on experimental integrations. AudioMuse-AI compares how your music sounds. The TIDAL login has not been tested with a real account yet, so reports are welcome.'], links: [{ label: 'Set up AudioMuse-AI', href: links.audiomuse }, { label: 'Discussions', href: links.discussions }] },
    ],
  },

  setup: {
    title: 'Install Digarr', metaTitle: 'Install with Docker, Unraid, Synology or Kubernetes',
    description: 'Install Digarr with one Docker command, or with Docker Compose, Unraid, Synology, Kubernetes or Home Assistant. Includes first steps, updates and backups.',
    intro: 'One command, one container. The images run on 64-bit Intel, AMD and ARM machines.',
    quick: 'The quick way',
    methodsTitle: 'Other ways',
    methods: [
      { title: 'Docker Compose', text: 'The recommended way for a server that stays. Choose the built-in database in one container, or PostgreSQL in a second one.', link: 'Docker guide', href: links.docker },
      { title: 'Docker Desktop', text: 'For trying it on a Windows or macOS computer.', link: 'Docker Desktop guide', href: links.desktop },
      { title: 'Unraid', text: 'Open Community Applications and search for Digarr.', link: 'Unraid guide', href: links.unraid },
      { title: 'Synology', text: 'For DSM 7.1 and newer, in Container Manager or over SSH.', link: 'Synology guide', href: links.synology },
      { title: 'Kubernetes', text: 'A Helm chart with the built-in database, its own PostgreSQL, or one you already run.', link: 'Helm chart', href: links.kubernetes },
      { title: 'Home Assistant', text: 'An app for Home Assistant OS with the database included. It is new and still experimental.', link: 'Home Assistant guide', href: links.homeAssistant },
    ],
    firstTitle: 'Your first suggestions',
    first: [
      { title: 'Create your account', text: 'The first account becomes the admin. After that, registration is closed.' },
      { title: 'Choose a starting point', text: 'The setup asks whether you use Lidarr, Emby, or neither. You can skip the AI step.' },
      { title: 'Connect what you listen with', text: 'Open Settings, then Connections, and add at least one service. ListenBrainz is free and gives good results quickly. Last.fm does too, but needs a paid Pro account.' },
      { title: 'Run a scan', text: 'Press Run Scan. When the first suggestions arrive, play a few and decide.' },
    ],
    notes: [
      { title: 'From your phone', text: 'The command above keeps Digarr on one computer. To open it from other devices, put it behind a reverse proxy with HTTPS and tell Digarr its public address.', link: 'Access from other devices', href: links.remote },
      { title: 'Updates', text: 'The latest tag is the newest release. The stable tag waits until a release has been out for a week without a fix. Back up first, either way.', link: 'How to back up and update', href: links.update },
    ],
  },

  faq: {
    title: 'Questions', metaTitle: 'FAQ: Lidarr, AI, Spotify, privacy and cost',
    description: 'Does Digarr download music? Do you need Lidarr, AI or Spotify Premium? What leaves your server? Short answers about self-hosted music discovery.',
    homeTitle: 'Good questions', more: 'More questions and answers',
    // The homepage shows the first four.
    items: [
      { q: 'Does Digarr download music?', a: 'No. It finds and sorts suggestions. If you approve one, Digarr can hand it to Lidarr or slskd. What happens there is up to your setup.' },
      { q: 'Do I need Lidarr?', a: 'No. Without it you can still discover, preview and keep track of artists, and send playlists to your media server or Spotify.' },
      { q: 'Do I need AI?', a: 'No. Digarr can work from ListenBrainz, Last.fm and your library alone. AI adds more suggestions, explanations and the mood search.' },
      { q: 'What does it cost?', a: 'Digarr is free and open source under the MIT license. There is no paid version. If you choose a hosted AI provider, you pay that provider for what you use.' },
      { q: 'Does Digarr replace my player or Lidarr?', a: 'No. It works alongside them. Digarr finds music and you decide what to keep. Playing, downloading and organizing stay with the apps you already use.' },
      { q: 'What is the difference between Digarr and Lidarr?', a: 'Lidarr looks after a collection: it tracks artists, finds releases and keeps files in order. Digarr comes before that. It works out which artists could be worth adding, and lets you listen and decide.' },
      { q: 'Is it a replacement for Spotify?', a: 'Only for the discovery part. Digarr suggests music and builds playlists, but it does not stream full songs itself. You listen in your usual player.' },
      { q: 'Do I need Spotify Premium?', a: 'Only if you want to connect Spotify. Spotify requires the owner of the app you register to have Premium. Every other service works without it.' },
      { q: 'I have no listening history. Can I still use it?', a: 'Yes. Name a few artists you like, import a list, or describe a mood if you use AI. Listening history makes the suggestions better over time.' },
      { q: 'Will it fill my disk while I sleep?', a: 'Not unless you ask for it. Automatic approval is off by default. If you turn it on, you set the lowest score that gets through.' },
      { q: 'What leaves my server?', a: 'Your database stays with you. Connected services get the requests they need, MusicBrainz and similar services get artist lookups, and previews come from their providers. A hosted AI provider receives a summary of your taste. A local model keeps that at home.' },
      { q: 'Are the suggestions always right?', a: 'No. AI can name artists that do not exist, and an artist can be matched to the wrong entry. Check the name and play something before you approve.' },
      { q: 'Can my family or friends use it too?', a: 'Yes. Everyone has their own account and queue. You decide who can add music directly and who sends a request first.' },
      { q: 'Does it run on a Raspberry Pi or a NAS?', a: 'There are images for 64-bit ARM and for Intel and AMD, and guides for Synology and Unraid. Plan for about 1 GB of free memory.' },
      { q: 'How is Digarr made?', a: 'Most code and tests are AI-generated, with a human setting direction and reviewing changes. The source code is public, so you can check it yourself.' },
      { q: 'Are there alternatives?', a: 'Yes, and some may suit you better. The documentation lists other self-hosted music projects and what to look at when you choose.' },
    ],
    links: [{ label: 'Ask in Discussions', href: links.discussions }, { label: 'Known limitations', href: links.limits }, { label: 'Other self-hosted music projects', href: links.comparison }],
  },

  about: {
    title: 'About Digarr', description: 'Who makes Digarr, how it is built, what this website records, and where to get help.',
    sections: [
      { title: 'The project', text: ['Digarr finds artists and albums from your listening history or a mood. You review each suggestion and send what you like to Lidarr, slskd or a playlist. It runs on your own server, in 15 languages.', 'It is free and open source under the MIT license. Most code and tests are AI-generated, with a human setting direction and reviewing changes.'], links: [{ label: 'Source code', href: links.project }, { label: 'License', href: links.license }, { label: 'Documentation', href: links.docs }] },
      { title: 'Help and contact', text: ['Ask questions in Discussions and report bugs as issues. Please report security problems privately.'], links: [{ label: 'Discussions', href: links.discussions }, { label: 'Issues', href: links.issues }, { label: 'Report a security problem', href: links.security }] },
      { title: 'This website', text: ['Cloudflare hosts this site and handles every request to it, including your IP address. Cloudflare Web Analytics counts page views and measures loading times without cookies.', 'There are no accounts, forms or ads here. Fonts and pictures come from this site. The site cannot see your Digarr server.', 'The close-ups on the homepage are AI-generated illustrations, not real micrographs. The pictures of the app are real screenshots.', 'The translations are machine-made. If something reads oddly, please tell us.'], links: [{ label: "Cloudflare's privacy policy", href: links.cloudflarePrivacy }, { label: 'Website source code', href: links.siteSource }, { label: 'Report a mistake', href: links.siteIssues }] },
      { title: 'Who makes it', text: ['Iulian Dita makes Digarr and a few other self-hosted apps.'], links: [{ label: 'iuliandita.com', href: links.creator }, { label: 'Other projects', href: links.otherProjects }] },
    ],
  },
};
export type Copy = typeof en;
