import { links } from './shared';
import type { Copy } from './en';

export const it: Copy = {
  meta: {
    title: 'Digarr - scopri musica con Lidarr, Plex e Jellyfin, self-hosted',
    description: "Digarr è un'app gratuita e self-hosted per scoprire musica. Parte da quello che ascolti già, trova artisti e album nuovi e non aggiunge nulla senza il tuo sì.",
  },
  ui: {
    skip: 'Vai al contenuto', home: 'Pagina iniziale di Digarr', mainNav: 'Principale', footerNav: 'Piè di pagina', menu: 'Menu', language: 'Lingua',
    features: 'Funzioni', integrations: 'Integrazioni', install: 'Installa', faq: 'FAQ',
    copy: 'Copia il comando', copied: 'Copiato', selected: 'Selezionato, ora copialo',
    source: 'Codice sorgente', about: 'Info', madeBy: 'Creato da Iulian Dita', otherProjects: 'Altri progetti', artNote: 'Sono illustrazioni, non vere micrografie',
  },
  hero: { lines: ["C'è dell'altro", 'lì dentro'], text: 'Digarr ti fa scoprire musica dal tuo server. Guarda da vicino quello che ascolti già e trova artisti e album che non hai mai sentito.', action: 'Installa Digarr' },
  steps: [
    { title: 'Parte da quello che ascolti', text: "Collega ListenBrainz, Last.fm, Spotify, Plex, Jellyfin, Emby, Subsonic o Discogs. Se non hai ancora una cronologia, parti da un artista che ti piace. Se usi l'IA, puoi anche cercare per atmosfera." },
    { title: 'Più modi di cercare', text: 'Digarr segue artisti simili, generi e atmosfere, e dà un punteggio a ciò che trova. Il punteggio puoi regolarlo tu. Gli artisti rifiutati spariscono per un po\', quelli bloccati finché non li sblocchi.' },
    { title: 'Niente entra senza il tuo sì', text: "Ascolta un'anteprima, poi approva, salta, rifiuta o blocca. L'approvazione automatica esiste, ma resta disattivata finché non la attivi tu." },
    { title: 'Tienilo, o ascolta e basta', text: 'Quello che approvi va a Lidarr o slskd, e nessuno dei due è obbligatorio. Le playlist non richiedono approvazione. Vanno a Spotify, Navidrome, Jellyfin, Emby, Plex o Music Assistant.' },
  ],
  queue: {
    title: "L'ultima parola è tua",
    text: [
      'Ogni scoperta aspetta in coda finché non decidi. La scheda mostra il punteggio, i generi e quanti degli album in studio hai già.',
      "Premi play e ascolta un'anteprima lì sul posto. Scorri la coda a griglia, in elenco o una scheda alla volta.",
    ],
    link: 'Guarda tutto quello che fa',
    shotAlt: "La coda di Digarr, con l'app in inglese: artisti suggeriti in una griglia, ognuno con punteggio, generi, un pulsante play e i pulsanti Reject e Approve",
  },
  modes: {
    title: 'Scegli una direzione',
    text: 'Una scansione interroga insieme tutte le fonti collegate. Una modalità di scoperta segue una sola traccia. Avviala quando ti va, oppure pianificala.',
    items: [
      { name: 'Radio artista', text: 'Artisti vicini a quello che indichi.' },
      { name: 'Radio tag', text: 'Mescola tag di genere e decidi quanto pesa ognuno.' },
      { name: 'Radar uscite', text: 'Nuove uscite legate agli artisti che segui.' },
      { name: 'Completamento libreria', text: 'Album in studio che ti mancano di artisti che hai già.' },
      { name: 'Relazioni tra artisti', text: 'Membri di band, collaborazioni e progetti paralleli. Funziona senza alcun account.' },
      { name: 'Utenti simili', text: 'Quello che ascolta su ListenBrainz chi ha gusti come i tuoi.' },
      { name: 'Etichette discografiche', text: 'Artisti collegati dalle loro etichette.' },
      { name: 'Classifiche', text: 'Quello che va di più adesso, nel mondo o in una sola regione.' },
    ],
    note: 'Alcune modalità richiedono un servizio collegato. Digarr ti dice quale.',
  },
  score: {
    title: 'Puoi vedere perché',
    text: 'Apri un suggerimento per vedere come nasce il suo punteggio. Le parti sono cinque, e questo è il peso iniziale di ognuna. Spostalo se vuoi scelte più sicure, o più strane. Come sesta parte puoi aggiungere la popolarità.',
    parts: [
      { name: 'Consenso', text: "Quante fonti diverse hanno suggerito l'artista" },
      { name: 'Similarità', text: "Quanto l'artista è vicino a ciò che ascolti" },
      { name: 'Corrispondenza di genere', text: 'Quanti dei suoi generi sono già nella tua libreria' },
      { name: "Fiducia dell'IA", text: "Quanto era sicura l'IA, se ne usi una" },
      { name: 'Le tue decisioni', text: 'Quanto spesso approvi questi generi' },
    ],
  },
  works: {
    title: 'Funziona con ciò che usi già',
    text: 'Digarr fa una cosa sola: trova musica che vale la pena ascoltare e lascia a te decidere cosa tenere. Il tuo lettore, il tuo server multimediale e il tuo programma per scaricare restano come sono.',
    rows: [
      { label: 'Impara da', names: ['ListenBrainz', 'Last.fm', 'Spotify', 'Plex', 'Jellyfin', 'Emby', 'Subsonic', 'Discogs'] },
      { label: 'Invia ciò che approvi a', names: ['Lidarr', 'slskd'] },
      { label: 'Invia playlist a', names: ['Spotify', 'Navidrome', 'Jellyfin', 'Emby', 'Plex', 'Music Assistant'] },
      { label: "Può usare l'IA di", names: ['Anthropic', 'OpenAI', 'Gemini', 'Ollama'] },
      { label: 'Ti avvisa tramite', names: ['Discord', 'Telegram', 'ntfy', 'Apprise'] },
    ],
    note: 'Last.fm richiede un account a pagamento Last.fm Pro. ListenBrainz è gratuito. Spotify richiede una tua app per sviluppatori, gratuita, e chi la possiede deve avere Premium.',
    link: 'Cosa può fare ogni servizio',
  },
  install: {
    title: 'Mettilo sul tuo server',
    before: 'Ti servono Docker e OpenSSL. Questo comando avvia un solo container con il database incluso, raggiungibile soltanto dal computer su cui gira.',
    windows: { text: 'Su Windows eseguilo in una shell WSL 2, non in PowerShell.', link: 'Guida a Docker Desktop', href: links.desktop },
    commandLabel: 'Comando di installazione',
    after: ["Apri 127.0.0.1:3000 e crea subito il tuo account: il primo diventa l'admin.", 'Conserva digarr.env e i due volumi. Il file contiene la chiave degli accessi ai servizi che hai salvato.'],
    backup: { text: 'Fai un backup prima di ogni aggiornamento.', link: 'Come fare backup e aggiornare', href: links.update },
    shotAlt: "La dashboard di Digarr, con l'app in inglese: un artista suggerito, un player per le anteprime e i pulsanti Reject, Skip e Approve",
  },
  guides: {
    title: 'Altre installazioni',
    items: [
      { label: 'Docker Compose e PostgreSQL', href: links.docker },
      { label: 'Accesso da altri dispositivi', href: links.remote },
      { label: 'Docker Desktop su Windows e macOS', href: links.desktop },
      { label: 'Unraid', href: links.unraid },
      { label: 'Synology', href: links.synology },
      { label: 'Kubernetes', href: links.kubernetes },
      { label: 'Home Assistant', href: links.homeAssistant },
    ],
  },
  ai: { title: "L'IA, solo se la vuoi", text: "Usa Anthropic, OpenAI, Gemini o un modello locale con Ollama, oppure lascia l'IA disattivata. Un provider in cloud riceve i prompt di scoperta. Con un modello locale restano nella tua rete." },
  privacy: { title: 'Cosa esce dal tuo server', text: 'Il database resta da te. I servizi che colleghi ricevono comunque delle richieste, quelli di metadati ricevono delle ricerche e le anteprime si caricano dai rispettivi provider. Ogni persona che inviti ha la propria coda.' },
  notFound: { title: 'Pagina non trovata', text: "A questo indirizzo non c'è nulla.", action: 'Vai alla pagina iniziale' },

  features: {
    title: 'Funzioni', metaTitle: 'Funzioni: scoprire musica, punteggi e playlist',
    description: 'Come Digarr trova musica: modalità di scoperta, punteggi, anteprime, atmosfere, generi, playlist, album mancanti, server condivisi, API e notifiche.',
    intro: 'Digarr trova la musica e tu decidi cosa farne. Non è un programma per scaricare né un lettore musicale completo. Funziona con quelli che hai già.',
    sections: [
      {
        id: 'review', title: 'Decidi in fretta',
        text: [
          'Ogni suggerimento ha un punteggio, i generi, i link allo streaming e il numero di album in studio che hai già. Scorrili a griglia, in elenco o come un mazzo di schede: a destra per approvare, a sinistra per rifiutare.',
          "Le anteprime si ascoltano nella scheda e arrivano da Spotify, Apple Music o Deezer, a seconda dell'artista e delle tue impostazioni.",
          'Un artista rifiutato sparisce per 90 giorni, o per il tempo che imposti tu. Un artista bloccato sparisce finché non lo sblocchi. Puoi indicare un motivo, oppure lasciar perdere.',
        ],
        links: [], shotAlt: "Un suggerimento in una scheda grande, con l'app in inglese: punteggio, link allo streaming e i pulsanti Reject e Approve",
      },
      {
        id: 'modes', title: 'Segui una traccia',
        text: [
          'Oltre alla scansione normale ci sono le modalità di scoperta: radio artista e radio tag, nuove uscite, legami tra musicisti, etichette, classifiche, persone con gusti simili, i tuoi album salvati su Spotify, i tuoi preferiti su un server Subsonic e altro ancora.',
          'Avviane una subito, oppure pianificala ogni giorno, settimana o mese, o con una tua espressione cron. Puoi metterla in pausa quando vuoi.',
        ],
        links: [{ label: 'Ricette di scoperta', href: links.recipes }], shotAlt: "La pagina Discovery Modes, con l'app in inglese: due modalità pianificate e diverse eseguite di recente",
      },
      {
        id: 'mood', title: "Descrivi un'atmosfera",
        text: ["Scrivi cosa ti va di ascoltare, per esempio jazz per una notte di pioggia, e Digarr chiede al tuo provider di IA artisti adatti. È l'unica ricerca che richiede l'IA."],
        links: [], shotAlt: '',
      },
      {
        id: 'genres', title: 'Gira tra i generi',
        text: [
          'Guarda di quali generi è fatta la tua libreria. Ognuno ha la sua pagina, con gli artisti che hai già, nuovi suggerimenti, quello che va di moda e nomi meno noti.',
          'Di\' a Digarr quali generi contano di più e passeranno in testa alla coda. Puoi anche filtrare per il decennio in cui un artista ha iniziato.',
        ],
        links: [], shotAlt: "La pagina Genres, con l'app in inglese: i generi di una libreria, ognuno con il numero di artisti",
      },
      {
        id: 'playlists', title: 'Playlist che si rinnovano',
        text: [
          "Crea un riepilogo settimanale o un mix per un'atmosfera e pianifica quando si rinnova. Invialo a Spotify, Navidrome, Jellyfin, Emby, Plex o Music Assistant, oppure scaricalo in M3U o XSPF.",
          'Una playlist di ascolto di prova prende un brano da ogni artista ancora in attesa della tua decisione. Prima ascolti, poi approvi.',
          'Un media server può riprodurre solo quello che ha, quindi le playlist inviate lì usano musica già presente in quella libreria.',
        ],
        links: [{ label: 'Come funzionano le playlist', href: links.notifications }], shotAlt: "Una playlist per un'atmosfera, con l'app in inglese: i brani e i pulsanti per generarla o scaricarla in M3U o XSPF",
      },
      {
        id: 'library', title: 'Trova quello che manca',
        text: [
          'Collega la tua libreria e Digarr saprà cosa possiedi. Ti elenca gli album in studio che ti mancano di un artista. Spunta quelli che vuoi: Lidarr cercherà quelli e nient\'altro.',
          'La pagina Salute della libreria segnala anche metadati mancanti, file mancanti e artisti doppi.',
        ],
        links: [], shotAlt: "La pagina Library Health, con l'app in inglese: controlli su metadati mancanti, artisti non monitorati, file mancanti e duplicati",
      },
      {
        id: 'import', title: 'Porta una lista',
        text: ['Hai un file CSV, M3U o XSPF, una playlist di Spotify o dei brani che ti piacciono su Spotify? Importali, e i loro artisti entrano nella tua coda come suggerimenti.'],
        links: [], shotAlt: '',
      },
      {
        id: 'sharing', title: 'Condividi il server',
        text: [
          'Ognuno ha la propria coda, le proprie connessioni e impostazioni. Puoi lasciare che gli altri aggiungano musica direttamente, che ti mandino richieste da approvare, o che i punteggi alti passino da soli.',
          "Si accede con un account locale o con il single sign-on tramite OpenID Connect.",
        ],
        links: [{ label: 'Come funzionano le richieste', href: links.sharing }], shotAlt: '',
      },
      {
        id: 'automation', title: 'Collegalo a tutto il resto',
        text: [
          'Ricevi notifiche tramite webhook, Discord, ntfy, Telegram o Apprise. Mostra su una dashboard quanti suggerimenti sono in attesa, o approva il migliore dal telefono con Home Assistant.',
          "C'è un'API REST con token personali che puoi limitare e revocare. Tramite MCP, un assistente IA può guardare la tua coda, avviare una scansione o approvare un suggerimento.",
        ],
        links: [{ label: 'Home Assistant e dashboard', href: links.dashboards }, { label: 'API', href: links.api }, { label: 'MCP', href: links.mcp }], shotAlt: '',
      },
      {
        id: 'yours', title: 'Fallo tuo',
        text: ['Digarr parla 15 lingue e ha un tema chiaro e uno scuro. Scegli quali schede compaiono nella tua dashboard, quanto sono grandi e in che ordine. La disposizione segue il tuo account su ogni dispositivo.'],
        links: [], shotAlt: '',
      },
    ],
  },

  integrations: {
    title: 'Integrazioni', metaTitle: 'Integrazioni: Lidarr, Plex, Jellyfin, Navidrome, Spotify',
    description: 'Cosa fa Digarr con Lidarr, slskd, Plex, Jellyfin, Emby, Navidrome, Spotify, ListenBrainz, Last.fm, Music Assistant e provider di IA come Ollama.',
    intro: 'Collega tutti i servizi che vuoi, o comincia con uno. Nessuno è obbligatorio.',
    table: {
      caption: 'Cosa può fare ogni servizio', service: 'Servizio', yes: 'Sì', no: 'No', experimental: 'sperimentale',
      columns: { listening: 'Impara i tuoi gusti', library: 'Conosce la tua libreria', approved: 'Riceve ciò che approvi', playlists: 'Riceve playlist', search: 'Ricerca' },
    },
    sections: [
      { title: 'Lidarr', text: ['Lidarr gestisce una raccolta musicale. Digarr ti aiuta a decidere cosa ci deve stare. Approva un artista e Digarr lo aggiunge a Lidarr con il tuo profilo di qualità e la tua cartella. Approva un album e Lidarr cerca solo quello.', 'Puoi usare Digarr anche senza Lidarr.'], links: [{ label: 'Configura Lidarr', href: links.lidarr }] },
      { title: 'slskd', text: ['Invia gli artisti e gli album approvati a slskd, il client Soulseek per server. Insieme a Lidarr, Digarr può controllare i download completati e importarli nella tua libreria.'], links: [{ label: 'Configura slskd', href: links.slskd }] },
      { title: 'Plex, Jellyfin ed Emby', text: ['Il tuo media server dice a Digarr cosa ascolti e cosa possiedi, e può ricevere playlist. Su Plex scegli quale utente sei tu, così il resto della casa non cambia i tuoi gusti.'], links: [{ label: 'Configura Plex', href: links.plex }] },
      { title: 'Navidrome e Subsonic', text: ['Digarr legge la tua libreria, i tuoi preferiti e quello che ascolti, e rimanda indietro playlist. Riconosce gli artisti prima dai tag MusicBrainz e, se mancano, dagli album che corrispondono esattamente.'], links: [{ label: 'Come funziona il riconoscimento', href: links.subsonic }] },
      { title: 'Music Assistant', text: ['Usa la tua libreria di Music Assistant come punto di partenza e inviagli playlist.'], links: [{ label: 'Configura Music Assistant', href: links.musicAssistant }] },
      { title: 'ListenBrainz e Last.fm', text: ["Sono loro a dare a Digarr l'idea più chiara dei tuoi gusti, e sanno quali artisti si somigliano. Se vuoi, i brani che approvi vengono segnati come preferiti anche lì. È disattivato finché non lo attivi.", 'Last.fm accetta solo chiavi API di account a pagamento Last.fm Pro. ListenBrainz è gratuito.'], links: [{ label: 'Cosa viene rimandato indietro', href: links.scrobblers }] },
      { title: 'Spotify', text: ["Usa la cronologia di ascolto, gli album salvati, gli artisti seguiti e le playlist, e rimanda indietro playlist nuove. Spotify ti chiede di registrare una tua app, gratuita. Chi la registra deve avere Premium, e possono usarla fino a cinque persone.", 'Funziona su 127.0.0.1 dal computer su cui gira Digarr. Dagli altri dispositivi Spotify richiede un indirizzo HTTPS.'], links: [{ label: 'Configura Spotify', href: links.spotify }] },
      { title: 'Deezer e Discogs', text: ['Scopri musica dal tuo Deezer Flow, dai preferiti, dagli artisti che segui e dalle playlist, con una tua app Deezer. Discogs aggiunge la tua collezione, la tua wantlist e altri artisti delle stesse etichette.'], links: [{ label: 'Configura Deezer', href: links.deezer }] },
      { title: 'Provider di IA', text: ["Anthropic, OpenAI, Gemini, Ollama o qualsiasi servizio con un'interfaccia compatibile con OpenAI. L'IA suggerisce artisti, spiega perché sono adatti e capisce le atmosfere. Tutto il resto funziona senza."], links: [{ label: 'Usa un modello locale', href: links.localAi }] },
      { title: 'Ancora sperimentali', text: ["TIDAL, Bandcamp e AudioMuse-AI restano nascosti finché un admin non attiva le integrazioni sperimentali. AudioMuse-AI confronta come suona la tua musica. L'accesso a TIDAL non è ancora stato provato con un account reale, quindi ogni riscontro è benvenuto."], links: [{ label: 'Configura AudioMuse-AI', href: links.audiomuse }, { label: 'Discussioni', href: links.discussions }] },
    ],
  },

  setup: {
    title: 'Installa Digarr', metaTitle: 'Installare con Docker, Unraid, Synology o Kubernetes',
    description: 'Installa Digarr con un solo comando Docker, o con Docker Compose, Unraid, Synology, Kubernetes o Home Assistant. Con primi passi, aggiornamenti e backup.',
    intro: 'Un comando, un container. Le immagini girano su macchine Intel, AMD e ARM a 64 bit.',
    quick: 'La via rapida',
    methodsTitle: 'Altri modi',
    methods: [
      { title: 'Docker Compose', text: 'Il modo consigliato per un server destinato a restare. Scegli il database integrato in un solo container, o PostgreSQL in un secondo.', link: 'Guida a Docker', href: links.docker },
      { title: 'Docker Desktop', text: 'Per provarlo su un computer Windows o macOS.', link: 'Guida a Docker Desktop', href: links.desktop },
      { title: 'Unraid', text: 'Apri Community Applications e cerca Digarr.', link: 'Guida a Unraid', href: links.unraid },
      { title: 'Synology', text: 'Per DSM 7.1 e versioni successive, in Container Manager o via SSH.', link: 'Guida a Synology', href: links.synology },
      { title: 'Kubernetes', text: 'Un chart Helm con il database integrato, un PostgreSQL dedicato o uno che hai già in funzione.', link: 'Chart Helm', href: links.kubernetes },
      { title: 'Home Assistant', text: "Un'app per Home Assistant OS con il database incluso. È nuova e ancora sperimentale.", link: 'Guida a Home Assistant', href: links.homeAssistant },
    ],
    firstTitle: 'I tuoi primi suggerimenti',
    first: [
      { title: 'Crea il tuo account', text: "Il primo account diventa l'admin. Dopo, le registrazioni sono chiuse." },
      { title: 'Scegli un punto di partenza', text: "La configurazione iniziale ti chiede se usi Lidarr, Emby o nessuno dei due. Il passaggio sull'IA puoi saltarlo." },
      { title: 'Collega ciò con cui ascolti', text: 'Apri Impostazioni, poi Connessioni, e aggiungi almeno un servizio. ListenBrainz è gratuito e dà buoni risultati in fretta. Anche Last.fm, ma richiede un account Pro a pagamento.' },
      { title: 'Avvia una scansione', text: 'Premi Avvia scansione. Quando arrivano i primi suggerimenti, ascoltane qualcuno e decidi.' },
    ],
    notes: [
      { title: 'Dal telefono', text: 'Con il comando qui sopra Digarr resta su un solo computer. Per aprirlo da altri dispositivi, mettilo dietro un reverse proxy con HTTPS e indica a Digarr il suo indirizzo pubblico.', link: 'Accesso da altri dispositivi', href: links.remote },
      { title: 'Aggiornamenti', text: 'Il tag latest è la versione più recente. Il tag stable aspetta che una versione sia uscita da una settimana senza bisogno di correzioni. In entrambi i casi, prima fai un backup.', link: 'Come fare backup e aggiornare', href: links.update },
    ],
  },

  faq: {
    title: 'Domande', metaTitle: 'FAQ: Lidarr, IA, Spotify, privacy e costi',
    description: 'Digarr scarica musica? Servono Lidarr, IA o Spotify Premium? Cosa esce dal tuo server? Risposte brevi su come scoprire musica con un server tuo.',
    homeTitle: 'Buone domande', more: 'Altre domande e risposte',
    items: [
      { q: 'Digarr scarica musica?', a: 'No. Trova e ordina suggerimenti. Se ne approvi uno, Digarr può passarlo a Lidarr o slskd. Cosa succede lì dipende dalla tua configurazione.' },
      { q: 'Mi serve Lidarr?', a: 'No. Anche senza puoi scoprire artisti, ascoltare anteprime, tenere traccia di quello che trovi e inviare playlist al tuo media server o a Spotify.' },
      { q: "Mi serve l'IA?", a: "No. A Digarr bastano ListenBrainz, Last.fm e la tua libreria. L'IA aggiunge altri suggerimenti, spiegazioni e la ricerca per atmosfera." },
      { q: 'Quanto costa?', a: 'Digarr è gratuito e open source, con licenza MIT. Non esiste una versione a pagamento. Se scegli un provider di IA in cloud, paghi a lui quello che usi.' },
      { q: 'Digarr sostituisce il mio lettore o Lidarr?', a: 'No. Lavora insieme a loro. Digarr trova la musica e tu decidi cosa tenere. Ad ascolto, download e organizzazione continuano a pensare le app che usi già.' },
      { q: 'Che differenza c\'è tra Digarr e Lidarr?', a: 'Lidarr si occupa di una raccolta: segue gli artisti, trova le uscite e tiene in ordine i file. Digarr viene prima. Capisce quali artisti potrebbe valere la pena aggiungere, e ti lascia ascoltare e decidere.' },
      { q: 'Sostituisce Spotify?', a: 'Solo per la parte di scoperta. Digarr suggerisce musica e crea playlist, ma non riproduce brani interi. Per ascoltare usi il tuo solito player.' },
      { q: 'Mi serve Spotify Premium?', a: "Solo se vuoi collegare Spotify. Spotify richiede che chi registra l'app abbia Premium. Tutti gli altri servizi funzionano senza." },
      { q: 'Non ho una cronologia di ascolto. Posso usarlo?', a: "Sì. Indica qualche artista che ti piace, importa una lista o, se usi l'IA, descrivi un'atmosfera. Con la cronologia i suggerimenti migliorano nel tempo." },
      { q: 'Mi riempirà il disco mentre dormo?', a: "No, a meno che non glielo chieda tu. L'approvazione automatica è disattivata di default. Se la attivi, decidi tu il punteggio minimo per passare." },
      { q: 'Cosa esce dal mio server?', a: "Il database resta da te. I servizi collegati ricevono le richieste di cui hanno bisogno, MusicBrainz e servizi simili ricevono ricerche sugli artisti e le anteprime arrivano dai rispettivi provider. Un provider di IA in cloud riceve un riassunto dei tuoi gusti. Con un modello locale, quello resta in casa." },
      { q: 'I suggerimenti sono sempre giusti?', a: "No. L'IA può nominare artisti che non esistono, e un artista può essere abbinato alla voce sbagliata. Controlla il nome e ascolta qualcosa prima di approvare." },
      { q: 'Possono usarlo anche la mia famiglia o i miei amici?', a: 'Sì. Ognuno ha il proprio account e la propria coda. Decidi tu chi può aggiungere musica direttamente e chi manda prima una richiesta.' },
      { q: 'Gira su un Raspberry Pi o su un NAS?', a: 'Ci sono immagini per ARM a 64 bit e per Intel e AMD, e guide per Synology e Unraid. Metti in conto circa 1 GB di memoria libera.' },
      { q: 'Come viene sviluppato Digarr?', a: "Gran parte del codice e dei test è generata dall'IA, con una persona che decide la direzione e rivede le modifiche. Il codice sorgente è pubblico, quindi puoi controllare di persona." },
      { q: 'Ci sono alternative?', a: 'Sì, e qualcuna potrebbe fare più al caso tuo. La documentazione elenca altri progetti musicali self-hosted e cosa guardare quando scegli.' },
    ],
    links: [{ label: 'Chiedi nelle discussioni', href: links.discussions }, { label: 'Limiti noti', href: links.limits }, { label: 'Altri progetti musicali self-hosted', href: links.comparison }],
  },

  about: {
    title: 'Informazioni su Digarr', description: 'Chi sviluppa Digarr, come viene realizzato, cosa registra questo sito e dove chiedere aiuto, segnalare bug o comunicare un problema di sicurezza.',
    sections: [
      { title: 'Il progetto', text: ["Digarr trova artisti e album a partire dalla tua cronologia di ascolto o da un'atmosfera. Tu valuti ogni suggerimento e mandi quello che ti piace a Lidarr, a slskd o in una playlist. Gira sul tuo server, in 15 lingue.", "È gratuito e open source, con licenza MIT. Gran parte del codice e dei test è generata dall'IA, con una persona che decide la direzione e rivede le modifiche."], links: [{ label: 'Codice sorgente', href: links.project }, { label: 'Licenza', href: links.license }, { label: 'Documentazione (in inglese)', href: links.docs }] },
      { title: 'Aiuto e contatti', text: ['Fai le tue domande nelle discussioni su GitHub e segnala i bug come issue. Per i problemi di sicurezza, scrivi in privato.'], links: [{ label: 'Discussioni', href: links.discussions }, { label: 'Issue', href: links.issues }, { label: 'Segnala un problema di sicurezza', href: links.security }] },
      { title: 'Questo sito', text: ["Cloudflare ospita questo sito e gestisce ogni richiesta che riceve, compreso il tuo indirizzo IP. Cloudflare Web Analytics conta le visualizzazioni di pagina e misura i tempi di caricamento senza cookie.", 'Qui non ci sono account, moduli o pubblicità. Font e immagini arrivano da questo stesso sito. Il sito non può vedere il tuo server Digarr.', "I primi piani nella pagina iniziale sono illustrazioni generate dall'IA, non vere micrografie. Le immagini dell'app sono screenshot reali.", 'Le traduzioni sono automatiche. Se qualcosa suona strano, faccelo sapere.'], links: [{ label: 'Informativa sulla privacy di Cloudflare', href: links.cloudflarePrivacy }, { label: 'Codice sorgente del sito', href: links.siteSource }, { label: 'Segnala un errore', href: links.siteIssues }] },
      { title: 'Chi lo fa', text: ['Iulian Dita sviluppa Digarr e qualche altra app self-hosted.'], links: [{ label: 'iuliandita.com', href: links.creator }, { label: 'Altri progetti', href: links.otherProjects }] },
    ],
  },
};
