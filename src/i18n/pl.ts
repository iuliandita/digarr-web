import { links } from './shared';
import type { Copy } from './en';

export const pl: Copy = {
  meta: {
    title: 'Digarr - odkrywaj muzykę na własnym serwerze: Lidarr, Plex, Jellyfin',
    description: 'Digarr to darmowa aplikacja self-hosted do odkrywania muzyki. Sprawdza, czego słuchasz, znajduje nowych artystów i albumy, a bez ciebie niczego nie dodaje.',
  },
  ui: {
    skip: 'Przejdź do treści', home: 'Strona główna Digarr', mainNav: 'Główna nawigacja', footerNav: 'Stopka', menu: 'Menu', language: 'Język',
    features: 'Funkcje', integrations: 'Integracje', install: 'Instalacja', faq: 'FAQ',
    copy: 'Kopiuj polecenie', copied: 'Skopiowano', selected: 'Zaznaczone, teraz skopiuj',
    source: 'Kod źródłowy', about: 'O projekcie', madeBy: 'Autor: Iulian Dita', otherProjects: 'Inne projekty', artNote: 'Ilustracje, nie prawdziwe zdjęcia spod mikroskopu',
  },
  hero: { lines: ['W środku', 'jest więcej'], text: 'Digarr pomaga odkrywać muzykę i działa na twoim serwerze. Przygląda się temu, czego już słuchasz, i znajduje artystów i albumy, których jeszcze nie znasz.', action: 'Zainstaluj Digarr' },
  steps: [
    { title: 'Najpierw to, czego słuchasz', text: 'Podłącz ListenBrainz, Last.fm, Spotify, Plex, Jellyfin, Emby, Subsonic albo Discogs. Nie masz jeszcze historii? Zacznij od artysty, którego lubisz. Jeśli używasz AI, możesz też szukać według nastroju.' },
    { title: 'Szuka na kilka sposobów', text: 'Digarr sprawdza podobnych artystów, gatunki i nastroje, a potem ocenia to, co znajdzie. Sposób oceniania możesz zmienić. Odrzuceni artyści znikają na jakiś czas, a zablokowani do momentu, aż ich odblokujesz.' },
    { title: 'Niczego nie doda bez ciebie', text: 'Posłuchaj fragmentu, a potem zatwierdź, pomiń, odrzuć albo zablokuj. Jest też automatyczne zatwierdzanie, ale jest wyłączone, dopóki go nie włączysz.' },
    { title: 'Zachowaj albo tylko słuchaj', text: 'Zatwierdzone propozycje trafiają do Lidarr lub slskd, ale żaden z nich nie jest wymagany. Playlisty nie wymagają zatwierdzania. Możesz je wysłać do Spotify, Navidrome, Jellyfin, Emby, Plex lub Music Assistant.' },
  ],
  queue: {
    title: 'Ty masz ostatnie słowo',
    text: [
      'Każde znalezisko czeka w kolejce na twoją decyzję. Na karcie widać wynik dopasowania, gatunki i to, ile albumów studyjnych tego artysty już masz.',
      'Naciśnij przycisk odtwarzania, żeby od razu posłuchać fragmentu. Kolejkę możesz przeglądać jako siatkę, listę albo karta po karcie.',
    ],
    link: 'Zobacz wszystkie funkcje',
    shotAlt: 'Kolejka w Digarr (interfejs po angielsku): siatka proponowanych artystów, przy każdym wynik dopasowania, gatunki, przycisk odtwarzania oraz przyciski odrzucania i zatwierdzania',
  },
  modes: {
    title: 'Wybierz kierunek',
    text: 'Skanowanie odpytuje naraz wszystkie podłączone źródła. Tryb odkrywania idzie jednym tropem. Uruchom go, kiedy masz ochotę, albo ustaw harmonogram.',
    items: [
      { name: 'Radio artysty', text: 'Artyści bliscy temu, którego podasz.' },
      { name: 'Radio tagów', text: 'Połącz tagi gatunków i zdecyduj, ile każdy z nich waży.' },
      { name: 'Radar wydań', text: 'Nowe wydania powiązane z artystami, których obserwujesz.' },
      { name: 'Uzupełnianie biblioteki', text: 'Brakujące albumy studyjne artystów, których już masz.' },
      { name: 'Relacje artystów', text: 'Członkowie zespołów, współpracownicy i projekty poboczne. Działa bez żadnego konta.' },
      { name: 'Podobni użytkownicy', text: 'Czego słuchają na ListenBrainz osoby o podobnym guście.' },
      { name: 'Wytwórnie', text: 'Artyści, których łączy wytwórnia.' },
      { name: 'Listy przebojów', text: 'Co jest teraz popularne na świecie albo w wybranym regionie.' },
    ],
    note: 'Niektóre tryby wymagają podłączonej usługi. Digarr powie ci której.',
  },
  score: {
    title: 'Wiesz, skąd ten wynik',
    text: 'Otwórz propozycję, a zobaczysz, z czego składa się jej wynik. Części jest pięć, a to ich początkowe udziały. Przesuń je, jeśli wolisz bezpieczniejsze propozycje albo dziwniejsze. Jako szóstą możesz dodać popularność.',
    parts: [
      { name: 'Konsensus', text: 'Ile różnych źródeł zaproponowało artystę' },
      { name: 'Podobieństwo', text: 'Jak blisko artyście do tego, czego słuchasz' },
      { name: 'Powiązanie gatunków', text: 'Ile z jego gatunków jest już w twojej bibliotece' },
      { name: 'Pewność AI', text: 'Jak pewne było AI, jeśli go używasz' },
      { name: 'Twoje decyzje', text: 'Jak często zatwierdzasz te gatunki' },
    ],
  },
  works: {
    title: 'Działa z tym, co już masz',
    text: 'Digarr robi jedną rzecz: znajduje muzykę wartą posłuchania, a ty decydujesz, co zostaje. Twój odtwarzacz, serwer multimediów i program do pobierania zostają takie, jakie są.',
    rows: [
      { label: 'Poznaje twój gust przez', names: ['ListenBrainz', 'Last.fm', 'Spotify', 'Plex', 'Jellyfin', 'Emby', 'Subsonic', 'Discogs'] },
      { label: 'Zatwierdzone wysyła do', names: ['Lidarr', 'slskd'] },
      { label: 'Playlisty wysyła do', names: ['Spotify', 'Navidrome', 'Jellyfin', 'Emby', 'Plex', 'Music Assistant'] },
      { label: 'Może korzystać z AI od', names: ['Anthropic', 'OpenAI', 'Gemini', 'Ollama'] },
      { label: 'Powiadamia przez', names: ['Discord', 'Telegram', 'ntfy', 'Apprise'] },
    ],
    note: 'Last.fm wymaga płatnego konta Last.fm Pro. ListenBrainz jest darmowy. Spotify wymaga własnej, darmowej aplikacji deweloperskiej, a jej właściciel musi mieć Premium.',
    link: 'Co potrafi każda usługa',
  },
  install: {
    title: 'Uruchom u siebie',
    before: 'Potrzebujesz Dockera i OpenSSL. To polecenie uruchamia jeden kontener z wbudowaną bazą danych. Dostęp do niego ma tylko komputer, na którym działa.',
    windows: { text: 'W systemie Windows uruchom je w powłoce WSL 2, nie w PowerShell.', link: 'Poradnik: Docker Desktop', href: links.desktop },
    commandLabel: 'Polecenie instalacji',
    after: ['Otwórz 127.0.0.1:3000 i od razu załóż swoje konto. Pierwsze konto dostaje uprawnienia administratora.', 'Zachowaj plik digarr.env i oba wolumeny. W pliku jest klucz do zapisanych danych logowania do usług.'],
    backup: { text: 'Przed każdą aktualizacją zrób kopię zapasową.', link: 'Jak zrobić kopię i aktualizację', href: links.update },
    shotAlt: 'Panel Digarr (interfejs po angielsku) z jednym proponowanym artystą, odtwarzaczem fragmentów oraz przyciskami odrzucania, pomijania i zatwierdzania',
  },
  guides: {
    title: 'Inne środowisko',
    items: [
      { label: 'Docker Compose i PostgreSQL', href: links.docker },
      { label: 'Dostęp z innych urządzeń', href: links.remote },
      { label: 'Docker Desktop na Windows i macOS', href: links.desktop },
      { label: 'Unraid', href: links.unraid },
      { label: 'Synology', href: links.synology },
      { label: 'Kubernetes', href: links.kubernetes },
      { label: 'Home Assistant', href: links.homeAssistant },
    ],
  },
  ai: { title: 'AI, jeśli chcesz', text: 'Użyj Anthropic, OpenAI, Gemini albo lokalnego modelu przez Ollama. Możesz też w ogóle nie włączać AI. Dostawca w chmurze otrzymuje prompty używane do odkrywania. Przy lokalnym modelu zostają w twojej sieci.' },
  privacy: { title: 'Co opuszcza twój serwer', text: 'Baza danych zostaje u ciebie. Podłączone usługi nadal otrzymują zapytania, serwisy z metadanymi też, a fragmenty utworów wczytują się od swoich dostawców. Każda zaproszona osoba ma własną kolejkę.' },
  notFound: { title: 'Nie ma takiej strony', text: 'Pod tym adresem nic nie ma.', action: 'Przejdź na stronę główną' },

  features: {
    title: 'Funkcje', metaTitle: 'Funkcje: odkrywanie muzyki, ocena i playlisty',
    description: 'Jak Digarr znajduje muzykę: tryby odkrywania, wynik dopasowania, fragmenty, nastroje, gatunki, playlisty, brakujące albumy, wspólny serwer, API i powiadomienia.',
    intro: 'Digarr znajduje muzykę, a ty decydujesz, co z nią dalej. Nie służy do pobierania i nie jest pełnym odtwarzaczem. Współpracuje z tymi, których już używasz.',
    sections: [
      {
        id: 'review', title: 'Decyduj szybko',
        text: [
          'Każda propozycja ma wynik dopasowania, gatunki, linki do serwisów streamingowych i liczbę albumów studyjnych, które już masz. Przeglądaj je w siatce, na liście albo jako stos: przesuń w prawo, żeby zatwierdzić, w lewo, żeby odrzucić.',
          'Fragmentów posłuchasz prosto z karty. Pochodzą ze Spotify, Apple Music lub Deezer, zależnie od artysty i twoich ustawień.',
          'Odrzucony artysta nie wraca przez 90 dni albo tak długo, jak ustawisz. Zablokowany nie wraca, dopóki go nie odblokujesz. Możesz podać powód albo to pominąć.',
        ],
        links: [], shotAlt: 'Jedna propozycja na dużej karcie (interfejs po angielsku): wynik dopasowania, linki do serwisów streamingowych oraz przyciski odrzucania i zatwierdzania',
      },
      {
        id: 'modes', title: 'Idź jednym tropem',
        text: [
          'Oprócz zwykłego skanowania są tryby odkrywania: radio artysty i tagów, nowe wydania, powiązania między zespołami, wytwórnie, listy przebojów, osoby o podobnym guście, albumy zapisane w Spotify, ulubione z serwera Subsonic i inne.',
          'Uruchom tryb od razu albo zaplanuj go codziennie, co tydzień, co miesiąc lub własnym wyrażeniem cron. Wstrzymasz go, kiedy chcesz.',
        ],
        links: [{ label: 'Przepisy na odkrywanie', href: links.recipes }], shotAlt: 'Strona trybów odkrywania (interfejs po angielsku) z dwoma zaplanowanymi trybami i kilkoma uruchomionymi niedawno',
      },
      {
        id: 'mood', title: 'Opisz nastrój',
        text: ['Wpisz, czego chcesz posłuchać, na przykład jazz na deszczową noc, a Digarr zapyta twojego dostawcę AI o pasujących artystów. To jedyne wyszukiwanie, które wymaga AI.'],
        links: [], shotAlt: '',
      },
      {
        id: 'genres', title: 'Przejdź się po gatunkach',
        text: [
          'Zobacz, z jakich gatunków składa się twoja biblioteka. Każdy ma własną stronę: artyści, których masz, nowe propozycje, to, co na czasie, i mniej znane nazwy.',
          'Wskaż gatunki, na których najbardziej ci zależy, a trafią na początek kolejki. Możesz też filtrować według dekady, w której artysta zaczynał.',
        ],
        links: [], shotAlt: 'Strona gatunków (interfejs po angielsku) z gatunkami z biblioteki i liczbą artystów przy każdym',
      },
      {
        id: 'playlists', title: 'Playlisty, które się odnawiają',
        text: [
          'Ułóż przegląd tygodnia albo miks na dany nastrój i odświeżaj go według harmonogramu. Wyślij go do Spotify, Navidrome, Jellyfin, Emby, Plex lub Music Assistant albo pobierz jako M3U lub XSPF.',
          'Playlista Odsłuch bierze po jednym utworze od każdego artysty, który czeka na twoją decyzję. Najpierw posłuchaj, zatwierdzisz później.',
          'Serwer multimediów odtworzy tylko to, co ma, więc wysyłane tam playlisty korzystają z muzyki, która już jest w jego bibliotece.',
        ],
        links: [{ label: 'Jak działają playlisty', href: links.notifications }], shotAlt: 'Playlista na dany nastrój (interfejs po angielsku) z listą utworów i przyciskami do generowania oraz pobierania jako M3U lub XSPF',
      },
      {
        id: 'library', title: 'Znajdź luki',
        text: [
          'Podłącz bibliotekę, a Digarr będzie wiedzieć, co masz. Pokaże, których albumów studyjnych danego artysty ci brakuje. Zaznacz te, które chcesz, a Lidarr poszuka ich i niczego więcej.',
          'Stan biblioteki wskazuje też brakujące metadane, brakujące pliki i zduplikowanych artystów.',
        ],
        links: [], shotAlt: 'Strona stanu biblioteki (interfejs po angielsku) ze sprawdzaniem brakujących metadanych, nieobserwowanych artystów, brakujących plików i duplikatów',
      },
      {
        id: 'import', title: 'Przynieś własną listę',
        text: ['Masz plik CSV, M3U lub XSPF, playlistę w Spotify albo polubione utwory w Spotify? Zaimportuj je, a artyści z listy trafią do kolejki jako propozycje.'],
        links: [], shotAlt: '',
      },
      {
        id: 'sharing', title: 'Jeden serwer dla wielu',
        text: [
          'Każdy ma własną kolejkę, połączenia i ustawienia. Pozwól innym dodawać muzykę bezpośrednio, niech wysyłają ci prośby do zatwierdzenia albo przepuszczaj wysokie wyniki automatycznie.',
          'Zaloguj się kontem lokalnym albo przez logowanie jednokrotne (SSO) z OpenID Connect.',
        ],
        links: [{ label: 'Jak działają prośby o zatwierdzenie', href: links.sharing }], shotAlt: '',
      },
      {
        id: 'automation', title: 'Połącz z całą resztą',
        text: [
          'Odbieraj powiadomienia przez webhooki, Discord, ntfy, Telegram lub Apprise. Pokaż na dashboardzie liczbę czekających propozycji albo zatwierdź najlepszą z telefonu przez Home Assistant.',
          'Jest REST API z osobistymi tokenami, które możesz ograniczyć i unieważnić. Przez MCP asystent AI może przejrzeć kolejkę, uruchomić skanowanie albo zatwierdzić propozycję.',
        ],
        links: [{ label: 'Home Assistant i dashboardy', href: links.dashboards }, { label: 'API', href: links.api }, { label: 'MCP', href: links.mcp }], shotAlt: '',
      },
      {
        id: 'yours', title: 'Urządź po swojemu',
        text: ['Digarr mówi w 15 językach i ma jasny oraz ciemny motyw. Wybierz, które karty widać w panelu, jak są duże i w jakiej kolejności. Układ jest przypisany do konta, więc zobaczysz go na każdym urządzeniu.'],
        links: [], shotAlt: '',
      },
    ],
  },

  integrations: {
    title: 'Integracje', metaTitle: 'Integracje: Lidarr, Plex, Jellyfin, Navidrome, Spotify',
    description: 'Co Digarr robi z Lidarr, slskd, Plex, Jellyfin, Emby, Navidrome, Spotify, ListenBrainz, Last.fm, Music Assistant i dostawcami AI, takimi jak Ollama.',
    intro: 'Podłącz tyle usług, ile chcesz, albo zacznij od jednej. Żadna nie jest obowiązkowa.',
    table: {
      caption: 'Co potrafi każda usługa', service: 'Usługa', yes: 'Tak', no: 'Nie', experimental: 'eksperymentalne',
      columns: { listening: 'Zna twój gust', library: 'Zna twoją bibliotekę', approved: 'Dostaje zatwierdzone', playlists: 'Dostaje playlisty', search: 'Szukanie' },
    },
    sections: [
      { title: 'Lidarr', text: ['Lidarr zarządza kolekcją muzyki. Digarr pomaga zdecydować, co powinno się w niej znaleźć. Zatwierdź artystę, a Digarr doda go do Lidarr z twoim profilem jakości i folderem. Zatwierdź album, a Lidarr poszuka tylko tego albumu.', 'Digarr działa też bez Lidarr.'], links: [{ label: 'Skonfiguruj Lidarr', href: links.lidarr }] },
      { title: 'slskd', text: ['Wysyłaj zatwierdzonych artystów i albumy do slskd, serwerowego klienta Soulseek. Razem z Lidarr Digarr może sprawdzić ukończone pobrania i zaimportować je do biblioteki.'], links: [{ label: 'Skonfiguruj slskd', href: links.slskd }] },
      { title: 'Plex, Jellyfin i Emby', text: ['Serwer multimediów mówi Digarr, czego słuchasz i co masz, i może odbierać playlisty. W Plex wskazujesz, który słuchacz to ty, więc inni domownicy nie wpływają na twój gust.'], links: [{ label: 'Skonfiguruj Plex', href: links.plex }] },
      { title: 'Navidrome i Subsonic', text: ['Digarr odczytuje twoją bibliotekę, ulubione i to, czego słuchasz, a playlisty odsyła z powrotem. Artystów dopasowuje najpierw po tagach MusicBrainz, a gdy ich brakuje, po dokładnie zgodnych albumach.'], links: [{ label: 'Jak działa dopasowywanie', href: links.subsonic }] },
      { title: 'Music Assistant', text: ['Potraktuj bibliotekę Music Assistant jako punkt wyjścia i wysyłaj do niej playlisty.'], links: [{ label: 'Skonfiguruj Music Assistant', href: links.musicAssistant }] },
      { title: 'ListenBrainz i Last.fm', text: ['Dają Digarr najdokładniejszy obraz twojego gustu i wiedzą, którzy artyści brzmią podobnie. Jeśli chcesz, zatwierdzone utwory trafią tam także do ulubionych. Ta opcja jest wyłączona, dopóki jej nie włączysz.', 'Last.fm przyjmuje tylko klucze API z płatnych kont Last.fm Pro. ListenBrainz jest darmowy.'], links: [{ label: 'Co jest odsyłane', href: links.scrobblers }] },
      { title: 'Spotify', text: ['Korzystaj z historii słuchania, zapisanych albumów, obserwowanych artystów i playlist, a nowe playlisty wysyłaj z powrotem. Spotify wymaga zarejestrowania własnej, darmowej aplikacji. Jej właściciel musi mieć Premium, a korzystać z niej może do pięciu osób.', 'Działa pod adresem 127.0.0.1 na komputerze, na którym działa Digarr. Na innych urządzeniach Spotify wymaga adresu HTTPS.'], links: [{ label: 'Skonfiguruj Spotify', href: links.spotify }] },
      { title: 'Deezer i Discogs', text: ['Odkrywaj na podstawie Deezer Flow, ulubionych, obserwowanych artystów i playlist, korzystając z własnej aplikacji Deezer. Discogs dokłada twoją kolekcję, wantlistę i innych artystów z tych samych wytwórni.'], links: [{ label: 'Skonfiguruj Deezer', href: links.deezer }] },
      { title: 'Dostawcy AI', text: ['Anthropic, OpenAI, Gemini, Ollama albo dowolna usługa z interfejsem zgodnym z OpenAI. AI proponuje artystów, wyjaśnia, dlaczego pasują, i rozumie nastroje. Cała reszta działa bez niego.'], links: [{ label: 'Użyj lokalnego modelu', href: links.localAi }] },
      { title: 'Wciąż w fazie prób', text: ['TIDAL, Bandcamp i AudioMuse-AI są ukryte, dopóki administrator nie włączy integracji eksperymentalnych. AudioMuse-AI porównuje brzmienie twojej muzyki. Logowania do TIDAL nikt jeszcze nie sprawdził na prawdziwym koncie, więc daj znać, jak działa.'], links: [{ label: 'Skonfiguruj AudioMuse-AI', href: links.audiomuse }, { label: 'Dyskusje', href: links.discussions }] },
    ],
  },

  setup: {
    title: 'Zainstaluj Digarr', metaTitle: 'Instalacja: Docker, Unraid, Synology, Kubernetes',
    description: 'Zainstaluj Digarr jednym poleceniem Dockera albo przez Docker Compose, Unraid, Synology, Kubernetes lub Home Assistant. Pierwsze kroki, aktualizacje i kopie.',
    intro: 'Jedno polecenie, jeden kontener. Obrazy działają na 64-bitowych maszynach Intel, AMD i ARM.',
    quick: 'Najszybciej',
    methodsTitle: 'Inne sposoby',
    methods: [
      { title: 'Docker Compose', text: 'Zalecany sposób, jeśli serwer ma zostać na dłużej. Wybierz bazę wbudowaną w jednym kontenerze albo PostgreSQL w drugim.', link: 'Poradnik: Docker', href: links.docker },
      { title: 'Docker Desktop', text: 'Na próbę, na komputerze z Windows lub macOS.', link: 'Poradnik: Docker Desktop', href: links.desktop },
      { title: 'Unraid', text: 'Otwórz Community Applications i wyszukaj Digarr.', link: 'Poradnik: Unraid', href: links.unraid },
      { title: 'Synology', text: 'Dla DSM 7.1 i nowszych, w Container Manager albo przez SSH.', link: 'Poradnik: Synology', href: links.synology },
      { title: 'Kubernetes', text: 'Chart Helm z wbudowaną bazą, własnym PostgreSQL albo takim, który już u ciebie działa.', link: 'Chart Helm', href: links.kubernetes },
      { title: 'Home Assistant', text: 'Aplikacja dla Home Assistant OS z bazą danych w komplecie. Jest nowa i wciąż eksperymentalna.', link: 'Poradnik: Home Assistant', href: links.homeAssistant },
    ],
    firstTitle: 'Twoje pierwsze propozycje',
    first: [
      { title: 'Załóż konto', text: 'Pierwsze konto dostaje uprawnienia administratora. Potem rejestracja jest zamknięta.' },
      { title: 'Wybierz punkt wyjścia', text: 'Konfigurator zapyta, czy używasz Lidarr, Emby, czy żadnego z nich. Krok z AI możesz pominąć.' },
      { title: 'Podłącz to, czym słuchasz', text: 'Otwórz Ustawienia, potem Połączenia i dodaj co najmniej jedną usługę. ListenBrainz jest darmowy i szybko daje dobre wyniki. Last.fm też, ale wymaga płatnego konta Pro.' },
      { title: 'Uruchom skanowanie', text: 'Kliknij przycisk Uruchom skanowanie. Gdy pojawią się pierwsze propozycje, posłuchaj kilku i zdecyduj.' },
    ],
    notes: [
      { title: 'Z telefonu', text: 'Po poleceniu powyżej Digarr jest dostępny tylko na jednym komputerze. Żeby otwierać go na innych urządzeniach, postaw go za reverse proxy z HTTPS i podaj mu jego publiczny adres.', link: 'Dostęp z innych urządzeń', href: links.remote },
      { title: 'Aktualizacje', text: 'Tag latest to najnowsze wydanie. Tag stable czeka, aż wydanie przetrwa tydzień bez poprawki. W obu przypadkach najpierw zrób kopię zapasową.', link: 'Jak zrobić kopię i aktualizację', href: links.update },
    ],
  },

  faq: {
    title: 'Pytania', metaTitle: 'FAQ: Lidarr, AI, Spotify, prywatność i koszty',
    description: 'Czy Digarr pobiera muzykę? Czy potrzebujesz Lidarr, AI albo Spotify Premium? Co opuszcza twój serwer? Krótkie odpowiedzi o odkrywaniu muzyki self-hosted.',
    homeTitle: 'Dobre pytania', more: 'Więcej pytań i odpowiedzi',
    items: [
      { q: 'Czy Digarr pobiera muzykę?', a: 'Nie. Znajduje i porządkuje propozycje. Jeśli którąś zatwierdzisz, Digarr może przekazać ją do Lidarr lub slskd. Co stanie się dalej, zależy od twojej konfiguracji.' },
      { q: 'Czy potrzebuję Lidarr?', a: 'Nie. Bez niego nadal możesz odkrywać artystów, słuchać fragmentów, zapamiętywać znaleziska i wysyłać playlisty na serwer multimediów lub do Spotify.' },
      { q: 'Czy potrzebuję AI?', a: 'Nie. Digarr poradzi sobie z samym ListenBrainz, Last.fm i twoją biblioteką. AI dodaje więcej propozycji, wyjaśnienia i wyszukiwanie według nastroju.' },
      { q: 'Ile to kosztuje?', a: 'Digarr jest darmowy i open source, na licencji MIT. Nie ma wersji płatnej. Jeśli wybierzesz dostawcę AI w chmurze, płacisz mu za to, co zużyjesz.' },
      { q: 'Czy Digarr zastąpi mój odtwarzacz albo Lidarr?', a: 'Nie. Działa obok nich. Digarr znajduje muzykę, a ty decydujesz, co zostaje. Odtwarzaniem, pobieraniem i porządkowaniem dalej zajmują się aplikacje, których już używasz.' },
      { q: 'Czym Digarr różni się od Lidarr?', a: 'Lidarr dba o kolekcję: śledzi artystów, znajduje wydania i pilnuje porządku w plikach. Digarr działa krok wcześniej. Ustala, których artystów może warto dodać, a ty słuchasz i decydujesz.' },
      { q: 'Czy zastąpi mi Spotify?', a: 'Tylko w odkrywaniu muzyki. Digarr podsuwa propozycje i układa playlisty, ale sam nie odtwarza całych utworów. Słuchasz w swoim zwykłym odtwarzaczu.' },
      { q: 'Czy potrzebuję Spotify Premium?', a: 'Tylko jeśli chcesz podłączyć Spotify. Spotify wymaga, żeby właściciel zarejestrowanej aplikacji miał Premium. Wszystkie inne usługi działają bez niego.' },
      { q: 'Nie mam historii słuchania. Czy to przeszkadza?', a: 'Nie. Podaj kilku artystów, których lubisz, zaimportuj listę albo opisz nastrój, jeśli używasz AI. Z historią słuchania propozycje z czasem będą lepsze.' },
      { q: 'Czy zapełni mi dysk, kiedy śpię?', a: 'Nie, chyba że o to poprosisz. Automatyczne zatwierdzanie jest domyślnie wyłączone. Jeśli je włączysz, ustalasz najniższy wynik, który przechodzi.' },
      { q: 'Co opuszcza mój serwer?', a: 'Baza danych zostaje u ciebie. Podłączone usługi dostają zapytania, których potrzebują, MusicBrainz i podobne serwisy dostają zapytania o artystów, a fragmenty utworów pochodzą od swoich dostawców. Dostawca AI w chmurze otrzymuje podsumowanie twojego gustu. Przy lokalnym modelu zostaje ono w domu.' },
      { q: 'Czy propozycje są zawsze trafne?', a: 'Nie. AI potrafi wymienić artystów, którzy nie istnieją, a artysta może zostać dopasowany do niewłaściwego wpisu. Zanim zatwierdzisz, sprawdź nazwę i czegoś posłuchaj.' },
      { q: 'Czy rodzina i znajomi też mogą korzystać?', a: 'Tak. Każdy ma własne konto i kolejkę. Ty decydujesz, kto dodaje muzykę bezpośrednio, a kto najpierw wysyła prośbę.' },
      { q: 'Czy działa na Raspberry Pi albo na NAS?', a: 'Są obrazy dla 64-bitowych ARM oraz dla Intel i AMD, a także poradniki dla Synology i Unraid. Przygotuj około 1 GB wolnej pamięci RAM.' },
      { q: 'Jak powstaje Digarr?', a: 'Większość kodu i testów generuje AI, a człowiek wyznacza kierunek i sprawdza zmiany. Kod źródłowy jest publiczny, więc możesz sprawdzić go samodzielnie.' },
      { q: 'Czy są alternatywy?', a: 'Tak, i niektóre mogą pasować ci bardziej. W dokumentacji jest lista innych projektów muzycznych self-hosted i wskazówki, na co patrzeć przy wyborze.' },
    ],
    links: [{ label: 'Zapytaj w Dyskusjach', href: links.discussions }, { label: 'Znane ograniczenia', href: links.limits }, { label: 'Inne projekty muzyczne self-hosted', href: links.comparison }],
  },

  about: {
    title: 'O Digarr', description: 'Kto tworzy Digarr, jak powstaje ten projekt, jakie dane zapisuje ta strona i gdzie szukać pomocy, gdy coś nie działa albo masz pytanie.',
    sections: [
      { title: 'Projekt', text: ['Digarr znajduje artystów i albumy na podstawie historii słuchania albo nastroju. Przeglądasz każdą propozycję, a to, co ci się podoba, wysyłasz do Lidarr, slskd albo na playlistę. Działa na twoim serwerze, w 15 językach.', 'Jest darmowy i open source, na licencji MIT. Większość kodu i testów generuje AI, a człowiek wyznacza kierunek i sprawdza zmiany.'], links: [{ label: 'Kod źródłowy', href: links.project }, { label: 'Licencja', href: links.license }, { label: 'Dokumentacja (po angielsku)', href: links.docs }] },
      { title: 'Pomoc i kontakt', text: ['Pytania zadawaj w Dyskusjach, a błędy zgłaszaj jako issues. Problemy z bezpieczeństwem zgłaszaj prywatnie.'], links: [{ label: 'Dyskusje', href: links.discussions }, { label: 'Issues', href: links.issues }, { label: 'Zgłoś problem z bezpieczeństwem', href: links.security }] },
      { title: 'Ta strona', text: ['Stronę hostuje Cloudflare i obsługuje każde zapytanie do niej, łącznie z twoim adresem IP. Cloudflare Web Analytics liczy odsłony i mierzy czas ładowania bez plików cookie.', 'Nie ma tu kont, formularzy ani reklam. Czcionki i obrazy pochodzą z tej strony. Strona nie widzi twojego serwera Digarr.', 'Zbliżenia na stronie głównej to ilustracje wygenerowane przez AI, a nie prawdziwe zdjęcia spod mikroskopu. Obrazy aplikacji to prawdziwe zrzuty ekranu.', 'Tłumaczenia są maszynowe. Jeśli coś brzmi dziwnie, daj nam znać.'], links: [{ label: 'Polityka prywatności Cloudflare', href: links.cloudflarePrivacy }, { label: 'Kod źródłowy strony', href: links.siteSource }, { label: 'Zgłoś błąd', href: links.siteIssues }] },
      { title: 'Kto to robi', text: ['Iulian Dita tworzy Digarr i kilka innych aplikacji self-hosted.'], links: [{ label: 'iuliandita.com', href: links.creator }, { label: 'Inne projekty', href: links.otherProjects }] },
    ],
  },
};
