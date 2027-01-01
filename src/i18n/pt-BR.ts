import { links } from './shared';
import type { Copy } from './en';

export const ptBR: Copy = {
  meta: {
    title: 'Digarr - descubra músicas com Lidarr, Plex e Jellyfin, self-hosted',
    description: 'Digarr é um app gratuito e self-hosted para descobrir música. Ele parte do que você já ouve, encontra artistas e álbuns novos e não adiciona nada sem o seu aval.',
  },
  ui: {
    skip: 'Ir para o conteúdo', home: 'Página inicial do Digarr', mainNav: 'Principal', footerNav: 'Rodapé', menu: 'Menu', language: 'Idioma',
    features: 'Recursos', integrations: 'Integrações', install: 'Instalar', faq: 'FAQ',
    copy: 'Copiar o comando', copied: 'Copiado', selected: 'Selecionado, agora é só copiar',
    source: 'Código-fonte', about: 'Sobre', madeBy: 'Feito por Iulian Dita', otherProjects: 'Outros projetos', artNote: 'São ilustrações, não micrografias reais',
  },
  hero: { lines: ['Tem mais coisa', 'aí dentro'], text: 'Digarr ajuda você a descobrir música a partir do seu próprio servidor. Ele olha de perto o que você já ouve e encontra artistas e álbuns que você ainda não conhece.', action: 'Instalar o Digarr' },
  steps: [
    { title: 'Começa pelo que você ouve', text: 'Conecte ListenBrainz, Last.fm, Spotify, Plex, Jellyfin, Emby, Subsonic ou Discogs. Ainda não tem histórico? Comece por um artista de que você gosta. Se você usa IA, também dá para buscar por clima.' },
    { title: 'Vários jeitos de procurar', text: 'O Digarr segue artistas parecidos, gêneros e climas, e dá uma pontuação ao que encontra. Você pode ajustar a pontuação. Artistas rejeitados somem por um tempo; os bloqueados, até você desbloquear.' },
    { title: 'Nada entra sem o seu aval', text: 'Ouça uma prévia e depois aprove, pule, rejeite ou bloqueie. A aprovação automática existe, mas fica desligada até você ligar.' },
    { title: 'Guarde, ou só ouça', text: 'O que você aprova vai para o Lidarr ou o slskd, e nenhum dos dois é obrigatório. Playlists não precisam de aprovação. Elas vão para Spotify, Navidrome, Jellyfin, Emby, Plex ou Music Assistant.' },
  ],
  queue: {
    title: 'A última palavra é sua',
    text: [
      'Cada achado espera em uma fila até você decidir. O card mostra a pontuação, os gêneros e quantos dos álbuns de estúdio você já tem.',
      'Aperte o play e ouça uma prévia ali mesmo. Percorra a fila em grade, em lista ou um card por vez.',
    ],
    link: 'Veja tudo o que ele faz',
    shotAlt: 'A fila do Digarr, com o app em inglês: artistas sugeridos em grade, cada um com pontuação, gêneros, um botão de play e os botões Reject e Approve',
  },
  modes: {
    title: 'Escolha um rumo',
    text: 'Uma varredura consulta de uma vez todas as fontes conectadas. Um modo de descoberta segue uma única pista. Rode quando der vontade ou deixe agendado.',
    items: [
      { name: 'Rádio de artista', text: 'Artistas próximos de um que você indicar.' },
      { name: 'Rádio de tags', text: 'Misture tags de gênero e decida quanto cada uma pesa.' },
      { name: 'Radar de lançamentos', text: 'Lançamentos ligados aos artistas que você segue.' },
      { name: 'Preenchimento da biblioteca', text: 'Álbuns de estúdio que faltam de artistas que você já tem.' },
      { name: 'Relações entre artistas', text: 'Integrantes de bandas, parcerias e projetos paralelos. Funciona sem nenhuma conta.' },
      { name: 'Usuários similares', text: 'O que pessoas com gosto parecido com o seu ouvem no ListenBrainz.' },
      { name: 'Gravadoras', text: 'Artistas ligados pelas gravadoras.' },
      { name: 'Paradas musicais', text: 'O que está em alta agora, no mundo todo ou em uma região.' },
    ],
    note: 'Alguns modos precisam de um serviço conectado. O Digarr avisa qual.',
  },
  score: {
    title: 'Dá para ver o porquê',
    text: 'Abra uma sugestão para ver do que é feita a pontuação dela. São cinco partes, e este é o peso inicial de cada uma. Mude se quiser sugestões mais seguras, ou mais estranhas. Dá para incluir a popularidade como sexta parte.',
    parts: [
      { name: 'Consenso', text: 'Quantas fontes diferentes sugeriram o artista' },
      { name: 'Similaridade', text: 'Quanto o artista se parece com o que você ouve' },
      { name: 'Sobreposição de gêneros', text: 'Quantos dos gêneros já estão na sua biblioteca' },
      { name: 'Confiança da IA', text: 'Quanta certeza a IA tinha, se você usa uma' },
      { name: 'Suas decisões', text: 'Com que frequência você aprova esses gêneros' },
    ],
  },
  works: {
    title: 'Funciona com o que você já usa',
    text: 'O Digarr faz uma coisa só: encontra música que vale a pena ouvir e deixa você decidir o que fica. Seu player, seu servidor de mídia e seu gerenciador de downloads continuam como estão.',
    rows: [
      { label: 'Aprende com', names: ['ListenBrainz', 'Last.fm', 'Spotify', 'Plex', 'Jellyfin', 'Emby', 'Subsonic', 'Discogs'] },
      { label: 'Envia o que você aprova para', names: ['Lidarr', 'slskd'] },
      { label: 'Envia playlists para', names: ['Spotify', 'Navidrome', 'Jellyfin', 'Emby', 'Plex', 'Music Assistant'] },
      { label: 'Pode usar IA de', names: ['Anthropic', 'OpenAI', 'Gemini', 'Ollama'] },
      { label: 'Avisa você por', names: ['Discord', 'Telegram', 'ntfy', 'Apprise'] },
    ],
    note: 'O Last.fm exige uma conta paga do Last.fm Pro. O ListenBrainz é gratuito. O Spotify exige seu próprio app de desenvolvedor, que é gratuito, e o dono do app precisa ter Premium.',
    link: 'O que cada serviço faz',
  },
  install: {
    title: 'Rode no seu servidor',
    before: 'Você precisa de Docker e OpenSSL. O comando inicia um único contêiner, com o banco de dados incluído, e só o computador em que ele roda consegue acessá-lo.',
    windows: { text: 'No Windows, rode o comando em um shell do WSL 2, não no PowerShell.', link: 'Guia do Docker Desktop', href: links.desktop },
    commandLabel: 'Comando de instalação',
    after: ['Abra 127.0.0.1:3000 e crie sua conta antes de qualquer outra pessoa: a primeira é a de administrador.', 'Guarde o digarr.env e os dois volumes. O arquivo contém a chave dos logins de serviços que você salvou.'],
    backup: { text: 'Faça backup antes de cada atualização.', link: 'Como fazer backup e atualizar', href: links.update },
    shotAlt: 'O painel do Digarr, com o app em inglês: um artista sugerido, um player de prévias e os botões Reject, Skip e Approve',
  },
  guides: {
    title: 'Outras instalações',
    items: [
      { label: 'Docker Compose e PostgreSQL', href: links.docker },
      { label: 'Acesso de outros dispositivos', href: links.remote },
      { label: 'Docker Desktop no Windows e no macOS', href: links.desktop },
      { label: 'Unraid', href: links.unraid },
      { label: 'Synology', href: links.synology },
      { label: 'Kubernetes', href: links.kubernetes },
      { label: 'Home Assistant', href: links.homeAssistant },
    ],
  },
  ai: { title: 'IA, só se você quiser', text: 'Use Anthropic, OpenAI, Gemini ou um modelo local com Ollama, ou deixe a IA desligada. Um provedor na nuvem recebe os prompts de descoberta. Com um modelo local, eles ficam na sua rede.' },
  privacy: { title: 'O que sai do seu servidor', text: 'Seu banco de dados fica com você. Mesmo assim, os serviços conectados recebem requisições, os de metadados recebem consultas e as prévias são carregadas dos provedores delas. Cada pessoa que você convida tem a própria fila.' },
  notFound: { title: 'Página não encontrada', text: 'Não há nada neste endereço.', action: 'Ir para a página inicial' },

  features: {
    title: 'Recursos', metaTitle: 'Recursos: descobrir música, pontuação e playlists',
    description: 'Como o Digarr encontra música: modos de descoberta, pontuação, prévias, climas, gêneros, playlists, álbuns que faltam, servidor compartilhado, API e notificações.',
    intro: 'O Digarr encontra música, e você decide o que fazer com ela. Ele não é um gerenciador de downloads nem um player completo. Funciona com os que você já tem.',
    sections: [
      {
        id: 'review', title: 'Decida rápido',
        text: [
          'Cada sugestão vem com pontuação, gêneros, links de streaming e o número de álbuns de estúdio que você já tem. Veja em grade, em lista ou como uma pilha de cards: deslize para a direita para aprovar e para a esquerda para rejeitar.',
          'As prévias tocam no próprio card e vêm do Spotify, Apple Music ou Deezer, dependendo do artista e das suas configurações.',
          'Um artista rejeitado some por 90 dias, ou pelo tempo que você definir. Um artista bloqueado some até você desbloquear. Dá para informar um motivo ou pular essa parte.',
        ],
        links: [], shotAlt: 'Uma sugestão em um card grande, com o app em inglês: pontuação, links de streaming e os botões Reject e Approve',
      },
      {
        id: 'modes', title: 'Siga uma pista',
        text: [
          'Além da varredura normal, há modos de descoberta: rádio de artista e de tags, lançamentos, relações entre músicos, gravadoras, paradas, pessoas com gosto parecido, seus álbuns salvos no Spotify, seus favoritos em um servidor Subsonic e outros.',
          'Rode um agora ou agende por dia, semana, mês ou com a sua própria expressão cron. Pause quando quiser.',
        ],
        links: [{ label: 'Receitas de descoberta', href: links.recipes }], shotAlt: 'A página Discovery Modes, com o app em inglês: dois modos agendados e vários que rodaram há pouco',
      },
      {
        id: 'mood', title: 'Descreva um clima',
        text: ['Escreva o que você está a fim de ouvir, por exemplo jazz para uma madrugada de chuva, e o Digarr pede ao seu provedor de IA artistas que combinem. É a única busca que precisa de IA.'],
        links: [], shotAlt: '',
      },
      {
        id: 'genres', title: 'Passeie pelos gêneros',
        text: [
          'Veja de quais gêneros sua biblioteca é feita. Cada um tem sua página, com os artistas que você já tem, sugestões novas, o que está em alta e nomes menos conhecidos.',
          'Diga ao Digarr quais gêneros importam mais e eles vão para o começo da fila. Também dá para filtrar pela década em que o artista começou.',
        ],
        links: [], shotAlt: 'A página Genres, com o app em inglês: os gêneros de uma biblioteca, cada um com seu número de artistas',
      },
      {
        id: 'playlists', title: 'Playlists que se renovam',
        text: [
          'Monte um resumo semanal ou uma seleção para um clima e agende a renovação. Envie para Spotify, Navidrome, Jellyfin, Emby, Plex ou Music Assistant, ou baixe em M3U ou XSPF.',
          'Uma playlist de prévia musical pega uma faixa de cada artista que ainda espera sua decisão. Ouça primeiro, aprove depois.',
          'Um servidor de mídia só toca o que tem, então as playlists enviadas para lá usam músicas que já estão naquela biblioteca.',
        ],
        links: [{ label: 'Como funcionam as playlists', href: links.notifications }], shotAlt: 'Uma playlist para um clima, com o app em inglês: as faixas e os botões para gerar ou baixar em M3U ou XSPF',
      },
      {
        id: 'library', title: 'Encontre o que falta',
        text: [
          'Conecte sua biblioteca e o Digarr fica sabendo o que você tem. Ele lista os álbuns de estúdio que faltam de um artista. Marque os que você quer, e o Lidarr procura esses e mais nada.',
          'A página Saúde da biblioteca também aponta metadados ausentes, arquivos que sumiram e artistas duplicados.',
        ],
        links: [], shotAlt: 'A página Library Health, com o app em inglês: verificações de metadados ausentes, artistas não monitorados, arquivos ausentes e duplicatas',
      },
      {
        id: 'import', title: 'Traga uma lista',
        text: ['Tem um arquivo CSV, M3U ou XSPF, uma playlist do Spotify ou músicas curtidas no Spotify? Importe, e os artistas entram na sua fila como sugestões.'],
        links: [], shotAlt: '',
      },
      {
        id: 'sharing', title: 'Divida o servidor',
        text: [
          'Cada pessoa tem a própria fila, conexões e configurações. Deixe que adicionem música direto, que enviem pedidos para você aprovar ou que pontuações altas passem sozinhas.',
          'O login é por conta local ou por login único (SSO) com OpenID Connect.',
        ],
        links: [{ label: 'Como funcionam os pedidos', href: links.sharing }], shotAlt: '',
      },
      {
        id: 'automation', title: 'Ligue ao resto da casa',
        text: [
          'Receba avisos por webhooks, Discord, ntfy, Telegram ou Apprise. Mostre em um dashboard quantas sugestões estão esperando, ou aprove a melhor pelo celular com o Home Assistant.',
          'Há uma API REST com tokens pessoais que você pode limitar e revogar. Via MCP, um assistente de IA pode olhar sua fila, iniciar uma varredura ou aprovar uma sugestão.',
        ],
        links: [{ label: 'Home Assistant e dashboards', href: links.dashboards }, { label: 'API', href: links.api }, { label: 'MCP', href: links.mcp }], shotAlt: '',
      },
      {
        id: 'yours', title: 'Deixe do seu jeito',
        text: ['O Digarr fala 15 idiomas e tem temas claro e escuro. Escolha quais cards aparecem no seu painel, o tamanho e a ordem deles. O layout acompanha sua conta em todos os dispositivos.'],
        links: [], shotAlt: '',
      },
    ],
  },

  integrations: {
    title: 'Integrações', metaTitle: 'Integrações: Lidarr, Plex, Jellyfin, Navidrome, Spotify',
    description: 'O que o Digarr faz com Lidarr, slskd, Plex, Jellyfin, Emby, Navidrome, Spotify, ListenBrainz, Last.fm, Music Assistant e provedores de IA como o Ollama.',
    intro: 'Conecte quantos serviços quiser ou comece com um. Nenhum é obrigatório.',
    table: {
      caption: 'O que cada serviço faz', service: 'Serviço', yes: 'Sim', no: 'Não', experimental: 'experimental',
      columns: { listening: 'Aprende seu gosto', library: 'Conhece sua biblioteca', approved: 'Recebe o que você aprova', playlists: 'Recebe playlists', search: 'Busca' },
    },
    sections: [
      { title: 'Lidarr', text: ['O Lidarr gerencia uma coleção de música. O Digarr ajuda a decidir o que deve entrar nela. Aprove um artista e o Digarr o adiciona ao Lidarr com o seu perfil de qualidade e a sua pasta. Aprove um álbum e o Lidarr procura só aquele álbum.', 'Você também pode usar o Digarr sem o Lidarr.'], links: [{ label: 'Configurar o Lidarr', href: links.lidarr }] },
      { title: 'slskd', text: ['Envie artistas e álbuns aprovados para o slskd, o cliente de Soulseek para servidores. Junto com o Lidarr, o Digarr consegue conferir os downloads concluídos e importá-los para a sua biblioteca.'], links: [{ label: 'Configurar o slskd', href: links.slskd }] },
      { title: 'Plex, Jellyfin e Emby', text: ['Seu servidor de mídia conta ao Digarr o que você ouve e o que você tem, e pode receber playlists. No Plex, você escolhe qual usuário é você, para que o resto da casa não mude o seu gosto.'], links: [{ label: 'Configurar o Plex', href: links.plex }] },
      { title: 'Navidrome e Subsonic', text: ['O Digarr lê sua biblioteca, seus favoritos e o que você ouve, e manda playlists de volta. Ele identifica os artistas primeiro pelas tags do MusicBrainz e, quando elas faltam, por álbuns exatamente iguais.'], links: [{ label: 'Como funciona a identificação', href: links.subsonic }] },
      { title: 'Music Assistant', text: ['Use sua biblioteca do Music Assistant como ponto de partida e envie playlists para ele.'], links: [{ label: 'Configurar o Music Assistant', href: links.musicAssistant }] },
      { title: 'ListenBrainz e Last.fm', text: ['São eles que dão ao Digarr a imagem mais clara do seu gosto, e eles sabem quais artistas se parecem. Se você quiser, as faixas que aprovar também são marcadas como favoritas por lá. Isso fica desligado até você ligar.', 'O Last.fm só aceita chaves de API de contas pagas do Last.fm Pro. O ListenBrainz é gratuito.'], links: [{ label: 'O que é enviado de volta', href: links.scrobblers }] },
      { title: 'Spotify', text: ['Use seu histórico, álbuns salvos, artistas seguidos e playlists, e mande playlists novas de volta. O Spotify pede que você registre seu próprio app, de graça. Quem registra precisa ter Premium, e até cinco pessoas podem usar.', 'Funciona em 127.0.0.1 no computador em que o Digarr roda. Em outros dispositivos, o Spotify exige um endereço HTTPS.'], links: [{ label: 'Configurar o Spotify', href: links.spotify }] },
      { title: 'Deezer e Discogs', text: ['Descubra música a partir do seu Deezer Flow, dos favoritos, dos artistas que você segue e das suas playlists, com o seu próprio app do Deezer. O Discogs traz sua coleção, sua wantlist e outros artistas das mesmas gravadoras.'], links: [{ label: 'Configurar o Deezer', href: links.deezer }] },
      { title: 'Provedores de IA', text: ['Anthropic, OpenAI, Gemini, Ollama ou qualquer serviço com interface compatível com a da OpenAI. A IA sugere artistas, explica por que eles combinam e entende climas. Todo o resto funciona sem ela.'], links: [{ label: 'Usar um modelo local', href: links.localAi }] },
      { title: 'Ainda experimental', text: ['TIDAL, Bandcamp e AudioMuse-AI ficam ocultos até um administrador ligar as integrações experimentais. O AudioMuse-AI compara como suas músicas soam. O login do TIDAL ainda não foi testado com uma conta real, então relatos são bem-vindos.'], links: [{ label: 'Configurar o AudioMuse-AI', href: links.audiomuse }, { label: 'Discussões', href: links.discussions }] },
    ],
  },

  setup: {
    title: 'Instalar o Digarr', metaTitle: 'Instalar com Docker, Unraid, Synology ou Kubernetes',
    description: 'Instale o Digarr com um comando Docker, ou com Docker Compose, Unraid, Synology, Kubernetes ou Home Assistant. Inclui primeiros passos, atualizações e backup.',
    intro: 'Um comando, um contêiner. As imagens rodam em máquinas Intel, AMD e ARM de 64 bits.',
    quick: 'O jeito rápido',
    methodsTitle: 'Outros jeitos',
    methods: [
      { title: 'Docker Compose', text: 'O jeito recomendado para um servidor que veio para ficar. Escolha o banco de dados embutido, em um só contêiner, ou o PostgreSQL em um segundo.', link: 'Guia do Docker', href: links.docker },
      { title: 'Docker Desktop', text: 'Para experimentar em um computador com Windows ou macOS.', link: 'Guia do Docker Desktop', href: links.desktop },
      { title: 'Unraid', text: 'Abra o Community Applications e procure por Digarr.', link: 'Guia do Unraid', href: links.unraid },
      { title: 'Synology', text: 'Para o DSM 7.1 ou mais recente, no Container Manager ou por SSH.', link: 'Guia do Synology', href: links.synology },
      { title: 'Kubernetes', text: 'Um chart Helm com o banco de dados embutido, um PostgreSQL próprio ou um que você já tem rodando.', link: 'Chart Helm', href: links.kubernetes },
      { title: 'Home Assistant', text: 'Um app para o Home Assistant OS com o banco de dados incluído. É novo e ainda experimental.', link: 'Guia do Home Assistant', href: links.homeAssistant },
    ],
    firstTitle: 'Suas primeiras sugestões',
    first: [
      { title: 'Crie sua conta', text: 'A primeira conta é a de administrador. Depois disso, o cadastro fica fechado.' },
      { title: 'Escolha um ponto de partida', text: 'A configuração inicial pergunta se você usa Lidarr, Emby ou nenhum dos dois. Dá para pular a etapa da IA.' },
      { title: 'Conecte o que você usa para ouvir', text: 'Abra Configurações, depois Conexões, e adicione pelo menos um serviço. O ListenBrainz é gratuito e dá bons resultados rápido. O Last.fm também, mas exige uma conta Pro paga.' },
      { title: 'Rode uma varredura', text: 'Clique em Iniciar varredura. Quando as primeiras sugestões chegarem, ouça algumas e decida.' },
    ],
    notes: [
      { title: 'Pelo celular', text: 'Com o comando acima, o Digarr só abre em um computador. Para acessar de outros dispositivos, coloque-o atrás de um proxy reverso com HTTPS e informe ao Digarr o endereço público dele.', link: 'Acesso de outros dispositivos', href: links.remote },
      { title: 'Atualizações', text: 'A tag latest é a versão mais nova. A tag stable espera até uma versão completar uma semana no ar sem precisar de correção. Nos dois casos, faça backup antes.', link: 'Como fazer backup e atualizar', href: links.update },
    ],
  },

  faq: {
    title: 'Perguntas', metaTitle: 'FAQ: Lidarr, IA, Spotify, privacidade e custo',
    description: 'O Digarr baixa música? Precisa de Lidarr, IA ou Spotify Premium? O que sai do seu servidor? Respostas curtas sobre descobrir música no seu próprio servidor.',
    homeTitle: 'Boas perguntas', more: 'Mais perguntas e respostas',
    items: [
      { q: 'O Digarr baixa música?', a: 'Não. Ele encontra e organiza sugestões. Se você aprovar uma, o Digarr pode passá-la para o Lidarr ou o slskd. O que acontece lá depende da sua configuração.' },
      { q: 'Preciso do Lidarr?', a: 'Não. Sem ele você ainda pode descobrir artistas, ouvir prévias, acompanhar o que achou e enviar playlists para o seu servidor de mídia ou para o Spotify.' },
      { q: 'Preciso de IA?', a: 'Não. O Digarr funciona só com ListenBrainz, Last.fm e a sua biblioteca. A IA acrescenta mais sugestões, explicações e a busca por clima.' },
      { q: 'Quanto custa?', a: 'O Digarr é gratuito e de código aberto, sob a licença MIT. Não existe versão paga. Se você escolher um provedor de IA na nuvem, paga a ele pelo que usar.' },
      { q: 'O Digarr substitui meu player ou o Lidarr?', a: 'Não. Ele funciona junto com eles. O Digarr encontra música e você decide o que fica. Tocar, baixar e organizar continua com os aplicativos que você já usa.' },
      { q: 'Qual é a diferença entre Digarr e Lidarr?', a: 'O Lidarr cuida de uma coleção: acompanha artistas, encontra lançamentos e mantém os arquivos em ordem. O Digarr vem antes disso. Ele descobre quais artistas podem valer a pena e deixa você ouvir e decidir.' },
      { q: 'Ele substitui o Spotify?', a: 'Só na parte da descoberta. O Digarr sugere música e monta playlists, mas não faz streaming de faixas inteiras. Você ouve no player de sempre.' },
      { q: 'Preciso do Spotify Premium?', a: 'Só se quiser conectar o Spotify. O Spotify exige que o dono do app registrado tenha Premium. Todos os outros serviços funcionam sem ele.' },
      { q: 'Não tenho histórico. Posso usar mesmo assim?', a: 'Sim. Diga alguns artistas de que você gosta, importe uma lista ou, se usar IA, descreva um clima. Com o histórico, as sugestões melhoram ao longo do tempo.' },
      { q: 'Ele vai encher meu disco enquanto eu durmo?', a: 'Só se você pedir. A aprovação automática vem desligada. Se você ligar, é você quem define a pontuação mínima para passar.' },
      { q: 'O que sai do meu servidor?', a: 'Seu banco de dados fica com você. Os serviços conectados recebem as requisições de que precisam, o MusicBrainz e serviços parecidos recebem consultas sobre artistas, e as prévias vêm dos provedores delas. Um provedor de IA na nuvem recebe um resumo do seu gosto. Com um modelo local, isso fica em casa.' },
      { q: 'As sugestões acertam sempre?', a: 'Não. A IA pode citar artistas que não existem, e um artista pode ser associado ao registro errado. Confira o nome e ouça alguma coisa antes de aprovar.' },
      { q: 'Minha família ou meus amigos podem usar?', a: 'Sim. Cada pessoa tem a própria conta e a própria fila. Você decide quem pode adicionar música direto e quem manda um pedido antes.' },
      { q: 'Roda em um Raspberry Pi ou em um NAS?', a: 'Há imagens para ARM de 64 bits e para Intel e AMD, e guias para Synology e Unraid. Reserve cerca de 1 GB de memória livre.' },
      { q: 'Como o Digarr é feito?', a: 'A maior parte do código e dos testes é gerada por IA, com uma pessoa definindo o rumo e revisando as mudanças. O código-fonte é público, então você mesmo pode conferir.' },
      { q: 'Existem alternativas?', a: 'Sim, e talvez alguma sirva melhor para você. A documentação lista outros projetos de música self-hosted e o que observar na hora de escolher.' },
    ],
    links: [{ label: 'Perguntar nas discussões', href: links.discussions }, { label: 'Limitações conhecidas', href: links.limits }, { label: 'Outros projetos de música self-hosted', href: links.comparison }],
  },

  about: {
    title: 'Sobre o Digarr', description: 'Quem faz o Digarr, como ele é desenvolvido, o que este site registra e onde pedir ajuda, relatar bugs ou avisar sobre um problema de segurança.',
    sections: [
      { title: 'O projeto', text: ['O Digarr encontra artistas e álbuns a partir do seu histórico ou de um clima. Você avalia cada sugestão e envia o que gostar para o Lidarr, o slskd ou uma playlist. Ele roda no seu próprio servidor, em 15 idiomas.', 'É gratuito e de código aberto, sob a licença MIT. A maior parte do código e dos testes é gerada por IA, com uma pessoa definindo o rumo e revisando as mudanças.'], links: [{ label: 'Código-fonte', href: links.project }, { label: 'Licença', href: links.license }, { label: 'Documentação (em inglês)', href: links.docs }] },
      { title: 'Ajuda e contato', text: ['Tire dúvidas nas discussões do GitHub e relate bugs como issues. Problemas de segurança, por favor, em particular.'], links: [{ label: 'Discussões', href: links.discussions }, { label: 'Issues', href: links.issues }, { label: 'Relatar um problema de segurança', href: links.security }] },
      { title: 'Este site', text: ['A Cloudflare hospeda este site e processa todas as requisições feitas a ele, incluindo o seu endereço IP. O Cloudflare Web Analytics conta visualizações de página e mede tempos de carregamento sem cookies.', 'Aqui não há contas, formulários nem anúncios. As fontes e as imagens vêm deste próprio site. Ele não tem como ver o seu servidor Digarr.', 'Os closes da página inicial são ilustrações geradas por IA, não micrografias reais. As imagens do app são capturas de tela reais.', 'As traduções são feitas por máquina. Se algo soar estranho, avise a gente.'], links: [{ label: 'Política de privacidade da Cloudflare', href: links.cloudflarePrivacy }, { label: 'Código-fonte do site', href: links.siteSource }, { label: 'Relatar um erro', href: links.siteIssues }] },
      { title: 'Quem faz', text: ['Iulian Dita faz o Digarr e alguns outros apps self-hosted.'], links: [{ label: 'iuliandita.com', href: links.creator }, { label: 'Outros projetos', href: links.otherProjects }] },
    ],
  },
};
