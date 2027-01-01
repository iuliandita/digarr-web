import { expect, test } from 'bun:test';
import { copy, locales } from '../src/content.ts';

// Names that must survive translation in any string that has them in English.
const names = ['ListenBrainz', 'Last.fm', 'Spotify', 'Apple Music', 'Deezer', 'Discogs', 'Plex', 'Jellyfin', 'Emby', 'Navidrome', 'Subsonic', 'Music Assistant', 'Lidarr', 'slskd', 'Soulseek', 'MusicBrainz', 'TIDAL', 'Bandcamp', 'AudioMuse-AI', 'Anthropic', 'OpenAI', 'Gemini', 'Ollama', 'Discord', 'Telegram', 'ntfy', 'Apprise', 'Home Assistant', 'Docker', 'PostgreSQL', 'OpenSSL', 'Unraid', 'Synology', 'Kubernetes', 'Helm', 'Cloudflare', 'MIT', 'M3U', 'XSPF', 'CSV', 'MCP', 'API', 'HTTPS', 'digarr.env', '127.0.0.1:3000', 'WSL 2', 'PowerShell', 'Iulian Dita'];

function flatten(value, path = '', out = {}) {
  if (typeof value === 'string') out[path] = value;
  else for (const [key, child] of Object.entries(value)) flatten(child, path ? `${path}.${key}` : key, out);
  return out;
}
const english = flatten(copy.en);

test.each(locales.filter(locale => locale !== 'en'))('%s matches the English copy', locale => {
  const text = flatten(copy[locale]);
  expect(Object.keys(text)).toEqual(Object.keys(english));
  const wide = ['ja', 'ko', 'zh-CN'].includes(locale);
  const problems = [];
  for (const [key, source] of Object.entries(english)) {
    const value = text[key];
    const fixed = /\.(href|id)$|^works\.rows\.\d+\.names/.test(key);
    if (fixed ? value !== source : !value !== !source) problems.push(`${key}: must ${fixed ? 'stay as in English' : 'not be empty'}`);
    if (fixed) continue;
    if (source.length > 30 && value === source) problems.push(`${key}: not translated`);
    if (/[\u2013\u2014]|--/.test(value)) problems.push(`${key}: long dash`);
    for (const name of names) if (source.includes(name) && !value.includes(name)) problems.push(`${key}: ${name} is missing`);
  }
  const limit = (key, max) => { if (text[key].length > max) problems.push(`${key}: ${text[key].length} characters, at most ${max}`); };
  limit('meta.title', wide ? 45 : 75);
  for (const page of ['features', 'integrations', 'setup', 'faq']) limit(`${page}.metaTitle`, wide ? 42 : 62);
  for (const key of ['meta.description', 'features.description', 'integrations.description', 'setup.description', 'faq.description', 'about.description']) limit(key, wide ? 100 : 175);
  expect(problems).toEqual([]);
});
