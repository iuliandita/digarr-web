export const locales = ['en', 'de', 'es', 'fr', 'pt-BR', 'it', 'nl', 'ro', 'pl', 'tr', 'uk', 'ru', 'ja', 'ko', 'zh-CN'] as const;
export type Locale = (typeof locales)[number];

export const localeInfo: Record<Locale, { name: string; og: string }> = {
  en: { name: 'English', og: 'en_US' },
  de: { name: 'Deutsch', og: 'de_DE' },
  es: { name: 'Español', og: 'es_ES' },
  fr: { name: 'Français', og: 'fr_FR' },
  'pt-BR': { name: 'Português (Brasil)', og: 'pt_BR' },
  it: { name: 'Italiano', og: 'it_IT' },
  nl: { name: 'Nederlands', og: 'nl_NL' },
  ro: { name: 'Română', og: 'ro_RO' },
  pl: { name: 'Polski', og: 'pl_PL' },
  tr: { name: 'Türkçe', og: 'tr_TR' },
  uk: { name: 'Українська', og: 'uk_UA' },
  ru: { name: 'Русский', og: 'ru_RU' },
  ja: { name: '日本語', og: 'ja_JP' },
  ko: { name: '한국어', og: 'ko_KR' },
  'zh-CN': { name: '简体中文', og: 'zh_CN' },
};

export const paths = ['', 'features', 'integrations', 'install', 'faq', 'about'] as const;
export type Path = (typeof paths)[number];

export const pageUrl = (locale: Locale, path = '') => `${locale === 'en' ? '/' : `/${locale}/`}${path ? `${path}/` : ''}`;

export const origin = 'https://digarr.app';

const repo = 'https://github.com/iuliandita/digarr';
const file = `${repo}/blob/main`;
export const links = {
  project: repo,
  docker: `${file}/deploy/docker/README.md`,
  update: `${file}/deploy/docker/README.md#back-up-and-update`,
  remote: `${file}/docs/AUTHENTICATION.md#public-origin-and-reverse-proxies`,
  desktop: `${file}/docs/guides/docker-desktop.md`,
  unraid: `${file}/docs/guides/unraid.md`,
  synology: `${file}/docs/guides/synology.md`,
  kubernetes: `${repo}/tree/main/deploy/helm/digarr`,
  homeAssistant: `${file}/deploy/home-assistant/DOCS.md`,
  dashboards: `${file}/docs/guides/home-assistant-and-dashboards.md`,
  recipes: `${file}/docs/guides/discovery-recipes.md`,
  sharing: `${file}/docs/AUTHENTICATION.md#approval-policies`,
  mcp: `${file}/docs/MCP.md`,
  api: `${file}/docs/API.md`,
  spotify: `${file}/docs/AUTHENTICATION.md#spotify-app-setup`,
  deezer: `${file}/docs/AUTHENTICATION.md#deezer-app-setup`,
  slskd: `${file}/docs/OPERATIONS.md#importing-slskd-downloads-into-lidarr`,
  lidarr: `${file}/docs/OPERATIONS.md#lidarr-connection-and-targets`,
  plex: `${file}/docs/OPERATIONS.md#connecting-plex-listeners`,
  subsonic: `${file}/docs/OPERATIONS.md#navidrome-and-subsonic-matching`,
  musicAssistant: `${file}/docs/OPERATIONS.md#music-assistant-playlist-target`,
  scrobblers: `${file}/docs/AUTHENTICATION.md#scrobbler-write-back`,
  audiomuse: `${file}/docs/OPERATIONS.md#audiomuse-ai-audio-similarity`,
  localAi: `${file}/docs/OPERATIONS.md#local-and-openai-compatible-ai`,
  notifications: `${file}/docs/OPERATIONS.md#playlists-and-notifications`,
  limits: `${file}/docs/OPERATIONS.md#known-limitations`,
  channels: `${file}/deploy/docker/README.md#image-channels`,
  comparison: `${file}/docs/COMPARISON.md`,
  docs: `${repo}#documentation`,
  license: `${file}/LICENSE`,
  discussions: `${repo}/discussions`,
  issues: `${repo}/issues`,
  security: `${repo}/security/advisories/new`,
  siteSource: 'https://github.com/iuliandita/digarr-web',
  siteIssues: 'https://github.com/iuliandita/digarr-web/issues',
  creator: 'https://iuliandita.com',
  otherProjects: 'https://iuliandita.com/projects/',
  cloudflarePrivacy: 'https://www.cloudflare.com/privacypolicy/',
} as const;

// What each service can do for Digarr, in the column order of the integrations page.
// Service names are never translated.
export const capabilities = ['listening', 'library', 'approved', 'playlists', 'search'] as const;
export type Capability = (typeof capabilities)[number];
export const services: readonly { name: string; does: readonly Capability[]; experimental?: true }[] = [
  { name: 'Lidarr', does: ['library', 'approved'] },
  { name: 'slskd', does: ['approved'] },
  { name: 'Plex', does: ['listening', 'library', 'playlists'] },
  { name: 'Jellyfin', does: ['listening', 'library', 'playlists'] },
  { name: 'Emby', does: ['listening', 'library', 'playlists'] },
  { name: 'Navidrome, Subsonic', does: ['listening', 'library', 'playlists'] },
  { name: 'Music Assistant', does: ['library', 'playlists'] },
  { name: 'Spotify', does: ['listening', 'playlists', 'search'] },
  { name: 'ListenBrainz', does: ['listening'] },
  { name: 'Last.fm', does: ['listening'] },
  { name: 'Discogs', does: ['listening'] },
  { name: 'Deezer', does: ['search'] },
  { name: 'MusicBrainz', does: ['search'] },
  { name: 'Bandcamp', does: ['search'], experimental: true },
  { name: 'TIDAL', does: ['search'], experimental: true },
];

// Default weights of Digarr's score, as percentages.
export const weights = [30, 25, 20, 15, 10] as const;
