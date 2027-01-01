import { links } from './shared';
import type { Copy } from './en';

export const ko: Copy = {
  meta: {
    title: '셀프호스팅 음악 추천 Digarr: Lidarr·Plex·Jellyfin',
    description: 'Digarr는 무료 셀프호스팅 음악 추천 앱입니다. 평소 듣는 음악을 살펴 아직 모르는 아티스트와 앨범을 찾아 주고, 허락 없이는 아무것도 추가하지 않습니다.',
  },
  ui: {
    skip: '본문으로 건너뛰기', home: 'Digarr 홈', mainNav: '주 메뉴', footerNav: '하단 메뉴', menu: '메뉴', language: '언어',
    features: '기능', integrations: '연동', install: '설치', faq: 'FAQ',
    copy: '명령어 복사', copied: '복사했습니다', selected: '선택했습니다. 이제 복사하세요',
    source: '소스 코드', about: '소개', madeBy: '만든 사람: Iulian Dita', otherProjects: '다른 프로젝트', artNote: '실제 현미경 사진이 아닌 일러스트입니다',
  },
  hero: { lines: ['들여다보면', '더 있습니다'], text: 'Digarr는 내 서버에서 돌리는 음악 추천 앱입니다. 평소 듣는 음악을 꼼꼼히 살펴 아직 들어 보지 못한 아티스트와 앨범을 찾아냅니다.', action: 'Digarr 설치하기' },
  steps: [
    { title: '평소 듣는 음악에서 시작', text: 'ListenBrainz, Last.fm, Spotify, Plex, Jellyfin, Emby, Subsonic, Discogs를 연결하세요. 아직 청취 기록이 없다면 좋아하는 아티스트에서 시작하세요. AI를 쓴다면 분위기로도 찾을 수 있습니다.' },
    { title: '찾는 길은 여러 가지', text: '비슷한 아티스트, 장르, 분위기를 따라가며 찾은 결과에 점수를 매깁니다. 점수 기준은 조절할 수 있습니다. 거부한 아티스트는 한동안, 차단한 아티스트는 차단을 풀 때까지 나오지 않습니다.' },
    { title: '마음대로 추가하지 않습니다', text: '미리 들어 보고 승인, 건너뛰기, 거부, 차단 중에서 고르세요. 자동 승인도 있지만 직접 켜기 전까지는 꺼져 있습니다.' },
    { title: '소장하거나, 듣기만 하거나', text: '승인한 음악은 Lidarr나 slskd로 갑니다. 둘 다 없어도 됩니다. 재생목록은 승인 없이도 Spotify, Navidrome, Jellyfin, Emby, Plex, Music Assistant로 보낼 수 있습니다.' },
  ],
  queue: {
    title: '결정은 직접 합니다',
    text: [
      '찾아낸 음악은 결정할 때까지 대기열에서 기다립니다. 카드에는 일치 점수와 장르, 그리고 스튜디오 앨범 중 몇 장을 이미 갖고 있는지가 나옵니다.',
      '재생을 누르면 그 자리에서 미리 들을 수 있습니다. 대기열은 그리드, 목록, 한 장씩 넘기는 카드로 볼 수 있습니다.',
    ],
    link: '전체 기능 보기',
    shotAlt: 'Digarr 대기열 화면(영어). 추천 아티스트가 그리드로 놓여 있고 각각 일치 점수, 장르, 재생 버튼, 거부 및 승인 버튼이 있다',
  },
  modes: {
    title: '방향을 고르세요',
    text: '스캔은 연결된 모든 소스를 한꺼번에 살펴봅니다. 발견 모드는 단서 하나를 따라갑니다. 생각날 때 실행해도 되고, 일정을 걸어 두어도 됩니다.',
    items: [
      { name: '아티스트 라디오', text: '지정한 아티스트와 가까운 아티스트.' },
      { name: '태그 라디오', text: '장르 태그를 섞고 각각의 비중을 정합니다.' },
      { name: '신보 레이더', text: '팔로우하는 아티스트와 이어진 새 음반.' },
      { name: '라이브러리 채우기', text: '보유한 아티스트의 스튜디오 앨범 중 빠진 것.' },
      { name: '아티스트 관계', text: '밴드 멤버, 협업자, 사이드 프로젝트. 계정 없이도 됩니다.' },
      { name: '유사 사용자', text: '취향이 비슷한 사람들이 ListenBrainz에서 듣는 음악.' },
      { name: '레이블', text: '음반 레이블로 이어진 아티스트.' },
      { name: '차트', text: '전 세계 또는 한 지역에서 지금 인기 있는 음악.' },
    ],
    note: '서비스를 연결해야 쓸 수 있는 모드도 있습니다. 무엇이 필요한지는 Digarr가 알려 줍니다.',
  },
  score: {
    title: '추천한 이유가 보입니다',
    text: '추천을 열면 점수가 어떻게 나왔는지 볼 수 있습니다. 항목은 다섯 가지이고, 아래 숫자는 처음 설정된 비중입니다. 더 무난한 추천이나 더 낯선 추천을 원하면 비중을 옮기세요. 여섯 번째 항목으로 인기도를 더할 수도 있습니다.',
    parts: [
      { name: '합의도', text: '서로 다른 소스 몇 곳이 이 아티스트를 추천했는지' },
      { name: '유사도', text: '평소 듣는 음악과 얼마나 가까운지' },
      { name: '장르 겹침', text: '장르 중 몇 개가 이미 라이브러리에 있는지' },
      { name: 'AI 신뢰도', text: 'AI를 쓴다면, AI가 얼마나 확신했는지' },
      { name: '내 결정', text: '이 장르들을 얼마나 자주 승인하는지' },
    ],
  },
  works: {
    title: '쓰던 환경 그대로',
    text: 'Digarr가 하는 일은 하나입니다. 들을 만한 음악을 찾아 주고, 무엇을 남길지는 직접 정합니다. 쓰던 플레이어, 미디어 서버, 다운로드 프로그램은 그대로 둡니다.',
    rows: [
      { label: '취향을 배우는 곳', names: ['ListenBrainz', 'Last.fm', 'Spotify', 'Plex', 'Jellyfin', 'Emby', 'Subsonic', 'Discogs'] },
      { label: '승인한 음악을 보내는 곳', names: ['Lidarr', 'slskd'] },
      { label: '재생목록을 보내는 곳', names: ['Spotify', 'Navidrome', 'Jellyfin', 'Emby', 'Plex', 'Music Assistant'] },
      { label: '쓸 수 있는 AI', names: ['Anthropic', 'OpenAI', 'Gemini', 'Ollama'] },
      { label: '알림을 보내는 곳', names: ['Discord', 'Telegram', 'ntfy', 'Apprise'] },
    ],
    note: 'Last.fm을 쓰려면 유료 Last.fm Pro 계정이 필요합니다. ListenBrainz는 무료입니다. Spotify를 쓰려면 직접 등록한 무료 개발자 앱이 필요하고, 앱 소유자는 Premium을 써야 합니다.',
    link: '서비스별로 할 수 있는 일',
  },
  install: {
    title: '내 서버에서 돌리기',
    before: 'Docker와 OpenSSL이 필요합니다. 데이터베이스가 포함된 컨테이너 하나가 실행되며, 실행 중인 그 컴퓨터에서만 접속할 수 있습니다.',
    windows: { text: 'Windows에서는 PowerShell이 아니라 WSL 2 셸에서 실행하세요.', link: 'Docker Desktop 안내', href: links.desktop },
    commandLabel: '설치 명령어',
    after: ['127.0.0.1:3000을 열고 내 계정부터 만드세요. 첫 계정이 관리자가 됩니다.', 'digarr.env와 볼륨 두 개는 지우지 말고 보관하세요. 이 파일에는 저장된 서비스 로그인 정보를 푸는 키가 들어 있습니다.'],
    backup: { text: '업그레이드하기 전에는 항상 백업하세요.', link: '백업과 업데이트 방법', href: links.update },
    shotAlt: 'Digarr 대시보드 화면(영어). 추천 아티스트 한 명과 미리듣기 플레이어, 거부, 건너뛰기, 승인 버튼이 있다',
  },
  guides: {
    title: '다른 환경이라면',
    items: [
      { label: 'Docker Compose와 PostgreSQL', href: links.docker },
      { label: '다른 기기에서 접속하기', href: links.remote },
      { label: 'Windows와 macOS의 Docker Desktop', href: links.desktop },
      { label: 'Unraid', href: links.unraid },
      { label: 'Synology', href: links.synology },
      { label: 'Kubernetes', href: links.kubernetes },
      { label: 'Home Assistant', href: links.homeAssistant },
    ],
  },
  ai: { title: 'AI는 원할 때만', text: 'Anthropic, OpenAI, Gemini나 Ollama로 돌리는 로컬 모델을 쓸 수 있고, 꺼 두어도 됩니다. 클라우드 AI를 쓰면 추천용 프롬프트가 그 업체로 전송됩니다. 로컬 모델을 쓰면 내 네트워크 안에 머뭅니다.' },
  privacy: { title: '서버 밖으로 나가는 것', text: '데이터베이스는 내 서버에 남습니다. 다만 연결한 서비스에는 요청이, 메타데이터 서비스에는 조회가 전송되고, 미리듣기는 제공 업체에서 불러옵니다. 초대한 사람은 각자 자기 대기열을 갖습니다.' },
  notFound: { title: '페이지를 찾을 수 없습니다', text: '이 주소에는 아무것도 없습니다.', action: '홈으로 가기' },

  features: {
    title: '기능', metaTitle: '기능: 음악 발견, 점수, 재생목록',
    description: 'Digarr가 음악을 찾는 방법: 발견 모드, 일치 점수, 미리듣기, 분위기, 장르, 재생목록, 빠진 앨범, 서버 공유, API, 알림까지 한눈에 볼 수 있습니다.',
    intro: '음악은 Digarr가 찾고, 어떻게 할지는 직접 정합니다. 다운로드 프로그램도, 완전한 음악 플레이어도 아닙니다. 이미 쓰고 있는 것들과 함께 씁니다.',
    sections: [
      {
        id: 'review', title: '빠르게 결정하기',
        text: [
          '추천마다 일치 점수, 장르, 스트리밍 링크, 이미 보유한 스튜디오 앨범 수가 함께 나옵니다. 그리드나 목록으로 보거나 카드 더미처럼 넘겨 보세요. 오른쪽으로 밀면 승인, 왼쪽으로 밀면 거부입니다.',
          '미리듣기는 카드 안에서 재생됩니다. 아티스트와 설정에 따라 Spotify, Apple Music, Deezer 중 한 곳에서 가져옵니다.',
          '거부한 아티스트는 90일 동안, 또는 직접 정한 기간 동안 나오지 않습니다. 차단한 아티스트는 차단을 풀 때까지 나오지 않습니다. 이유는 적어도 되고 건너뛰어도 됩니다.',
        ],
        links: [], shotAlt: '큰 카드로 표시된 추천 하나(영어 화면). 일치 점수, 스트리밍 링크, 거부 및 승인 버튼이 있다',
      },
      {
        id: 'modes', title: '단서 하나를 따라가기',
        text: [
          '일반 스캔 외에 발견 모드가 있습니다. 아티스트 라디오와 태그 라디오, 새 음반, 밴드 관계, 음반 레이블, 차트, 취향이 비슷한 사람들, Spotify에 저장한 앨범, Subsonic 서버에서 별표한 음악 등을 따라갑니다.',
          '지금 바로 실행하거나 매일, 매주, 매월, 또는 직접 쓴 cron 표현식으로 예약하세요. 언제든 일시 중지할 수 있습니다.',
        ],
        links: [{ label: '발견 레시피', href: links.recipes }], shotAlt: '발견 모드 페이지(영어 화면). 예약된 모드 두 개와 최근 실행한 모드 여러 개가 있다',
      },
      {
        id: 'mood', title: '분위기를 말로 적기',
        text: ['비 오는 늦은 밤의 재즈처럼 지금 듣고 싶은 느낌을 적으면, Digarr가 설정해 둔 AI에 어울리는 아티스트를 물어봅니다. AI가 꼭 필요한 검색은 이것뿐입니다.'],
        links: [], shotAlt: '',
      },
      {
        id: 'genres', title: '장르 사이를 거닐기',
        text: [
          '내 라이브러리가 어떤 장르로 이루어져 있는지 볼 수 있습니다. 장르마다 페이지가 따로 있어 보유한 아티스트, 새 추천, 요즘 뜨는 이름, 덜 알려진 이름을 보여 줍니다.',
          '중요한 장르를 알려 주면 대기열 앞쪽으로 옮겨 줍니다. 아티스트가 활동을 시작한 연대로 걸러 볼 수도 있습니다.',
        ],
        links: [], shotAlt: '장르 페이지(영어 화면). 라이브러리의 장르가 각각의 아티스트 수와 함께 나와 있다',
      },
      {
        id: 'playlists', title: '알아서 바뀌는 재생목록',
        text: [
          '주간 다이제스트나 분위기 믹스를 만들고 일정에 맞춰 새로 고치게 하세요. Spotify, Navidrome, Jellyfin, Emby, Plex, Music Assistant로 보내거나 M3U, XSPF로 내려받을 수 있습니다.',
          '미리 들어 보기용 재생목록은 아직 결정을 기다리는 아티스트마다 한 곡씩 담습니다. 먼저 듣고, 승인은 나중에 하세요.',
          '미디어 서버는 갖고 있는 음악만 재생할 수 있습니다. 그래서 그쪽으로 보내는 재생목록은 이미 그 라이브러리에 있는 음악으로 만듭니다.',
        ],
        links: [{ label: '재생목록의 작동 방식', href: links.notifications }], shotAlt: '분위기 믹스 재생목록(영어 화면). 수록곡과 생성 버튼, M3U 및 XSPF 다운로드 버튼이 있다',
      },
      {
        id: 'library', title: '빠진 앨범 찾기',
        text: [
          '라이브러리를 연결하면 Digarr는 무엇을 갖고 있는지 알게 되고, 아티스트별로 빠진 스튜디오 앨범을 보여 줍니다. 원하는 것만 체크하면 Lidarr는 딱 그 앨범만 찾습니다.',
          '라이브러리 상태 페이지에서는 빠진 메타데이터, 없어진 파일, 중복된 아티스트도 알려 줍니다.',
        ],
        links: [], shotAlt: '라이브러리 상태 페이지(영어 화면). 빠진 메타데이터, 모니터링하지 않는 아티스트, 없어진 파일, 중복 항목 검사가 있다',
      },
      {
        id: 'import', title: '갖고 있는 목록 가져오기',
        text: ['CSV, M3U, XSPF 파일이나 Spotify 재생목록, Spotify에서 좋아요 표시한 곡이 있다면 가져오세요. 거기 담긴 아티스트가 추천으로 대기열에 들어갑니다.'],
        links: [], shotAlt: '',
      },
      {
        id: 'sharing', title: '서버 하나를 함께 쓰기',
        text: [
          '대기열과 연결, 설정은 사람마다 따로입니다. 음악을 직접 추가하게 하거나, 요청을 받아 승인하거나, 점수가 높은 것은 자동으로 통과시킬 수 있습니다.',
          '로컬 계정이나 OpenID Connect 기반 싱글 사인온(SSO)으로 로그인합니다.',
        ],
        links: [{ label: '승인 요청의 작동 방식', href: links.sharing }], shotAlt: '',
      },
      {
        id: 'automation', title: '다른 도구와 연결하기',
        text: [
          '알림은 웹훅, Discord, ntfy, Telegram, Apprise로 받을 수 있습니다. Home Assistant를 쓰면 대기 중인 추천 수를 대시보드에 띄우거나 맨 위 추천을 휴대폰에서 승인할 수 있습니다.',
          'REST API도 있으며, 개인 토큰은 권한을 제한하거나 폐기할 수 있습니다. MCP를 통해 AI 어시스턴트가 대기열을 살펴보고, 스캔을 시작하고, 추천을 승인할 수 있습니다.',
        ],
        links: [{ label: 'Home Assistant와 대시보드', href: links.dashboards }, { label: 'API', href: links.api }, { label: 'MCP', href: links.mcp }], shotAlt: '',
      },
      {
        id: 'yours', title: '내 취향대로 꾸미기',
        text: ['Digarr는 15개 언어를 지원하고 밝은 테마와 어두운 테마가 있습니다. 대시보드에 어떤 카드를 어떤 크기와 순서로 둘지 고르세요. 레이아웃은 계정에 저장되어 모든 기기에서 똑같이 보입니다.'],
        links: [], shotAlt: '',
      },
    ],
  },

  integrations: {
    title: '연동', metaTitle: '연동: Lidarr·Plex·Jellyfin·Navidrome·Spotify',
    description: 'Lidarr·slskd·Plex·Jellyfin·Emby·Navidrome·Spotify·ListenBrainz·Last.fm·Music Assistant·Ollama 등 연동',
    intro: '원하는 만큼 연결해도 되고, 하나로 시작해도 됩니다. 꼭 필요한 서비스는 없습니다.',
    table: {
      caption: '서비스별로 할 수 있는 일', service: '서비스', yes: '예', no: '아니요', experimental: '실험적',
      columns: { listening: '취향 파악', library: '라이브러리 파악', approved: '승인한 음악 받기', playlists: '재생목록 받기', search: '검색' },
    },
    sections: [
      { title: 'Lidarr', text: ['Lidarr는 음악 컬렉션을 관리하고, Digarr는 거기에 무엇을 넣을지 정하는 일을 돕습니다. 아티스트를 승인하면 지정한 품질 프로필과 폴더로 Lidarr에 추가합니다. 앨범을 승인하면 Lidarr는 그 앨범만 찾습니다.', 'Lidarr 없이 Digarr만 써도 됩니다.'], links: [{ label: 'Lidarr 설정하기', href: links.lidarr }] },
      { title: 'slskd', text: ['승인한 아티스트와 앨범을 서버용 Soulseek 클라이언트인 slskd로 보냅니다. Lidarr와 함께 쓰면 Digarr가 완료된 다운로드를 확인해 라이브러리로 가져올 수 있습니다.'], links: [{ label: 'slskd 설정하기', href: links.slskd }] },
      { title: 'Plex, Jellyfin, Emby', text: ['미디어 서버는 무엇을 듣고 무엇을 갖고 있는지 Digarr에 알려 주고, 재생목록도 받을 수 있습니다. Plex에서는 어느 사용자가 본인인지 고르기 때문에 같은 집 식구가 들은 음악이 내 취향에 섞이지 않습니다.'], links: [{ label: 'Plex 설정하기', href: links.plex }] },
      { title: 'Navidrome과 Subsonic', text: ['라이브러리와 별표, 재생한 음악을 읽고 재생목록을 돌려보냅니다. 아티스트는 먼저 MusicBrainz 태그로 맞추고, 태그가 없으면 정확히 일치하는 앨범으로 맞춥니다.'], links: [{ label: '매칭 방식', href: links.subsonic }] },
      { title: 'Music Assistant', text: ['Music Assistant 라이브러리를 출발점으로 삼고, 재생목록을 그쪽으로 보냅니다.'], links: [{ label: 'Music Assistant 설정하기', href: links.musicAssistant }] },
      { title: 'ListenBrainz와 Last.fm', text: ['취향을 가장 또렷하게 보여 주는 서비스이고, 어떤 아티스트끼리 비슷한지도 압니다. 원한다면 승인한 곡에 그쪽에서도 Love 표시를 남길 수 있습니다. 직접 켜기 전까지는 꺼져 있습니다.', 'Last.fm은 유료 Last.fm Pro 계정의 API 키만 받습니다. ListenBrainz는 무료입니다.'], links: [{ label: '돌려보내는 내용', href: links.scrobblers }] },
      { title: 'Spotify', text: ['청취 기록, 저장한 앨범, 팔로우하는 아티스트, 재생목록을 활용하고 새 재생목록을 돌려보냅니다. Spotify 정책상 본인 앱을 무료로 등록해야 합니다. 앱 소유자는 Premium이 있어야 하고, 최대 다섯 명까지 쓸 수 있습니다.', 'Digarr가 실행되는 컴퓨터에서는 127.0.0.1로 쓸 수 있습니다. 다른 기기에서 쓰려면 Spotify가 HTTPS 주소를 요구합니다.'], links: [{ label: 'Spotify 설정하기', href: links.spotify }] },
      { title: 'Deezer와 Discogs', text: ['본인의 Deezer 앱을 등록하면 Deezer Flow, 즐겨찾기, 팔로우하는 아티스트, 재생목록에서 새 음악을 찾습니다. Discogs에서는 컬렉션과 원트리스트, 그리고 같은 레이블의 다른 아티스트를 가져옵니다.'], links: [{ label: 'Deezer 설정하기', href: links.deezer }] },
      { title: 'AI 제공 업체', text: ['Anthropic, OpenAI, Gemini, Ollama, 그리고 OpenAI 호환 인터페이스가 있는 모든 서비스를 쓸 수 있습니다. AI는 아티스트를 추천하고, 왜 어울리는지 설명하고, 분위기를 이해합니다. 나머지는 모두 AI 없이 작동합니다.'], links: [{ label: '로컬 모델 사용하기', href: links.localAi }] },
      { title: '아직 실험적인 연동', text: ['TIDAL, Bandcamp, AudioMuse-AI는 관리자가 실험적 연동을 켜기 전까지 숨겨져 있습니다. AudioMuse-AI는 갖고 있는 음악의 소리를 비교합니다. TIDAL 로그인은 아직 실제 계정으로 시험해 보지 못했으니, 써 보셨다면 결과를 알려 주세요.'], links: [{ label: 'AudioMuse-AI 설정하기', href: links.audiomuse }, { label: '토론 게시판', href: links.discussions }] },
    ],
  },

  setup: {
    title: 'Digarr 설치하기', metaTitle: 'Docker·Unraid·Synology·Kubernetes 설치',
    description: 'Docker 명령어 하나로 설치. Docker Compose, Unraid, Synology, Kubernetes, Home Assistant 지원. 첫 설정·업데이트·백업 안내.',
    intro: '명령어 하나, 컨테이너 하나면 됩니다. 이미지는 64비트 Intel, AMD, ARM 기기에서 돌아갑니다.',
    quick: '빠른 방법',
    methodsTitle: '다른 방법',
    methods: [
      { title: 'Docker Compose', text: '계속 켜 둘 서버라면 이 방법을 권합니다. 데이터베이스가 내장된 컨테이너 하나로 쓰거나, PostgreSQL을 두 번째 컨테이너로 둘 수 있습니다.', link: 'Docker 안내', href: links.docker },
      { title: 'Docker Desktop', text: 'Windows나 macOS 컴퓨터에서 시험해 볼 때 씁니다.', link: 'Docker Desktop 안내', href: links.desktop },
      { title: 'Unraid', text: 'Community Applications를 열고 Digarr를 검색하세요.', link: 'Unraid 안내', href: links.unraid },
      { title: 'Synology', text: 'DSM 7.1 이상에서 Container Manager나 SSH로 설치합니다.', link: 'Synology 안내', href: links.synology },
      { title: 'Kubernetes', text: 'Helm 차트입니다. 데이터베이스는 내장형, 전용 PostgreSQL, 이미 운영 중인 PostgreSQL 중에서 고릅니다.', link: 'Helm 차트', href: links.kubernetes },
      { title: 'Home Assistant', text: '데이터베이스가 포함된 Home Assistant OS용 앱입니다. 새로 나왔고 아직 실험적입니다.', link: 'Home Assistant 안내', href: links.homeAssistant },
    ],
    firstTitle: '첫 추천을 받기까지',
    first: [
      { title: '계정 만들기', text: '첫 계정이 관리자가 됩니다. 그 뒤로는 가입이 닫힙니다.' },
      { title: '출발점 고르기', text: '설정 과정에서 Lidarr를 쓰는지, Emby를 쓰는지, 둘 다 안 쓰는지 묻습니다. AI 단계는 건너뛰어도 됩니다.' },
      { title: '듣는 서비스 연결하기', text: '설정에서 연결을 열고 서비스를 하나 이상 추가하세요. ListenBrainz는 무료이고 금방 좋은 결과를 냅니다. Last.fm도 그렇지만 유료 Pro 계정이 필요합니다.' },
      { title: '스캔하기', text: '스캔 시작을 누르세요. 첫 추천이 도착하면 몇 곡 들어 보고 결정하세요.' },
    ],
    notes: [
      { title: '휴대폰에서 쓰기', text: '위 명령어로 설치한 Digarr는 컴퓨터 한 대에서만 열립니다. 다른 기기에서 열려면 HTTPS를 쓰는 리버스 프록시 뒤에 두고, Digarr에 공개 주소를 알려 주세요.', link: '다른 기기에서 접속하기', href: links.remote },
      { title: '업데이트', text: 'latest 태그는 가장 최근 릴리스입니다. stable 태그는 릴리스가 나온 뒤 일주일 동안 수정판이 없을 때 붙습니다. 어느 쪽이든 먼저 백업하세요.', link: '백업과 업데이트 방법', href: links.update },
    ],
  },

  faq: {
    title: '자주 묻는 질문', metaTitle: 'FAQ: Lidarr, AI, Spotify, 개인정보, 비용',
    description: 'Digarr가 음악을 다운로드하나요? Lidarr, AI, Spotify Premium이 필요한가요? 서버 밖으로 무엇이 나가나요? 셀프호스팅 음악 추천에 관한 짧은 답변.',
    homeTitle: '궁금할 만한 것들', more: '질문과 답변 더 보기',
    items: [
      { q: 'Digarr가 음악을 다운로드하나요?', a: '아니요. 추천을 찾아 정리할 뿐입니다. 추천을 승인하면 Lidarr나 slskd에 넘길 수 있고, 그다음 일은 그쪽 설정에 달려 있습니다.' },
      { q: 'Lidarr가 필요한가요?', a: '아니요. 없어도 아티스트를 찾고, 미리 듣고, 기록해 둘 수 있으며, 재생목록을 미디어 서버나 Spotify로 보낼 수 있습니다.' },
      { q: 'AI가 필요한가요?', a: '아니요. ListenBrainz, Last.fm, 내 라이브러리만으로도 작동합니다. AI를 쓰면 추천이 늘고 설명과 분위기 검색이 더해집니다.' },
      { q: '비용이 드나요?', a: 'Digarr는 MIT 라이선스로 공개된 무료 오픈 소스입니다. 유료 버전은 없습니다. 클라우드 AI를 선택하면 쓴 만큼 그 업체에 요금을 냅니다.' },
      { q: 'Digarr가 플레이어나 Lidarr를 대신하나요?', a: '아니요. 함께 쓰는 앱입니다. Digarr가 음악을 찾고, 무엇을 남길지는 직접 정합니다. 재생, 다운로드, 정리는 이미 쓰고 있는 앱이 그대로 맡습니다.' },
      { q: 'Digarr와 Lidarr는 무엇이 다른가요?', a: 'Lidarr는 컬렉션을 돌봅니다. 아티스트를 추적하고, 릴리스를 찾고, 파일을 정리합니다. Digarr는 그 앞 단계입니다. 추가할 만한 아티스트를 찾아내고, 들어 보고 결정하게 해 줍니다.' },
      { q: 'Spotify를 대신할 수 있나요?', a: '새 음악을 찾는 부분만 그렇습니다. Digarr는 음악을 추천하고 재생목록을 만들지만, 곡 전체를 직접 스트리밍하지는 않습니다. 음악은 평소 쓰던 플레이어로 듣습니다.' },
      { q: 'Spotify Premium이 필요한가요?', a: 'Spotify를 연결할 때만 필요합니다. Spotify는 등록하는 앱의 소유자에게 Premium을 요구합니다. 다른 서비스는 모두 Premium 없이 쓸 수 있습니다.' },
      { q: '청취 기록이 없어도 쓸 수 있나요?', a: '네. 좋아하는 아티스트를 몇 명 적거나, 목록을 가져오거나, AI를 쓴다면 분위기를 적어 보세요. 청취 기록이 쌓일수록 추천이 좋아집니다.' },
      { q: '자는 동안 디스크가 꽉 차지는 않나요?', a: '직접 그렇게 설정하지 않는 한 그럴 일은 없습니다. 자동 승인은 기본으로 꺼져 있습니다. 켜더라도 통과시킬 최저 점수를 직접 정합니다.' },
      { q: '서버 밖으로 무엇이 나가나요?', a: '데이터베이스는 내 서버에 남습니다. 연결한 서비스에는 필요한 요청이, MusicBrainz 같은 서비스에는 아티스트 조회가 전송되고, 미리듣기는 제공 업체에서 옵니다. 클라우드 AI에는 취향 요약이 전송됩니다. 로컬 모델을 쓰면 그것도 집 안에 머뭅니다.' },
      { q: '추천은 항상 맞나요?', a: '아니요. AI가 존재하지 않는 아티스트를 말할 수도 있고, 아티스트가 엉뚱한 항목과 연결될 수도 있습니다. 승인하기 전에 이름을 확인하고 한 곡이라도 들어 보세요.' },
      { q: '가족이나 친구도 쓸 수 있나요?', a: '네. 계정과 대기열은 사람마다 따로입니다. 누가 음악을 직접 추가할 수 있고 누가 먼저 요청을 보내야 하는지 정할 수 있습니다.' },
      { q: 'Raspberry Pi나 NAS에서도 돌아가나요?', a: '64비트 ARM용과 Intel 및 AMD용 이미지가 있고, Synology와 Unraid 안내도 있습니다. 여유 메모리는 1GB 정도 잡아 두세요.' },
      { q: 'Digarr는 어떻게 만들어지나요?', a: '코드와 테스트 대부분은 AI가 생성하고, 사람이 방향을 정하고 변경 사항을 검토합니다. 소스 코드가 공개되어 있으니 직접 확인할 수 있습니다.' },
      { q: '다른 대안이 있나요?', a: '네, 더 잘 맞는 것이 있을 수도 있습니다. 다른 셀프호스팅 음악 프로젝트와 고를 때 살펴볼 점을 문서에 정리해 두었습니다.' },
    ],
    links: [{ label: '토론 게시판에서 질문하기', href: links.discussions }, { label: '알려진 제한 사항', href: links.limits }, { label: '다른 셀프호스팅 음악 프로젝트', href: links.comparison }],
  },

  about: {
    title: 'Digarr 소개', description: 'Digarr를 누가 만드는지, 어떻게 만드는지, 이 웹사이트가 무엇을 기록하는지, 도움이 필요할 때 어디에 물어보면 되는지 정리했습니다.',
    sections: [
      { title: '프로젝트', text: ['Digarr는 청취 기록이나 분위기를 바탕으로 아티스트와 앨범을 찾습니다. 추천을 하나씩 살펴보고 마음에 드는 것을 Lidarr, slskd, 재생목록으로 보내면 됩니다. 내 서버에서 돌아가며 15개 언어를 지원합니다.', 'MIT 라이선스로 공개된 무료 오픈 소스입니다. 코드와 테스트 대부분은 AI가 생성하고, 사람이 방향을 정하고 변경 사항을 검토합니다.'], links: [{ label: '소스 코드', href: links.project }, { label: '라이선스', href: links.license }, { label: '문서(영어)', href: links.docs }] },
      { title: '도움말과 문의', text: ['질문은 토론 게시판에, 버그는 이슈로 남겨 주세요. 보안 문제는 비공개로 신고해 주세요.'], links: [{ label: '토론 게시판', href: links.discussions }, { label: '이슈', href: links.issues }, { label: '보안 문제 신고하기', href: links.security }] },
      { title: '이 웹사이트', text: ['이 사이트는 Cloudflare가 호스팅하며, IP 주소를 포함해 사이트로 오는 모든 요청을 처리합니다. Cloudflare Web Analytics는 쿠키 없이 페이지 조회 수를 세고 로딩 시간을 측정합니다.', '여기에는 계정도, 입력 양식도, 광고도 없습니다. 글꼴과 그림은 이 사이트에서 직접 제공합니다. 이 사이트는 여러분의 Digarr 서버를 볼 수 없습니다.', '홈페이지의 확대 이미지는 AI가 생성한 일러스트이며 실제 현미경 사진이 아닙니다. 앱 이미지는 실제 스크린샷입니다.', '번역은 기계가 했습니다. 어색한 부분이 있으면 알려 주세요.'], links: [{ label: 'Cloudflare 개인정보 처리방침', href: links.cloudflarePrivacy }, { label: '웹사이트 소스 코드', href: links.siteSource }, { label: '오류 신고하기', href: links.siteIssues }] },
      { title: '만든 사람', text: ['Iulian Dita가 Digarr와 다른 셀프호스팅 앱 몇 가지를 만듭니다.'], links: [{ label: 'iuliandita.com', href: links.creator }, { label: '다른 프로젝트', href: links.otherProjects }] },
    ],
  },
};
