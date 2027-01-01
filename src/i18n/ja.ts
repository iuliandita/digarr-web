import { links } from './shared';
import type { Copy } from './en';

export const ja: Copy = {
  meta: {
    title: 'Digarr：セルフホスト音楽発見（Lidarr、Plex、Jellyfin）',
    description: 'Digarr は無料のセルフホスト音楽発見アプリです。普段聴いている音楽をもとに、まだ知らないアーティストやアルバムを見つけます。勝手に追加することはありません。',
  },
  ui: {
    skip: '本文へ移動', home: 'Digarr トップページ', mainNav: 'メイン', footerNav: 'フッター', menu: 'メニュー', language: '言語',
    features: '機能', integrations: '連携', install: '導入', faq: 'FAQ',
    copy: 'コマンドをコピー', copied: 'コピーしました', selected: '選択しました。コピーしてください',
    source: 'ソースコード', about: 'Digarr について', madeBy: '制作：Iulian Dita', otherProjects: 'ほかのプロジェクト', artNote: '画像はイラストです。実際の顕微鏡写真ではありません',
  },
  hero: { lines: ['音楽の奥に', 'まだ音楽'], text: 'Digarr は、自分のサーバーで動かす音楽発見アプリです。普段聴いている音楽をじっくり調べて、まだ聴いたことのないアーティストやアルバムを見つけます。', action: 'Digarr を導入する' },
  steps: [
    { title: '始まりは、いつもの音楽', text: 'ListenBrainz、Last.fm、Spotify、Plex、Jellyfin、Emby、Subsonic、Discogs をつなげます。再生履歴がまだなければ、好きなアーティストから始められます。AI を使う場合は、ムードからも探せます。' },
    { title: '探し方はいろいろ', text: '似たアーティスト、ジャンル、ムードをたどり、見つけたものにスコアを付けます。スコアの付け方は調整できます。却下したアーティストはしばらく、ブロックしたアーティストは解除するまで出てきません。' },
    { title: '勝手には追加しません', text: '試聴してから、承認、スキップ、却下、ブロックを選びます。自動承認もありますが、自分でオンにするまでオフのままです。' },
    { title: '集めても、聴くだけでも', text: '承認したものは Lidarr か slskd に送られます。どちらも必須ではありません。プレイリストに承認は不要で、Spotify、Navidrome、Jellyfin、Emby、Plex、Music Assistant に送れます。' },
  ],
  queue: {
    title: '最後に決めるのは自分',
    text: [
      '見つかったものは、決めるまでキューで待っています。カードには、マッチ度、ジャンル、スタジオアルバムを何枚持っているかが表示されます。',
      '再生ボタンを押せば、その場で試聴できます。表示はグリッド、リスト、1 枚ずつのカードから選べます。',
    ],
    link: 'すべての機能を見る',
    shotAlt: 'Digarr のキュー画面（英語表示）。おすすめのアーティストがグリッドに並び、それぞれにマッチ度、ジャンル、再生ボタン、却下と承認のボタンがある',
  },
  modes: {
    title: '進む方向を選ぶ',
    text: 'スキャンは、接続したすべてのサービスをまとめて調べます。発見モードは、ひとつの手がかりをたどります。気が向いたときに実行しても、スケジュールに任せてもかまいません。',
    items: [
      { name: 'アーティストラジオ', text: '指定したアーティストに近いアーティスト。' },
      { name: 'タグラジオ', text: 'ジャンルのタグを混ぜ、それぞれの比重を決めます。' },
      { name: 'リリースレーダー', text: 'フォロー中のアーティストにつながる新譜。' },
      { name: 'ライブラリの穴埋め', text: 'ライブラリにいるアーティストの、まだ持っていないスタジオアルバム。' },
      { name: 'アーティスト関係', text: 'バンドのメンバー、共演者、サイドプロジェクト。アカウントなしで使えます。' },
      { name: '類似ユーザー', text: '好みの近い人が ListenBrainz で聴いている音楽。' },
      { name: 'レーベル', text: '所属レーベルを通じてつながるアーティスト。' },
      { name: 'チャート', text: '世界全体、または特定の地域でいま人気の音楽。' },
    ],
    note: 'サービスの接続が必要なモードもあります。どれが必要かは Digarr が表示します。',
  },
  score: {
    title: '選ばれた理由がわかる',
    text: 'おすすめを開くと、スコアの内訳が見られます。要素は 5 つで、下の数字は初期設定の配分です。手堅くしたいときも、もっと変わったものがほしいときも、ここを動かします。6 つ目として人気度も加えられます。',
    parts: [
      { name: 'コンセンサス', text: 'いくつの情報源がそのアーティストを挙げたか' },
      { name: '類似度', text: '普段聴いている音楽にどれだけ近いか' },
      { name: 'ジャンル重複', text: 'ジャンルのうち、いくつがすでにライブラリにあるか' },
      { name: 'AI 信頼度', text: 'AI を使う場合、AI にどれだけ確信があったか' },
      { name: 'これまでの判断', text: 'そのジャンルをどれくらいの頻度で承認しているか' },
    ],
  },
  works: {
    title: 'いまの環境につながる',
    text: 'Digarr の役目はひとつ。聴く価値のある音楽を見つけ、何を残すかはあなたが決めます。プレーヤー、メディアサーバー、ダウンローダーは今のままで大丈夫です。',
    rows: [
      { label: '好みを知る手がかり', names: ['ListenBrainz', 'Last.fm', 'Spotify', 'Plex', 'Jellyfin', 'Emby', 'Subsonic', 'Discogs'] },
      { label: '承認したものの送り先', names: ['Lidarr', 'slskd'] },
      { label: 'プレイリストの送り先', names: ['Spotify', 'Navidrome', 'Jellyfin', 'Emby', 'Plex', 'Music Assistant'] },
      { label: '利用できる AI', names: ['Anthropic', 'OpenAI', 'Gemini', 'Ollama'] },
      { label: '通知の送り先', names: ['Discord', 'Telegram', 'ntfy', 'Apprise'] },
    ],
    note: 'Last.fm には有料の Last.fm Pro アカウントが必要です。ListenBrainz は無料です。Spotify には自分で登録した無料の開発者アプリが必要で、その所有者は Premium に加入している必要があります。',
    link: '各サービスでできること',
  },
  install: {
    title: '自分のサーバーで動かす',
    before: '必要なのは Docker と OpenSSL です。データベース込みのコンテナがひとつ起動し、アクセスできるのは動かしているコンピューターからだけです。',
    windows: { text: 'Windows では、PowerShell ではなく WSL 2 のシェルで実行してください。', link: 'Docker Desktop のガイド', href: links.desktop },
    commandLabel: 'インストールコマンド',
    after: ['127.0.0.1:3000 を開き、まず自分のアカウントを作成してください。最初のアカウントが管理者になります。', 'digarr.env と 2 つのボリュームは消さずに保管してください。このファイルには、保存したサービスのログイン情報を読むための鍵が入っています。'],
    backup: { text: 'アップグレードの前には、毎回バックアップを。', link: 'バックアップと更新の手順', href: links.update },
    shotAlt: 'Digarr のダッシュボード（英語表示）。おすすめのアーティスト 1 組と試聴プレーヤー、却下、スキップ、承認のボタンがある',
  },
  guides: {
    title: 'ほかの環境で使う',
    items: [
      { label: 'Docker Compose と PostgreSQL', href: links.docker },
      { label: 'ほかの端末からのアクセス', href: links.remote },
      { label: 'Windows と macOS の Docker Desktop', href: links.desktop },
      { label: 'Unraid', href: links.unraid },
      { label: 'Synology', href: links.synology },
      { label: 'Kubernetes', href: links.kubernetes },
      { label: 'Home Assistant', href: links.homeAssistant },
    ],
  },
  ai: { title: 'AI は使いたい人だけ', text: 'Anthropic、OpenAI、Gemini、または Ollama のローカルモデルが使えます。オフのままでもかまいません。クラウドの AI を選ぶと、発見用のプロンプトがその事業者に送られます。ローカルモデルなら、自分のネットワークの外には出ません。' },
  privacy: { title: 'サーバーの外に出るもの', text: 'データベースは手元に残ります。ただし、接続したサービスにはリクエストが、メタデータサービスには検索内容が送られ、試聴音源は提供元から読み込まれます。招待した人には、それぞれ専用のキューがあります。' },
  notFound: { title: 'ページが見つかりません', text: 'このアドレスには何もありません。', action: 'トップページへ' },

  features: {
    title: '機能', metaTitle: '機能：音楽の発見、スコア、プレイリスト',
    description: 'Digarr で音楽を見つける方法を紹介します。発見モード、スコア、試聴、ムード、ジャンル、プレイリスト、未所持アルバム、サーバーの共有、API、通知。',
    intro: '音楽を見つけるのは Digarr、どうするかを決めるのは自分です。ダウンローダーでも、本格的な音楽プレーヤーでもありません。すでに使っているものと組み合わせて使います。',
    sections: [
      {
        id: 'review', title: 'さっと決める',
        text: [
          'おすすめには、マッチ度、ジャンル、配信サービスへのリンク、すでに持っているスタジオアルバムの枚数が付いています。グリッドやリストで見ることも、カードの束をめくることもできます。右にスワイプで承認、左で却下です。',
          '試聴はカードの中で再生されます。音源は、アーティストと設定に応じて Spotify、Apple Music、Deezer のいずれかです。',
          '却下したアーティストは 90 日間、または設定した期間は出てきません。ブロックしたアーティストは、解除するまで出てきません。理由は書いても、省いてもかまいません。',
        ],
        links: [], shotAlt: '大きなカードで表示されたおすすめ（英語表示）。マッチ度、配信サービスへのリンク、却下と承認のボタンがある',
      },
      {
        id: 'modes', title: 'ひとつの手がかりを追う',
        text: [
          '通常のスキャンのほかに、発見モードがあります。アーティストラジオ、タグラジオ、新譜、バンドの人間関係、レーベル、チャート、好みの近い人、Spotify に保存したアルバム、Subsonic サーバーでスターを付けたものなどから探せます。',
          'すぐに実行することも、毎日、毎週、毎月、または自分で書いた cron 式で予約することもできます。一時停止もいつでもできます。',
        ],
        links: [{ label: '発見のレシピ集', href: links.recipes }], shotAlt: '発見モードのページ（英語表示）。予約済みのモードが 2 つと、最近実行したモードがいくつか並んでいる',
      },
      {
        id: 'mood', title: 'ムードを言葉にする',
        text: ['「雨の夜更けのジャズ」のように、いま聴きたい雰囲気を入力すると、Digarr が設定済みの AI に合いそうなアーティストを尋ねます。AI が必要な検索はこれだけです。'],
        links: [], shotAlt: '',
      },
      {
        id: 'genres', title: 'ジャンルを歩く',
        text: [
          'ライブラリがどんなジャンルでできているかを見られます。ジャンルごとにページがあり、持っているアーティスト、新しいおすすめ、いま話題の名前、あまり知られていない名前が並びます。',
          '大事なジャンルを指定すると、キューの先頭に出てきます。アーティストが活動を始めた年代でも絞り込めます。',
        ],
        links: [], shotAlt: 'ジャンルのページ（英語表示）。ライブラリにあるジャンルが、それぞれのアーティスト数とともに並んでいる',
      },
      {
        id: 'playlists', title: '自動で更新されるプレイリスト',
        text: [
          '週ごとのダイジェストやムードミックスを作り、スケジュールに沿って更新できます。送り先は Spotify、Navidrome、Jellyfin、Emby、Plex、Music Assistant。M3U や XSPF でダウンロードもできます。',
          '試聴用のプレイリストは、まだ決めていないアーティストから 1 曲ずつ集めたものです。先に聴いて、承認はあとで。',
          'メディアサーバーが再生できるのは手元にある曲だけです。そのため、そこへ送るプレイリストは、すでにそのライブラリにある曲で作られます。',
        ],
        links: [{ label: 'プレイリストの仕組み', href: links.notifications }], shotAlt: 'ムードミックスのプレイリスト（英語表示）。曲の一覧と、生成ボタン、M3U と XSPF のダウンロードボタンがある',
      },
      {
        id: 'library', title: '足りない一枚を見つける',
        text: [
          'ライブラリをつなぐと、Digarr は何を持っているかを把握し、アーティストごとにまだ持っていないスタジオアルバムを一覧にします。ほしいものにチェックを入れると、Lidarr はそのアルバムだけを探します。',
          '「ライブラリ健全性」では、メタデータの欠け、見つからないファイル、重複したアーティストもわかります。',
        ],
        links: [], shotAlt: 'ライブラリ健全性のページ（英語表示）。メタデータの欠け、監視していないアーティスト、見つからないファイル、重複のチェック項目がある',
      },
      {
        id: 'import', title: '手持ちのリストを使う',
        text: ['CSV、M3U、XSPF のファイル、Spotify のプレイリストや「お気に入りの曲」を読み込めます。そこに含まれるアーティストが、おすすめとしてキューに加わります。'],
        links: [], shotAlt: '',
      },
      {
        id: 'sharing', title: '1 台をみんなで使う',
        text: [
          'キュー、接続、設定は一人ひとり別々です。直接追加できるようにする、リクエストを送ってもらって自分が承認する、スコアの高いものは自動で通す、から選べます。',
          'ログインには、ローカルアカウントか、OpenID Connect によるシングルサインオンを使います。',
        ],
        links: [{ label: '承認リクエストの仕組み', href: links.sharing }], shotAlt: '',
      },
      {
        id: 'automation', title: 'ほかのツールとつなぐ',
        text: [
          '通知は Webhook、Discord、ntfy、Telegram、Apprise で受け取れます。Home Assistant を使えば、未確認のおすすめの件数をダッシュボードに出したり、いちばん上のおすすめをスマートフォンから承認したりできます。',
          'REST API もあり、個人用トークンは権限を絞ることも、取り消すこともできます。MCP 経由なら、AI アシスタントがキューを見たり、スキャンを始めたり、おすすめを承認したりできます。',
        ],
        links: [{ label: 'Home Assistant とダッシュボード', href: links.dashboards }, { label: 'API', href: links.api }, { label: 'MCP', href: links.mcp }], shotAlt: '',
      },
      {
        id: 'yours', title: '自分好みに整える',
        text: ['Digarr は 15 の言語に対応し、ライトとダークのテーマがあります。ダッシュボードに出すカードと、その大きさや順番も選べます。レイアウトはアカウントに保存され、どの端末でも同じです。'],
        links: [], shotAlt: '',
      },
    ],
  },

  integrations: {
    title: '連携', metaTitle: '連携：Lidarr、Plex、Jellyfin、Navidrome、Spotify',
    description: '連携先：Lidarr、slskd、Plex、Jellyfin、Emby、Navidrome、Spotify、ListenBrainz、Last.fm、Music Assistant、Ollama など',
    intro: 'いくつつないでも、ひとつから始めてもかまいません。必須のサービスはありません。',
    table: {
      caption: '各サービスでできること', service: 'サービス', yes: 'はい', no: 'いいえ', experimental: '実験的',
      columns: { listening: '好みを学ぶ', library: '所蔵を把握', approved: '承認を受け取る', playlists: 'プレイリストを受け取る', search: '検索' },
    },
    sections: [
      { title: 'Lidarr', text: ['Lidarr は音楽コレクションの管理役、Digarr はそこに何を加えるかを決める手伝い役です。アーティストを承認すると、指定した品質プロファイルとフォルダーで Lidarr に追加されます。アルバムを承認した場合、Lidarr が探すのはそのアルバムだけです。', 'Lidarr なしでも Digarr は使えます。'], links: [{ label: 'Lidarr を設定する', href: links.lidarr }] },
      { title: 'slskd', text: ['承認したアーティストやアルバムを、サーバー向け Soulseek クライアントの slskd に送れます。Lidarr と組み合わせると、Digarr が完了したダウンロードを確認し、ライブラリに取り込むこともできます。'], links: [{ label: 'slskd を設定する', href: links.slskd }] },
      { title: 'Plex、Jellyfin、Emby', text: ['メディアサーバーから、何を聴いているか、何を持っているかがわかります。プレイリストを送ることもできます。Plex ではどのリスナーが自分かを選べるので、家族の再生が好みに混ざりません。'], links: [{ label: 'Plex を設定する', href: links.plex }] },
      { title: 'Navidrome と Subsonic', text: ['ライブラリ、スター、再生した曲を読み取り、プレイリストを送り返します。アーティストの照合にはまず MusicBrainz のタグを使い、タグがなければアルバムの完全一致で判断します。'], links: [{ label: '照合の仕組み', href: links.subsonic }] },
      { title: 'Music Assistant', text: ['Music Assistant のライブラリを出発点にして、プレイリストを送れます。'], links: [{ label: 'Music Assistant を設定する', href: links.musicAssistant }] },
      { title: 'ListenBrainz と Last.fm', text: ['好みがいちばんはっきりわかるのがこの 2 つで、どのアーティスト同士が似ているかも知っています。希望すれば、承認した曲にそちらでも「Love」を付けられます。自分でオンにするまではオフです。', 'Last.fm で使えるのは、有料の Last.fm Pro アカウントの API キーだけです。ListenBrainz は無料です。'], links: [{ label: '送り返される内容', href: links.scrobblers }] },
      { title: 'Spotify', text: ['再生履歴、保存したアルバム、フォロー中のアーティスト、プレイリストを使い、新しいプレイリストを送り返せます。Spotify の決まりで、自分用のアプリ（無料）の登録が必要です。アプリの所有者には Premium が必要で、使えるのは 5 人までです。', 'Digarr を動かしているコンピューターでは 127.0.0.1 で使えます。ほかの端末から使うには、Spotify の決まりで HTTPS のアドレスが必要です。'], links: [{ label: 'Spotify を設定する', href: links.spotify }] },
      { title: 'Deezer と Discogs', text: ['自分の Deezer アプリを用意すると、Deezer の Flow、お気に入り、フォロー中のアーティスト、プレイリストから探せます。Discogs からは、コレクション、ウォントリスト、同じレーベルのほかのアーティストが加わります。'], links: [{ label: 'Deezer を設定する', href: links.deezer }] },
      { title: 'AI プロバイダー', text: ['Anthropic、OpenAI、Gemini、Ollama、または OpenAI 互換のインターフェースを持つサービスが使えます。AI はアーティストを提案し、合う理由を説明し、ムードを読み取ります。それ以外はすべて AI なしで動きます。'], links: [{ label: 'ローカルモデルを使う', href: links.localAi }] },
      { title: 'まだ実験的なもの', text: ['TIDAL、Bandcamp、AudioMuse-AI は、管理者が実験的な連携をオンにするまで表示されません。AudioMuse-AI は、手持ちの音楽を音の響きで比べます。TIDAL のログインはまだ実際のアカウントで試せていないので、使った結果を教えてもらえると助かります。'], links: [{ label: 'AudioMuse-AI を設定する', href: links.audiomuse }, { label: 'ディスカッション', href: links.discussions }] },
    ],
  },

  setup: {
    title: 'Digarr を導入する', metaTitle: '導入：Docker、Unraid、Synology、Kubernetes',
    description: 'Docker コマンドひとつで導入。Docker Compose、Unraid、Synology、Kubernetes、Home Assistant にも対応。初期設定、更新、バックアップも。',
    intro: 'コマンドひとつ、コンテナひとつ。イメージは 64 ビットの Intel、AMD、ARM のマシンで動きます。',
    quick: 'いちばん早い方法',
    methodsTitle: 'ほかの方法',
    methods: [
      { title: 'Docker Compose', text: '長く動かすサーバーには、この方法をおすすめします。データベース内蔵のコンテナひとつか、PostgreSQL を別のコンテナに分けるかを選べます。', link: 'Docker のガイド', href: links.docker },
      { title: 'Docker Desktop', text: 'Windows や macOS のコンピューターで試したいときに。', link: 'Docker Desktop のガイド', href: links.desktop },
      { title: 'Unraid', text: 'Community Applications を開いて Digarr を検索します。', link: 'Unraid のガイド', href: links.unraid },
      { title: 'Synology', text: 'DSM 7.1 以降に対応。Container Manager か SSH で導入します。', link: 'Synology のガイド', href: links.synology },
      { title: 'Kubernetes', text: 'Helm チャートがあります。データベースは、内蔵のもの、専用の PostgreSQL、すでに動いている PostgreSQL から選べます。', link: 'Helm チャート', href: links.kubernetes },
      { title: 'Home Assistant', text: 'Home Assistant OS 用のアプリで、データベース込みです。新しく、まだ実験的です。', link: 'Home Assistant のガイド', href: links.homeAssistant },
    ],
    firstTitle: '最初のおすすめまで',
    first: [
      { title: 'アカウントを作る', text: '最初のアカウントが管理者になります。そのあと、新規登録は閉じられます。' },
      { title: '出発点を選ぶ', text: 'セットアップで、Lidarr を使うか、Emby を使うか、どちらも使わないかを聞かれます。AI の手順は飛ばせます。' },
      { title: '聴いているサービスをつなぐ', text: '「設定」の「接続」を開き、サービスを少なくともひとつ追加します。ListenBrainz は無料で、早くから良い結果が出ます。Last.fm も同様ですが、有料の Pro アカウントが必要です。' },
      { title: 'スキャンする', text: '「スキャンを開始」を押します。最初のおすすめが届いたら、いくつか聴いて決めてください。' },
    ],
    notes: [
      { title: 'スマートフォンから使う', text: '上のコマンドでは、Digarr を開けるのは 1 台のコンピューターだけです。ほかの端末から開くには、HTTPS のリバースプロキシの後ろに置き、公開アドレスを Digarr に設定します。', link: 'ほかの端末からのアクセス', href: links.remote },
      { title: '更新', text: 'latest タグは最新のリリースです。stable タグは、リリースから 1 週間、修正版が出なかったものに付きます。どちらの場合も、先にバックアップを取ってください。', link: 'バックアップと更新の手順', href: links.update },
    ],
  },

  faq: {
    title: 'よくある質問', metaTitle: 'FAQ：Lidarr、AI、Spotify、プライバシー、料金',
    description: 'Digarr は音楽をダウンロードする？Lidarr や AI、Spotify Premium は必要？サーバーの外に出るものは？セルフホストの音楽発見について短く答えます。',
    homeTitle: '気になるところ', more: 'ほかの質問と答え',
    items: [
      { q: 'Digarr は音楽をダウンロードしますか？', a: 'いいえ。おすすめを見つけて整理するだけです。承認したものを Lidarr や slskd に渡すことはできますが、その先の動きはそれぞれの設定次第です。' },
      { q: 'Lidarr は必要ですか？', a: 'いいえ。なくても、アーティストを見つけ、試聴し、記録しておけます。プレイリストをメディアサーバーや Spotify に送ることもできます。' },
      { q: 'AI は必要ですか？', a: 'いいえ。Digarr は ListenBrainz、Last.fm、手持ちのライブラリだけでも動きます。AI を使うと、おすすめが増え、説明とムード検索が加わります。' },
      { q: '料金はかかりますか？', a: 'Digarr は無料で、MIT ライセンスのオープンソースです。有料版はありません。クラウドの AI を選んだ場合は、使った分をその事業者に支払います。' },
      { q: 'Digarr はプレーヤーや Lidarr の代わりになりますか？', a: 'いいえ。それらと並べて使うものです。Digarr が音楽を見つけ、何を残すかはあなたが決めます。再生、ダウンロード、整理は、すでに使っているアプリがこれまでどおり担当します。' },
      { q: 'Digarr と Lidarr は何が違いますか？', a: 'Lidarr はコレクションの面倒を見ます。アーティストを追いかけ、リリースを探し、ファイルを整えます。Digarr はその前の段階です。加える価値がありそうなアーティストを探し出し、聴いて決められるようにします。' },
      { q: 'Spotify の代わりになりますか？', a: '代わりになるのは、音楽を見つける部分だけです。Digarr はおすすめを出し、プレイリストを作りますが、曲をまるごと配信する機能はありません。聴くのはいつものプレーヤーです。' },
      { q: 'Spotify Premium は必要ですか？', a: 'Spotify をつなぐ場合だけ必要です。登録するアプリの所有者が Premium に加入していることを Spotify が求めています。ほかのサービスは、Premium なしですべて使えます。' },
      { q: '再生履歴がなくても使えますか？', a: 'はい。好きなアーティストを何組か挙げる、リストを読み込む、AI を使うならムードを言葉にする、といった始め方があります。再生履歴がたまるにつれて、おすすめは良くなります。' },
      { q: '寝ている間にディスクがいっぱいになりませんか？', a: 'そう設定しない限り、なりません。自動承認は初期設定でオフです。オンにする場合は、通してよい最低スコアを自分で決めます。' },
      { q: 'サーバーの外に何が送られますか？', a: 'データベースは手元に残ります。接続したサービスには必要なリクエストが、MusicBrainz などにはアーティストの検索が送られ、試聴音源は提供元から届きます。クラウドの AI には、好みの要約が送られます。ローカルモデルなら、それも家の中にとどまります。' },
      { q: 'おすすめはいつも正しいですか？', a: 'いいえ。AI が実在しないアーティストを挙げることもあれば、アーティストが別の項目に結び付けられることもあります。承認する前に名前を確かめ、何か 1 曲聴いてみてください。' },
      { q: '家族や友人も使えますか？', a: 'はい。アカウントとキューは一人ひとり別々です。直接追加できる人と、先にリクエストを送る人を決められます。' },
      { q: 'Raspberry Pi や NAS で動きますか？', a: '64 ビット ARM 用と、Intel および AMD 用のイメージがあり、Synology と Unraid にはガイドもあります。空きメモリは 1 GB ほど見込んでください。' },
      { q: 'Digarr はどう作られていますか？', a: 'コードとテストの大部分は AI が生成し、人間が方向を決め、変更をレビューしています。ソースコードは公開されているので、自分で確かめられます。' },
      { q: 'ほかの選択肢はありますか？', a: 'はい。そちらのほうが合う場合もあります。ドキュメントに、ほかのセルフホスト音楽プロジェクトと、選ぶときの見どころをまとめています。' },
    ],
    links: [{ label: 'ディスカッションで質問する', href: links.discussions }, { label: '既知の制限', href: links.limits }, { label: 'ほかのセルフホスト音楽プロジェクト', href: links.comparison }],
  },

  about: {
    title: 'Digarr について', description: 'Digarr を誰が、どのように作っているのか。このウェブサイトが何を記録しているのか。困ったときはどこに聞けばよいのかをまとめました。',
    sections: [
      { title: 'プロジェクト', text: ['Digarr は、再生履歴やムードからアーティストとアルバムを見つけます。おすすめをひとつずつ確かめ、気に入ったものを Lidarr、slskd、プレイリストに送ります。自分のサーバーで動き、15 の言語に対応しています。', '無料で、MIT ライセンスのオープンソースです。コードとテストの大部分は AI が生成し、人間が方向を決め、変更をレビューしています。'], links: [{ label: 'ソースコード', href: links.project }, { label: 'ライセンス', href: links.license }, { label: 'ドキュメント（英語）', href: links.docs }] },
      { title: 'サポートと連絡先', text: ['質問はディスカッションへ、バグは Issue で報告してください。セキュリティの問題は、非公開で報告をお願いします。'], links: [{ label: 'ディスカッション', href: links.discussions }, { label: 'Issue', href: links.issues }, { label: 'セキュリティの問題を報告する', href: links.security }] },
      { title: 'このウェブサイト', text: ['このサイトは Cloudflare がホストしていて、IP アドレスを含むすべてのリクエストを処理します。Cloudflare Web Analytics は、Cookie を使わずにページの表示回数を数え、読み込み時間を測ります。', 'ここにはアカウントもフォームも広告もありません。フォントと画像はこのサイトから配信しています。このサイトから、皆さんの Digarr サーバーは見えません。', 'トップページの拡大画像は AI が生成したイラストで、実際の顕微鏡写真ではありません。アプリの画像は本物のスクリーンショットです。', '翻訳は機械によるものです。おかしな表現があれば、教えてください。'], links: [{ label: 'Cloudflare のプライバシーポリシー', href: links.cloudflarePrivacy }, { label: 'ウェブサイトのソースコード', href: links.siteSource }, { label: '間違いを報告する', href: links.siteIssues }] },
      { title: '作っている人', text: ['Iulian Dita が、Digarr とほかにいくつかのセルフホストアプリを作っています。'], links: [{ label: 'iuliandita.com', href: links.creator }, { label: 'ほかのプロジェクト', href: links.otherProjects }] },
    ],
  },
};
