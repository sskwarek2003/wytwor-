export const TYTUL = 'Czy osobowość zdradza, jak patrzymy na SI?';
export const PODTYTUL = 'Wizualizacja wyników badania z udziałem 88 osób';

export const NARRACJA = [
  'Każdy punkt to jedna z 88 osób, które wypełniły ankietę, a kolor pokazuje, jak przychylnie patrzy ona na sztuczną inteligencję.',
  'Jak myślisz, która cecha osobowości mówi najwięcej o tym, czy ktoś lubi SI? Wybierz ją i narysuj, jak według ciebie wygląda ten związek.',
  'Tak wyglądają prawdziwe wyniki: kolory mieszają się w całym zakresie cechy, więc znając tę cechę, trudno zgadnąć czyjąś postawę.',
  'Pozostałe cechy wyglądają podobnie: żadna z osobna nie pozwala przewidzieć, czyja postawa będzie przychylna.',
  'Teraz kolory się rozdzielają: im częściej ktoś korzysta z SI, tym więcej osób przychylnych.',
  'Te dane pokazują związek, ale nie mówią, co jest przyczyną, a co skutkiem, i opisują 88 konkretnych osób, a nie wszystkich.',
];

export const NARRACJA_ZWROT_PRZED =
  'A gdyby podzielić tych samych 88 osób nie według osobowości, tylko według tego, jak często korzystają z SI?';

export const KAFELKI = [
  {
    tytul: 'Kierunek związku',
    tresc: 'Osoby, które częściej korzystają z SI, oceniają ją przychylniej. Nie wiadomo jednak, co jest przyczyną: korzystanie może poprawiać nastawienie, ale równie dobrze osoby przychylne SI mogą po prostu częściej po nią sięgać.',
  },
  {
    tytul: 'Kim są badani',
    tresc: 'To nie była próba losowa, tylko osoby, które same zgłosiły się do udziału w badaniu. Większość to młodzi dorośli: 4 na 5 osób miały 22–40 lat, dwie trzecie miały wyższe wykształcenie, a co trzecia korzystała z SI codziennie.',
  },
  {
    tytul: 'Czego nie wolno uogólniać',
    tresc: 'Wyniki dotyczą tych 88 osób, a nie wszystkich Polaków. Przy takiej liczbie badanych dało się wychwycić tylko wyraźne związki, takie jak ten z doświadczeniem. Słabsze powiązania osobowości z postawą mogą więc istnieć, nawet jeśli tutaj ich nie widać.',
  },
];
export const PODSUMOWANIE_TEKSTY = {
  opis: 'Podsumowanie: żadna cecha osobowości nie rozdziela osób przychylnych i nieprzychylnych SI, częstotliwość korzystania – tak',
  osCechy: 'niżej ← → wyżej',
  osA1: 'nigdy ← → codziennie',
  podpis: 'Każda kropka to jedna osoba, ułożona od niskiego do wysokiego wyniku. Przy cechach osobowości kolory się mieszają, przy częstotliwości korzystania niebieskie kropki zbierają się po prawej.',
};
export const LINK_DO_PRACY = { tekst: 'Przeczytaj pracę', adres: '' };

export const PYTANIE_TYTULOWE = 'Czy osobowość zdradza, jak patrzymy na SI?';

export const PODPIS_SIECI_OUTRO = 'Im grubsza nić, tym silniejszy związek z postawą wobec SI.';
export const DOPISEK_SIECI_OUTRO = 'Grubość nici ∝ r² (dla doświadczenia ρ²), z dolnym progiem 1,5 px dla wszystkich nici; cechy: r Pearsona, doświadczenie: ρ Spearmana. To metafora, nie wytrenowany model.';

export const PANEL = {
  plansza5_ograniczenia: [],
  podsumowania: [
    'W ankiecie wzięło udział 88 osób – każdy punkt na wykresie to jedna z nich, a kolor pokazuje jej postawę wobec SI.',
    'Tu najpierw zgadniesz: wybierz cechę osobowości i ustaw, ilu na 10 osób w każdej grupie jest przychylnych SI.',
    'Dla wybranej cechy związek z postawą wobec SI jest słaby – kolory mieszają się w każdej z trzech grup.',
    'Żadna z pięciu cech osobowości nie pozwala przewidzieć, czy ktoś będzie patrzył na SI przychylnie.',
    'Postawę wobec SI wyraźnie różnicuje doświadczenie: kto częściej korzysta z narzędzi SI, patrzy na nie przychylniej.',
    'Te wyniki pokazują związek, nie przyczynę – i opisują 88 konkretnych osób, a nie wszystkich ludzi.',
    '',
  ],
  powodWykluczenia:
    'Wykluczono 2 odpowiedzi (z 90): jedna osoba zostawiła puste 19 z 20 pozycji kwestionariusza osobowości, druga odpowiadała 1–2 we wszystkich 20 pozycjach, niezależnie od ich treści. Regułę ustalono przed analizą wyników.',
  rekrutacja: 'Rekrutacja przez grupy studenckie i grupy na Facebooku – dobór wygodny (nieprobabilistyczny); osoby zgłaszały się same.',
  nazwaKwestionariuszaOsobowosci: 'IPIP-BFM-20 (Wielka Piątka): 20 stwierdzeń, po 4 na cechę, skala 1–5.',
  nazwaKwestionariuszaPostawy: 'ATTARI-12-PL: 12 stwierdzeń o SI, skala 1–5, wynik to średnia odpowiedzi.',
  plansza4Podpis: 'Badanie wykrywa związki od r ≈ {prog} (N = 88, α = 0,05, moc 0,80, test dwustronny).',
  plansza4Zdanie:
    'Żaden związek nie jest istotny po korekcie Holma; ekstrawersja i stabilność emocjonalna leżą blisko progu wykrywalności.',
  plansza5Nota:
    'Pytania A1 i A3 mają 5-stopniową skalę odpowiedzi – to dane porządkowe (da się je tylko uszeregować od „nigdy” do „codziennie”), dlatego liczymy współczynnik rangowy ρ Spearmana, a nie r Pearsona.',
};

export const TERMINY = {
  r: 'r – współczynnik korelacji Pearsona: siła liniowego związku między dwiema zmiennymi, od −1 przez 0 (brak związku) do 1.',
  rho: 'ρ (rho) – współczynnik korelacji rangowej Spearmana: związek między kolejnością wartości; działa też dla skal porządkowych.',
  ci: '95% CI – 95% przedział ufności: zakres, w którym z 95% prawdopodobieństwem leży prawdziwa wartość współczynnika w populacji.',
  p: 'p – prawdopodobieństwo, że tak silny związek wyszedłby przypadkiem, gdyby w populacji nie istniał; im mniejsze, tym pewniejszy wynik.',
  holm: 'Korekta Holma – przy kilku testach zaostrza progi istotności, żeby łącznie było mniej fałszywych alarmów.',
  alfa: 'α (alfa Cronbacha) – rzetelność skali: czy odpowiedzi na jej pozycje są ze sobą spójne; skala 0–1, im bliżej 1, tym lepiej.',
};

export const ZRODLA = [
  {
    apa: 'Topolewska, E., Skimina, E., Strus, W., Cieciuch, J., & Rowiński, T. (2014). Krótki kwestionariusz do pomiaru Wielkiej Piątki IPIP-BFM-20. *Roczniki Psychologiczne, 17*(2), 367–384.',
    url: 'https://bibliotekanauki.pl/articles/2128258',
  },
  {
    apa: 'Stein, J.-P., Messingschlager, T., Gnambs, T., Hutmacher, F., & Appel, M. (2024). Attitudes towards AI: Measurement and associations with personality. *Scientific Reports, 14*, Article 2909.',
    url: 'https://doi.org/10.1038/s41598-024-53335-2',
  },
  {
    apa: 'Juranek, J. F., & Pochwatko, G. (2026). Measurement of general attitude toward AI and its relationship with AI anxiety, attitude toward robots and belief in human nature uniqueness: Polish adaptation of the ATTARI-12 questionnaire. *Polish Psychological Bulletin, 57*, 88–99.',
    url: 'https://doi.org/10.24425/ppb.2026.153995',
  },
  {
    apa: 'Holm, S. (1979). A simple sequentially rejective multiple test procedure. *Scandinavian Journal of Statistics, 6*(2), 65–70.',
    url: '',
  },
];

export const POZYCJE_IPIP = {
  intelekt: [
    { tresc: 'Mam bogate słownictwo.', odwrocona: false },
    { tresc: 'Mam głowę pełną pomysłów.', odwrocona: false },
    { tresc: 'Mam trudności ze zrozumieniem abstrakcyjnych pojęć.', odwrocona: true },
  ],
  sumiennosc: [
    { tresc: 'Bez zwłoki wypełniam codzienne obowiązki.', odwrocona: false },
    { tresc: 'Postępuję zgodnie z harmonogramem.', odwrocona: false },
    { tresc: 'Zostawiam moje rzeczy, gdzie popadnie.', odwrocona: true },
  ],
  ekstrawersja: [
    { tresc: 'Jestem duszą towarzystwa.', odwrocona: false },
    { tresc: 'Rozmawiam z wieloma różnymi ludźmi na przyjęciach.', odwrocona: false },
    { tresc: 'Trzymam się z boku.', odwrocona: true },
  ],
  ugodowosc: [
    { tresc: 'Jestem wyrozumiały/a dla uczuć innych ludzi.', odwrocona: false },
    { tresc: 'Znajduję czas dla innych.', odwrocona: false },
    { tresc: 'Niezbyt obchodzą mnie inni ludzie.', odwrocona: true },
  ],
  stabilnosc: [
    { tresc: 'Zwykle jestem zrelaksowany/a.', odwrocona: false },
    { tresc: 'Rzadko czuję się przygnębiony/a.', odwrocona: false },
    { tresc: 'Często martwię się czymś.', odwrocona: true },
  ],
};

export const KATEGORIE = ['nieprzychylni', 'neutralni', 'przychylni'];

export const ETYKIETY = {
  osY: 'Postawa wobec SI',
  osYDol: 'mniej przychylna',
  osYGora: 'bardziej przychylna',
  osXLewo: 'niski',
  osXPrawo: 'wysoki',
  legendaTytul: 'Postawa wobec SI',
  wybierzCecheEtykieta: 'Wybierz cechę:',
  wybierzCeche: 'Wybierz cechę powyżej',
  instrukcjaZgadywania: 'Ustaw w każdej grupie, ile na 10 osób jest przychylnych SI: kliknij kropkę.',
  zgadnijPuste: '? z 10',
  zgadnijWartosc: '{n} z 10 przychylnych',
  zgadnijBrak: 'nie ustawiono',
  grupy: ['niższe wyniki', 'średnie wyniki', 'wyższe wyniki'],
  wTejGrupie: '(w tej grupie)',
  nZm: '{n} z {m} przychylnych',
  nZmKrotko: '{n} z {m}',
  procentPrzychylnych: '{p}% przychylnych',
  podpisMalych: 'Każda kropka to jedna osoba. W każdym stosie od dołu: nieprzychylni, neutralni, przychylni.',
  przychylnych: 'przychylnych',
  rzeczywistosc: 'rzeczywistość',
  twojeEtykieta: 'twoje',
  trafione: 'trafione',
  zaMal: 'za mało',
  zaDuzo: 'za dużo',
  werdyktJedna: 'o 1 osobę {kierunek}',
  werdyktKilka: 'o {n} osoby {kierunek}',
  werdyktWiele: 'o 5+ osób {kierunek}',
  bramkaTekst: 'Najpierw sprawdź swoją intuicję',
  zgadnijNajpierw: 'Zgadnij najpierw ↑',
  pokazWyniki: 'Pokaż wyniki',
  sprawdzPrzycisk: 'Sprawdź ↓',
  zgadnietoCeche: 'jest twoje przypuszczenie',
  porownaj: 'Porównaj według:',
  okNz10: 'ok. {n} z 10 przychylnych',
  przelacznikA1: 'częstotliwość korzystania',
  przelacznikA3: 'subiektywna wiedza',
  przelacznikA2: 'kontekst korzystania',
  pytanieA1: 'Jak często korzystasz z narzędzi opartych na SI (np. czatów)',
  pytanieA3: 'Jak oceniasz swoją wiedzę o tym, jak działają systemy SI',
  pytanieA2: 'Gdzie częściej korzystasz z narzędzi SI?',
  dymekPostawa: 'Postawa wobec SI',
  dymekA1: 'Jak często korzysta z narzędzi SI (np. czatów)',
  dymekA3: 'Wiedza o SI',
};
export const PYTANIE_O_CECHE = {
  intelekt: 'czy osoby z wyższym intelektem bardziej lubią SI?',
  sumiennosc: 'czy osoby z wyższą sumiennością bardziej lubią SI?',
  ekstrawersja: 'czy osoby z wyższą ekstrawersją bardziej lubią SI?',
  ugodowosc: 'czy osoby z wyższą ugodowością bardziej lubią SI?',
  stabilnosc: 'czy osoby z wyższą stabilnością emocjonalną bardziej lubią SI?',
};

export const POJECIA = {
  wspolne: {
    samoopis: 'To samoopis ankietowy, nie diagnoza jednostki.',
    zamknij: 'Zamknij objaśnienie',
  },
  piatka: {
    tytul: 'Wielka Piątka (IPIP-BFM-20)',
    otworz: 'Co to jest Wielka Piątka? Objaśnienie cech osobowości',
    cechy: {
      intelekt: 'Ciekawość i chęć poznawania nowych idei.',
      sumiennosc: 'Porządek, planowanie i doprowadzanie zadań do końca.',
      ekstrawersja: 'Towarzyskość i energia w kontaktach z ludźmi.',
      ugodowosc: 'Życzliwość i skłonność do współpracy z innymi.',
      stabilnosc: 'Spokój i odporność na stres.',
    },
    stabilnoscAdnotacja: 'wysoki wynik = niska neurotyczność',
    mikro: '20 pytań, po 4 na cechę, skala 1–5',
  },
  attari: {
    tytul: 'Jak mierzono postawę wobec SI',
    otworz: 'Jak mierzono postawę wobec SI? Objaśnienie',
    opis: '12 stwierdzeń o myślach, uczuciach i zachowaniach wobec SI; wynik to średnia odpowiedzi.',
    srednia: 'średnia 1–5',
    pozycje: '12 pozycji',
    zrodlo: 'Stein i in., 2024; adaptacja Juranek i Pochwatko, 2026',
  },
};

export const OPISY_WYKRESU = [
  'Wykres: 88 punktów, każdy to jedna osoba; kolor punktu to jej postawa wobec SI: nieprzychylna, neutralna albo przychylna.',
  'Wykres przygaszony; obok trzy suwaki: ile na 10 osób w każdej grupie jest przychylnych SI.',
  'Trzy kolumny: osoby z niższymi, średnimi i wyższymi wynikami cechy {cecha} w tej grupie. Odsetek osób przychylnych SI w kolumnach: {procenty}.',
  'Pięć wierszy, po jednym na cechę; w każdym trzy stosy kropek: niższe, średnie i wyższe wyniki w tej grupie. Osoby przychylne SI: {procenty}.',
  'Stosy kropek dla pytania: {pytanie}, {N}. Osoby przychylne SI w stosach: {procenty}.',
  'Przyciemniony wykres z poprzedniej planszy.',
  'Sieć połączeń: 5 cech osobowości i doświadczenie z SI prowadzą do postawy wobec SI. Grubość nici zależy od kwadratu współczynnika związku.',
];
export const PODPOWIEDZ_KLAWIATURY = 'Strzałki przechodzą między punktami i odczytują wyniki osoby; Esc kończy.';
