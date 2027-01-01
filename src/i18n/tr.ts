import { links } from './shared';
import type { Copy } from './en';

export const tr: Copy = {
  meta: {
    title: 'Digarr - kendi sunucunda müzik keşfi: Lidarr, Plex ve Jellyfin',
    description: 'Digarr, kendi sunucunda çalışan ücretsiz bir müzik keşif uygulaması. Dinlediklerine bakar, bilmediğin sanatçı ve albümleri bulur, sana sormadan bir şey eklemez.',
  },
  ui: {
    skip: 'İçeriğe geç', home: 'Digarr ana sayfası', mainNav: 'Ana menü', footerNav: 'Alt menü', menu: 'Menü', language: 'Dil',
    features: 'Özellikler', integrations: 'Entegrasyonlar', install: 'Kurulum', faq: 'SSS',
    copy: 'Komutu kopyala', copied: 'Kopyalandı', selected: 'Seçildi, şimdi kopyala',
    source: 'Kaynak kodu', about: 'Hakkında', madeBy: 'Geliştiren: Iulian Dita', otherProjects: 'Diğer projeler', artNote: 'Bunlar illüstrasyon, gerçek mikroskop görüntüsü değil',
  },
  hero: { lines: ['Yakından bak,', 'dahası var'], text: 'Digarr, kendi sunucunda çalışan bir müzik keşif uygulaması. Zaten dinlediklerine yakından bakar, henüz duymadığın sanatçıları ve albümleri bulur.', action: "Digarr'ı kur" },
  steps: [
    { title: 'Önce ne dinlediğine bakar', text: 'ListenBrainz, Last.fm, Spotify, Plex, Jellyfin, Emby, Subsonic veya Discogs bağla. Henüz bir geçmişin yoksa sevdiğin bir sanatçıdan başla. Yapay zeka kullanıyorsan ruh haline göre de arayabilirsin.' },
    { title: 'Aramanın birden çok yolu', text: 'Digarr benzer sanatçıların, türlerin ve ruh hallerinin izini sürer, bulduklarını puanlar. Puanlamayı kendine göre ayarlayabilirsin. Reddettiğin sanatçılar bir süre, engellediklerin ise sen engeli kaldırana kadar karşına çıkmaz.' },
    { title: 'Sensiz hiçbir şey eklenmez', text: 'Önizlemeyi dinle, sonra onayla, geç, reddet ya da engelle. Otomatik onay da var ama sen açana kadar kapalı.' },
    { title: 'Sakla ya da sadece dinle', text: "Onayladıkların Lidarr'a veya slskd'ye gider, ikisi de zorunlu değil. Çalma listeleri için onay gerekmez. Onları Spotify, Navidrome, Jellyfin, Emby, Plex veya Music Assistant'a gönderebilirsin." },
  ],
  queue: {
    title: 'Son söz senin',
    text: [
      'Bulunan her şey, sen karar verene kadar kuyrukta bekler. Kartta eşleşme puanı, türler ve stüdyo albümlerinden kaçına zaten sahip olduğun yazar.',
      'Oynat düğmesine bas, önizlemeyi hemen orada dinle. Kuyruğa ızgara, liste ya da tek tek kartlar halinde bakabilirsin.',
    ],
    link: 'Yapabildiği her şeyi gör',
    shotAlt: 'Digarr kuyruğu (arayüz İngilizce): ızgara halinde önerilen sanatçılar, her birinde eşleşme puanı, türler, oynat düğmesi, reddet ve onayla düğmeleri',
  },
  modes: {
    title: 'Bir yön seç',
    text: 'Tarama, bağlı tüm kaynaklarına aynı anda sorar. Keşif modu ise tek bir izin peşinden gider. Canın isteyince çalıştır ya da zamanla.',
    items: [
      { name: 'Sanatçı Radyosu', text: 'Adını verdiğin sanatçıya yakın sanatçılar.' },
      { name: 'Etiket Radyosu', text: 'Tür etiketlerini karıştır, her birinin ağırlığını sen belirle.' },
      { name: 'Yayın Radarı', text: 'Takip ettiğin sanatçılarla bağlantılı yeni çıkanlar.' },
      { name: 'Kitaplığı tamamla', text: 'Kütüphanendeki sanatçıların sende olmayan stüdyo albümleri.' },
      { name: 'Sanatçı İlişkileri', text: 'Grup üyeleri, birlikte çalışanlar ve yan projeler. Hiçbir hesap gerektirmez.' },
      { name: 'Benzer Kullanıcılar', text: "Zevki seninkine benzeyenlerin ListenBrainz'de dinledikleri." },
      { name: 'Plak şirketleri', text: 'Plak şirketleri üzerinden birbirine bağlanan sanatçılar.' },
      { name: 'Müzik listeleri', text: 'Dünyada ya da tek bir bölgede şu an popüler olanlar.' },
    ],
    note: 'Bazı modlar bağlı bir hizmet ister. Hangisi olduğunu Digarr söyler.',
  },
  score: {
    title: 'Nedenini görürsün',
    text: 'Bir öneriyi aç, puanının nelerden oluştuğunu gör. Beş parça var, aşağıdakiler de başlangıç payları. Daha güvenli ya da daha tuhaf öneriler istersen payları değiştir. Altıncı parça olarak popülerliği ekleyebilirsin.',
    parts: [
      { name: 'Konsensüs', text: 'Sanatçıyı kaç farklı kaynağın önerdiği' },
      { name: 'Benzerlik', text: 'Sanatçının dinlediklerine ne kadar yakın olduğu' },
      { name: 'Tür Örtüşmesi', text: 'Türlerinden kaçının kütüphanende zaten olduğu' },
      { name: 'AI Güveni', text: 'Kullanıyorsan, yapay zekanın ne kadar emin olduğu' },
      { name: 'Kararların', text: 'Bu türleri ne sıklıkla onayladığın' },
    ],
  },
  works: {
    title: 'Elindekilerle çalışır',
    text: 'Digarr tek bir iş yapar: dinlemeye değer müziği bulur, neyin kalacağına sen karar verirsin. Müzik çaların, medya sunucun ve indirme programın olduğu gibi kalır.',
    rows: [
      { label: 'Zevkini öğrendiği yerler', names: ['ListenBrainz', 'Last.fm', 'Spotify', 'Plex', 'Jellyfin', 'Emby', 'Subsonic', 'Discogs'] },
      { label: 'Onayladıkların nereye gider', names: ['Lidarr', 'slskd'] },
      { label: 'Çalma listeleri nereye gider', names: ['Spotify', 'Navidrome', 'Jellyfin', 'Emby', 'Plex', 'Music Assistant'] },
      { label: 'Yapay zeka seçenekleri', names: ['Anthropic', 'OpenAI', 'Gemini', 'Ollama'] },
      { label: 'Bildirim kanalları', names: ['Discord', 'Telegram', 'ntfy', 'Apprise'] },
    ],
    note: 'Last.fm için ücretli bir Last.fm Pro hesabı gerekir. ListenBrainz ücretsizdir. Spotify için kendi ücretsiz geliştirici uygulaman gerekir, uygulamanın sahibinde de Premium olmalı.',
    link: 'Her hizmet ne yapabiliyor',
  },
  install: {
    title: 'Kendi sunucuna kur',
    before: 'Docker ve OpenSSL gerekir. Bu komut, veritabanı içinde gelen tek bir konteyner başlatır. Ona yalnızca çalıştığı bilgisayardan erişilebilir.',
    windows: { text: "Windows'ta komutu PowerShell'de değil, WSL 2 kabuğunda çalıştır.", link: 'Docker Desktop rehberi', href: links.desktop },
    commandLabel: 'Kurulum komutu',
    after: ['127.0.0.1:3000 adresini aç ve ilk iş olarak hesabını oluştur. Yönetici hesabı bu olur.', 'digarr.env dosyasını ve iki birimi (volume) sakla. Kayıtlı hizmet girişlerinin anahtarı bu dosyada.'],
    backup: { text: 'Her güncellemeden önce yedek al.', link: 'Yedekleme ve güncelleme', href: links.update },
    shotAlt: 'Digarr panosu (arayüz İngilizce): önerilen bir sanatçı, önizleme oynatıcısı, reddet, geç ve onayla düğmeleri',
  },
  guides: {
    title: 'Başka bir ortam',
    items: [
      { label: 'Docker Compose ve PostgreSQL', href: links.docker },
      { label: 'Diğer cihazlardan erişim', href: links.remote },
      { label: "Windows ve macOS'ta Docker Desktop", href: links.desktop },
      { label: 'Unraid', href: links.unraid },
      { label: 'Synology', href: links.synology },
      { label: 'Kubernetes', href: links.kubernetes },
      { label: 'Home Assistant', href: links.homeAssistant },
    ],
  },
  ai: { title: 'İstersen yapay zeka', text: 'Anthropic, OpenAI, Gemini ya da Ollama üzerinden yerel bir model kullan, istersen yapay zekayı hiç açma. Buluttaki bir sağlayıcı keşif istemlerini alır. Yerel modelde bunlar kendi ağında kalır.' },
  privacy: { title: 'Sunucundan neler çıkar', text: 'Veritabanın sende kalır. Bağladığın hizmetlere yine istek gider, meta veri hizmetlerine sorgu gider, önizlemeler de kendi sağlayıcılarından yüklenir. Davet ettiğin herkesin kendi kuyruğu olur.' },
  notFound: { title: 'Sayfa bulunamadı', text: 'Bu adreste bir şey yok.', action: 'Ana sayfaya git' },

  features: {
    title: 'Özellikler', metaTitle: 'Özellikler: müzik keşfi, puanlama, çalma listeleri',
    description: 'Digarr müziği nasıl bulur: keşif modları, eşleşme puanı, önizleme, ruh hali, türler, çalma listeleri, eksik albümler, ortak sunucu, API ve bildirimler.',
    intro: 'Digarr müziği bulur, ne olacağına sen karar verirsin. İndirme programı değil, tam bir müzik çalar da değil. Sende zaten olanlarla birlikte çalışır.',
    sections: [
      {
        id: 'review', title: 'Çabuk karar ver',
        text: [
          'Her öneri eşleşme puanı, türler, dinleme bağlantıları ve sende zaten olan stüdyo albümü sayısıyla gelir. Izgara, liste ya da yığın halinde gez. Yığında onaylamak için sağa, reddetmek için sola kaydır.',
          "Önizlemeler kartın içinde çalar. Sanatçıya ve ayarlarına göre Spotify, Apple Music veya Deezer'dan gelir.",
          'Reddettiğin sanatçı 90 gün ya da senin belirlediğin süre boyunca görünmez. Engellediğin sanatçı, engeli kaldırana kadar görünmez. Sebep yazabilirsin, yazmadan da geçebilirsin.',
        ],
        links: [], shotAlt: 'Büyük kart olarak tek bir öneri (arayüz İngilizce): eşleşme puanı, dinleme bağlantıları, reddet ve onayla düğmeleri',
      },
      {
        id: 'modes', title: 'Tek bir izi takip et',
        text: [
          "Normal taramanın yanında keşif modları var: sanatçı ve etiket radyosu, yeni çıkanlar, gruplar arası ilişkiler, plak şirketleri, müzik listeleri, zevki seninkine benzeyenler, Spotify'da kaydettiğin albümler, Subsonic sunucundaki yıldızlıların ve daha fazlası.",
          'Hemen çalıştır ya da günlük, haftalık, aylık veya kendi cron ifadenle zamanla. İstediğin zaman duraklat.',
        ],
        links: [{ label: 'Keşif tarifleri', href: links.recipes }], shotAlt: 'Keşif modları sayfası (arayüz İngilizce): zamanlanmış iki mod ve yakın zamanda çalışmış birkaç mod',
      },
      {
        id: 'mood', title: 'Ruh halini anlat',
        text: ['Ne dinlemek istediğini yaz, mesela yağmurlu gece cazı. Digarr yapay zeka sağlayıcına buna uyan sanatçıları sorar. Yapay zeka gerektiren tek arama bu.'],
        links: [], shotAlt: '',
      },
      {
        id: 'genres', title: 'Türler arasında dolaş',
        text: [
          'Kütüphanenin hangi türlerden oluştuğunu gör. Her türün kendi sayfası var: sendeki sanatçılar, yeni öneriler, yükselenler ve daha az bilinen isimler.',
          'Senin için en önemli türleri söyle, kuyruğun başına geçsinler. Sanatçının müziğe başladığı on yıla göre de filtreleyebilirsin.',
        ],
        links: [], shotAlt: 'Türler sayfası (arayüz İngilizce): kütüphanedeki türler ve her birindeki sanatçı sayısı',
      },
      {
        id: 'playlists', title: 'Kendini yenileyen listeler',
        text: [
          "Haftalık bir özet ya da ruh haline göre bir karışım hazırla, belirlediğin aralıklarla yenilensin. Spotify, Navidrome, Jellyfin, Emby, Plex veya Music Assistant'a gönder ya da M3U veya XSPF olarak indir.",
          'Ön Dinleme listesi, kararını bekleyen her sanatçıdan bir parça alır. Önce dinle, sonra onayla.',
          'Medya sunucusu yalnızca kendinde olanı çalabilir. Bu yüzden oraya gönderilen listeler, o kütüphanede zaten bulunan müzikten oluşur.',
        ],
        links: [{ label: 'Çalma listeleri nasıl çalışır', href: links.notifications }], shotAlt: 'Ruh haline göre hazırlanmış bir çalma listesi (arayüz İngilizce): parçalar, oluşturma düğmesi, M3U ve XSPF indirme düğmeleri',
      },
      {
        id: 'library', title: 'Eksikleri bul',
        text: [
          'Kütüphaneni bağla, Digarr sende ne olduğunu bilsin. Bir sanatçının sende olmayan stüdyo albümlerini listeler. İstediklerini işaretle, Lidarr yalnızca onları arar.',
          'Kütüphane sağlığı sayfası eksik meta verileri, eksik dosyaları ve yinelenen sanatçıları da gösterir.',
        ],
        links: [], shotAlt: 'Kütüphane sağlığı sayfası (arayüz İngilizce): eksik meta veri, izlenmeyen sanatçılar, eksik dosyalar ve yinelenenler için denetimler',
      },
      {
        id: 'import', title: 'Kendi listeni getir',
        text: ["Elinde bir CSV, M3U veya XSPF dosyası, bir Spotify çalma listesi ya da Spotify'da beğendiğin şarkılar mı var? İçe aktar, içindeki sanatçılar öneri olarak kuyruğuna girsin."],
        links: [], shotAlt: '',
      },
      {
        id: 'sharing', title: 'Tek sunucuyu paylaş',
        text: [
          'Herkesin kendi kuyruğu, bağlantıları ve ayarları olur. İnsanların doğrudan müzik eklemesine izin ver, isteklerini senin onayına göndersinler ya da yüksek puanlılar kendiliğinden geçsin.',
          'Yerel hesapla ya da OpenID Connect üzerinden tek oturum açma (SSO) ile giriş yap.',
        ],
        links: [{ label: 'Onay istekleri nasıl çalışır', href: links.sharing }], shotAlt: '',
      },
      {
        id: 'automation', title: 'Geri kalanına bağla',
        text: [
          'Webhook, Discord, ntfy, Telegram veya Apprise üzerinden bildirim al. Bekleyen öneri sayısını bir panoya koy ya da en iyi öneriyi Home Assistant ile telefonundan onayla.',
          'Kapsamını sınırlayıp iptal edebileceğin kişisel belirteçlerle (token) çalışan bir REST API var. MCP üzerinden bir yapay zeka asistanı kuyruğuna bakabilir, tarama başlatabilir ya da bir öneriyi onaylayabilir.',
        ],
        links: [{ label: 'Home Assistant ve panolar', href: links.dashboards }, { label: 'API', href: links.api }, { label: 'MCP', href: links.mcp }], shotAlt: '',
      },
      {
        id: 'yours', title: 'Kendine göre düzenle',
        text: ['Digarr 15 dil konuşur, açık ve koyu teması var. Panonda hangi kartların, hangi boyutta ve hangi sırayla duracağını seç. Düzen hesabına bağlıdır, her cihazda aynı gelir.'],
        links: [], shotAlt: '',
      },
    ],
  },

  integrations: {
    title: 'Entegrasyonlar', metaTitle: 'Entegrasyonlar: Lidarr, Plex, Jellyfin, Navidrome, Spotify',
    description: 'Digarr; Lidarr, slskd, Plex, Jellyfin, Emby, Navidrome, Spotify, ListenBrainz, Last.fm, Music Assistant ve Ollama gibi yapay zeka sağlayıcılarıyla ne yapar.',
    intro: 'İstediğin kadar hizmet bağla ya da tek bir tanesiyle başla. Hiçbiri zorunlu değil.',
    table: {
      caption: 'Her hizmet ne yapabiliyor', service: 'Hizmet', yes: 'Evet', no: 'Hayır', experimental: 'deneysel',
      columns: { listening: 'Zevkini bilir', library: 'Kütüphaneni bilir', approved: 'Onaylananları alır', playlists: 'Çalma listesi alır', search: 'Arama' },
    },
    sections: [
      { title: 'Lidarr', text: ["Lidarr bir müzik koleksiyonunu yönetir. Digarr, o koleksiyona neyin gireceğine karar vermene yardım eder. Bir sanatçıyı onayla, Digarr onu senin kalite profilin ve klasörünle Lidarr'a eklesin. Bir albümü onayla, Lidarr yalnızca o albümü arasın.", "Digarr'ı Lidarr olmadan da kullanabilirsin."], links: [{ label: "Lidarr'ı ayarla", href: links.lidarr }] },
      { title: 'slskd', text: ["Onayladığın sanatçı ve albümleri, sunucular için Soulseek istemcisi olan slskd'ye gönder. Lidarr ile birlikte kullanırsan Digarr biten indirmeleri denetleyip kütüphanene aktarabilir."], links: [{ label: "slskd'yi ayarla", href: links.slskd }] },
      { title: 'Plex, Jellyfin ve Emby', text: ["Medya sunucun Digarr'a ne dinlediğini ve sende ne olduğunu söyler, çalma listelerini de alabilir. Plex'te hangi dinleyicinin sen olduğunu seçersin, böylece evdeki diğer kişiler senin zevkini etkilemez."], links: [{ label: "Plex'i ayarla", href: links.plex }] },
      { title: 'Navidrome ve Subsonic', text: ['Digarr kütüphaneni, yıldızlılarını ve dinlediklerini okur, çalma listelerini geri gönderir. Sanatçıları önce MusicBrainz etiketlerine göre, etiket yoksa birebir aynı albümlere göre eşleştirir.'], links: [{ label: 'Eşleştirme nasıl çalışır', href: links.subsonic }] },
      { title: 'Music Assistant', text: ['Music Assistant kütüphaneni başlangıç noktası olarak kullan, çalma listelerini oraya gönder.'], links: [{ label: "Music Assistant'ı ayarla", href: links.musicAssistant }] },
      { title: 'ListenBrainz ve Last.fm', text: ["Digarr'a zevkini en net bu ikisi anlatır, hangi sanatçıların birbirine benzediğini de bilirler. İstersen onayladığın parçalar orada da favorilerine eklenir. Bu, sen açana kadar kapalı.", 'Last.fm yalnızca ücretli Last.fm Pro hesaplarının API anahtarlarını kabul eder. ListenBrainz ücretsizdir.'], links: [{ label: 'Geriye ne gönderilir', href: links.scrobblers }] },
      { title: 'Spotify', text: ['Dinleme geçmişini, kayıtlı albümlerini, takip ettiğin sanatçıları ve çalma listelerini kullan, yeni listeleri geri gönder. Spotify senden ücretsiz bir uygulama kaydetmeni ister. Uygulamanın sahibinde Premium olmalı, uygulamayı en fazla beş kişi kullanabilir.', "Digarr'ın çalıştığı bilgisayarda 127.0.0.1 adresiyle çalışır. Diğer cihazlar için Spotify bir HTTPS adresi ister."], links: [{ label: "Spotify'ı ayarla", href: links.spotify }] },
      { title: 'Deezer ve Discogs', text: ['Kendi Deezer uygulamanla Deezer Flow, favorilerin, takip ettiğin sanatçılar ve çalma listelerin üzerinden keşfet. Discogs ise koleksiyonunu, istek listeni ve aynı plak şirketlerindeki diğer sanatçıları ekler.'], links: [{ label: "Deezer'ı ayarla", href: links.deezer }] },
      { title: 'Yapay zeka sağlayıcıları', text: ['Anthropic, OpenAI, Gemini, Ollama ya da OpenAI uyumlu arayüzü olan herhangi bir hizmet. Yapay zeka sanatçı önerir, neden uyduklarını açıklar ve ruh halinden anlar. Geri kalan her şey onsuz çalışır.'], links: [{ label: 'Yerel model kullan', href: links.localAi }] },
      { title: 'Hâlâ deneysel', text: ['TIDAL, Bandcamp ve AudioMuse-AI, bir yönetici deneysel entegrasyonları açana kadar gizlidir. AudioMuse-AI müziğinin nasıl duyulduğunu karşılaştırır. TIDAL girişi henüz gerçek bir hesapla denenmedi, denersen sonucu yazman işimize yarar.'], links: [{ label: "AudioMuse-AI'ı ayarla", href: links.audiomuse }, { label: 'Tartışmalar', href: links.discussions }] },
    ],
  },

  setup: {
    title: "Digarr'ı kur", metaTitle: 'Kurulum: Docker, Unraid, Synology ve Kubernetes',
    description: "Digarr'ı tek bir Docker komutuyla ya da Docker Compose, Unraid, Synology, Kubernetes veya Home Assistant ile kur. İlk adımlar, güncelleme ve yedekleme burada.",
    intro: 'Tek komut, tek konteyner. İmajlar 64 bit Intel, AMD ve ARM makinelerde çalışır.',
    quick: 'Hızlı yol',
    methodsTitle: 'Diğer yollar',
    methods: [
      { title: 'Docker Compose', text: 'Kalıcı bir sunucu için önerilen yol. Tek konteynerde yerleşik veritabanını ya da ikinci bir konteynerde PostgreSQL kullan.', link: 'Docker rehberi', href: links.docker },
      { title: 'Docker Desktop', text: 'Windows veya macOS bir bilgisayarda denemek için.', link: 'Docker Desktop rehberi', href: links.desktop },
      { title: 'Unraid', text: "Community Applications'ı aç ve Digarr'ı ara.", link: 'Unraid rehberi', href: links.unraid },
      { title: 'Synology', text: 'DSM 7.1 ve üstü için, Container Manager içinde ya da SSH ile.', link: 'Synology rehberi', href: links.synology },
      { title: 'Kubernetes', text: "Yerleşik veritabanıyla, kendi PostgreSQL'iyle ya da sende zaten çalışan bir PostgreSQL ile kullanabileceğin bir Helm chart.", link: 'Helm chart', href: links.kubernetes },
      { title: 'Home Assistant', text: 'Home Assistant OS için, veritabanı içinde gelen bir uygulama. Yeni ve hâlâ deneysel.', link: 'Home Assistant rehberi', href: links.homeAssistant },
    ],
    firstTitle: 'İlk önerilerin',
    first: [
      { title: 'Hesabını oluştur', text: 'İlk hesap yönetici olur. Ondan sonra kayıt kapanır.' },
      { title: 'Başlangıç noktası seç', text: 'Kurulum, Lidarr veya Emby kullanıp kullanmadığını sorar. İkisi de şart değil. Yapay zeka adımını geçebilirsin.' },
      { title: 'Dinlediğin yeri bağla', text: "Ayarlar'ı, ardından Bağlantılar'ı aç ve en az bir hizmet ekle. ListenBrainz ücretsizdir ve kısa sürede iyi sonuç verir. Last.fm de öyle, ama ücretli bir Pro hesabı ister." },
      { title: 'Tarama yap', text: 'Taramayı başlat düğmesine bas. İlk öneriler gelince birkaçını dinle ve karar ver.' },
    ],
    notes: [
      { title: 'Telefonundan', text: "Yukarıdaki komutla Digarr tek bir bilgisayarda kalır. Diğer cihazlardan açmak için onu HTTPS kullanan bir reverse proxy arkasına koy ve Digarr'a herkese açık adresini bildir.", link: 'Diğer cihazlardan erişim', href: links.remote },
      { title: 'Güncellemeler', text: 'latest etiketi en yeni sürümdür. stable etiketi, bir sürüm düzeltme gerektirmeden bir haftayı doldurana kadar bekler. Hangisini kullanırsan kullan, önce yedek al.', link: 'Yedekleme ve güncelleme', href: links.update },
    ],
  },

  faq: {
    title: 'Sorular', metaTitle: 'SSS: Lidarr, yapay zeka, Spotify, gizlilik ve ücret',
    description: 'Digarr müzik indirir mi? Lidarr, yapay zeka ya da Spotify Premium gerekir mi? Sunucundan neler çıkar? Kendi sunucunda müzik keşfi hakkında kısa yanıtlar.',
    homeTitle: 'Yerinde sorular', more: 'Daha fazla soru ve yanıt',
    items: [
      { q: 'Digarr müzik indirir mi?', a: "Hayır. Öneri bulur ve sıralar. Birini onaylarsan Digarr onu Lidarr'a veya slskd'ye iletebilir. Orada ne olacağı senin kurulumuna bağlı." },
      { q: 'Lidarr şart mı?', a: "Hayır. O olmadan da sanatçı keşfedebilir, önizleme dinleyebilir, bulduklarını takip edebilir, medya sunucuna veya Spotify'a çalma listesi gönderebilirsin." },
      { q: 'Yapay zeka şart mı?', a: 'Hayır. Digarr yalnızca ListenBrainz, Last.fm ve kütüphanenle de çalışabilir. Yapay zeka daha fazla öneri, açıklamalar ve ruh haline göre arama ekler.' },
      { q: 'Ücreti ne kadar?', a: 'Digarr ücretsiz ve açık kaynak, MIT lisanslı. Ücretli sürümü yok. Bulutta bir yapay zeka sağlayıcısı seçersen kullandığın kadarını o sağlayıcıya ödersin.' },
      { q: 'Digarr, müzik çalarımın ya da Lidarr uygulamasının yerini alır mı?', a: 'Hayır. Onlarla birlikte çalışır. Digarr müziği bulur, neyin kalacağına sen karar verirsin. Çalma, indirme ve düzenleme zaten kullandığın uygulamalarda kalır.' },
      { q: 'Digarr ile Lidarr arasındaki fark ne?', a: 'Lidarr bir koleksiyona bakar: sanatçıları izler, yayınları bulur, dosyaları düzenli tutar. Digarr bundan önceki adım. Hangi sanatçıların eklenmeye değer olabileceğini bulur, dinleyip karar vermeyi sana bırakır.' },
      { q: "Spotify'ın yerini tutar mı?", a: 'Yalnızca keşif kısmında. Digarr müzik önerir ve çalma listesi hazırlar ama şarkıların tamamını kendisi çalmaz. Her zamanki müzik çalarında dinlersin.' },
      { q: 'Spotify Premium gerekir mi?', a: "Yalnızca Spotify'ı bağlamak istersen. Spotify, kaydettiğin uygulamanın sahibinde Premium olmasını şart koşuyor. Diğer tüm hizmetler onsuz çalışır." },
      { q: 'Dinleme geçmişim yok. Yine de kullanabilir miyim?', a: 'Evet. Sevdiğin birkaç sanatçı yaz, bir liste içe aktar ya da yapay zeka kullanıyorsan ruh halini anlat. Dinleme geçmişi zamanla önerileri iyileştirir.' },
      { q: 'Ben uyurken diskimi doldurur mu?', a: 'Sen istemedikçe hayır. Otomatik onay varsayılan olarak kapalı. Açarsan geçebilecek en düşük puanı sen belirlersin.' },
      { q: 'Sunucumdan neler çıkar?', a: 'Veritabanın sende kalır. Bağlı hizmetlere gereken istekler gider, MusicBrainz ve benzeri hizmetlere sanatçı sorguları gider, önizlemeler de kendi sağlayıcılarından gelir. Buluttaki bir yapay zeka sağlayıcısı zevkinin bir özetini alır. Yerel modelde bu özet evde kalır.' },
      { q: 'Öneriler her zaman doğru mu?', a: 'Hayır. Yapay zeka var olmayan sanatçılar uydurabilir, bir sanatçı da yanlış kayıtla eşleşebilir. Onaylamadan önce ismi kontrol et ve bir şeyler dinle.' },
      { q: 'Ailem veya arkadaşlarım da kullanabilir mi?', a: 'Evet. Herkesin kendi hesabı ve kuyruğu olur. Kimin doğrudan müzik ekleyeceğine, kimin önce istek göndereceğine sen karar verirsin.' },
      { q: "Raspberry Pi'de veya NAS'ta çalışır mı?", a: '64 bit ARM ile Intel ve AMD için imajlar, Synology ve Unraid için rehberler var. Yaklaşık 1 GB boş bellek ayır.' },
      { q: 'Digarr nasıl geliştiriliyor?', a: 'Kodun ve testlerin çoğunu yapay zeka üretiyor, yönü bir insan belirliyor ve değişiklikleri inceliyor. Kaynak kodu herkese açık, kendin bakabilirsin.' },
      { q: 'Alternatifleri var mı?', a: 'Evet, bazıları sana daha uygun olabilir. Belgelerde kendi sunucunda çalıştırabileceğin diğer müzik projeleri ve seçerken nelere bakman gerektiği yazıyor.' },
    ],
    links: [{ label: "Tartışmalar'da sor", href: links.discussions }, { label: 'Bilinen sınırlamalar', href: links.limits }, { label: 'Diğer self-hosted müzik projeleri', href: links.comparison }],
  },

  about: {
    title: 'Digarr hakkında', description: "Digarr'ı kim geliştiriyor, nasıl yapılıyor, bu web sitesi hangi bilgileri kaydediyor ve bir sorun çıktığında nereden yardım alabilirsin.",
    sections: [
      { title: 'Proje', text: ["Digarr, dinleme geçmişinden ya da ruh halinden yola çıkarak sanatçı ve albüm bulur. Her öneriye sen bakarsın, beğendiklerini Lidarr'a, slskd'ye ya da bir çalma listesine gönderirsin. Kendi sunucunda, 15 dilde çalışır.", 'Ücretsiz ve açık kaynak, MIT lisanslı. Kodun ve testlerin çoğunu yapay zeka üretiyor, yönü bir insan belirliyor ve değişiklikleri inceliyor.'], links: [{ label: 'Kaynak kodu', href: links.project }, { label: 'Lisans', href: links.license }, { label: 'Belgeler (İngilizce)', href: links.docs }] },
      { title: 'Yardım ve iletişim', text: ["Sorularını Tartışmalar'da sor, hataları issue olarak bildir. Güvenlik sorunlarını lütfen özel olarak ilet."], links: [{ label: 'Tartışmalar', href: links.discussions }, { label: "Issue'lar", href: links.issues }, { label: 'Güvenlik sorunu bildir', href: links.security }] },
      { title: 'Bu web sitesi', text: ['Bu siteyi Cloudflare barındırıyor ve siteye gelen her isteği, IP adresin dahil, o işliyor. Cloudflare Web Analytics, çerez kullanmadan sayfa görüntülemelerini sayar ve yükleme sürelerini ölçer.', 'Burada hesap, form ya da reklam yok. Yazı tipleri ve resimler bu siteden gelir. Site, Digarr sunucunu göremez.', 'Ana sayfadaki yakın çekimler yapay zekayla üretilmiş illüstrasyonlar, gerçek mikroskop görüntüleri değil. Uygulamanın görüntüleri ise gerçek ekran görüntüsü.', 'Çeviriler makine çevirisi. Tuhaf gelen bir yer olursa bize söyle.'], links: [{ label: 'Cloudflare gizlilik politikası', href: links.cloudflarePrivacy }, { label: 'Sitenin kaynak kodu', href: links.siteSource }, { label: 'Hata bildir', href: links.siteIssues }] },
      { title: 'Kim yapıyor', text: ["Iulian Dita, Digarr'ı ve kendi sunucunda çalıştırabileceğin birkaç uygulamayı daha geliştiriyor."], links: [{ label: 'iuliandita.com', href: links.creator }, { label: 'Diğer projeler', href: links.otherProjects }] },
    ],
  },
};
