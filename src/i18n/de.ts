import { links } from './shared';
import type { Copy } from './en';

export const de: Copy = {
  meta: {
    title: 'Digarr - Musik entdecken, selbst gehostet: Lidarr, Plex, Jellyfin',
    description: 'Musik entdecken auf dem eigenen Server: Digarr ist kostenlos, schaut sich an, was du hörst, und findet neue Künstler und Alben. Ohne dich kommt nichts dazu.',
  },
  ui: {
    skip: 'Zum Inhalt springen', home: 'Digarr-Startseite', mainNav: 'Hauptmenü', footerNav: 'Fußzeile', menu: 'Menü', language: 'Sprache',
    features: 'Funktionen', integrations: 'Integrationen', install: 'Installieren', faq: 'FAQ',
    copy: 'Befehl kopieren', copied: 'Kopiert', selected: 'Markiert, jetzt kopieren',
    source: 'Quellcode', about: 'Über Digarr', madeBy: 'Gemacht von Iulian Dita', otherProjects: 'Weitere Projekte', artNote: 'Illustrationen, keine echten Mikroskopaufnahmen',
  },
  hero: { lines: ['Da steckt', 'mehr drin'], text: 'Mit Digarr entdeckst du Musik auf deinem eigenen Server. Es schaut sich genau an, was du schon hörst, und findet Künstler und Alben, die du noch nicht kennst.', action: 'Digarr installieren' },
  steps: [
    { title: 'Am Anfang steht, was du hörst', text: 'Verbinde ListenBrainz, Last.fm, Spotify, Plex, Jellyfin, Emby, Subsonic oder Discogs. Noch kein Hörverlauf? Dann fang mit einem Künstler an, den du magst. Wenn du KI nutzt, kannst du auch nach einer Stimmung suchen.' },
    { title: 'Mehr als ein Weg zu suchen', text: 'Digarr folgt ähnlichen Künstlern, Genres und Stimmungen und bewertet die Funde. Die Gewichtung kannst du anpassen. Abgelehnte Künstler bleiben eine Weile weg, blockierte so lange, bis du sie wieder freigibst.' },
    { title: 'Ohne dich kommt nichts dazu', text: 'Hör in die Vorschau rein, dann nimm an, überspring, lehn ab oder blockier. Es gibt auch eine automatische Freigabe. Sie ist aus, bis du sie einschaltest.' },
    { title: 'Behalten oder einfach nur hören', text: 'Was du annimmst, geht an Lidarr oder slskd. Beide sind optional. Playlists brauchen keine Freigabe. Sie gehen an Spotify, Navidrome, Jellyfin, Emby, Plex oder Music Assistant.' },
  ],
  queue: {
    title: 'Du hast das letzte Wort',
    text: [
      'Jeder Fund wartet in einer Liste, bis du entscheidest. Auf der Karte siehst du, wie gut er passt, welche Genres es sind und wie viele der Studioalben du schon hast.',
      'Ein Klick auf Play, und die Vorschau läuft direkt dort. Geh die Liste als Raster durch, untereinander oder Karte für Karte.',
    ],
    link: 'Alle Funktionen ansehen',
    shotAlt: 'Die Vorschlagsliste von Digarr auf Englisch: Künstler in einem Raster, jeweils mit Bewertung, Genres, Play-Knopf und Knöpfen zum Ablehnen und Annehmen',
  },
  modes: {
    title: 'Gib die Richtung vor',
    text: 'Ein Scan fragt alle verbundenen Quellen auf einmal ab. Ein Entdeckungsmodus folgt einer einzigen Spur. Starte ihn, wenn dir danach ist, oder nach Zeitplan.',
    items: [
      { name: 'Künstler-Radio', text: 'Künstler, die einem ähneln, den du nennst.' },
      { name: 'Tag-Radio', text: 'Misch Genre-Tags und leg fest, wie stark jeder zählt.' },
      { name: 'Release-Radar', text: 'Neuerscheinungen rund um Künstler, denen du folgst.' },
      { name: 'Bibliothekslücken füllen', text: 'Studioalben, die dir von Künstlern aus deiner Bibliothek noch fehlen.' },
      { name: 'Künstlerbeziehungen', text: 'Bandmitglieder, gemeinsame Aufnahmen und Nebenprojekte. Geht ganz ohne Konto.' },
      { name: 'Ähnliche Nutzer', text: 'Was Leute mit deinem Geschmack auf ListenBrainz hören.' },
      { name: 'Labels', text: 'Künstler, die über ihre Plattenlabels zusammenhängen.' },
      { name: 'Charts', text: 'Was gerade beliebt ist, weltweit oder in einer Region.' },
    ],
    note: 'Manche Modi brauchen einen verbundenen Dienst. Digarr sagt dir, welchen.',
  },
  score: {
    title: 'Du siehst, warum',
    text: 'Öffne einen Vorschlag, und du siehst, wie seine Bewertung zustande kommt. Sie hat fünf Teile, hier mit ihren Startanteilen. Verschieb sie, wenn du es vertrauter magst oder schräger. Popularität kannst du als sechsten Teil dazunehmen.',
    parts: [
      { name: 'Konsens', text: 'Wie viele verschiedene Quellen den Künstler vorgeschlagen haben' },
      { name: 'Ähnlichkeit', text: 'Wie nah der Künstler an dem ist, was du hörst' },
      { name: 'Genre-Überschneidung', text: 'Wie viele der Genres es in deiner Bibliothek schon gibt' },
      { name: 'KI-Konfidenz', text: 'Wie sicher sich die KI war, falls du eine nutzt' },
      { name: 'Deine Entscheidungen', text: 'Wie oft du diese Genres annimmst' },
    ],
  },
  works: {
    title: 'Passt zu deinem Setup',
    text: 'Digarr macht eine Sache: Es findet Musik, die sich lohnt, und du entscheidest, was bleibt. Dein Player, dein Medienserver und dein Downloader bleiben, wie sie sind.',
    rows: [
      { label: 'Lernt von', names: ['ListenBrainz', 'Last.fm', 'Spotify', 'Plex', 'Jellyfin', 'Emby', 'Subsonic', 'Discogs'] },
      { label: 'Schickt Angenommenes an', names: ['Lidarr', 'slskd'] },
      { label: 'Schickt Playlists an', names: ['Spotify', 'Navidrome', 'Jellyfin', 'Emby', 'Plex', 'Music Assistant'] },
      { label: 'Kann KI nutzen von', names: ['Anthropic', 'OpenAI', 'Gemini', 'Ollama'] },
      { label: 'Benachrichtigt dich über', names: ['Discord', 'Telegram', 'ntfy', 'Apprise'] },
    ],
    note: 'Für Last.fm brauchst du ein kostenpflichtiges Konto bei Last.fm Pro. ListenBrainz ist kostenlos. Für Spotify brauchst du eine eigene kostenlose Entwickler-App, und wem sie gehört, der braucht Premium.',
    link: 'Was welcher Dienst kann',
  },
  install: {
    title: 'Hol es dir nach Hause',
    before: 'Du brauchst Docker und OpenSSL. Der Befehl startet einen Container mit eingebauter Datenbank. Erreichbar ist er nur von dem Rechner, auf dem er läuft.',
    windows: { text: 'Unter Windows führst du ihn in einer Shell von WSL 2 aus, nicht in PowerShell.', link: 'Anleitung für Docker Desktop', href: links.desktop },
    commandLabel: 'Installationsbefehl',
    after: ['Öffne 127.0.0.1:3000 und leg zuerst dein Konto an. Es wird zum Admin-Konto.', 'Behalte digarr.env und beide Volumes. In der Datei steht der Schlüssel zu deinen gespeicherten Zugangsdaten.'],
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
      { label: 'Home Assistant', href: links.homeAssistant },
    ],
  },
  ai: { title: 'KI, wenn du willst', text: 'Nimm Anthropic, OpenAI, Gemini oder ein lokales Modell über Ollama, oder lass KI ganz weg. Ein gehosteter Anbieter bekommt die Prompts. Mit einem lokalen Modell bleiben sie in deinem Netz.' },
  privacy: { title: 'Was deinen Server verlässt', text: 'Deine Datenbank bleibt bei dir. Verbundene Dienste bekommen trotzdem Anfragen, Metadatendienste bekommen Suchabfragen, und Vorschauen laden von ihren Anbietern. Alle, die du einlädst, haben ihre eigene Liste.' },
  notFound: { title: 'Seite nicht gefunden', text: 'Unter dieser Adresse gibt es nichts.', action: 'Zur Startseite' },

  features: {
    title: 'Funktionen', metaTitle: 'Funktionen: Musik entdecken, bewerten, Playlists',
    description: 'So findet Digarr neue Musik: Entdeckungsmodi, Bewertungen, Vorschauen, Stimmungen, Genres, Playlists, fehlende Alben, geteilte Server, API und Mitteilungen.',
    intro: 'Digarr findet Musik, und du entscheidest, was damit passiert. Es ist kein Downloader und kein vollwertiger Musikplayer. Es arbeitet mit denen, die du schon hast.',
    sections: [
      {
        id: 'review', title: 'Schnell entschieden',
        text: [
          'Zu jedem Vorschlag bekommst du eine Bewertung, die Genres, Streaming-Links und die Zahl der Studioalben, die du schon hast. Geh sie als Raster oder Liste durch, oder als Stapel: nach rechts wischen zum Annehmen, nach links zum Ablehnen.',
          'Vorschauen laufen direkt in der Karte. Sie kommen von Spotify, Apple Music oder Deezer, je nach Künstler und Einstellung.',
          'Ein abgelehnter Künstler bleibt 90 Tage weg, oder so lange, wie du es einstellst. Ein blockierter bleibt weg, bis du ihn wieder freigibst. Einen Grund kannst du angeben, musst du aber nicht.',
        ],
        links: [], shotAlt: 'Ein einzelner Vorschlag als große Karte auf Englisch, mit Bewertung, Streaming-Links und Knöpfen zum Ablehnen und Annehmen',
      },
      {
        id: 'modes', title: 'Einer Spur folgen',
        text: [
          'Neben dem normalen Scan gibt es Entdeckungsmodi: Künstler- und Tag-Radio, Neuerscheinungen, Verbindungen zwischen Bands, Plattenlabels, Charts, Leute mit ähnlichem Geschmack, deine gespeicherten Alben bei Spotify, deine Sterne auf einem Subsonic-Server und mehr.',
          'Starte einen Modus sofort oder lass ihn täglich, wöchentlich, monatlich oder nach eigenem Cron-Ausdruck laufen. Pausieren geht jederzeit.',
        ],
        links: [{ label: 'Rezepte zum Entdecken', href: links.recipes }], shotAlt: 'Die Seite mit den Entdeckungsmodi auf Englisch: zwei laufen nach Zeitplan, mehrere andere liefen vor Kurzem',
      },
      {
        id: 'mood', title: 'Beschreib eine Stimmung',
        text: ['Schreib, wonach dir ist, zum Beispiel Jazz für eine verregnete Nacht, und Digarr fragt deinen KI-Anbieter nach passenden Künstlern. Das ist die einzige Suche, die KI braucht.'],
        links: [], shotAlt: '',
      },
      {
        id: 'genres', title: 'Durch Genres streifen',
        text: [
          'Sieh nach, aus welchen Genres deine Bibliothek besteht. Jedes Genre hat eine eigene Seite: mit den Künstlern, die du schon hast, neuen Vorschlägen, aktuellen Trends und weniger bekannten Namen.',
          'Sag Digarr, welche Genres dir am wichtigsten sind, und sie rücken in der Liste nach vorn. Du kannst auch nach dem Jahrzehnt filtern, in dem ein Künstler angefangen hat.',
        ],
        links: [], shotAlt: 'Die Genre-Seite auf Englisch mit den Genres einer Bibliothek und der jeweiligen Zahl der Künstler',
      },
      {
        id: 'playlists', title: 'Playlists, die frisch bleiben',
        text: [
          'Stell dir einen Wochenrückblick oder einen Stimmungsmix zusammen und lass ihn nach Zeitplan erneuern. Schick ihn an Spotify, Navidrome, Jellyfin, Emby, Plex oder Music Assistant, oder lade ihn als M3U oder XSPF herunter.',
          'Eine Playlist zum Probehören nimmt je einen Titel von allen Künstlern, über die du noch nicht entschieden hast. Erst hören, dann annehmen.',
          'Ein Medienserver kann nur abspielen, was er hat. Playlists dorthin enthalten deshalb nur Musik, die schon in seiner Bibliothek liegt.',
        ],
        links: [{ label: 'So funktionieren Playlists', href: links.notifications }], shotAlt: 'Ein Stimmungsmix auf Englisch mit seinen Titeln und Knöpfen zum Erzeugen und zum Herunterladen als M3U oder XSPF',
      },
      {
        id: 'library', title: 'Finde die Lücken',
        text: [
          'Verbinde deine Bibliothek, und Digarr weiß, was du hast. Es listet die Studioalben auf, die dir von einem Künstler fehlen. Hak die an, die du willst, und Lidarr sucht genau diese und sonst nichts.',
          'Der Bibliothekszustand zeigt dir außerdem fehlende Metadaten, fehlende Dateien und doppelte Künstler.',
        ],
        links: [], shotAlt: 'Die Seite zum Bibliothekszustand auf Englisch mit Prüfungen auf fehlende Metadaten, nicht überwachte Künstler, fehlende Dateien und Duplikate',
      },
      {
        id: 'import', title: 'Bring eine Liste mit',
        text: ['Du hast eine CSV-, M3U- oder XSPF-Datei, eine Playlist bei Spotify oder dort Lieblingssongs gespeichert? Importier sie, und die Künstler landen als Vorschläge in deiner Liste.'],
        links: [], shotAlt: '',
      },
      {
        id: 'sharing', title: 'Ein Server für alle',
        text: [
          'Jeder hat eine eigene Liste, eigene Verbindungen und eigene Einstellungen. Lass andere direkt Musik hinzufügen, lass sie Anfragen schicken, die du freigibst, oder lass hohe Bewertungen von allein durch.',
          'Anmelden kann man sich mit einem lokalen Konto oder per Single Sign-on über OpenID Connect.',
        ],
        links: [{ label: 'So funktionieren Anfragen', href: links.sharing }], shotAlt: '',
      },
      {
        id: 'automation', title: 'Verbinde es mit dem Rest',
        text: [
          'Lass dich per Webhook, Discord, ntfy, Telegram oder Apprise benachrichtigen. Zeig auf einem Dashboard an, wie viele Vorschläge warten, oder nimm den besten mit Home Assistant vom Handy aus an.',
          'Es gibt eine REST-API mit persönlichen Tokens, die du einschränken und widerrufen kannst. Über MCP kann ein KI-Assistent deine Liste durchsehen, einen Scan starten oder einen Vorschlag annehmen.',
        ],
        links: [{ label: 'Home Assistant und Dashboards', href: links.dashboards }, { label: 'API', href: links.api }, { label: 'MCP', href: links.mcp }], shotAlt: '',
      },
      {
        id: 'yours', title: 'Richte es dir ein',
        text: ['Digarr spricht 15 Sprachen und hat helle und dunkle Designs. Du bestimmst, welche Karten auf deinem Dashboard liegen, wie groß sie sind und in welcher Reihenfolge. Die Anordnung hängt an deinem Konto und ist auf jedem Gerät dieselbe.'],
        links: [], shotAlt: '',
      },
    ],
  },

  integrations: {
    title: 'Integrationen', metaTitle: 'Integrationen: Lidarr, Plex, Jellyfin, Navidrome, Spotify',
    description: 'Was Digarr mit Lidarr, slskd, Plex, Jellyfin, Emby, Navidrome, Spotify, ListenBrainz, Last.fm, Music Assistant und KI-Anbietern wie Ollama macht.',
    intro: 'Verbinde so viele Dienste, wie du magst, oder fang mit einem an. Pflicht ist keiner.',
    table: {
      caption: 'Was welcher Dienst kann', service: 'Dienst', yes: 'Ja', no: 'Nein', experimental: 'experimentell',
      columns: { listening: 'Lernt deinen Geschmack', library: 'Kennt deine Bibliothek', approved: 'Bekommt Angenommenes', playlists: 'Bekommt Playlists', search: 'Suche' },
    },
    sections: [
      { title: 'Lidarr', text: ['Lidarr verwaltet eine Musiksammlung. Digarr hilft dir zu entscheiden, was hineingehört. Nimmst du einen Künstler an, trägt Digarr ihn mit deinem Qualitätsprofil und Ordner in Lidarr ein. Nimmst du ein Album an, sucht Lidarr nur dieses Album.', 'Digarr läuft auch ohne Lidarr.'], links: [{ label: 'Lidarr einrichten', href: links.lidarr }] },
      { title: 'slskd', text: ['Schick angenommene Künstler und Alben an slskd, den Soulseek-Client für Server. Zusammen mit Lidarr kann Digarr fertige Downloads prüfen und in deine Bibliothek importieren.'], links: [{ label: 'slskd einrichten', href: links.slskd }] },
      { title: 'Plex, Jellyfin und Emby', text: ['Dein Medienserver sagt Digarr, was du hörst und was du hast, und er kann Playlists empfangen. Bei Plex wählst du aus, welcher Nutzer du bist. So verändern andere im Haushalt deinen Geschmack nicht.'], links: [{ label: 'Plex einrichten', href: links.plex }] },
      { title: 'Navidrome und Subsonic', text: ['Digarr liest deine Bibliothek, deine Sterne und was du hörst, und schickt Playlists zurück. Künstler erkennt es zuerst an ihren MusicBrainz-Tags. Fehlen die, vergleicht es exakte Alben.'], links: [{ label: 'So funktioniert der Abgleich', href: links.subsonic }] },
      { title: 'Music Assistant', text: ['Nimm deine Bibliothek in Music Assistant als Ausgangspunkt und schick Playlists dorthin.'], links: [{ label: 'Music Assistant einrichten', href: links.musicAssistant }] },
      { title: 'ListenBrainz und Last.fm', text: ['Die beiden zeigen Digarr am klarsten, was du magst, und sie wissen, welche Künstler ähnlich klingen. Wenn du willst, werden angenommene Titel auch dort als Lieblingssongs markiert. Das ist aus, bis du es einschaltest.', 'Last.fm akzeptiert nur noch API-Schlüssel von kostenpflichtigen Konten bei Last.fm Pro. ListenBrainz ist kostenlos.'], links: [{ label: 'Was zurückgeschickt wird', href: links.scrobblers }] },
      { title: 'Spotify', text: ['Nutz deinen Hörverlauf, gespeicherte Alben, Künstler, denen du folgst, und Playlists, und schick neue Playlists zurück. Spotify verlangt, dass du eine eigene, kostenlose App registrierst. Wem sie gehört, der braucht Premium, und bis zu fünf Leute können sie nutzen.', 'Auf dem Rechner, auf dem Digarr läuft, klappt das über 127.0.0.1. Für andere Geräte verlangt Spotify eine HTTPS-Adresse.'], links: [{ label: 'Spotify einrichten', href: links.spotify }] },
      { title: 'Deezer und Discogs', text: ['Entdecke Musik über deinen Deezer Flow, deine Favoriten, Künstler, denen du folgst, und Playlists, mit deiner eigenen Deezer-App. Von Discogs kommen deine Sammlung, deine Wantlist und andere Künstler auf denselben Labels dazu.'], links: [{ label: 'Deezer einrichten', href: links.deezer }] },
      { title: 'KI-Anbieter', text: ['Anthropic, OpenAI, Gemini, Ollama oder jeder Dienst mit einer OpenAI-kompatiblen Schnittstelle. KI schlägt Künstler vor, erklärt, warum sie passen, und versteht Stimmungen. Alles andere geht auch ohne.'], links: [{ label: 'Ein lokales Modell nutzen', href: links.localAi }] },
      { title: 'Noch experimentell', text: ['TIDAL, Bandcamp und AudioMuse-AI bleiben ausgeblendet, bis ein Admin experimentelle Integrationen einschaltet. AudioMuse-AI vergleicht, wie deine Musik klingt. Der TIDAL-Login wurde noch nicht mit einem echten Konto getestet, Rückmeldungen sind also willkommen.'], links: [{ label: 'AudioMuse-AI einrichten', href: links.audiomuse }, { label: 'Discussions', href: links.discussions }] },
    ],
  },

  setup: {
    title: 'Digarr installieren', metaTitle: 'Installation: Docker, Unraid, Synology, Kubernetes',
    description: 'Digarr mit einem Docker-Befehl installieren, oder mit Docker Compose, Unraid, Synology, Kubernetes oder Home Assistant. Mit ersten Schritten, Updates und Backup.',
    intro: 'Ein Befehl, ein Container. Die Images laufen auf 64-Bit-Rechnern mit Intel, AMD und ARM.',
    quick: 'Der schnelle Weg',
    methodsTitle: 'Andere Wege',
    methods: [
      { title: 'Docker Compose', text: 'Empfohlen für einen Server, der bleiben soll. Nimm die eingebaute Datenbank in einem Container oder PostgreSQL in einem zweiten.', link: 'Anleitung für Docker', href: links.docker },
      { title: 'Docker Desktop', text: 'Zum Ausprobieren auf einem Rechner mit Windows oder macOS.', link: 'Anleitung für Docker Desktop', href: links.desktop },
      { title: 'Unraid', text: 'Öffne Community Applications und such nach Digarr.', link: 'Anleitung für Unraid', href: links.unraid },
      { title: 'Synology', text: 'Für DSM 7.1 und neuer, im Container Manager oder über SSH.', link: 'Anleitung für Synology', href: links.synology },
      { title: 'Kubernetes', text: 'Ein Helm-Chart mit eingebauter Datenbank, eigenem PostgreSQL oder einem, das bei dir schon läuft.', link: 'Zum Helm-Chart', href: links.kubernetes },
      { title: 'Home Assistant', text: 'Eine App für Home Assistant OS mit eingebauter Datenbank. Sie ist neu und noch experimentell.', link: 'Anleitung für Home Assistant', href: links.homeAssistant },
    ],
    firstTitle: 'Deine ersten Vorschläge',
    first: [
      { title: 'Leg dein Konto an', text: 'Das erste Konto wird zum Admin-Konto. Danach ist die Registrierung geschlossen.' },
      { title: 'Wähl einen Startpunkt', text: 'Die Einrichtung fragt, ob du Lidarr, Emby oder keins von beiden nutzt. Den KI-Schritt kannst du überspringen.' },
      { title: 'Verbinde, womit du hörst', text: 'Öffne Einstellungen, dann Verbindungen, und füg mindestens einen Dienst hinzu. ListenBrainz ist kostenlos und liefert schnell gute Ergebnisse. Last.fm auch, braucht aber ein kostenpflichtiges Pro-Konto.' },
      { title: 'Starte einen Scan', text: 'Klick auf Scan starten. Wenn die ersten Vorschläge da sind, hör in ein paar rein und entscheide.' },
    ],
    notes: [
      { title: 'Vom Handy aus', text: 'Mit dem Befehl oben bleibt Digarr auf einem Rechner. Um es von anderen Geräten zu öffnen, stell einen Reverse-Proxy mit HTTPS davor und sag Digarr seine öffentliche Adresse.', link: 'Zugriff von anderen Geräten', href: links.remote },
      { title: 'Updates', text: 'Der Tag latest ist immer das neueste Release. Der Tag stable wartet, bis ein Release eine Woche lang ohne Korrektur draußen ist. Mach in beiden Fällen vorher ein Backup.', link: 'So geht Backup und Update', href: links.update },
    ],
  },

  faq: {
    title: 'Fragen', metaTitle: 'FAQ: Lidarr, KI, Spotify, Datenschutz und Kosten',
    description: 'Lädt Digarr Musik herunter? Brauchst du Lidarr, KI oder Spotify Premium? Was verlässt deinen Server? Kurze Antworten zum Musikentdecken auf dem eigenen Server.',
    homeTitle: 'Gute Fragen', more: 'Mehr Fragen und Antworten',
    items: [
      { q: 'Lädt Digarr Musik herunter?', a: 'Nein. Es findet und sortiert Vorschläge. Nimmst du einen an, kann Digarr ihn an Lidarr oder slskd weitergeben. Was dort passiert, hängt von deiner Einrichtung ab.' },
      { q: 'Brauche ich Lidarr?', a: 'Nein. Auch ohne kannst du Künstler entdecken, reinhören, den Überblick behalten und Playlists an deinen Medienserver oder Spotify schicken.' },
      { q: 'Brauche ich KI?', a: 'Nein. Digarr kommt allein mit ListenBrainz, Last.fm und deiner Bibliothek aus. Mit KI gibt es mehr Vorschläge, Erklärungen und die Suche nach Stimmung.' },
      { q: 'Was kostet es?', a: 'Digarr ist kostenlos und Open Source unter der MIT-Lizenz. Eine Bezahlversion gibt es nicht. Wenn du einen gehosteten KI-Anbieter nimmst, zahlst du dort, was du verbrauchst.' },
      { q: 'Ersetzt Digarr meinen Player oder Lidarr?', a: 'Nein. Es arbeitet mit ihnen zusammen. Digarr findet Musik, und du entscheidest, was bleibt. Abspielen, Herunterladen und Sortieren übernehmen weiter die Apps, die du schon nutzt.' },
      { q: 'Was ist der Unterschied zwischen Digarr und Lidarr?', a: 'Lidarr kümmert sich um eine Sammlung: Es behält Künstler im Blick, findet Releases und hält Dateien in Ordnung. Digarr kommt davor. Es findet heraus, welche Künstler sich lohnen könnten, und lässt dich reinhören und entscheiden.' },
      { q: 'Ersetzt es Spotify?', a: 'Nur beim Entdecken. Digarr schlägt Musik vor und baut Playlists, streamt aber selbst keine ganzen Songs. Gehört wird in deinem gewohnten Player.' },
      { q: 'Brauche ich Spotify Premium?', a: 'Nur wenn du Spotify verbinden willst. Spotify verlangt Premium von der Person, der die registrierte App gehört. Alle anderen Dienste gehen ohne.' },
      { q: 'Ich habe keinen Hörverlauf. Geht es trotzdem?', a: 'Ja. Nenn ein paar Künstler, die du magst, importier eine Liste oder beschreib eine Stimmung, wenn du KI nutzt. Mit einem Hörverlauf werden die Vorschläge nach und nach besser.' },
      { q: 'Müllt es mir nachts die Festplatte voll?', a: 'Nur wenn du es so willst. Die automatische Freigabe ist standardmäßig aus. Schaltest du sie ein, legst du fest, ab welcher Bewertung etwas durchkommt.' },
      { q: 'Was verlässt meinen Server?', a: 'Deine Datenbank bleibt bei dir. Verbundene Dienste bekommen die Anfragen, die sie brauchen, MusicBrainz und ähnliche Dienste bekommen Künstlerabfragen, und Vorschauen kommen von ihren Anbietern. Ein gehosteter KI-Anbieter bekommt eine Zusammenfassung deines Geschmacks. Mit einem lokalen Modell bleibt sie zu Hause.' },
      { q: 'Stimmen die Vorschläge immer?', a: 'Nein. KI kann Künstler nennen, die es nicht gibt, und ein Künstler kann dem falschen Eintrag zugeordnet werden. Prüf den Namen und hör rein, bevor du annimmst.' },
      { q: 'Können Familie und Freunde es auch nutzen?', a: 'Ja. Alle haben ein eigenes Konto und eine eigene Liste. Du entscheidest, wer direkt Musik hinzufügen darf und wer erst eine Anfrage schickt.' },
      { q: 'Läuft es auf einem Raspberry Pi oder NAS?', a: 'Es gibt Images für 64-Bit-ARM sowie für Intel und AMD, und Anleitungen für Synology und Unraid. Rechne mit etwa 1 GB freiem Arbeitsspeicher.' },
      { q: 'Wie entsteht Digarr?', a: 'Der Großteil des Codes und der Tests ist KI-generiert. Ein Mensch gibt die Richtung vor und prüft die Änderungen. Der Quellcode ist öffentlich, du kannst also selbst nachsehen.' },
      { q: 'Gibt es Alternativen?', a: 'Ja, und manche passen vielleicht besser zu dir. Die Dokumentation nennt andere Musikprojekte zum Selbsthosten und worauf du bei der Wahl achten kannst.' },
    ],
    links: [{ label: 'In den Discussions fragen', href: links.discussions }, { label: 'Bekannte Einschränkungen', href: links.limits }, { label: 'Andere Musikprojekte zum Selbsthosten', href: links.comparison }],
  },

  about: {
    title: 'Über Digarr', description: 'Wer Digarr macht, wie die App zum Musikentdecken entsteht, was diese Website erfasst und wo du Hilfe bekommst oder Fehler melden kannst.',
    sections: [
      { title: 'Das Projekt', text: ['Digarr findet Künstler und Alben anhand deines Hörverlaufs oder einer Stimmung. Du prüfst jeden Vorschlag und schickst, was dir gefällt, an Lidarr, slskd oder in eine Playlist. Es läuft auf deinem eigenen Server, in 15 Sprachen.', 'Digarr ist kostenlos und Open Source unter der MIT-Lizenz. Der Großteil des Codes und der Tests ist KI-generiert. Ein Mensch gibt die Richtung vor und prüft die Änderungen.'], links: [{ label: 'Quellcode', href: links.project }, { label: 'Lizenz', href: links.license }, { label: 'Dokumentation (Englisch)', href: links.docs }] },
      { title: 'Hilfe und Kontakt', text: ['Fragen gehören in die Discussions, Fehler in die Issues. Sicherheitsprobleme melde bitte vertraulich.'], links: [{ label: 'Discussions', href: links.discussions }, { label: 'Issues', href: links.issues }, { label: 'Sicherheitsproblem melden', href: links.security }] },
      { title: 'Diese Website', text: ['Cloudflare hostet diese Website und verarbeitet jede Anfrage, auch deine IP-Adresse. Cloudflare Web Analytics zählt Seitenaufrufe und misst Ladezeiten, ohne Cookies.', 'Hier gibt es keine Konten, Formulare oder Werbung. Schriften und Bilder kommen von dieser Website. Deinen Digarr-Server kann sie nicht sehen.', 'Die Nahaufnahmen auf der Startseite sind KI-generierte Illustrationen, keine echten Mikroskopaufnahmen. Die Bilder der App sind echte Screenshots.', 'Die Übersetzungen sind maschinell erstellt. Wenn etwas komisch klingt, sag uns bitte Bescheid.'], links: [{ label: 'Datenschutzerklärung von Cloudflare', href: links.cloudflarePrivacy }, { label: 'Quellcode der Website', href: links.siteSource }, { label: 'Fehler melden', href: links.siteIssues }] },
      { title: 'Wer dahintersteckt', text: ['Iulian Dita macht Digarr und ein paar andere Apps zum Selbsthosten.'], links: [{ label: 'iuliandita.com', href: links.creator }, { label: 'Weitere Projekte', href: links.otherProjects }] },
    ],
  },
};
