import { links } from './shared';

export const en = {
  meta: {
    title: 'Digarr - self-hosted music discovery',
    description: "Digarr looks at what you already play and finds artists and albums you haven't heard. You host it, and nothing is added without you.",
  },
  ui: {
    skip: 'Skip to content', home: 'Digarr homepage', mainNav: 'Main', footerNav: 'Footer', install: 'Install', language: 'Language',
    copy: 'Copy the command', copied: 'Copied', selected: 'Selected, now copy it',
    source: 'Source code', about: 'About', madeBy: 'Made by Iulian Dita', otherProjects: 'Other projects', artNote: 'Illustrations, not real micrographs',
  },
  hero: { lines: ['There is more', 'in there'], text: "Digarr is self-hosted music discovery. It looks closely at what you already play and finds artists and albums you haven't heard.", action: 'Install Digarr' },
  steps: [
    { title: 'It starts with what you play', text: 'Connect ListenBrainz, Last.fm, Spotify, Plex, Jellyfin, Emby, Subsonic or Discogs. With no history yet, search by mood or by an artist you like.' },
    { title: 'Several ways to look', text: 'Digarr follows similar artists, genres and moods, and scores what it finds. You can tune the scoring. Rejected artists stay away for a while, blocked ones until you unblock them.' },
    { title: 'Nothing is added without you', text: 'Play a preview, then approve, skip, reject or block. Automatic approval exists, and it is off until you turn it on.' },
    { title: 'Keep it, or just listen', text: 'Approved picks go to Lidarr or slskd, and neither is required. Playlists need no approval. They go to Spotify, Navidrome, Jellyfin, Emby, Plex or Music Assistant.' },
  ],
  install: {
    title: 'Run your own',
    before: 'You need Docker and OpenSSL. This starts one container with the database included, and only the computer it runs on can reach it.',
    commandLabel: 'Install command',
    after: ['Open localhost:3000 and create your account first. It becomes the admin.', 'Keep digarr.env and both volumes. The file holds the key to your saved service logins.'],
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
    ],
  },
  ai: { title: 'AI if you want it', text: 'Use Anthropic, OpenAI, Gemini or a local model through Ollama, or leave AI off. A hosted provider receives the discovery prompts. A local model keeps them on your network.' },
  privacy: { title: 'What leaves your server', text: 'Your database stays with you. The services you connect still receive requests, metadata services receive lookups, and previews load from their providers. Everyone you invite gets their own queue.' },
  notFound: { title: 'Page not found', text: 'There is nothing at this address.', action: 'Go to the homepage' },
  about: {
    title: 'About Digarr', description: 'Who makes Digarr, how it is built, what this website records, and where to get help.',
    sections: [
      { title: 'The project', text: ['Digarr finds artists and albums from your listening history or a mood. You review each suggestion and send what you like to Lidarr, slskd or a playlist. It runs on your own server, in 15 languages.', 'It is free and open source under the MIT license. Most code and tests are AI-generated, with a human setting direction and reviewing changes.'], links: [{ label: 'Source code', href: links.project }, { label: 'License', href: links.license }, { label: 'Documentation', href: links.docs }] },
      { title: 'Help and contact', text: ['Ask questions in Discussions and report bugs as issues. Please report security problems privately.'], links: [{ label: 'Discussions', href: links.discussions }, { label: 'Issues', href: links.issues }, { label: 'Report a security problem', href: links.security }] },
      { title: 'This website', text: ['Cloudflare hosts this site and handles every request to it, including your IP address. Cloudflare Web Analytics counts page views and measures loading times without cookies.', 'There are no accounts, forms or ads here. Fonts and pictures come from this site. The site cannot see your Digarr server.', 'The close-ups on the homepage are AI-generated illustrations, not real micrographs. The dashboard picture is a real screenshot.'], links: [{ label: "Cloudflare's privacy policy", href: links.cloudflarePrivacy }, { label: 'Website source code', href: links.siteSource }] },
      { title: 'Who makes it', text: ['Iulian Dita makes Digarr and a few other self-hosted apps.'], links: [{ label: 'iuliandita.com', href: links.creator }, { label: 'Other projects', href: links.otherProjects }] },
    ],
  },
};
export type Copy = typeof en;
