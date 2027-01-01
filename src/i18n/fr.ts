import { links } from './shared';
import type { Copy } from './en';

export const fr: Copy = {
  meta: {
    title: 'Digarr - découverte musicale auto-hébergée (Lidarr, Plex, Jellyfin)',
    description: "Digarr t'aide à découvrir de la musique depuis ton propre serveur. Gratuit, il part de ce que tu écoutes, trouve artistes et albums, et n'ajoute rien sans toi.",
  },
  ui: {
    skip: 'Aller au contenu', home: "Page d'accueil de Digarr", mainNav: 'Navigation principale', footerNav: 'Pied de page', menu: 'Menu', language: 'Langue',
    features: 'Fonctions', integrations: 'Intégrations', install: 'Installer', faq: 'FAQ',
    copy: 'Copier la commande', copied: 'Copié', selected: 'Sélectionné, il reste à copier',
    source: 'Code source', about: 'À propos', madeBy: 'Créé par Iulian Dita', otherProjects: 'Autres projets', artNote: 'Illustrations, pas de vraies images de microscope',
  },
  hero: { lines: ['Écoute', 'de plus près'], text: "Digarr sert à découvrir de la musique depuis ton propre serveur. Il examine de près ce que tu écoutes déjà et trouve des artistes et des albums que tu ne connais pas encore.", action: 'Installer Digarr' },
  steps: [
    { title: 'Tout part de ce que tu écoutes', text: "Connecte ListenBrainz, Last.fm, Spotify, Plex, Jellyfin, Emby, Subsonic ou Discogs. Pas encore d'historique ? Pars d'un artiste que tu aimes. Si tu utilises une IA, tu peux aussi chercher par ambiance." },
    { title: 'Plusieurs façons de chercher', text: "Digarr suit les artistes proches, les genres et les ambiances, puis note ce qu'il trouve. Tu peux régler le calcul du score. Les artistes rejetés disparaissent un moment, les artistes bloqués jusqu'à ce que tu les débloques." },
    { title: "Rien ne s'ajoute sans toi", text: "Écoute un extrait, puis approuve, passe, rejette ou bloque. L'approbation automatique existe, mais elle reste désactivée tant que tu ne l'actives pas." },
    { title: 'À garder, ou juste à écouter', text: "Ce que tu approuves part vers Lidarr ou slskd, et aucun des deux n'est obligatoire. Les playlists se passent d'approbation. Elles vont vers Spotify, Navidrome, Jellyfin, Emby, Plex ou Music Assistant." },
  ],
  queue: {
    title: 'Tu as le dernier mot',
    text: [
      "Chaque trouvaille attend ta décision dans une file. La carte affiche un score, les genres et le nombre d'albums studio que tu as déjà.",
      "Appuie sur lecture pour entendre un extrait sur place. Parcours la file en grille, en liste ou une carte à la fois.",
    ],
    link: "Voir tout ce qu'il sait faire",
    shotAlt: "La file de Digarr, interface en anglais : des artistes suggérés en grille, chacun avec un score, des genres, un bouton de lecture et des boutons pour rejeter ou approuver",
  },
  modes: {
    title: 'Choisis une direction',
    text: "Un scan interroge toutes tes sources connectées d'un coup. Un mode de découverte suit une seule piste. Lance-le quand tu en as envie, ou programme-le.",
    items: [
      { name: 'Radio artiste', text: 'Des artistes proches de celui que tu indiques.' },
      { name: 'Radio tags', text: 'Mélange des tags de genre et choisis le poids de chacun.' },
      { name: 'Radar des sorties', text: 'Les nouveautés liées aux artistes que tu suis.' },
      { name: 'Complétion de bibliothèque', text: 'Les albums studio qui te manquent chez les artistes que tu as déjà.' },
      { name: 'Relations entre artistes', text: 'Membres de groupes, collaborations et projets parallèles. Fonctionne sans aucun compte.' },
      { name: 'Utilisateurs similaires', text: 'Ce que les gens qui ont tes goûts écoutent sur ListenBrainz.' },
      { name: 'Labels', text: 'Des artistes reliés par leurs maisons de disques.' },
      { name: 'Charts', text: 'Ce qui marche en ce moment, dans le monde ou dans une région.' },
    ],
    note: 'Certains modes ont besoin d\'un service connecté. Digarr te dit lequel.',
  },
  score: {
    title: 'Tu vois pourquoi',
    text: "Ouvre une suggestion pour voir de quoi son score est fait. Il y a cinq critères, et voici leur poids de départ. Change-les si tu veux des choix plus sûrs, ou plus étranges. Tu peux ajouter la popularité comme sixième critère.",
    parts: [
      { name: 'Consensus', text: "Combien de sources différentes ont suggéré l'artiste" },
      { name: 'Similarité', text: "À quel point l'artiste est proche de ce que tu écoutes" },
      { name: 'Genres en commun', text: 'Combien de ses genres sont déjà dans ta bibliothèque' },
      { name: 'Confiance IA', text: "À quel point l'IA était sûre d'elle, si tu en utilises une" },
      { name: 'Tes décisions', text: 'À quelle fréquence tu approuves ces genres' },
    ],
  },
  works: {
    title: 'Marche avec ce que tu as déjà',
    text: "Digarr ne fait qu'une chose : il trouve de la musique qui vaut le détour et te laisse choisir ce que tu gardes. Ton lecteur, ton serveur multimédia et ton outil de téléchargement restent comme ils sont.",
    rows: [
      { label: 'Apprend de', names: ['ListenBrainz', 'Last.fm', 'Spotify', 'Plex', 'Jellyfin', 'Emby', 'Subsonic', 'Discogs'] },
      { label: 'Envoie ce que tu approuves vers', names: ['Lidarr', 'slskd'] },
      { label: 'Envoie les playlists vers', names: ['Spotify', 'Navidrome', 'Jellyfin', 'Emby', 'Plex', 'Music Assistant'] },
      { label: "Peut utiliser l'IA de", names: ['Anthropic', 'OpenAI', 'Gemini', 'Ollama'] },
      { label: 'Te prévient via', names: ['Discord', 'Telegram', 'ntfy', 'Apprise'] },
    ],
    note: 'Last.fm demande un compte payant Last.fm Pro. ListenBrainz est gratuit. Spotify demande ta propre application développeur, gratuite, dont le propriétaire doit avoir Premium.',
    link: 'Ce que permet chaque service',
  },
  install: {
    title: 'Installe-le chez toi',
    before: "Il te faut Docker et OpenSSL. La commande démarre un seul conteneur, base de données comprise, accessible uniquement depuis l'ordinateur où il tourne.",
    windows: { text: 'Sur Windows, lance-la dans un terminal WSL 2, pas dans PowerShell.', link: 'Guide Docker Desktop', href: links.desktop },
    commandLabel: "Commande d'installation",
    after: ["Ouvre 127.0.0.1:3000 et crée ton compte en premier. Ce sera le compte admin.", 'Garde digarr.env et les deux volumes. Le fichier contient la clé des identifiants de service enregistrés.'],
    backup: { text: 'Fais une sauvegarde avant chaque mise à jour.', link: 'Sauvegarder et mettre à jour', href: links.update },
    shotAlt: "Le tableau de bord de Digarr, interface en anglais : un artiste suggéré, un lecteur d'extraits et des boutons pour rejeter, passer ou approuver",
  },
  guides: {
    title: 'Une autre installation',
    items: [
      { label: 'Docker Compose et PostgreSQL', href: links.docker },
      { label: "Accès depuis d'autres appareils", href: links.remote },
      { label: 'Docker Desktop sur Windows et macOS', href: links.desktop },
      { label: 'Unraid', href: links.unraid },
      { label: 'Synology', href: links.synology },
      { label: 'Kubernetes', href: links.kubernetes },
      { label: 'Home Assistant', href: links.homeAssistant },
    ],
  },
  ai: { title: "L'IA, si tu veux", text: "Utilise Anthropic, OpenAI, Gemini ou un modèle local via Ollama, ou laisse l'IA désactivée. Un fournisseur en ligne reçoit les prompts de découverte. Avec un modèle local, ils restent sur ton réseau." },
  privacy: { title: 'Ce qui sort de ton serveur', text: "Ta base de données reste chez toi. Les services que tu connectes reçoivent quand même des requêtes, les services de métadonnées reçoivent des recherches, et les extraits se chargent depuis leurs fournisseurs. Chaque personne que tu invites a sa propre file." },
  notFound: { title: 'Page introuvable', text: "Il n'y a rien à cette adresse.", action: "Aller à l'accueil" },

  features: {
    title: 'Fonctions', metaTitle: 'Fonctions : découverte musicale, scores et playlists',
    description: 'Comment Digarr trouve de la musique : modes de découverte, scores, extraits, ambiances, genres, playlists, albums manquants, partage, API et notifications.',
    intro: "Digarr trouve de la musique, et toi tu décides de la suite. Ce n'est ni un outil de téléchargement ni un lecteur complet. Il fonctionne avec ceux que tu as déjà.",
    sections: [
      {
        id: 'review', title: 'Décide vite',
        text: [
          "Chaque suggestion arrive avec un score, des genres, des liens de streaming et le nombre d'albums studio que tu as déjà. Parcours-les en grille, en liste ou en pile : glisse à droite pour approuver, à gauche pour rejeter.",
          "Les extraits se lisent dans la carte, depuis Spotify, Apple Music ou Deezer, selon l'artiste et tes paramètres.",
          "Un artiste rejeté disparaît pendant 90 jours, ou la durée que tu choisis. Un artiste bloqué ne revient que si tu le débloques. Tu peux donner une raison, ou t'en passer.",
        ],
        links: [], shotAlt: 'Une suggestion en grande carte, interface en anglais, avec un score, des liens de streaming et des boutons pour rejeter ou approuver',
      },
      {
        id: 'modes', title: 'Suis une piste',
        text: [
          "En plus du scan normal, il y a des modes de découverte : radio par artiste ou par tag, nouvelles sorties, liens entre groupes, labels, charts, personnes aux goûts proches, tes albums enregistrés sur Spotify, tes favoris sur un serveur Subsonic, et d'autres encore.",
          "Lance-en un tout de suite, ou programme-le chaque jour, chaque semaine, chaque mois ou avec ta propre expression cron. Mets-le en pause quand tu veux.",
        ],
        links: [{ label: 'Recettes de découverte', href: links.recipes }], shotAlt: 'La page des modes de découverte, interface en anglais, avec deux modes programmés et plusieurs exécutés récemment',
      },
      {
        id: 'mood', title: 'Décris une ambiance',
        text: ["Écris ce que tu as envie d'entendre, par exemple du jazz de fin de nuit sous la pluie, et Digarr demande à ton fournisseur d'IA des artistes qui collent. C'est la seule recherche qui a besoin de l'IA."],
        links: [], shotAlt: '',
      },
      {
        id: 'genres', title: 'Balade-toi dans les genres',
        text: [
          "Vois de quels genres ta bibliothèque est faite. Chaque genre a sa page, avec les artistes que tu as, de nouvelles suggestions, les tendances et des noms moins connus.",
          "Dis à Digarr quels genres comptent le plus et ils passent en tête de file. Tu peux aussi filtrer par décennie de début des artistes.",
        ],
        links: [], shotAlt: "La page des genres, interface en anglais, avec les genres d'une bibliothèque et le nombre d'artistes de chacun",
      },
      {
        id: 'playlists', title: 'Playlists qui se renouvellent',
        text: [
          "Crée une sélection hebdomadaire ou un mix d'ambiance, actualisé selon le rythme que tu fixes. Envoie-le vers Spotify, Navidrome, Jellyfin, Emby, Plex ou Music Assistant, ou télécharge-le en M3U ou XSPF.",
          "Une playlist Préécoute prend un morceau de chaque artiste qui attend encore ta décision. Écoute d'abord, approuve plus tard.",
          "Un serveur multimédia ne peut lire que ce qu'il contient : les playlists envoyées là-bas utilisent donc la musique déjà présente dans cette bibliothèque.",
        ],
        links: [{ label: 'Comment marchent les playlists', href: links.notifications }], shotAlt: "Une playlist de type mix d'ambiance, interface en anglais, avec ses morceaux et des boutons pour la générer ou la télécharger en M3U ou XSPF",
      },
      {
        id: 'library', title: 'Repère les trous',
        text: [
          "Connecte ta bibliothèque et Digarr sait ce que tu as. Il liste les albums studio d'un artiste qui te manquent. Coche ceux que tu veux, et Lidarr cherche ceux-là et rien d'autre.",
          "La page Santé de la bibliothèque signale aussi les métadonnées manquantes, les fichiers manquants et les artistes en double.",
        ],
        links: [], shotAlt: 'La page Santé de la bibliothèque, interface en anglais, avec des contrôles sur les métadonnées manquantes, les artistes non surveillés, les fichiers manquants et les doublons',
      },
      {
        id: 'import', title: 'Apporte ta liste',
        text: ["Tu as un fichier CSV, M3U ou XSPF, une playlist Spotify ou des titres likés sur Spotify ? Importe-les, et leurs artistes rejoignent ta file de suggestions."],
        links: [], shotAlt: '',
      },
      {
        id: 'sharing', title: 'Un serveur pour plusieurs',
        text: [
          "Chacun a sa file, ses connexions et ses paramètres. Laisse les gens ajouter de la musique directement, demande-leur de passer par toi pour l'approbation, ou laisse passer tout seuls les scores élevés.",
          "On se connecte avec un compte local ou par authentification unique (SSO) via OpenID Connect.",
        ],
        links: [{ label: "Comment marchent les demandes d'approbation", href: links.sharing }], shotAlt: '',
      },
      {
        id: 'automation', title: 'Relie-le au reste',
        text: [
          "Reçois des notifications par webhook, Discord, ntfy, Telegram ou Apprise. Affiche le nombre de suggestions en attente sur un tableau de bord, ou approuve la meilleure depuis ton téléphone avec Home Assistant.",
          "Il y a une API REST, avec des jetons personnels que tu peux limiter et révoquer. Via MCP, un assistant IA peut parcourir ta file, lancer un scan ou approuver une suggestion.",
        ],
        links: [{ label: 'Home Assistant et tableaux de bord', href: links.dashboards }, { label: 'API', href: links.api }, { label: 'MCP', href: links.mcp }], shotAlt: '',
      },
      {
        id: 'yours', title: 'Arrange-le à ton goût',
        text: ["Digarr parle 15 langues et propose des thèmes clairs et sombres. Choisis les cartes de ton tableau de bord, leur taille et leur ordre. La disposition suit ton compte sur tous tes appareils."],
        links: [], shotAlt: '',
      },
    ],
  },

  integrations: {
    title: 'Intégrations', metaTitle: 'Intégrations : Lidarr, Plex, Jellyfin, Navidrome, Spotify',
    description: "Ce que Digarr fait avec Lidarr, slskd, Plex, Jellyfin, Emby, Navidrome, Spotify, ListenBrainz, Last.fm, Music Assistant et une IA comme Ollama.",
    intro: "Connecte autant de services que tu veux, ou commence par un seul. Aucun n'est obligatoire.",
    table: {
      caption: 'Ce que permet chaque service', service: 'Service', yes: 'Oui', no: 'Non', experimental: 'expérimental',
      columns: { listening: 'Apprend tes goûts', library: 'Connaît ta bibliothèque', approved: 'Reçoit tes choix approuvés', playlists: 'Reçoit les playlists', search: 'Recherche' },
    },
    sections: [
      { title: 'Lidarr', text: ["Lidarr gère une collection de musique. Digarr t'aide à décider ce qui y a sa place. Approuve un artiste et Digarr l'ajoute à Lidarr avec ton profil de qualité et ton dossier. Approuve un album et Lidarr cherche uniquement cet album.", 'Digarr fonctionne aussi sans Lidarr.'], links: [{ label: 'Configurer Lidarr', href: links.lidarr }] },
      { title: 'slskd', text: ["Envoie les artistes et albums approuvés à slskd, le client Soulseek pour serveurs. Avec Lidarr en plus, Digarr peut vérifier les téléchargements terminés et les importer dans ta bibliothèque."], links: [{ label: 'Configurer slskd', href: links.slskd }] },
      { title: 'Plex, Jellyfin et Emby', text: ["Ton serveur multimédia indique à Digarr ce que tu écoutes et ce que tu as, et il peut recevoir des playlists. Sur Plex, tu indiques quel utilisateur tu es, pour que le reste de la maison n'influence pas tes goûts."], links: [{ label: 'Configurer Plex', href: links.plex }] },
      { title: 'Navidrome et Subsonic', text: ["Digarr lit ta bibliothèque, tes favoris et tes écoutes, et renvoie des playlists. Il reconnaît les artistes d'abord par leurs tags MusicBrainz, puis par les albums exacts quand les tags manquent."], links: [{ label: 'Comment marche la correspondance', href: links.subsonic }] },
      { title: 'Music Assistant', text: ['Pars de ta bibliothèque Music Assistant et envoies-y des playlists.'], links: [{ label: 'Configurer Music Assistant', href: links.musicAssistant }] },
      { title: 'ListenBrainz et Last.fm', text: ["Ce sont eux qui donnent à Digarr l'image la plus nette de tes goûts, et ils savent quels artistes se ressemblent. Si tu veux, les morceaux que tu approuves y sont aussi ajoutés à tes coups de cœur. C'est désactivé tant que tu ne l'actives pas.", "Last.fm n'accepte que les clés API des comptes payants Last.fm Pro. ListenBrainz est gratuit."], links: [{ label: 'Ce qui est renvoyé', href: links.scrobblers }] },
      { title: 'Spotify', text: ["Utilise ton historique d'écoute, tes albums enregistrés, les artistes que tu suis et tes playlists, et renvoies-y de nouvelles playlists. Spotify te demande d'enregistrer ta propre application, gratuite. Son propriétaire doit avoir Premium, et cinq personnes au maximum peuvent l'utiliser.", "Ça marche sur 127.0.0.1 depuis l'ordinateur où tourne Digarr. Depuis d'autres appareils, Spotify exige une adresse HTTPS."], links: [{ label: 'Configurer Spotify', href: links.spotify }] },
      { title: 'Deezer et Discogs', text: ["Découvre à partir de ton Flow Deezer, de tes favoris, des artistes que tu suis et de tes playlists, avec ta propre application Deezer. Discogs ajoute ta collection, ta wantlist et d'autres artistes des mêmes labels."], links: [{ label: 'Configurer Deezer', href: links.deezer }] },
      { title: "Fournisseurs d'IA", text: ["Anthropic, OpenAI, Gemini, Ollama, ou tout service dont l'interface est compatible OpenAI. L'IA suggère des artistes, explique pourquoi ils te correspondent et comprend les ambiances. Tout le reste marche sans elle."], links: [{ label: 'Utiliser un modèle local', href: links.localAi }] },
      { title: 'Encore expérimental', text: ["TIDAL, Bandcamp et AudioMuse-AI restent cachés tant qu'un admin n'a pas activé les intégrations expérimentales. AudioMuse-AI compare le son de ta musique. La connexion TIDAL n'a pas encore été testée avec un vrai compte, alors tes retours sont les bienvenus."], links: [{ label: 'Configurer AudioMuse-AI', href: links.audiomuse }, { label: 'Discussions', href: links.discussions }] },
    ],
  },

  setup: {
    title: 'Installer Digarr', metaTitle: 'Installer avec Docker, Unraid, Synology ou Kubernetes',
    description: "Installe Digarr avec une seule commande Docker, ou avec Docker Compose, Unraid, Synology, Kubernetes ou Home Assistant. Premiers pas et sauvegardes compris.",
    intro: 'Une commande, un conteneur. Les images tournent sur les machines Intel, AMD et ARM 64 bits.',
    quick: 'La voie rapide',
    methodsTitle: 'Autres méthodes',
    methods: [
      { title: 'Docker Compose', text: "La méthode recommandée pour un serveur fait pour durer. Choisis la base de données intégrée dans un seul conteneur, ou PostgreSQL dans un second.", link: 'Guide Docker', href: links.docker },
      { title: 'Docker Desktop', text: 'Pour essayer sur un ordinateur Windows ou macOS.', link: 'Guide Docker Desktop', href: links.desktop },
      { title: 'Unraid', text: 'Ouvre Community Applications et cherche Digarr.', link: 'Guide Unraid', href: links.unraid },
      { title: 'Synology', text: 'Pour DSM 7.1 et plus récent, dans Container Manager ou en SSH.', link: 'Guide Synology', href: links.synology },
      { title: 'Kubernetes', text: "Un chart Helm avec la base de données intégrée, son propre PostgreSQL ou celui que tu as déjà.", link: 'Chart Helm', href: links.kubernetes },
      { title: 'Home Assistant', text: "Une application pour Home Assistant OS, base de données comprise. Elle est récente et encore expérimentale.", link: 'Guide Home Assistant', href: links.homeAssistant },
    ],
    firstTitle: 'Tes premières suggestions',
    first: [
      { title: 'Crée ton compte', text: 'Le premier compte devient admin. Ensuite, les inscriptions sont fermées.' },
      { title: 'Choisis un point de départ', text: "L'assistant te demande si tu utilises Lidarr, Emby, ou aucun des deux. Tu peux passer l'étape IA." },
      { title: 'Connecte ce avec quoi tu écoutes', text: 'Ouvre Paramètres, puis Connexions, et ajoute au moins un service. ListenBrainz est gratuit et donne vite de bons résultats. Last.fm aussi, mais il demande un compte Pro payant.' },
      { title: 'Lance un scan', text: 'Appuie sur Lancer un scan. Quand les premières suggestions arrivent, écoutes-en quelques-unes et décide.' },
    ],
    notes: [
      { title: 'Depuis ton téléphone', text: "La commande ci-dessus garde Digarr sur un seul ordinateur. Pour l'ouvrir depuis d'autres appareils, place-le derrière un reverse proxy en HTTPS et indique à Digarr son adresse publique.", link: "Accès depuis d'autres appareils", href: links.remote },
      { title: 'Mises à jour', text: "Le tag latest est la version la plus récente. Le tag stable attend qu'une version soit sortie depuis une semaine sans correctif. Dans les deux cas, fais d'abord une sauvegarde.", link: 'Sauvegarder et mettre à jour', href: links.update },
    ],
  },

  faq: {
    title: 'Questions', metaTitle: 'FAQ : Lidarr, IA, Spotify, vie privée et prix',
    description: "Digarr télécharge-t-il de la musique ? Faut-il Lidarr, une IA ou Spotify Premium ? Qu'est-ce qui sort de ton serveur ? Des réponses courtes.",
    homeTitle: 'Bonnes questions', more: "D'autres questions et réponses",
    items: [
      { q: 'Est-ce que Digarr télécharge de la musique ?', a: "Non. Il trouve et trie des suggestions. Si tu en approuves une, Digarr peut la transmettre à Lidarr ou slskd. La suite dépend de ton installation." },
      { q: 'Est-ce que Lidarr est obligatoire ?', a: 'Non. Sans lui, tu peux quand même découvrir des artistes, écouter des extraits, garder une trace de tes trouvailles et envoyer des playlists vers ton serveur multimédia ou Spotify.' },
      { q: "Est-ce que l'IA est obligatoire ?", a: "Non. Digarr peut se contenter de ListenBrainz, de Last.fm et de ta bibliothèque. L'IA ajoute des suggestions, des explications et la recherche par ambiance." },
      { q: 'Combien ça coûte ?', a: "Digarr est gratuit et open source, sous licence MIT. Il n'y a pas de version payante. Si tu choisis un fournisseur d'IA en ligne, tu lui paies ce que tu consommes." },
      { q: 'Est-ce que Digarr remplace mon lecteur ou Lidarr ?', a: "Non. Il fonctionne à côté d'eux. Digarr trouve de la musique et tu choisis ce que tu gardes. La lecture, le téléchargement et le rangement restent l'affaire des applis que tu utilises déjà." },
      { q: 'Quelle est la différence entre Digarr et Lidarr ?', a: "Lidarr s'occupe d'une collection : il suit des artistes, trouve des sorties et range les fichiers. Digarr intervient avant. Il repère les artistes qui pourraient mériter d'être ajoutés, puis te laisse écouter et décider." },
      { q: 'Est-ce que ça remplace Spotify ?', a: "Seulement pour la découverte. Digarr suggère de la musique et crée des playlists, mais ne diffuse pas lui-même de morceaux entiers. Tu écoutes dans ton lecteur habituel." },
      { q: 'Est-ce que Spotify Premium est obligatoire ?', a: "Seulement si tu veux connecter Spotify. Spotify exige que le propriétaire de l'application enregistrée ait Premium. Tous les autres services marchent sans." },
      { q: "Je n'ai pas d'historique d'écoute. Ça marche quand même ?", a: "Oui. Donne quelques artistes que tu aimes, importe une liste ou décris une ambiance si tu utilises l'IA. Avec le temps, l'historique d'écoute améliore les suggestions." },
      { q: 'Est-ce que ça va remplir mon disque pendant que je dors ?', a: "Pas sans que tu le demandes. L'approbation automatique est désactivée par défaut. Si tu l'actives, c'est toi qui fixes le score minimum." },
      { q: "Qu'est-ce qui sort de mon serveur ?", a: "Ta base de données reste chez toi. Les services connectés reçoivent les requêtes dont ils ont besoin, MusicBrainz et des services semblables reçoivent des recherches d'artistes, et les extraits viennent de leurs fournisseurs. Un fournisseur d'IA en ligne reçoit un résumé de tes goûts. Avec un modèle local, il reste chez toi." },
      { q: 'Est-ce que les suggestions tombent toujours juste ?', a: "Non. L'IA peut citer des artistes qui n'existent pas, et un artiste peut être associé à la mauvaise fiche. Vérifie le nom et écoute quelque chose avant d'approuver." },
      { q: "Est-ce que ma famille ou mes amis peuvent l'utiliser aussi ?", a: "Oui. Chacun a son compte et sa file. Tu décides qui peut ajouter de la musique directement et qui doit d'abord envoyer une demande." },
      { q: 'Est-ce que ça tourne sur un Raspberry Pi ou un NAS ?', a: "Il y a des images pour ARM 64 bits et pour Intel et AMD, ainsi que des guides pour Synology et Unraid. Prévois environ 1 Go de mémoire libre." },
      { q: 'Comment Digarr est-il fabriqué ?', a: "La plupart du code et des tests sont générés par IA, avec un humain qui fixe la direction et relit les changements. Le code source est public, tu peux donc vérifier par toi-même." },
      { q: 'Est-ce qu\'il y a des alternatives ?', a: "Oui, et certaines te conviendront peut-être mieux. La documentation liste d'autres projets musicaux auto-hébergés et ce qu'il faut regarder au moment de choisir." },
    ],
    links: [{ label: 'Demander dans Discussions', href: links.discussions }, { label: 'Limites connues', href: links.limits }, { label: 'Autres projets musicaux auto-hébergés', href: links.comparison }],
  },

  about: {
    title: 'À propos de Digarr', description: "Qui crée Digarr, comment il est développé, ce que ce site enregistre et où trouver de l'aide si tu as une question ou un problème.",
    sections: [
      { title: 'Le projet', text: ["Digarr trouve des artistes et des albums à partir de ton historique d'écoute ou d'une ambiance. Tu passes chaque suggestion en revue et tu envoies ce qui te plaît vers Lidarr, slskd ou une playlist. Il tourne sur ton propre serveur, en 15 langues.", "Il est gratuit et open source, sous licence MIT. La plupart du code et des tests sont générés par IA, avec un humain qui fixe la direction et relit les changements."], links: [{ label: 'Code source', href: links.project }, { label: 'Licence', href: links.license }, { label: 'Documentation (en anglais)', href: links.docs }] },
      { title: 'Aide et contact', text: ["Pose tes questions dans Discussions et signale les bugs dans les issues. Pour un problème de sécurité, merci de le signaler en privé."], links: [{ label: 'Discussions', href: links.discussions }, { label: 'Issues', href: links.issues }, { label: 'Signaler un problème de sécurité', href: links.security }] },
      { title: 'Ce site', text: ["Cloudflare héberge ce site et traite chaque requête qui lui est envoyée, y compris ton adresse IP. Cloudflare Web Analytics compte les pages vues et mesure les temps de chargement, sans cookies.", "Ici, pas de comptes, de formulaires ni de publicité. Les polices et les images viennent de ce site. Il ne peut pas voir ton serveur Digarr.", "Les gros plans de la page d'accueil sont des illustrations générées par IA, pas de vraies images de microscope. Les images de l'application sont de vraies captures d'écran.", "Les traductions sont faites par une machine. Si quelque chose sonne faux, dis-le-nous."], links: [{ label: 'Politique de confidentialité de Cloudflare', href: links.cloudflarePrivacy }, { label: 'Code source du site', href: links.siteSource }, { label: 'Signaler une erreur', href: links.siteIssues }] },
      { title: 'Qui est derrière', text: ["Iulian Dita crée Digarr et quelques autres applications à héberger soi-même."], links: [{ label: 'iuliandita.com', href: links.creator }, { label: 'Autres projets', href: links.otherProjects }] },
    ],
  },
};
