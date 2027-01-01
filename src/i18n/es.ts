import { links } from './shared';
import type { Copy } from './en';

export const es: Copy = {
  meta: {
    title: 'Digarr - descubre música con Lidarr, Plex y Jellyfin, autoalojado',
    description: 'Digarr es una app gratuita y autoalojada para descubrir música. Parte de lo que ya escuchas, encuentra artistas y álbumes nuevos y no añade nada sin tu permiso.',
  },
  ui: {
    skip: 'Ir al contenido', home: 'Página de inicio de Digarr', mainNav: 'Principal', footerNav: 'Pie de página', menu: 'Menú', language: 'Idioma',
    features: 'Funciones', integrations: 'Integraciones', install: 'Instalar', faq: 'FAQ',
    copy: 'Copiar el comando', copied: 'Copiado', selected: 'Seleccionado, ahora cópialo',
    source: 'Código fuente', about: 'Acerca de', madeBy: 'Hecho por Iulian Dita', otherProjects: 'Otros proyectos', artNote: 'Son ilustraciones, no micrografías reales',
  },
  hero: { lines: ['Ahí dentro', 'hay más'], text: 'Digarr te ayuda a descubrir música desde tu propio servidor. Mira de cerca lo que ya escuchas y encuentra artistas y álbumes que aún no conoces.', action: 'Instalar Digarr' },
  steps: [
    { title: 'Empieza por lo que escuchas', text: 'Conecta ListenBrainz, Last.fm, Spotify, Plex, Jellyfin, Emby, Subsonic o Discogs. Si todavía no tienes historial, empieza por un artista que te guste. Si usas IA, también puedes buscar por estado de ánimo.' },
    { title: 'Varias formas de buscar', text: 'Digarr sigue la pista de artistas similares, géneros y estados de ánimo, y puntúa lo que encuentra. Puedes ajustar la puntuación. Los artistas rechazados desaparecen por un tiempo; los bloqueados, hasta que los desbloquees.' },
    { title: 'Nada entra sin tu permiso', text: 'Escucha un fragmento y luego aprueba, omite, rechaza o bloquea. Existe la aprobación automática, pero está desactivada hasta que tú la actives.' },
    { title: 'Guárdalo o solo escúchalo', text: 'Lo que apruebas va a Lidarr o slskd, aunque ninguno de los dos es obligatorio. Las listas de reproducción no necesitan aprobación. Van a Spotify, Navidrome, Jellyfin, Emby, Plex o Music Assistant.' },
  ],
  queue: {
    title: 'Tú tienes la última palabra',
    text: [
      'Cada hallazgo espera en una cola hasta que decidas. La tarjeta muestra la puntuación, los géneros y cuántos de sus álbumes de estudio ya tienes.',
      'Dale a reproducir y escucha un fragmento ahí mismo. Recorre la cola en cuadrícula, en lista o tarjeta a tarjeta.',
    ],
    link: 'Ver todo lo que hace',
    shotAlt: 'La cola de Digarr, con la app en inglés: artistas sugeridos en cuadrícula, cada uno con su puntuación, géneros, un botón de reproducción y los botones Reject y Approve',
  },
  modes: {
    title: 'Elige un rumbo',
    text: 'Un escaneo consulta a la vez todas las fuentes que has conectado. Un modo de descubrimiento sigue una sola pista. Ejecútalo cuando te apetezca o prográmalo.',
    items: [
      { name: 'Radio de artista', text: 'Artistas cercanos al que tú digas.' },
      { name: 'Radio de etiquetas', text: 'Mezcla etiquetas de género y decide cuánto pesa cada una.' },
      { name: 'Radar de lanzamientos', text: 'Novedades relacionadas con los artistas que sigues.' },
      { name: 'Relleno de biblioteca', text: 'Álbumes de estudio que te faltan de artistas que ya tienes.' },
      { name: 'Relaciones entre artistas', text: 'Miembros de bandas, colaboraciones y proyectos paralelos. Funciona sin ninguna cuenta.' },
      { name: 'Usuarios similares', text: 'Lo que escucha en ListenBrainz la gente con gustos como los tuyos.' },
      { name: 'Sellos discográficos', text: 'Artistas relacionados por los sellos en los que publican.' },
      { name: 'Listas de éxitos', text: 'Lo más popular ahora mismo, en todo el mundo o en una región.' },
    ],
    note: 'Algunos modos necesitan un servicio conectado. Digarr te dice cuál.',
  },
  score: {
    title: 'Puedes ver por qué',
    text: 'Abre una sugerencia y verás de qué se compone su puntuación. Son cinco partes, y este es el peso inicial de cada una. Cámbialo si quieres sugerencias más seguras, o más raras. Puedes añadir la popularidad como sexta parte.',
    parts: [
      { name: 'Consenso', text: 'Cuántas fuentes distintas han sugerido al artista' },
      { name: 'Similitud', text: 'Cuánto se parece el artista a lo que escuchas' },
      { name: 'Coincidencia de géneros', text: 'Cuántos de sus géneros ya están en tu biblioteca' },
      { name: 'Confianza de la IA', text: 'Hasta qué punto estaba segura la IA, si usas una' },
      { name: 'Tus decisiones', text: 'Con qué frecuencia apruebas estos géneros' },
    ],
  },
  works: {
    title: 'Funciona con lo que ya usas',
    text: 'Digarr hace una sola cosa: encuentra música que merece la pena y te deja decidir qué te quedas. Tu reproductor, tu servidor multimedia y tu gestor de descargas siguen como están.',
    rows: [
      { label: 'Aprende de', names: ['ListenBrainz', 'Last.fm', 'Spotify', 'Plex', 'Jellyfin', 'Emby', 'Subsonic', 'Discogs'] },
      { label: 'Envía lo aprobado a', names: ['Lidarr', 'slskd'] },
      { label: 'Envía listas de reproducción a', names: ['Spotify', 'Navidrome', 'Jellyfin', 'Emby', 'Plex', 'Music Assistant'] },
      { label: 'Puede usar IA de', names: ['Anthropic', 'OpenAI', 'Gemini', 'Ollama'] },
      { label: 'Te avisa por', names: ['Discord', 'Telegram', 'ntfy', 'Apprise'] },
    ],
    note: 'Last.fm requiere una cuenta de pago de Last.fm Pro. ListenBrainz es gratis. Spotify requiere tu propia aplicación de desarrollador, que es gratuita, y su propietario necesita Premium.',
    link: 'Qué puede hacer cada servicio',
  },
  install: {
    title: 'Móntalo en tu servidor',
    before: 'Necesitas Docker y OpenSSL. Este comando inicia un solo contenedor con la base de datos incluida, accesible únicamente desde el equipo en el que se ejecuta.',
    windows: { text: 'En Windows, ejecútalo en una terminal de WSL 2, no en PowerShell.', link: 'Guía de Docker Desktop', href: links.desktop },
    commandLabel: 'Comando de instalación',
    after: ['Abre 127.0.0.1:3000 y crea tu cuenta antes que nadie: la primera es la de administrador.', 'Conserva digarr.env y los dos volúmenes. El archivo contiene la clave de las credenciales guardadas de tus servicios.'],
    backup: { text: 'Haz una copia de seguridad antes de cada actualización.', link: 'Cómo hacer copias y actualizar', href: links.update },
    shotAlt: 'El panel de Digarr, con la app en inglés: un artista sugerido, un reproductor de fragmentos y los botones Reject, Skip y Approve',
  },
  guides: {
    title: 'Otras instalaciones',
    items: [
      { label: 'Docker Compose y PostgreSQL', href: links.docker },
      { label: 'Acceso desde otros dispositivos', href: links.remote },
      { label: 'Docker Desktop en Windows y macOS', href: links.desktop },
      { label: 'Unraid', href: links.unraid },
      { label: 'Synology', href: links.synology },
      { label: 'Kubernetes', href: links.kubernetes },
      { label: 'Home Assistant', href: links.homeAssistant },
    ],
  },
  ai: { title: 'IA, solo si quieres', text: 'Usa Anthropic, OpenAI, Gemini o un modelo local con Ollama, o deja la IA desactivada. Un proveedor en la nube recibe los prompts de descubrimiento. Con un modelo local no salen de tu red.' },
  privacy: { title: 'Qué sale de tu servidor', text: 'Tu base de datos se queda contigo. Aun así, los servicios que conectas reciben peticiones, los de metadatos reciben consultas y los fragmentos se cargan desde sus proveedores. Cada persona que invites tiene su propia cola.' },
  notFound: { title: 'Página no encontrada', text: 'No hay nada en esta dirección.', action: 'Ir a la página de inicio' },

  features: {
    title: 'Funciones', metaTitle: 'Funciones: descubrir música, puntuación y listas',
    description: 'Cómo encuentra música Digarr: modos de descubrimiento, puntuación, fragmentos, estados de ánimo, géneros, listas, álbumes que faltan, varios usuarios, API y avisos.',
    intro: 'Digarr encuentra música y tú decides qué hacer con ella. No es un gestor de descargas ni un reproductor completo. Funciona con los que ya tienes.',
    sections: [
      {
        id: 'review', title: 'Decide rápido',
        text: [
          'Cada sugerencia trae su puntuación, géneros, enlaces de streaming y el número de álbumes de estudio que ya tienes. Repásalas en cuadrícula, en lista o como una pila de tarjetas: desliza a la derecha para aprobar y a la izquierda para rechazar.',
          'Los fragmentos suenan en la propia tarjeta y vienen de Spotify, Apple Music o Deezer, según el artista y tus ajustes.',
          'Un artista rechazado no vuelve en 90 días, o en el plazo que tú pongas. Uno bloqueado no vuelve hasta que lo desbloquees. Puedes indicar un motivo o saltarte ese paso.',
        ],
        links: [], shotAlt: 'Una sugerencia en una tarjeta grande, con la app en inglés: puntuación, enlaces de streaming y los botones Reject y Approve',
      },
      {
        id: 'modes', title: 'Sigue una pista',
        text: [
          'Además del escaneo normal hay modos de descubrimiento: radio de artista y de etiquetas, novedades, relaciones entre músicos, sellos, listas de éxitos, gente con gustos parecidos, tus álbumes guardados en Spotify, tus favoritos en un servidor Subsonic y más.',
          'Ejecuta uno ahora o prográmalo a diario, cada semana, cada mes o con tu propia expresión cron. Puedes pausarlo cuando quieras.',
        ],
        links: [{ label: 'Recetas de descubrimiento', href: links.recipes }], shotAlt: 'La página Discovery Modes, con la app en inglés: dos modos programados y varios ejecutados hace poco',
      },
      {
        id: 'mood', title: 'Describe un ambiente',
        text: ['Escribe lo que te apetece oír, por ejemplo jazz para una noche de lluvia, y Digarr le pide a tu proveedor de IA artistas que encajen. Es la única búsqueda que necesita IA.'],
        links: [], shotAlt: '',
      },
      {
        id: 'genres', title: 'Pasea por los géneros',
        text: [
          'Mira de qué géneros está hecha tu biblioteca. Cada uno tiene su propia página, con los artistas que ya tienes, sugerencias nuevas, lo que es tendencia y nombres menos conocidos.',
          'Dile a Digarr qué géneros te importan más y pasarán al principio de la cola. También puedes filtrar por la década en la que empezó un artista.',
        ],
        links: [], shotAlt: 'La página Genres, con la app en inglés: los géneros de una biblioteca, cada uno con su número de artistas',
      },
      {
        id: 'playlists', title: 'Listas que se renuevan solas',
        text: [
          'Crea un resumen semanal o una mezcla para un estado de ánimo y programa cuándo se renueva. Envíala a Spotify, Navidrome, Jellyfin, Emby, Plex o Music Assistant, o descárgala en M3U o XSPF.',
          'Una lista de escucha previa toma una canción de cada artista que aún espera tu decisión. Primero escuchas, luego apruebas.',
          'Un servidor multimedia solo puede reproducir lo que tiene, así que las listas que envías allí usan música que ya está en esa biblioteca.',
        ],
        links: [{ label: 'Cómo funcionan las listas', href: links.notifications }], shotAlt: 'Una lista para un estado de ánimo, con la app en inglés: sus canciones y los botones para generarla o descargarla en M3U o XSPF',
      },
      {
        id: 'library', title: 'Encuentra los huecos',
        text: [
          'Conecta tu biblioteca y Digarr sabrá lo que tienes. Te muestra los álbumes de estudio que te faltan de un artista. Marca los que quieras y Lidarr buscará esos y nada más.',
          'Salud de la biblioteca también señala metadatos que faltan, archivos que no están y artistas duplicados.',
        ],
        links: [], shotAlt: 'La página Library Health, con la app en inglés: comprobaciones de metadatos ausentes, artistas sin monitorizar, archivos que faltan y duplicados',
      },
      {
        id: 'import', title: 'Trae tu propia lista',
        text: ['¿Tienes un archivo CSV, M3U o XSPF, una lista de Spotify o canciones marcadas como favoritas en Spotify? Impórtalo y sus artistas entrarán en tu cola como sugerencias.'],
        links: [], shotAlt: '',
      },
      {
        id: 'sharing', title: 'Comparte el servidor',
        text: [
          'Cada persona tiene su propia cola, sus conexiones y sus ajustes. Puedes dejar que añadan música directamente, que te envíen solicitudes para aprobar o que las puntuaciones altas pasen solas.',
          'Se entra con una cuenta local o con inicio de sesión único mediante OpenID Connect.',
        ],
        links: [{ label: 'Cómo funcionan las solicitudes', href: links.sharing }], shotAlt: '',
      },
      {
        id: 'automation', title: 'Conéctalo con lo demás',
        text: [
          'Recibe avisos por webhooks, Discord, ntfy, Telegram o Apprise. Muestra en un panel cuántas sugerencias hay pendientes, o aprueba la mejor desde el teléfono con Home Assistant.',
          'Hay una API REST con tokens personales que puedes limitar y revocar. Mediante MCP, un asistente de IA puede mirar tu cola, iniciar un escaneo o aprobar una sugerencia.',
        ],
        links: [{ label: 'Home Assistant y paneles', href: links.dashboards }, { label: 'API', href: links.api }, { label: 'MCP', href: links.mcp }], shotAlt: '',
      },
      {
        id: 'yours', title: 'Ponlo a tu gusto',
        text: ['Digarr habla 15 idiomas y tiene tema claro y oscuro. Elige qué tarjetas aparecen en tu panel, de qué tamaño y en qué orden. La disposición va con tu cuenta a todos tus dispositivos.'],
        links: [], shotAlt: '',
      },
    ],
  },

  integrations: {
    title: 'Integraciones', metaTitle: 'Integraciones: Lidarr, Plex, Jellyfin, Navidrome, Spotify',
    description: 'Qué hace Digarr con Lidarr, slskd, Plex, Jellyfin, Emby, Navidrome, Spotify, ListenBrainz, Last.fm, Music Assistant y proveedores de IA como Ollama.',
    intro: 'Conecta todos los servicios que quieras o empieza con uno. Ninguno es obligatorio.',
    table: {
      caption: 'Qué puede hacer cada servicio', service: 'Servicio', yes: 'Sí', no: 'No', experimental: 'experimental',
      columns: { listening: 'Aprende tus gustos', library: 'Conoce tu biblioteca', approved: 'Recibe lo aprobado', playlists: 'Recibe listas', search: 'Búsqueda' },
    },
    sections: [
      { title: 'Lidarr', text: ['Lidarr gestiona una colección de música. Digarr te ayuda a decidir qué merece estar en ella. Aprueba un artista y Digarr lo añade a Lidarr con tu perfil de calidad y tu carpeta. Aprueba un álbum y Lidarr busca solo ese álbum.', 'También puedes usar Digarr sin Lidarr.'], links: [{ label: 'Configurar Lidarr', href: links.lidarr }] },
      { title: 'slskd', text: ['Envía los artistas y álbumes aprobados a slskd, el cliente de Soulseek para servidores. Junto con Lidarr, Digarr puede comprobar las descargas terminadas e importarlas a tu biblioteca.'], links: [{ label: 'Configurar slskd', href: links.slskd }] },
      { title: 'Plex, Jellyfin y Emby', text: ['Tu servidor multimedia le cuenta a Digarr qué escuchas y qué tienes, y puede recibir listas. En Plex eliges qué usuario eres tú, para que lo que escucha el resto de la casa no altere tus gustos.'], links: [{ label: 'Configurar Plex', href: links.plex }] },
      { title: 'Navidrome y Subsonic', text: ['Digarr lee tu biblioteca, tus favoritos y lo que escuchas, y te devuelve listas. Identifica a los artistas primero por sus etiquetas de MusicBrainz y, si faltan, por coincidencia exacta de álbumes.'], links: [{ label: 'Cómo se identifican', href: links.subsonic }] },
      { title: 'Music Assistant', text: ['Usa tu biblioteca de Music Assistant como punto de partida y envíale listas.'], links: [{ label: 'Configurar Music Assistant', href: links.musicAssistant }] },
      { title: 'ListenBrainz y Last.fm', text: ['Son los que le dan a Digarr la imagen más clara de tus gustos, y saben qué artistas se parecen. Si quieres, las canciones que apruebas se marcan también allí como favoritas. Está desactivado hasta que lo actives.', 'Last.fm solo acepta claves de API de cuentas de pago de Last.fm Pro. ListenBrainz es gratis.'], links: [{ label: 'Qué se envía de vuelta', href: links.scrobblers }] },
      { title: 'Spotify', text: ['Usa tu historial de escucha, tus álbumes guardados, los artistas que sigues y tus listas, y envía de vuelta listas nuevas. Spotify te pide registrar tu propia app, que es gratis. Quien la registra necesita Premium, y pueden usarla hasta cinco personas.', 'Funciona en 127.0.0.1 desde el equipo donde corre Digarr. Para otros dispositivos, Spotify exige una dirección HTTPS.'], links: [{ label: 'Configurar Spotify', href: links.spotify }] },
      { title: 'Deezer y Discogs', text: ['Descubre música a partir de tu Deezer Flow, tus favoritos, los artistas que sigues y tus listas, con tu propia app de Deezer. Discogs aporta tu colección, tu lista de deseos y otros artistas de los mismos sellos.'], links: [{ label: 'Configurar Deezer', href: links.deezer }] },
      { title: 'Proveedores de IA', text: ['Anthropic, OpenAI, Gemini, Ollama o cualquier servicio con una interfaz compatible con OpenAI. La IA sugiere artistas, explica por qué encajan y entiende estados de ánimo. Todo lo demás funciona sin ella.'], links: [{ label: 'Usar un modelo local', href: links.localAi }] },
      { title: 'Aún experimental', text: ['TIDAL, Bandcamp y AudioMuse-AI están ocultos hasta que un administrador activa las integraciones experimentales. AudioMuse-AI compara cómo suena tu música. El inicio de sesión de TIDAL aún no se ha probado con una cuenta real, así que se agradece cualquier comentario.'], links: [{ label: 'Configurar AudioMuse-AI', href: links.audiomuse }, { label: 'Foro de debate', href: links.discussions }] },
    ],
  },

  setup: {
    title: 'Instalar Digarr', metaTitle: 'Instalar con Docker, Unraid, Synology o Kubernetes',
    description: 'Instala Digarr con un solo comando de Docker, o con Docker Compose, Unraid, Synology, Kubernetes o Home Assistant. Con primeros pasos, actualizaciones y copias.',
    intro: 'Un comando, un contenedor. Las imágenes funcionan en equipos Intel, AMD y ARM de 64 bits.',
    quick: 'La vía rápida',
    methodsTitle: 'Otras formas',
    methods: [
      { title: 'Docker Compose', text: 'La opción recomendada para un servidor permanente. Elige la base de datos integrada en un solo contenedor o PostgreSQL en otro aparte.', link: 'Guía de Docker', href: links.docker },
      { title: 'Docker Desktop', text: 'Para probarlo en un equipo con Windows o macOS.', link: 'Guía de Docker Desktop', href: links.desktop },
      { title: 'Unraid', text: 'Abre Community Applications y busca Digarr.', link: 'Guía de Unraid', href: links.unraid },
      { title: 'Synology', text: 'Para DSM 7.1 y versiones posteriores, en Container Manager o por SSH.', link: 'Guía de Synology', href: links.synology },
      { title: 'Kubernetes', text: 'Un chart de Helm con la base de datos integrada, su propio PostgreSQL o uno que ya tengas en marcha.', link: 'Chart de Helm', href: links.kubernetes },
      { title: 'Home Assistant', text: 'Una app para Home Assistant OS con la base de datos incluida. Es nueva y todavía experimental.', link: 'Guía de Home Assistant', href: links.homeAssistant },
    ],
    firstTitle: 'Tus primeras sugerencias',
    first: [
      { title: 'Crea tu cuenta', text: 'La primera cuenta es la de administrador. Después, el registro queda cerrado.' },
      { title: 'Elige un punto de partida', text: 'El asistente te pregunta si usas Lidarr, Emby o ninguno de los dos. Puedes saltarte el paso de la IA.' },
      { title: 'Conecta lo que usas para escuchar', text: 'Abre Ajustes, luego Conexiones, y añade al menos un servicio. ListenBrainz es gratis y da buenos resultados enseguida. Last.fm también, pero requiere una cuenta Pro de pago.' },
      { title: 'Inicia un escaneo', text: 'Pulsa Iniciar escaneo. Cuando lleguen las primeras sugerencias, escucha algunas y decide.' },
    ],
    notes: [
      { title: 'Desde el teléfono', text: 'Con el comando de arriba, Digarr solo es accesible desde un equipo. Para abrirlo en otros dispositivos, ponlo detrás de un proxy inverso con HTTPS e indícale a Digarr su dirección pública.', link: 'Acceso desde otros dispositivos', href: links.remote },
      { title: 'Actualizar', text: 'La etiqueta latest es la versión más reciente. La etiqueta stable espera a que una versión lleve una semana publicada sin necesitar correcciones. En ambos casos, haz antes una copia de seguridad.', link: 'Cómo hacer copias y actualizar', href: links.update },
    ],
  },

  faq: {
    title: 'Preguntas', metaTitle: 'FAQ: Lidarr, IA, Spotify, privacidad y precio',
    description: '¿Digarr descarga música? ¿Hacen falta Lidarr, IA o Spotify Premium? ¿Qué sale de tu servidor? Respuestas breves sobre descubrir música en tu propio servidor.',
    homeTitle: 'Buenas preguntas', more: 'Más preguntas y respuestas',
    items: [
      { q: '¿Digarr descarga música?', a: 'No. Busca y ordena sugerencias. Si apruebas una, Digarr puede pasársela a Lidarr o slskd. Lo que ocurra allí depende de cómo los tengas configurados.' },
      { q: '¿Necesito Lidarr?', a: 'No. Sin él también puedes descubrir artistas, escuchar fragmentos, llevar un registro y enviar listas a tu servidor multimedia o a Spotify.' },
      { q: '¿Necesito IA?', a: 'No. A Digarr le bastan ListenBrainz, Last.fm y tu biblioteca. La IA aporta más sugerencias, explicaciones y la búsqueda por estado de ánimo.' },
      { q: '¿Cuánto cuesta?', a: 'Digarr es gratuito y de código abierto, con licencia MIT. No hay versión de pago. Si eliges un proveedor de IA en la nube, le pagas a él lo que uses.' },
      { q: '¿Digarr sustituye a mi reproductor o a Lidarr?', a: 'No. Funciona junto a ellos. Digarr encuentra música y tú decides qué te quedas. De reproducir, descargar y organizar se siguen encargando las aplicaciones que ya usas.' },
      { q: '¿En qué se diferencian Digarr y Lidarr?', a: 'Lidarr cuida de una colección: sigue a los artistas, encuentra lanzamientos y mantiene los archivos en orden. Digarr va antes. Averigua qué artistas podría valer la pena añadir y te deja escuchar y decidir.' },
      { q: '¿Sustituye a Spotify?', a: 'Solo para descubrir música. Digarr sugiere y crea listas, pero no reproduce canciones completas. Para escuchar usas tu reproductor de siempre.' },
      { q: '¿Necesito Spotify Premium?', a: 'Solo si quieres conectar Spotify. Spotify exige que quien registra la app tenga Premium. Todos los demás servicios funcionan sin él.' },
      { q: 'No tengo historial de escucha. ¿Puedo usarlo?', a: 'Sí. Nombra algunos artistas que te gusten, importa una lista o, si usas IA, describe un estado de ánimo. Con el historial, las sugerencias mejoran con el tiempo.' },
      { q: '¿Me llenará el disco mientras duermo?', a: 'No, a menos que se lo pidas. La aprobación automática viene desactivada. Si la activas, tú fijas la puntuación mínima para pasar.' },
      { q: '¿Qué sale de mi servidor?', a: 'Tu base de datos se queda contigo. Los servicios conectados reciben las peticiones que necesitan, MusicBrainz y otros similares reciben consultas sobre artistas, y los fragmentos vienen de sus proveedores. Un proveedor de IA en la nube recibe un resumen de tus gustos. Con un modelo local, eso se queda en casa.' },
      { q: '¿Aciertan siempre las sugerencias?', a: 'No. La IA puede nombrar artistas que no existen, y un artista puede quedar asociado a la ficha equivocada. Comprueba el nombre y escucha algo antes de aprobar.' },
      { q: '¿Pueden usarlo también mi familia o mis amigos?', a: 'Sí. Cada persona tiene su cuenta y su cola. Tú decides quién puede añadir música directamente y quién envía antes una solicitud.' },
      { q: '¿Funciona en una Raspberry Pi o en un NAS?', a: 'Hay imágenes para ARM de 64 bits y para Intel y AMD, y guías para Synology y Unraid. Cuenta con alrededor de 1 GB de memoria libre.' },
      { q: '¿Cómo se hace Digarr?', a: 'La mayor parte del código y de las pruebas está generada con IA, con una persona que marca el rumbo y revisa los cambios. El código fuente es público, así que puedes comprobarlo por tu cuenta.' },
      { q: '¿Hay alternativas?', a: 'Sí, y puede que alguna te venga mejor. La documentación enumera otros proyectos de música autoalojados y en qué fijarte al elegir.' },
    ],
    links: [{ label: 'Preguntar en el foro', href: links.discussions }, { label: 'Limitaciones conocidas', href: links.limits }, { label: 'Otros proyectos de música autoalojados', href: links.comparison }],
  },

  about: {
    title: 'Acerca de Digarr', description: 'Quién hace Digarr, cómo se desarrolla, qué datos registra este sitio web y dónde pedir ayuda, informar de errores o avisar de un problema de seguridad.',
    sections: [
      { title: 'El proyecto', text: ['Digarr encuentra artistas y álbumes a partir de tu historial de escucha o de un estado de ánimo. Revisas cada sugerencia y envías lo que te gusta a Lidarr, slskd o una lista. Funciona en tu propio servidor, en 15 idiomas.', 'Es gratuito y de código abierto, con licencia MIT. La mayor parte del código y de las pruebas está generada con IA, con una persona que marca el rumbo y revisa los cambios.'], links: [{ label: 'Código fuente', href: links.project }, { label: 'Licencia', href: links.license }, { label: 'Documentación (en inglés)', href: links.docs }] },
      { title: 'Ayuda y contacto', text: ['Haz tus preguntas en el foro de GitHub e informa de los errores como incidencias. Los problemas de seguridad, por favor, en privado.'], links: [{ label: 'Foro de debate', href: links.discussions }, { label: 'Incidencias', href: links.issues }, { label: 'Informar de un problema de seguridad', href: links.security }] },
      { title: 'Este sitio web', text: ['Cloudflare aloja este sitio y procesa todas las peticiones que recibe, incluida tu dirección IP. Cloudflare Web Analytics cuenta las páginas vistas y mide los tiempos de carga sin cookies.', 'Aquí no hay cuentas, formularios ni anuncios. Las fuentes y las imágenes se cargan desde este mismo sitio. El sitio no puede ver tu servidor de Digarr.', 'Los primeros planos de la página de inicio son ilustraciones generadas con IA, no micrografías reales. Las imágenes de la app son capturas de pantalla reales.', 'Las traducciones están hechas por una máquina. Si algo suena raro, avísanos.'], links: [{ label: 'Política de privacidad de Cloudflare', href: links.cloudflarePrivacy }, { label: 'Código fuente del sitio', href: links.siteSource }, { label: 'Avisar de un error', href: links.siteIssues }] },
      { title: 'Quién lo hace', text: ['Iulian Dita hace Digarr y algunas otras apps autoalojadas.'], links: [{ label: 'iuliandita.com', href: links.creator }, { label: 'Otros proyectos', href: links.otherProjects }] },
    ],
  },
};
