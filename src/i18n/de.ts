import { links } from './shared';
import type { Copy } from './en';

export const de: Copy = {
  meta: {
    title: 'Digarr - Musik entdecken, selbst gehostet',
    description: 'Digarr schaut sich an, was du schon hörst, und findet Künstler und Alben, die du noch nicht kennst. Du hostest es selbst, und ohne dich kommt nichts dazu.',
  },
  ui: {
    skip: 'Zum Inhalt springen', home: 'Digarr-Startseite', mainNav: 'Hauptmenü', footerNav: 'Fußzeile', install: 'Installieren', language: 'Sprache',
    copy: 'Befehl kopieren', copied: 'Kopiert', selected: 'Markiert, jetzt kopieren',
    source: 'Quellcode', about: 'Über Digarr', madeBy: 'Gemacht von Iulian Dita', otherProjects: 'Weitere Projekte', artNote: 'Illustrationen, keine echten Mikroskopaufnahmen',
  },
  hero: { lines: ['Da steckt', 'mehr drin'], text: 'Mit Digarr entdeckst du Musik auf deinem eigenen Server. Es schaut sich genau an, was du schon hörst, und findet Künstler und Alben, die du noch nicht kennst.', action: 'Digarr installieren' },
  steps: [
    { title: 'Am Anfang steht, was du hörst', text: 'Verbinde ListenBrainz, Last.fm, Spotify, Plex, Jellyfin, Emby, Subsonic oder Discogs. Noch kein Hörverlauf? Dann such nach einer Stimmung oder einem Künstler, den du magst.' },
    { title: 'Mehr als ein Weg zu suchen', text: 'Digarr folgt ähnlichen Künstlern, Genres und Stimmungen und bewertet die Funde. Die Gewichtung kannst du anpassen. Abgelehnte Künstler bleiben eine Weile weg, blockierte so lange, bis du sie wieder freigibst.' },
    { title: 'Ohne dich kommt nichts dazu', text: 'Hör in die Vorschau rein, dann nimm an, überspring, lehn ab oder blockier. Es gibt auch eine automatische Freigabe. Sie ist aus, bis du sie einschaltest.' },
    { title: 'Behalten oder einfach nur hören', text: 'Was du annimmst, geht an Lidarr oder slskd. Beide sind optional. Playlists brauchen keine Freigabe. Sie gehen an Spotify, Navidrome, Jellyfin, Emby, Plex oder Music Assistant.' },
  ],
  install: {
    title: 'Hol es dir nach Hause',
    before: 'Du brauchst Docker und OpenSSL. Der Befehl startet einen Container mit eingebauter Datenbank. Erreichbar ist er nur von dem Rechner, auf dem er läuft.',
    commandLabel: 'Installationsbefehl',
    after: ['Öffne localhost:3000 und leg zuerst dein Konto an. Es wird zum Admin-Konto.', 'Behalte digarr.env und beide Volumes. In der Datei steht der Schlüssel zu deinen gespeicherten Zugangsdaten.'],
    backup: { text: 'Mach vor jedem Update ein Backup.', link: 'So geht Backup und Update', href: links.update },
    shotAlt: 'Das Digarr-Dashboard auf Englisch mit einem vorgeschlagenen Künstler, einem Vorschau-Player und Knöpfen zum Ablehnen, Überspringen und Annehmen',
  },
  guides: {
    title: 'Anders installieren',
    items: [
      { label: 'Docker Compose und PostgreSQL', href: links.docker },
      { label: 'Zugriff von anderen Geräten', href: links.remote },
      { label: 'Docker Desktop unter Windows und macOS', href: links.desktop },
      { label: 'Unraid', href: links.unraid },
      { label: 'Synology', href: links.synology },
      { label: 'Kubernetes', href: links.kubernetes },
    ],
  },
  ai: { title: 'KI, wenn du willst', text: 'Nimm Anthropic, OpenAI, Gemini oder ein lokales Modell über Ollama, oder lass KI ganz weg. Ein gehosteter Anbieter bekommt die Prompts. Mit einem lokalen Modell bleiben sie in deinem Netz.' },
  privacy: { title: 'Was deinen Server verlässt', text: 'Deine Datenbank bleibt bei dir. Verbundene Dienste bekommen trotzdem Anfragen, Metadatendienste bekommen Suchabfragen, und Vorschauen laden von ihren Anbietern. Alle, die du einlädst, haben ihre eigene Liste.' },
  notFound: { title: 'Seite nicht gefunden', text: 'Unter dieser Adresse gibt es nichts.', action: 'Zur Startseite' },
  about: {
    title: 'Über Digarr', description: 'Wer Digarr macht, wie es entsteht, was diese Website erfasst und wo du Hilfe bekommst.',
    sections: [
      { title: 'Das Projekt', text: ['Digarr findet Künstler und Alben anhand deines Hörverlaufs oder einer Stimmung. Du prüfst jeden Vorschlag und schickst, was dir gefällt, an Lidarr, slskd oder in eine Playlist. Es läuft auf deinem eigenen Server, in 15 Sprachen.', 'Digarr ist kostenlos und Open Source unter der MIT-Lizenz. Der Großteil des Codes und der Tests ist KI-generiert. Ein Mensch gibt die Richtung vor und prüft die Änderungen.'], links: [{ label: 'Quellcode', href: links.project }, { label: 'Lizenz', href: links.license }, { label: 'Dokumentation (Englisch)', href: links.docs }] },
      { title: 'Hilfe und Kontakt', text: ['Fragen gehören in die Discussions, Fehler in die Issues. Sicherheitsprobleme melde bitte vertraulich.'], links: [{ label: 'Discussions', href: links.discussions }, { label: 'Issues', href: links.issues }, { label: 'Sicherheitsproblem melden', href: links.security }] },
      { title: 'Diese Website', text: ['Cloudflare hostet diese Website und verarbeitet jede Anfrage, auch deine IP-Adresse. Cloudflare Web Analytics zählt Seitenaufrufe und misst Ladezeiten, ohne Cookies.', 'Hier gibt es keine Konten, Formulare oder Werbung. Schriften und Bilder kommen von dieser Website. Deinen Digarr-Server kann sie nicht sehen.', 'Die Nahaufnahmen auf der Startseite sind KI-generierte Illustrationen, keine echten Mikroskopaufnahmen. Das Bild vom Dashboard ist ein echter Screenshot.'], links: [{ label: 'Datenschutzerklärung von Cloudflare', href: links.cloudflarePrivacy }, { label: 'Quellcode der Website', href: links.siteSource }] },
      { title: 'Wer dahintersteckt', text: ['Iulian Dita macht Digarr und ein paar andere Apps zum Selbsthosten.'], links: [{ label: 'iuliandita.com', href: links.creator }, { label: 'Weitere Projekte', href: links.otherProjects }] },
    ],
  },
};
