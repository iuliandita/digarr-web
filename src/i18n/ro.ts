import { links } from './shared';
import type { Copy } from './en';

export const ro: Copy = {
  meta: {
    title: 'Digarr - descoperă muzică self-hosted cu Lidarr, Plex și Jellyfin',
    description: 'Descoperi muzică gratuit, pe serverul tău. Digarr pornește de la ce asculți, găsește artiști și albume pe care nu le-ai auzit și nu adaugă nimic fără tine.',
  },
  ui: {
    skip: 'Sari la conținut', home: 'Pagina principală Digarr', mainNav: 'Meniu principal', footerNav: 'Subsol', menu: 'Meniu', language: 'Limbă',
    features: 'Funcții', integrations: 'Integrări', install: 'Instalare', faq: 'FAQ',
    copy: 'Copiază comanda', copied: 'Copiat', selected: 'Selectat, acum copiază',
    source: 'Cod sursă', about: 'Despre', madeBy: 'Făcut de Iulian Dita', otherProjects: 'Alte proiecte', artNote: 'Ilustrații, nu imagini reale de microscop',
  },
  hero: { lines: ['Muzica ta', 'ascunde multe'], text: 'Cu Digarr descoperi muzică de pe propriul server. Se uită atent la ce asculți deja și găsește artiști și albume pe care încă nu le-ai auzit.', action: 'Instalează Digarr' },
  steps: [
    { title: 'Pornește de la ce asculți', text: 'Conectează ListenBrainz, Last.fm, Spotify, Plex, Jellyfin, Emby, Subsonic sau Discogs. Dacă nu ai încă un istoric, pornește de la un artist care îți place. Dacă folosești AI, poți căuta și după o stare.' },
    { title: 'Caută pe mai multe căi', text: 'Digarr merge pe urma artiștilor similari, a genurilor și a stărilor, apoi dă un scor la ce găsește. Poți regla cum se calculează scorul. Artiștii respinși dispar o vreme, cei blocați până îi deblochezi.' },
    { title: 'Nimic nu se adaugă fără tine', text: 'Asculți un fragment, apoi aprobi, omiți, respingi sau blochezi. Există și aprobare automată, dar e oprită până o pornești tu.' },
    { title: 'Păstrezi sau doar asculți', text: 'Ce aprobi ajunge în Lidarr sau slskd, dar niciunul nu e obligatoriu. Playlisturile nu au nevoie de aprobare. Ajung în Spotify, Navidrome, Jellyfin, Emby, Plex sau Music Assistant.' },
  ],
  queue: {
    title: 'Tu ai ultimul cuvânt',
    text: [
      'Tot ce găsește Digarr stă într-o coadă până te hotărăști. Pe card vezi scorul de potrivire, genurile și câte dintre albumele de studio ai deja.',
      'Apeși pe redare și asculți un fragment pe loc. Poți parcurge coada ca grilă, ca listă sau card cu card.',
    ],
    link: 'Vezi tot ce știe să facă',
    shotAlt: 'Coada din Digarr, cu interfața în engleză: artiști sugerați într-o grilă, fiecare cu scor de potrivire, genuri, buton de redare și butoane de respingere și aprobare',
  },
  modes: {
    title: 'Alege o direcție',
    text: 'O scanare întreabă deodată toate sursele conectate. Un mod de descoperire merge pe un singur fir. Îl pornești când ai chef sau îl programezi.',
    items: [
      { name: 'Radio artist', text: 'Artiști apropiați de cel pe care îl alegi.' },
      { name: 'Radio etichete', text: 'Combini etichete de gen și hotărăști cât contează fiecare.' },
      { name: 'Radar lansări', text: 'Lansări noi legate de artiștii pe care îi urmărești.' },
      { name: 'Completare bibliotecă', text: 'Albumele de studio care îți lipsesc de la artiștii pe care îi ai.' },
      { name: 'Relații între artiști', text: 'Membri de trupă, colaboratori și proiecte paralele. Merge fără niciun cont.' },
      { name: 'Utilizatori similari', text: 'Ce ascultă pe ListenBrainz oamenii cu gusturi ca ale tale.' },
      { name: 'Case de discuri', text: 'Artiști legați prin casele lor de discuri.' },
      { name: 'Topuri muzicale', text: 'Ce e popular acum, în lume sau într-o anumită regiune.' },
    ],
    note: 'Unele moduri au nevoie de un serviciu conectat. Digarr îți spune de care.',
  },
  score: {
    title: 'Vezi și de ce',
    text: 'Deschide o sugestie ca să vezi din ce e făcut scorul. Are cinci componente, iar acestea sunt ponderile cu care pornesc. Schimbă-le dacă vrei sugestii mai sigure sau mai ciudate. Poți adăuga și popularitatea, ca a șasea componentă.',
    parts: [
      { name: 'Consens', text: 'Câte surse diferite au sugerat artistul' },
      { name: 'Similaritate', text: 'Cât de aproape e artistul de ce asculți' },
      { name: 'Genuri comune', text: 'Câte dintre genuri se află deja în biblioteca ta' },
      { name: 'Încredere AI', text: 'Cât de sigur a fost AI-ul, dacă folosești unul' },
      { name: 'Deciziile tale', text: 'Cât de des aprobi genurile acestea' },
    ],
  },
  works: {
    title: 'Merge cu ce ai deja',
    text: 'Digarr face un singur lucru: găsește muzică ce merită ascultată și te lasă pe tine să hotărăști ce păstrezi. Playerul, serverul media și programul de descărcat rămân cum sunt.',
    rows: [
      { label: 'Învață din', names: ['ListenBrainz', 'Last.fm', 'Spotify', 'Plex', 'Jellyfin', 'Emby', 'Subsonic', 'Discogs'] },
      { label: 'Trimite ce aprobi în', names: ['Lidarr', 'slskd'] },
      { label: 'Trimite playlisturi în', names: ['Spotify', 'Navidrome', 'Jellyfin', 'Emby', 'Plex', 'Music Assistant'] },
      { label: 'Poate folosi AI de la', names: ['Anthropic', 'OpenAI', 'Gemini', 'Ollama'] },
      { label: 'Te anunță prin', names: ['Discord', 'Telegram', 'ntfy', 'Apprise'] },
    ],
    note: 'Last.fm cere un cont plătit Last.fm Pro. ListenBrainz e gratuit. Spotify cere o aplicație de dezvoltator proprie, gratuită, iar proprietarul ei are nevoie de Premium.',
    link: 'Ce poate face fiecare serviciu',
  },
  install: {
    title: 'Instalează-l la tine',
    before: 'Ai nevoie de Docker și OpenSSL. Comanda pornește un singur container, cu baza de date inclusă, accesibil doar de pe calculatorul pe care rulează.',
    windows: { text: 'Pe Windows, ruleaz-o într-un terminal WSL 2, nu în PowerShell.', link: 'Ghid Docker Desktop', href: links.desktop },
    commandLabel: 'Comanda de instalare',
    after: ['Deschide 127.0.0.1:3000 și fă-ți întâi contul. El devine contul de administrator.', 'Păstrează digarr.env și ambele volume. În fișier e cheia pentru datele de conectare salvate ale serviciilor.'],
    backup: { text: 'Fă backup înainte de fiecare actualizare.', link: 'Cum faci backup și actualizezi', href: links.update },
    shotAlt: 'Panoul Digarr, cu interfața în engleză: un artist sugerat, un player pentru fragmente și butoane de respingere, omitere și aprobare',
  },
  guides: {
    title: 'Alt tip de instalare',
    items: [
      { label: 'Docker Compose și PostgreSQL', href: links.docker },
      { label: 'Acces de pe alte dispozitive', href: links.remote },
      { label: 'Docker Desktop pe Windows și macOS', href: links.desktop },
      { label: 'Unraid', href: links.unraid },
      { label: 'Synology', href: links.synology },
      { label: 'Kubernetes', href: links.kubernetes },
      { label: 'Home Assistant', href: links.homeAssistant },
    ],
  },
  ai: { title: 'AI, dacă vrei', text: 'Folosește Anthropic, OpenAI, Gemini sau un model local prin Ollama, ori lasă AI-ul oprit. Un furnizor din cloud primește prompturile de descoperire. Cu un model local, ele rămân în rețeaua ta.' },
  privacy: { title: 'Ce pleacă de pe serverul tău', text: 'Baza de date rămâne la tine. Serviciile conectate primesc totuși cereri, serviciile de metadate primesc căutări, iar fragmentele audio se încarcă de la furnizorii lor. Fiecare om pe care îl inviți are coada lui.' },
  notFound: { title: 'Pagina nu există', text: 'Nu e nimic la adresa asta.', action: 'Mergi la pagina principală' },

  features: {
    title: 'Funcții', metaTitle: 'Funcții: descoperire de muzică, scoruri și playlisturi',
    description: 'Cum găsește Digarr muzică: moduri de descoperire, scoruri, fragmente audio, stări, genuri, playlisturi, albume lipsă, server comun, API și notificări.',
    intro: 'Digarr găsește muzica, iar tu hotărăști ce se întâmplă cu ea. Nu e program de descărcat și nici player complet. Lucrează cu cele pe care le ai deja.',
    sections: [
      {
        id: 'review', title: 'Te hotărăști repede',
        text: [
          'Fiecare sugestie vine cu scor de potrivire, genuri, linkuri de streaming și numărul de albume de studio pe care le ai deja. Le parcurgi ca grilă, ca listă sau ca teanc de carduri: glisezi la dreapta ca să aprobi, la stânga ca să respingi.',
          'Fragmentele se aud direct din card, de pe Spotify, Apple Music sau Deezer, în funcție de artist și de setările tale.',
          'Un artist respins dispare 90 de zile sau cât stabilești tu. Unul blocat nu mai apare până nu îl deblochezi. Poți spune și de ce, dar nu e obligatoriu.',
        ],
        links: [], shotAlt: 'O sugestie afișată ca un card mare, cu interfața în engleză: scor de potrivire, linkuri de streaming și butoane de respingere și aprobare',
      },
      {
        id: 'modes', title: 'Mergi pe un singur fir',
        text: [
          'Pe lângă scanarea obișnuită există moduri de descoperire: radio după artist sau etichetă, lansări noi, legături între trupe, case de discuri, topuri, oameni cu gusturi similare, albumele tale salvate pe Spotify, favoritele de pe un server Subsonic și altele.',
          'Pornești unul pe loc sau îl programezi zilnic, săptămânal, lunar ori cu propria expresie cron. Îl pui pe pauză când vrei.',
        ],
        links: [{ label: 'Rețete de descoperire', href: links.recipes }], shotAlt: 'Pagina cu moduri de descoperire, cu interfața în engleză: două moduri programate și câteva rulate recent',
      },
      {
        id: 'mood', title: 'Descrie o stare',
        text: ['Scrie ce ai chef să asculți, de exemplu jazz pentru o noapte ploioasă, iar Digarr îi cere furnizorului tău de AI artiști care se potrivesc. E singura căutare care are nevoie de AI.'],
        links: [], shotAlt: '',
      },
      {
        id: 'genres', title: 'Plimbă-te prin genuri',
        text: [
          'Vezi din ce genuri e făcută biblioteca ta. Fiecare gen are pagina lui, cu artiștii pe care îi ai, sugestii noi, ce e în tendințe și nume mai puțin cunoscute.',
          'Spune-i lui Digarr ce genuri contează cel mai mult pentru tine și ele trec în fața cozii. Poți filtra și după deceniul în care a debutat un artist.',
        ],
        links: [], shotAlt: 'Pagina cu genuri, cu interfața în engleză: genurile dintr-o bibliotecă, fiecare cu numărul de artiști',
      },
      {
        id: 'playlists', title: 'Playlisturi care se reînnoiesc',
        text: [
          'Fă o selecție săptămânală sau un mix după stare și programează cât de des se reîmprospătează. Îl trimiți în Spotify, Navidrome, Jellyfin, Emby, Plex sau Music Assistant ori îl descarci ca M3U sau XSPF.',
          'Un playlist de tip Audiție ia câte o piesă de la fiecare artist care încă așteaptă decizia ta. Întâi asculți, apoi aprobi.',
          'Un server media poate reda doar ce are, așa că playlisturile trimise acolo folosesc muzica aflată deja în biblioteca lui.',
        ],
        links: [{ label: 'Cum funcționează playlisturile', href: links.notifications }], shotAlt: 'Un playlist de tip mix după stare, cu interfața în engleză: piesele și butoanele de generare și de descărcare ca M3U sau XSPF',
      },
      {
        id: 'library', title: 'Găsește ce lipsește',
        text: [
          'Conectează-ți biblioteca și Digarr știe ce ai. Îți arată ce albume de studio îți lipsesc de la un artist. Le bifezi pe cele dorite, iar Lidarr le caută pe acelea și nimic altceva.',
          'Pagina Starea bibliotecii îți arată și metadatele lipsă, fișierele lipsă și artiștii duplicați.',
        ],
        links: [], shotAlt: 'Pagina Starea bibliotecii, cu interfața în engleză: verificări pentru metadate lipsă, artiști nemonitorizați, fișiere lipsă și duplicate',
      },
      {
        id: 'import', title: 'Vino cu lista ta',
        text: ['Ai un fișier CSV, M3U sau XSPF, un playlist Spotify sau melodii apreciate pe Spotify? Le imporți, iar artiștii intră în coada ta ca sugestii.'],
        links: [], shotAlt: '',
      },
      {
        id: 'sharing', title: 'Un server pentru mai mulți',
        text: [
          'Fiecare are coada, conexiunile și setările lui. Îi poți lăsa pe ceilalți să adauge muzică direct, îi poți pune să-ți trimită cereri de aprobat sau poți lăsa scorurile mari să treacă singure.',
          'Te autentifici cu un cont local sau prin single sign-on, cu OpenID Connect.',
        ],
        links: [{ label: 'Cum funcționează cererile de aprobare', href: links.sharing }], shotAlt: '',
      },
      {
        id: 'automation', title: 'Leagă-l de restul',
        text: [
          'Primești notificări prin webhook, Discord, ntfy, Telegram sau Apprise. Poți pune pe un dashboard numărul sugestiilor în așteptare sau poți aproba de pe telefon sugestia cea mai bună, cu Home Assistant.',
          'Există și un API REST, cu tokenuri personale pe care le poți limita și revoca. Prin MCP, un asistent AI se poate uita prin coada ta, poate porni o scanare sau poate aproba o sugestie.',
        ],
        links: [{ label: 'Home Assistant și dashboarduri', href: links.dashboards }, { label: 'API', href: links.api }, { label: 'MCP', href: links.mcp }], shotAlt: '',
      },
      {
        id: 'yours', title: 'Fă-l pe gustul tău',
        text: ['Digarr vorbește 15 limbi și are teme luminoase și întunecate. Alegi ce carduri apar pe panoul tău, cât de mari sunt și în ce ordine. Aranjamentul ține de contul tău, deci îl găsești pe orice dispozitiv.'],
        links: [], shotAlt: '',
      },
    ],
  },

  integrations: {
    title: 'Integrări', metaTitle: 'Integrări: Lidarr, Plex, Jellyfin, Navidrome, Spotify',
    description: 'Ce face Digarr cu Lidarr, slskd, Plex, Jellyfin, Emby, Navidrome, Spotify, ListenBrainz, Last.fm, Music Assistant și furnizori de AI precum Ollama.',
    intro: 'Conectează câte servicii vrei sau începe cu unul. Niciunul nu e obligatoriu.',
    table: {
      caption: 'Ce poate face fiecare serviciu', service: 'Serviciu', yes: 'Da', no: 'Nu', experimental: 'experimental',
      columns: { listening: 'Îți învață gusturile', library: 'Îți știe biblioteca', approved: 'Primește ce aprobi', playlists: 'Primește playlisturi', search: 'Căutare' },
    },
    sections: [
      { title: 'Lidarr', text: ['Lidarr administrează o colecție de muzică. Digarr te ajută să hotărăști ce are loc în ea. Aprobi un artist și Digarr îl adaugă în Lidarr, cu profilul de calitate și folderul tău. Aprobi un album și Lidarr caută doar albumul acela.', 'Poți folosi Digarr și fără Lidarr.'], links: [{ label: 'Configurează Lidarr', href: links.lidarr }] },
      { title: 'slskd', text: ['Trimite artiștii și albumele aprobate în slskd, clientul Soulseek pentru servere. Dacă ai și Lidarr, Digarr poate verifica descărcările terminate și le poate importa în biblioteca ta.'], links: [{ label: 'Configurează slskd', href: links.slskd }] },
      { title: 'Plex, Jellyfin și Emby', text: ['Serverul media îi spune lui Digarr ce asculți și ce ai și poate primi playlisturi. În Plex alegi care dintre utilizatori ești tu, ca restul casei să nu-ți schimbe gusturile.'], links: [{ label: 'Configurează Plex', href: links.plex }] },
      { title: 'Navidrome și Subsonic', text: ['Digarr citește biblioteca, favoritele și ce asculți și trimite playlisturi înapoi. Recunoaște artiștii întâi după tagurile MusicBrainz, iar când ele lipsesc, după albume identice.'], links: [{ label: 'Cum se face potrivirea', href: links.subsonic }] },
      { title: 'Music Assistant', text: ['Pornește de la biblioteca ta din Music Assistant și trimite playlisturi în ea.'], links: [{ label: 'Configurează Music Assistant', href: links.musicAssistant }] },
      { title: 'ListenBrainz și Last.fm', text: ['De aici își face Digarr cea mai clară imagine despre gusturile tale și tot ele știu ce artiști seamănă între ei. Dacă vrei, piesele pe care le aprobi sunt marcate ca preferate și acolo. Opțiunea e oprită până o pornești tu.', 'Last.fm acceptă doar chei API de la conturi plătite Last.fm Pro. ListenBrainz e gratuit.'], links: [{ label: 'Ce se trimite înapoi', href: links.scrobblers }] },
      { title: 'Spotify', text: ['Folosește istoricul de ascultare, albumele salvate, artiștii urmăriți și playlisturile tale și trimite înapoi playlisturi noi. Spotify îți cere să înregistrezi propria aplicație, gratuit. Proprietarul ei trebuie să aibă Premium și o pot folosi cel mult cinci persoane.', 'Merge la 127.0.0.1 de pe calculatorul pe care rulează Digarr. De pe alte dispozitive, Spotify cere o adresă HTTPS.'], links: [{ label: 'Configurează Spotify', href: links.spotify }] },
      { title: 'Deezer și Discogs', text: ['Descoperi muzică pornind de la Deezer Flow, favorite, artiștii urmăriți și playlisturi, cu propria aplicație Deezer. Discogs adaugă colecția ta, wantlistul și alți artiști de la aceleași case de discuri.'], links: [{ label: 'Configurează Deezer', href: links.deezer }] },
      { title: 'Furnizori de AI', text: ['Anthropic, OpenAI, Gemini, Ollama sau orice serviciu cu o interfață compatibilă cu OpenAI. AI-ul sugerează artiști, explică de ce ți se potrivesc și înțelege stări. Toate celelalte merg și fără el.'], links: [{ label: 'Folosește un model local', href: links.localAi }] },
      { title: 'Încă experimentale', text: ['TIDAL, Bandcamp și AudioMuse-AI sunt ascunse până când un administrator activează integrările experimentale. AudioMuse-AI compară cum sună muzica ta. Conectarea la TIDAL nu a fost testată încă cu un cont real, așa că orice feedback e binevenit.'], links: [{ label: 'Configurează AudioMuse-AI', href: links.audiomuse }, { label: 'Discussions', href: links.discussions }] },
    ],
  },

  setup: {
    title: 'Instalează Digarr', metaTitle: 'Instalare cu Docker, Unraid, Synology sau Kubernetes',
    description: 'Instalează Digarr cu o singură comandă Docker sau cu Docker Compose, Unraid, Synology, Kubernetes ori Home Assistant. Cu primii pași, actualizări și backup.',
    intro: 'O comandă, un container. Imaginile rulează pe mașini Intel, AMD și ARM pe 64 de biți.',
    quick: 'Varianta rapidă',
    methodsTitle: 'Alte variante',
    methods: [
      { title: 'Docker Compose', text: 'Varianta recomandată pentru un server de durată. Alegi baza de date inclusă, într-un singur container, sau PostgreSQL în al doilea.', link: 'Ghid Docker', href: links.docker },
      { title: 'Docker Desktop', text: 'Ca să-l încerci pe un calculator cu Windows sau macOS.', link: 'Ghid Docker Desktop', href: links.desktop },
      { title: 'Unraid', text: 'Deschide Community Applications și caută Digarr.', link: 'Ghid Unraid', href: links.unraid },
      { title: 'Synology', text: 'Pentru DSM 7.1 sau mai nou, în Container Manager sau prin SSH.', link: 'Ghid Synology', href: links.synology },
      { title: 'Kubernetes', text: 'Un chart Helm cu baza de date inclusă, cu propriul PostgreSQL sau cu unul pe care îl ai deja.', link: 'Chart Helm', href: links.kubernetes },
      { title: 'Home Assistant', text: 'O aplicație pentru Home Assistant OS, cu baza de date inclusă. E nouă și încă experimentală.', link: 'Ghid Home Assistant', href: links.homeAssistant },
    ],
    firstTitle: 'Primele tale sugestii',
    first: [
      { title: 'Fă-ți un cont', text: 'Primul cont devine administrator. După aceea, înregistrarea se închide.' },
      { title: 'Alege de unde pornești', text: 'Configurarea te întreabă dacă folosești Lidarr, Emby sau niciunul. Pasul cu AI poate fi sărit.' },
      { title: 'Conectează ce folosești la ascultat', text: 'Deschide Setări, apoi Conexiuni, și adaugă cel puțin un serviciu. ListenBrainz e gratuit și dă repede rezultate bune. La fel și Last.fm, dar cere un cont Pro plătit.' },
      { title: 'Pornește o scanare', text: 'Apasă pe Pornește scanarea. Când apar primele sugestii, ascultă câteva și hotărăște.' },
    ],
    notes: [
      { title: 'De pe telefon', text: 'Cu comanda de mai sus, Digarr rămâne pe un singur calculator. Ca să-l deschizi de pe alte dispozitive, pune-l în spatele unui reverse proxy cu HTTPS și spune-i lui Digarr adresa lui publică.', link: 'Acces de pe alte dispozitive', href: links.remote },
      { title: 'Actualizări', text: 'Tagul latest e cea mai nouă versiune. Tagul stable așteaptă până când o versiune a stat o săptămână fără să aibă nevoie de corecturi. Oricum ar fi, fă întâi backup.', link: 'Cum faci backup și actualizezi', href: links.update },
    ],
  },

  faq: {
    title: 'Întrebări', metaTitle: 'FAQ: Lidarr, AI, Spotify, confidențialitate și cost',
    description: 'Descarcă Digarr muzică? Ai nevoie de Lidarr, de AI sau de Spotify Premium? Ce pleacă de pe serverul tău? Răspunsuri scurte despre Digarr.',
    homeTitle: 'Întrebări bune', more: 'Mai multe întrebări și răspunsuri',
    items: [
      { q: 'Descarcă Digarr muzică?', a: 'Nu. Găsește și sortează sugestii. Dacă aprobi una, Digarr o poate da mai departe către Lidarr sau slskd. Ce se întâmplă acolo depinde de cum le-ai configurat.' },
      { q: 'Am nevoie de Lidarr?', a: 'Nu. Și fără el poți să descoperi artiști, să asculți fragmente, să ții evidența și să trimiți playlisturi pe serverul tău media sau în Spotify.' },
      { q: 'Am nevoie de AI?', a: 'Nu. Lui Digarr îi ajung ListenBrainz, Last.fm și biblioteca ta. AI-ul adaugă mai multe sugestii, explicații și căutarea după stare.' },
      { q: 'Cât costă?', a: 'Digarr e gratuit și open source, sub licența MIT. Nu există versiune plătită. Dacă alegi un furnizor de AI din cloud, îi plătești lui cât consumi.' },
      { q: 'Înlocuiește Digarr playerul meu sau Lidarr?', a: 'Nu. Lucrează alături de ele. Digarr găsește muzica, iar tu hotărăști ce păstrezi. De redare, descărcare și organizare se ocupă în continuare aplicațiile pe care le folosești deja.' },
      { q: 'Care e diferența dintre Digarr și Lidarr?', a: 'Lidarr are grijă de o colecție: urmărește artiști, găsește lansări și ține fișierele în ordine. Digarr vine înainte. Caută artiști care ar putea merita adăugați și te lasă să asculți și să hotărăști.' },
      { q: 'Înlocuiește Spotify?', a: 'Doar la partea de descoperire. Digarr sugerează muzică și face playlisturi, dar nu redă el însuși melodii întregi. Asculți în playerul tău obișnuit.' },
      { q: 'Am nevoie de Spotify Premium?', a: 'Doar dacă vrei să conectezi Spotify. Spotify cere ca proprietarul aplicației înregistrate să aibă Premium. Toate celelalte servicii merg fără.' },
      { q: 'Nu am istoric de ascultare. Îl pot folosi?', a: 'Da. Spune-i câțiva artiști care îți plac, importă o listă sau descrie o stare, dacă folosești AI. Cu timpul, istoricul de ascultare face sugestiile mai bune.' },
      { q: 'O să-mi umple discul cât dorm?', a: 'Nu, decât dacă îi ceri tu. Aprobarea automată e oprită din start. Dacă o pornești, tu stabilești scorul minim care trece.' },
      { q: 'Ce pleacă de pe serverul meu?', a: 'Baza de date rămâne la tine. Serviciile conectate primesc cererile de care au nevoie, MusicBrainz și alte servicii asemănătoare primesc căutări de artiști, iar fragmentele audio vin de la furnizorii lor. Un furnizor de AI din cloud primește un rezumat al gusturilor tale. Cu un model local, rezumatul rămâne acasă.' },
      { q: 'Sunt sugestiile mereu corecte?', a: 'Nu. AI-ul poate numi artiști care nu există, iar un artist poate fi asociat cu fișa greșită. Verifică numele și ascultă ceva înainte să aprobi.' },
      { q: 'Îl pot folosi și familia sau prietenii mei?', a: 'Da. Fiecare are contul și coada lui. Tu hotărăști cine poate adăuga muzică direct și cine trimite întâi o cerere.' },
      { q: 'Merge pe un Raspberry Pi sau pe un NAS?', a: 'Există imagini pentru ARM pe 64 de biți și pentru Intel și AMD, plus ghiduri pentru Synology și Unraid. Ia în calcul cam 1 GB de memorie liberă.' },
      { q: 'Cum e făcut Digarr?', a: 'Cea mai mare parte a codului și a testelor e generată cu AI, iar un om stabilește direcția și revizuiește modificările. Codul sursă e public, deci poți verifica tu.' },
      { q: 'Există alternative?', a: 'Da, și unele ți s-ar putea potrivi mai bine. În documentație găsești alte proiecte de muzică self-hosted și la ce să te uiți când alegi.' },
    ],
    links: [{ label: 'Întreabă în Discussions', href: links.discussions }, { label: 'Limitări cunoscute', href: links.limits }, { label: 'Alte proiecte de muzică self-hosted', href: links.comparison }],
  },

  about: {
    title: 'Despre Digarr', description: 'Cine face Digarr, cum e construit, ce înregistrează acest site și unde găsești ajutor dacă ai o întrebare sau dai peste o problemă.',
    sections: [
      { title: 'Proiectul', text: ['Digarr găsește artiști și albume pornind de la istoricul tău de ascultare sau de la o stare. Te uiți peste fiecare sugestie și trimiți ce îți place în Lidarr, slskd sau într-un playlist. Rulează pe serverul tău, în 15 limbi.', 'E gratuit și open source, sub licența MIT. Cea mai mare parte a codului și a testelor e generată cu AI, iar un om stabilește direcția și revizuiește modificările.'], links: [{ label: 'Cod sursă', href: links.project }, { label: 'Licență', href: links.license }, { label: 'Documentație (în engleză)', href: links.docs }] },
      { title: 'Ajutor și contact', text: ['Pune întrebări în Discussions și raportează bugurile ca issues. Problemele de securitate te rugăm să le raportezi în privat.'], links: [{ label: 'Discussions', href: links.discussions }, { label: 'Issues', href: links.issues }, { label: 'Raportează o problemă de securitate', href: links.security }] },
      { title: 'Acest site', text: ['Site-ul e găzduit de Cloudflare, care procesează fiecare cerere către el, inclusiv adresa ta IP. Cloudflare Web Analytics numără vizualizările de pagini și măsoară timpii de încărcare, fără cookie-uri.', 'Aici nu există conturi, formulare sau reclame. Fonturile și imaginile vin de pe acest site. Site-ul nu poate vedea serverul tău Digarr.', 'Prim-planurile de pe pagina principală sunt ilustrații generate cu AI, nu imagini reale de microscop. Imaginile din aplicație sunt capturi de ecran reale.', 'Traducerile sunt făcute automat. Dacă ceva sună ciudat, spune-ne.'], links: [{ label: 'Politica de confidențialitate Cloudflare', href: links.cloudflarePrivacy }, { label: 'Codul sursă al site-ului', href: links.siteSource }, { label: 'Raportează o greșeală', href: links.siteIssues }] },
      { title: 'Cine îl face', text: ['Iulian Dita face Digarr și alte câteva aplicații self-hosted.'], links: [{ label: 'iuliandita.com', href: links.creator }, { label: 'Alte proiecte', href: links.otherProjects }] },
    ],
  },
};
