import { links } from './shared';
import type { Copy } from './en';

export const nl: Copy = {
  meta: {
    title: 'Digarr - selfhosted muziek ontdekken met Lidarr, Plex en Jellyfin',
    description: 'Gratis en selfhosted nieuwe muziek ontdekken. Digarr kijkt naar wat je al draait en vindt artiesten en albums die je nog niet kent. Jij beslist wat erbij komt.',
  },
  ui: {
    skip: 'Naar de inhoud', home: 'Startpagina van Digarr', mainNav: 'Hoofdmenu', footerNav: 'Voettekst', menu: 'Menu', language: 'Taal',
    features: 'Functies', integrations: 'Integraties', install: 'Installeren', faq: 'FAQ',
    copy: 'Kopieer de opdracht', copied: 'Gekopieerd', selected: 'Geselecteerd, nu kopiëren',
    source: 'Broncode', about: 'Over Digarr', madeBy: 'Gemaakt door Iulian Dita', otherProjects: 'Andere projecten', artNote: 'Illustraties, geen echte microscoopfoto\'s',
  },
  hero: { lines: ['Er zit nog', 'meer in'], text: 'Met Digarr ontdek je muziek vanaf je eigen server. Het kijkt goed naar wat je al draait en vindt artiesten en albums die je nog niet kent.', action: 'Digarr installeren' },
  steps: [
    { title: 'Het begint met wat je draait', text: 'Koppel ListenBrainz, Last.fm, Spotify, Plex, Jellyfin, Emby, Subsonic of Discogs. Nog geen luistergeschiedenis? Begin dan met een artiest die je goed vindt. Gebruik je AI, dan kun je ook op een sfeer zoeken.' },
    { title: 'Meer manieren om te zoeken', text: 'Digarr volgt vergelijkbare artiesten, genres en sferen, en geeft elke vondst een score. Hoe die score werkt, kun je aanpassen. Afgewezen artiesten blijven een tijdje weg, geblokkeerde tot je de blokkade opheft.' },
    { title: 'Er komt niets bij zonder jou', text: 'Luister naar een fragment en keur goed, sla over, wijs af of blokkeer. Automatisch goedkeuren kan ook. Dat staat uit tot je het aanzet.' },
    { title: 'Bewaren, of alleen luisteren', text: 'Wat je goedkeurt, gaat naar Lidarr of slskd. Geen van beide is verplicht. Playlists hoef je niet goed te keuren. Die gaan naar Spotify, Navidrome, Jellyfin, Emby, Plex of Music Assistant.' },
  ],
  queue: {
    title: 'Jij hebt het laatste woord',
    text: [
      'Elke vondst blijft in een wachtrij staan tot jij beslist. Op de kaart zie je hoe goed de artiest bij je past, welke genres erbij horen en hoeveel van de studioalbums je al hebt.',
      'Druk op play en je hoort meteen een fragment. Loop de wachtrij door als raster, als lijst of kaart voor kaart.',
    ],
    link: 'Bekijk alles wat het kan',
    shotAlt: 'De wachtrij van Digarr in het Engels: voorgestelde artiesten in een raster, elk met een score, genres, een afspeelknop en knoppen om af te wijzen en goed te keuren',
  },
  modes: {
    title: 'Kies een richting',
    text: 'Een scan vraagt al je gekoppelde bronnen tegelijk. Een ontdekkingsmodus volgt één spoor. Start hem wanneer je zin hebt, of zet hem in een schema.',
    items: [
      { name: 'Artiest-radio', text: 'Artiesten die lijken op iemand die jij noemt.' },
      { name: 'Tag-radio', text: 'Meng genretags en bepaal hoe zwaar elke tag telt.' },
      { name: 'Releaseradar', text: 'Nieuwe releases rond artiesten die je volgt.' },
      { name: 'Bibliotheek aanvullen', text: 'Studioalbums die je nog mist van artiesten die je al hebt.' },
      { name: 'Artiestenrelaties', text: 'Bandleden, samenwerkingen en zijprojecten. Werkt zonder account.' },
      { name: 'Vergelijkbare gebruikers', text: 'Wat mensen met jouw smaak draaien op ListenBrainz.' },
      { name: 'Labels', text: 'Artiesten die via hun platenlabel met elkaar te maken hebben.' },
      { name: 'Hitlijsten', text: 'Wat nu populair is, wereldwijd of in één regio.' },
    ],
    note: 'Sommige modi hebben een gekoppelde dienst nodig. Digarr vertelt je welke.',
  },
  score: {
    title: 'Je ziet waarom',
    text: 'Open een suggestie en je ziet hoe de score is opgebouwd. Er zijn vijf onderdelen, en met deze verdeling begin je. Verschuif ze als je het veiliger wilt, of juist vreemder. Populariteit kun je als zesde toevoegen.',
    parts: [
      { name: 'Consensus', text: 'Hoeveel verschillende bronnen de artiest voorstelden' },
      { name: 'Gelijkenis', text: 'Hoe dicht de artiest ligt bij wat je draait' },
      { name: 'Genre-overlap', text: 'Hoeveel van de genres al in je bibliotheek zitten' },
      { name: 'AI-vertrouwen', text: 'Hoe zeker de AI was, als je die gebruikt' },
      { name: 'Jouw keuzes', text: 'Hoe vaak je deze genres goedkeurt' },
    ],
  },
  works: {
    title: 'Werkt met wat je al draait',
    text: 'Digarr doet één ding: het vindt muziek die de moeite waard is en laat jou beslissen wat je houdt. Je speler, mediaserver en downloader blijven zoals ze zijn.',
    rows: [
      { label: 'Leert van', names: ['ListenBrainz', 'Last.fm', 'Spotify', 'Plex', 'Jellyfin', 'Emby', 'Subsonic', 'Discogs'] },
      { label: 'Stuurt goedgekeurde muziek naar', names: ['Lidarr', 'slskd'] },
      { label: 'Stuurt playlists naar', names: ['Spotify', 'Navidrome', 'Jellyfin', 'Emby', 'Plex', 'Music Assistant'] },
      { label: 'Kan AI gebruiken van', names: ['Anthropic', 'OpenAI', 'Gemini', 'Ollama'] },
      { label: 'Stuurt je meldingen via', names: ['Discord', 'Telegram', 'ntfy', 'Apprise'] },
    ],
    note: 'Voor Last.fm heb je een betaald account bij Last.fm Pro nodig. ListenBrainz is gratis. Voor Spotify heb je een eigen gratis ontwikkelaarsapp nodig, en de eigenaar daarvan heeft Premium nodig.',
    link: 'Wat elke dienst kan',
  },
  install: {
    title: 'Haal het in huis',
    before: 'Je hebt Docker en OpenSSL nodig. Deze opdracht start één container met de database erin. Alleen de computer waarop hij draait, kan erbij.',
    windows: { text: 'Op Windows voer je hem uit in een WSL 2-shell, niet in PowerShell.', link: 'Handleiding voor Docker Desktop', href: links.desktop },
    commandLabel: 'Installatieopdracht',
    after: ['Open 127.0.0.1:3000 en maak eerst je account aan. Dat wordt het beheerdersaccount.', 'Bewaar digarr.env en beide volumes. In dat bestand staat de sleutel tot je opgeslagen inloggegevens.'],
    backup: { text: 'Maak voor elke update een back-up.', link: 'Zo maak je een back-up en werk je bij', href: links.update },
    shotAlt: 'Het dashboard van Digarr in het Engels met één voorgestelde artiest, een speler voor fragmenten en knoppen om af te wijzen, over te slaan en goed te keuren',
  },
  guides: {
    title: 'Anders installeren',
    items: [
      { label: 'Docker Compose en PostgreSQL', href: links.docker },
      { label: 'Toegang vanaf andere apparaten', href: links.remote },
      { label: 'Docker Desktop op Windows en macOS', href: links.desktop },
      { label: 'Unraid', href: links.unraid },
      { label: 'Synology', href: links.synology },
      { label: 'Kubernetes', href: links.kubernetes },
      { label: 'Home Assistant', href: links.homeAssistant },
    ],
  },
  ai: { title: 'AI, als je dat wilt', text: 'Gebruik Anthropic, OpenAI, Gemini of een lokaal model via Ollama, of laat AI uit. Een gehoste aanbieder krijgt de prompts te zien. Met een lokaal model blijven ze in je eigen netwerk.' },
  privacy: { title: 'Wat je server verlaat', text: 'Je database blijft bij jou. De diensten die je koppelt krijgen wel verzoeken, metadatadiensten krijgen zoekopdrachten en fragmenten worden geladen bij hun aanbieders. Iedereen die je uitnodigt, krijgt een eigen wachtrij.' },
  notFound: { title: 'Pagina niet gevonden', text: 'Op dit adres staat niets.', action: 'Naar de startpagina' },

  features: {
    title: 'Functies', metaTitle: 'Functies: muziek ontdekken, scores en playlists',
    description: 'Zo vindt Digarr nieuwe muziek: ontdekkingsmodi, scores, fragmenten, sferen, genres, playlists, ontbrekende albums, gedeelde servers, API en meldingen.',
    intro: 'Digarr vindt muziek en jij beslist wat ermee gebeurt. Het is geen downloader en geen volwaardige muziekspeler. Het werkt samen met wat je al hebt.',
    sections: [
      {
        id: 'review', title: 'Snel beslissen',
        text: [
          'Bij elke suggestie zie je een score, genres, streaminglinks en het aantal studioalbums dat je al hebt. Bekijk ze als raster of lijst, of als stapel: veeg naar rechts om goed te keuren, naar links om af te wijzen.',
          'Fragmenten speel je af in de kaart zelf. Ze komen van Spotify, Apple Music of Deezer, afhankelijk van de artiest en je instellingen.',
          'Een afgewezen artiest blijft 90 dagen weg, of zo lang als jij instelt. Een geblokkeerde artiest blijft weg tot je de blokkade opheft. Een reden opgeven mag, maar hoeft niet.',
        ],
        links: [], shotAlt: 'Eén suggestie als grote kaart in het Engels, met een score, streaminglinks en knoppen om af te wijzen en goed te keuren',
      },
      {
        id: 'modes', title: 'Volg één spoor',
        text: [
          'Naast de gewone scan zijn er ontdekkingsmodi: artiest- en tag-radio, nieuwe releases, banden tussen muzikanten, platenlabels, hitlijsten, mensen met dezelfde smaak, je opgeslagen albums op Spotify, je sterren op een Subsonic-server en meer.',
          'Start er nu een, of laat hem dagelijks, wekelijks, maandelijks of volgens je eigen cron-expressie draaien. Pauzeren kan altijd.',
        ],
        links: [{ label: 'Recepten om te ontdekken', href: links.recipes }], shotAlt: 'De pagina met ontdekkingsmodi in het Engels, met twee ingeplande modi en een aantal die kort geleden draaiden',
      },
      {
        id: 'mood', title: 'Beschrijf een sfeer',
        text: ['Typ waar je zin in hebt, zoals jazz voor een late regenachtige avond, en Digarr vraagt je AI-aanbieder om artiesten die daarbij passen. Dit is de enige zoekfunctie die AI nodig heeft.'],
        links: [], shotAlt: '',
      },
      {
        id: 'genres', title: 'Dwaal door genres',
        text: [
          'Bekijk uit welke genres je bibliotheek bestaat. Elk genre heeft een eigen pagina met de artiesten die je al hebt, nieuwe suggesties, wat nu in trek is en minder bekende namen.',
          'Vertel Digarr welke genres je het belangrijkst vindt en ze schuiven naar voren in de wachtrij. Je kunt ook filteren op het decennium waarin een artiest begon.',
        ],
        links: [], shotAlt: 'De genrepagina in het Engels met de genres van een bibliotheek en het aantal artiesten per genre',
      },
      {
        id: 'playlists', title: 'Playlists die vers blijven',
        text: [
          'Maak een weekoverzicht of een sfeermix en laat die volgens een schema verversen. Stuur hem naar Spotify, Navidrome, Jellyfin, Emby, Plex of Music Assistant, of download hem als M3U of XSPF.',
          'Een playlist om te proefluisteren pakt één nummer van elke artiest die nog op je beslissing wacht. Eerst luisteren, later goedkeuren.',
          'Een mediaserver kan alleen afspelen wat erop staat. Playlists die je daarheen stuurt, bevatten dus muziek die al in die bibliotheek zit.',
        ],
        links: [{ label: 'Zo werken playlists', href: links.notifications }], shotAlt: 'Een sfeermix in het Engels met de nummers en knoppen om hem te genereren of te downloaden als M3U of XSPF',
      },
      {
        id: 'library', title: 'Vind de gaten',
        text: [
          'Koppel je bibliotheek en Digarr weet wat je hebt. Het zet op een rij welke studioalbums je van een artiest mist. Vink aan welke je wilt, en Lidarr zoekt die en verder niets.',
          'Bibliotheekgezondheid wijst je ook op ontbrekende metadata, ontbrekende bestanden en dubbele artiesten.',
        ],
        links: [], shotAlt: 'De pagina Bibliotheekgezondheid in het Engels, met controles op ontbrekende metadata, niet-gevolgde artiesten, ontbrekende bestanden en dubbelen',
      },
      {
        id: 'import', title: 'Neem een lijst mee',
        text: ['Heb je een CSV-, M3U- of XSPF-bestand, een playlist op Spotify of nummers die je daar leuk vindt? Importeer ze en de artiesten komen als suggesties in je wachtrij.'],
        links: [], shotAlt: '',
      },
      {
        id: 'sharing', title: 'Deel één server',
        text: [
          'Iedereen krijgt een eigen wachtrij, eigen koppelingen en eigen instellingen. Laat mensen zelf muziek toevoegen, laat ze verzoeken sturen die jij goedkeurt, of laat hoge scores vanzelf door.',
          'Inloggen kan met een lokaal account of met single sign-on via OpenID Connect.',
        ],
        links: [{ label: 'Zo werken verzoeken', href: links.sharing }], shotAlt: '',
      },
      {
        id: 'automation', title: 'Koppel het aan de rest',
        text: [
          'Krijg meldingen via webhooks, Discord, ntfy, Telegram of Apprise. Zet het aantal wachtende suggesties op een dashboard, of keur de beste goed vanaf je telefoon met Home Assistant.',
          'Er is een REST API met persoonlijke tokens die je kunt beperken en intrekken. Via MCP kan een AI-assistent je wachtrij bekijken, een scan starten of een suggestie goedkeuren.',
        ],
        links: [{ label: 'Home Assistant en dashboards', href: links.dashboards }, { label: 'API', href: links.api }, { label: 'MCP', href: links.mcp }], shotAlt: '',
      },
      {
        id: 'yours', title: 'Maak het van jou',
        text: ['Digarr spreekt 15 talen en heeft lichte en donkere thema\'s. Kies welke kaarten op je dashboard staan, hoe groot ze zijn en in welke volgorde. De indeling hoort bij je account en is op elk apparaat hetzelfde.'],
        links: [], shotAlt: '',
      },
    ],
  },

  integrations: {
    title: 'Integraties', metaTitle: 'Integraties: Lidarr, Plex, Jellyfin, Navidrome, Spotify',
    description: 'Wat Digarr doet met Lidarr, slskd, Plex, Jellyfin, Emby, Navidrome, Spotify, ListenBrainz, Last.fm, Music Assistant en AI-aanbieders zoals Ollama.',
    intro: 'Koppel zoveel diensten als je wilt, of begin met één. Geen enkele is verplicht.',
    table: {
      caption: 'Wat elke dienst kan', service: 'Dienst', yes: 'Ja', no: 'Nee', experimental: 'experimenteel',
      columns: { listening: 'Leert je smaak kennen', library: 'Kent je bibliotheek', approved: 'Krijgt wat je goedkeurt', playlists: 'Krijgt playlists', search: 'Zoeken' },
    },
    sections: [
      { title: 'Lidarr', text: ['Lidarr beheert een muziekverzameling. Digarr helpt je beslissen wat erin thuishoort. Keur je een artiest goed, dan voegt Digarr die toe aan Lidarr met jouw kwaliteitsprofiel en map. Keur je een album goed, dan zoekt Lidarr alleen dat album.', 'Digarr werkt ook zonder Lidarr.'], links: [{ label: 'Lidarr instellen', href: links.lidarr }] },
      { title: 'slskd', text: ['Stuur goedgekeurde artiesten en albums naar slskd, de Soulseek-client voor servers. Samen met Lidarr kan Digarr voltooide downloads controleren en in je bibliotheek importeren.'], links: [{ label: 'slskd instellen', href: links.slskd }] },
      { title: 'Plex, Jellyfin en Emby', text: ['Je mediaserver vertelt Digarr wat je draait en wat je hebt, en kan playlists ontvangen. Bij Plex kies je welke luisteraar jij bent, zodat huisgenoten jouw smaak niet veranderen.'], links: [{ label: 'Plex instellen', href: links.plex }] },
      { title: 'Navidrome en Subsonic', text: ['Digarr leest je bibliotheek, je sterren en wat je draait, en stuurt playlists terug. Het herkent artiesten eerst aan hun MusicBrainz-tags, en als die ontbreken aan exact dezelfde albums.'], links: [{ label: 'Zo werkt het herkennen', href: links.subsonic }] },
      { title: 'Music Assistant', text: ['Gebruik je bibliotheek in Music Assistant als vertrekpunt en stuur er playlists naartoe.'], links: [{ label: 'Music Assistant instellen', href: links.musicAssistant }] },
      { title: 'ListenBrainz en Last.fm', text: ['Deze twee geven Digarr het duidelijkste beeld van je smaak, en ze weten welke artiesten op elkaar lijken. Als je wilt, worden nummers die je goedkeurt daar ook als favoriet gemarkeerd. Dat staat uit tot je het aanzet.', 'Last.fm accepteert alleen API-sleutels van betaalde accounts bij Last.fm Pro. ListenBrainz is gratis.'], links: [{ label: 'Wat er wordt teruggestuurd', href: links.scrobblers }] },
      { title: 'Spotify', text: ['Gebruik je luistergeschiedenis, opgeslagen albums, gevolgde artiesten en playlists, en stuur nieuwe playlists terug. Spotify vraagt je om een eigen gratis app te registreren. De eigenaar daarvan heeft Premium nodig, en maximaal vijf mensen kunnen hem gebruiken.', 'Het werkt via 127.0.0.1 op de computer waarop Digarr draait. Vanaf andere apparaten eist Spotify een HTTPS-adres.'], links: [{ label: 'Spotify instellen', href: links.spotify }] },
      { title: 'Deezer en Discogs', text: ['Ontdek muziek via je Deezer Flow, favorieten, gevolgde artiesten en playlists, met je eigen Deezer-app. Discogs voegt je verzameling en je wantlist toe, plus andere artiesten op dezelfde labels.'], links: [{ label: 'Deezer instellen', href: links.deezer }] },
      { title: 'AI-aanbieders', text: ['Anthropic, OpenAI, Gemini, Ollama of elke dienst met een interface die met OpenAI compatibel is. AI stelt artiesten voor, legt uit waarom ze passen en begrijpt sferen. Al het andere werkt zonder.'], links: [{ label: 'Een lokaal model gebruiken', href: links.localAi }] },
      { title: 'Nog experimenteel', text: ['TIDAL, Bandcamp en AudioMuse-AI blijven verborgen tot een beheerder experimentele integraties aanzet. AudioMuse-AI vergelijkt hoe je muziek klinkt. Inloggen bij TIDAL is nog niet getest met een echt account, dus ervaringen zijn welkom.'], links: [{ label: 'AudioMuse-AI instellen', href: links.audiomuse }, { label: 'Discussions', href: links.discussions }] },
    ],
  },

  setup: {
    title: 'Digarr installeren', metaTitle: 'Installeren met Docker, Unraid, Synology of Kubernetes',
    description: 'Installeer Digarr met één Docker-opdracht, of met Docker Compose, Unraid, Synology, Kubernetes of Home Assistant. Met eerste stappen, updates en back-ups.',
    intro: 'Eén opdracht, één container. De images draaien op 64-bits machines met Intel, AMD en ARM.',
    quick: 'De snelle manier',
    methodsTitle: 'Andere manieren',
    methods: [
      { title: 'Docker Compose', text: 'Aanbevolen voor een server die blijft draaien. Kies de ingebouwde database in één container, of PostgreSQL in een tweede.', link: 'Handleiding voor Docker', href: links.docker },
      { title: 'Docker Desktop', text: 'Om het uit te proberen op een computer met Windows of macOS.', link: 'Handleiding voor Docker Desktop', href: links.desktop },
      { title: 'Unraid', text: 'Open Community Applications en zoek naar Digarr.', link: 'Handleiding voor Unraid', href: links.unraid },
      { title: 'Synology', text: 'Voor DSM 7.1 en nieuwer, in Container Manager of via SSH.', link: 'Handleiding voor Synology', href: links.synology },
      { title: 'Kubernetes', text: 'Een Helm-chart met de ingebouwde database, een eigen PostgreSQL of een die je al hebt draaien.', link: 'Naar de Helm-chart', href: links.kubernetes },
      { title: 'Home Assistant', text: 'Een app voor Home Assistant OS met de database erin. Hij is nieuw en nog experimenteel.', link: 'Handleiding voor Home Assistant', href: links.homeAssistant },
    ],
    firstTitle: 'Je eerste suggesties',
    first: [
      { title: 'Maak je account aan', text: 'Het eerste account wordt het beheerdersaccount. Daarna is de registratie gesloten.' },
      { title: 'Kies een vertrekpunt', text: 'Bij het instellen wordt gevraagd of je Lidarr, Emby of geen van beide gebruikt. De AI-stap kun je overslaan.' },
      { title: 'Koppel waarmee je luistert', text: 'Open Instellingen, dan Verbindingen, en voeg minstens één dienst toe. ListenBrainz is gratis en geeft snel goede resultaten. Last.fm ook, maar daarvoor heb je een betaald Pro-account nodig.' },
      { title: 'Start een scan', text: 'Klik op Scan starten. Zijn de eerste suggesties er, beluister er dan een paar en beslis.' },
    ],
    notes: [
      { title: 'Vanaf je telefoon', text: 'Met de opdracht hierboven blijft Digarr op één computer. Wil je erbij vanaf andere apparaten, zet er dan een reverse proxy met HTTPS voor en geef Digarr zijn openbare adres.', link: 'Toegang vanaf andere apparaten', href: links.remote },
      { title: 'Updates', text: 'De tag latest is de nieuwste release. De tag stable wacht tot een release een week uit is zonder dat er een fix nodig was. Maak in beide gevallen eerst een back-up.', link: 'Zo maak je een back-up en werk je bij', href: links.update },
    ],
  },

  faq: {
    title: 'Vragen', metaTitle: 'FAQ: Lidarr, AI, Spotify, privacy en kosten',
    description: 'Downloadt Digarr muziek? Heb je Lidarr, AI of Spotify Premium nodig? Wat verlaat je server? Korte antwoorden over muziek ontdekken op je eigen server.',
    homeTitle: 'Goede vragen', more: 'Meer vragen en antwoorden',
    items: [
      { q: 'Downloadt Digarr muziek?', a: 'Nee. Het vindt en sorteert suggesties. Keur je er een goed, dan kan Digarr die doorgeven aan Lidarr of slskd. Wat daar gebeurt, hangt af van hoe jij het hebt ingesteld.' },
      { q: 'Heb ik Lidarr nodig?', a: 'Nee. Ook zonder kun je artiesten ontdekken, fragmenten luisteren, bijhouden wat je vond en playlists naar je mediaserver of Spotify sturen.' },
      { q: 'Heb ik AI nodig?', a: 'Nee. Digarr heeft genoeg aan ListenBrainz, Last.fm en je bibliotheek. Met AI krijg je er meer suggesties, uitleg en zoeken op sfeer bij.' },
      { q: 'Wat kost het?', a: 'Digarr is gratis en open source onder de MIT-licentie. Er is geen betaalde versie. Kies je een gehoste AI-aanbieder, dan betaal je die voor wat je gebruikt.' },
      { q: 'Vervangt Digarr mijn speler of Lidarr?', a: 'Nee. Het werkt ernaast. Digarr vindt muziek en jij beslist wat je houdt. Afspelen, downloaden en ordenen laat je over aan de apps die je al gebruikt.' },
      { q: 'Wat is het verschil tussen Digarr en Lidarr?', a: 'Lidarr zorgt voor een verzameling: het volgt artiesten, vindt releases en houdt bestanden op orde. Digarr komt daarvoor. Het zoekt uit welke artiesten de moeite waard kunnen zijn, en laat je luisteren en beslissen.' },
      { q: 'Vervangt het Spotify?', a: 'Alleen het ontdekken. Digarr stelt muziek voor en maakt playlists, maar streamt zelf geen hele nummers. Luisteren doe je in je vaste speler.' },
      { q: 'Heb ik Spotify Premium nodig?', a: 'Alleen als je Spotify wilt koppelen. Spotify eist dat de eigenaar van de app die je registreert Premium heeft. Alle andere diensten werken zonder.' },
      { q: 'Ik heb geen luistergeschiedenis. Kan het dan ook?', a: 'Ja. Noem een paar artiesten die je goed vindt, importeer een lijst of beschrijf een sfeer als je AI gebruikt. Met een luistergeschiedenis worden de suggesties na verloop van tijd beter.' },
      { q: 'Staat mijn schijf vol als ik wakker word?', a: 'Alleen als je erom vraagt. Automatisch goedkeuren staat standaard uit. Zet je het aan, dan bepaal jij vanaf welke score iets erdoor mag.' },
      { q: 'Wat verlaat mijn server?', a: 'Je database blijft bij jou. Gekoppelde diensten krijgen de verzoeken die ze nodig hebben, MusicBrainz en vergelijkbare diensten krijgen zoekopdrachten naar artiesten, en fragmenten komen van hun aanbieders. Een gehoste AI-aanbieder krijgt een samenvatting van je smaak. Met een lokaal model blijft die thuis.' },
      { q: 'Kloppen de suggesties altijd?', a: 'Nee. AI kan artiesten noemen die niet bestaan, en een artiest kan aan de verkeerde vermelding worden gekoppeld. Controleer de naam en luister even voor je goedkeurt.' },
      { q: 'Kunnen familie en vrienden het ook gebruiken?', a: 'Ja. Iedereen heeft een eigen account en wachtrij. Jij bepaalt wie direct muziek mag toevoegen en wie eerst een verzoek stuurt.' },
      { q: 'Draait het op een Raspberry Pi of een NAS?', a: 'Er zijn images voor 64-bits ARM en voor Intel en AMD, en handleidingen voor Synology en Unraid. Reken op ongeveer 1 GB vrij werkgeheugen.' },
      { q: 'Hoe wordt Digarr gemaakt?', a: 'De meeste code en tests zijn door AI gegenereerd. Een mens bepaalt de richting en beoordeelt de wijzigingen. De broncode is openbaar, dus je kunt het zelf nakijken.' },
      { q: 'Zijn er alternatieven?', a: 'Ja, en misschien past een ervan beter bij je. In de documentatie staan andere selfhosted muziekprojecten en waar je op kunt letten als je kiest.' },
    ],
    links: [{ label: 'Stel je vraag in Discussions', href: links.discussions }, { label: 'Bekende beperkingen', href: links.limits }, { label: 'Andere selfhosted muziekprojecten', href: links.comparison }],
  },

  about: {
    title: 'Over Digarr', description: 'Wie Digarr maakt, hoe deze app om muziek te ontdekken tot stand komt, wat deze website bijhoudt en waar je hulp krijgt of een fout meldt.',
    sections: [
      { title: 'Het project', text: ['Digarr vindt artiesten en albums op basis van je luistergeschiedenis of een sfeer. Je bekijkt elke suggestie en stuurt wat je goed vindt naar Lidarr, slskd of een playlist. Het draait op je eigen server, in 15 talen.', 'Het is gratis en open source onder de MIT-licentie. De meeste code en tests zijn door AI gegenereerd. Een mens bepaalt de richting en beoordeelt de wijzigingen.'], links: [{ label: 'Broncode', href: links.project }, { label: 'Licentie', href: links.license }, { label: 'Documentatie (Engels)', href: links.docs }] },
      { title: 'Hulp en contact', text: ['Stel vragen in Discussions en meld bugs als issue. Meld beveiligingsproblemen alsjeblieft vertrouwelijk.'], links: [{ label: 'Discussions', href: links.discussions }, { label: 'Issues', href: links.issues }, { label: 'Een beveiligingsprobleem melden', href: links.security }] },
      { title: 'Deze website', text: ['Cloudflare host deze site en verwerkt elk verzoek, inclusief je IP-adres. Cloudflare Web Analytics telt paginaweergaven en meet laadtijden, zonder cookies.', 'Er zijn hier geen accounts, formulieren of advertenties. Lettertypen en afbeeldingen komen van deze site zelf. De site kan je Digarr-server niet zien.', 'De close-ups op de startpagina zijn door AI gemaakte illustraties, geen echte microscoopfoto\'s. De afbeeldingen van de app zijn echte screenshots.', 'De vertalingen zijn door een machine gemaakt. Leest iets vreemd, laat het ons dan weten.'], links: [{ label: 'Privacybeleid van Cloudflare', href: links.cloudflarePrivacy }, { label: 'Broncode van de website', href: links.siteSource }, { label: 'Een fout melden', href: links.siteIssues }] },
      { title: 'Wie het maakt', text: ['Iulian Dita maakt Digarr en een paar andere selfhosted apps.'], links: [{ label: 'iuliandita.com', href: links.creator }, { label: 'Andere projecten', href: links.otherProjects }] },
    ],
  },
};
