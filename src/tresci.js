export const TYTUL = 'Czy osobowość zdradza, jak patrzymy na SI?';
export const PODTYTUL = 'Wizualizacja wyników badania z udziałem 88 osób';

export const NARRACJA = [
  'Każdy punkt to jedna z 88 osób, które wypełniły ankietę, a kolor pokazuje, jak przychylnie patrzy ona na sztuczną inteligencję.',
  'Jak myślisz, która cecha osobowości mówi najwięcej o tym, czy ktoś lubi SI? Wybierz ją i narysuj, jak według ciebie wygląda ten związek.',
  'Tak wyglądają prawdziwe wyniki: kolory mieszają się w całym zakresie cechy, a punkty leżą daleko od linii trendu, więc znając tę cechę, trudno zgadnąć czyjąś postawę.',
  'Pozostałe cechy wyglądają podobnie: żadna z osobna nie pozwala przewidzieć, czyja postawa będzie przychylna.',
  'Inaczej jest z doświadczeniem, bo osoby, które częściej korzystają z narzędzi SI, oceniają ją wyraźnie przychylniej.',
  'Te dane pokazują związek, ale nie mówią, co jest przyczyną, a co skutkiem, i opisują 88 konkretnych osób, a nie wszystkich.',
];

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
    tresc: 'Wyniki dotyczą tych 88 osób, a nie wszystkich Polaków. Przy takiej liczbie badanych dało się wychwycić tylko wyraźniejsze związki (od r ≈ .3). Słabsze powiązania osobowości z postawą mogą więc istnieć, nawet jeśli tutaj ich nie widać.',
  },
];
export const PODSUMOWANIE_TEKSTY = {
  opis: 'Podsumowanie: żadna cecha osobowości nie rozdziela osób przychylnych i nieprzychylnych SI, częstotliwość korzystania – tak',
  osCechy: 'niżej ← → wyżej',
  osA1: 'nigdy ← → codziennie',
};
export const LINK_DO_PRACY = { tekst: 'Przeczytaj pracę', adres: '' };

export const PANEL = {
  plansza0_zrodlo: '',
  plansza1: '',
  plansza5_ograniczenia: [],
};

export const ETYKIETY = {
  osY: 'Postawa wobec SI',
  legendaTytul: 'Postawa wobec SI (ATTARI-12-PL)',
  legendaLewy: 'mniej przychylna',
  legendaPrawy: 'bardziej przychylna',
  wybierzCeche: 'Wybierz cechę powyżej',
  narysuj: 'Narysuj ślad w poprzek wykresu',
  zaKrotki: 'Ślad jest za krótki – poprowadź go w poprzek wykresu',
  twojaLinia: 'twoja linia',
  wrocNarysuj: 'Wróć i narysuj swoje przewidywanie',
  trend: 'trend w danych',
  kwartyle: 'kwartyle',
  przelacznikA1: 'częstotliwość korzystania',
  przelacznikA3: 'subiektywna wiedza',
  przelacznikA2: 'kontekst korzystania',
  pytanieA1: 'Jak często korzystasz z narzędzi opartych na SI (np. czatów)',
  pytanieA3: 'Jak oceniasz swoją wiedzę o tym, jak działają systemy SI',
  pytanieA2: 'Gdzie częściej korzystasz z narzędzi SI?',
  suwakPrawy: 'doświadczenie z SI',
  dymekPostawa: 'Postawa wobec SI',
  dymekA1: 'Jak często korzysta z narzędzi SI (np. czatów)',
  dymekA3: 'Wiedza o SI',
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
    tytul: 'ATTARI-12-PL',
    otworz: 'Co to jest ATTARI-12-PL? Objaśnienie miary postawy wobec SI',
    opis: '12 stwierdzeń o myślach, uczuciach i zachowaniach wobec SI; wynik to średnia odpowiedzi.',
    srednia: 'średnia 1–5',
    pozycje: '12 pozycji',
    zrodlo: 'Stein i in., 2024; adaptacja Juranek i Pochwatko, 2026',
  },
};

export const OPISY_WYKRESU = [
  'Wykres: 88 punktów, każdy to jedna osoba; kolor punktu to jej postawa wobec SI na skali od 1 do 5.',
  'Wykres przygaszony; obok obszar rysowania własnej linii.',
  'Wykres rozrzutu: {cecha} na osi poziomej, postawa wobec SI na osi pionowej, {N} osób. Korelacja r = {r}, 95% CI {ci}.',
  'Wykres rozrzutu: {cecha} na osi poziomej, postawa wobec SI na osi pionowej, {N} osób. Korelacja r = {r}, 95% CI {ci}.',
  'Wykres w kolumnach: {pytanie} – pięć kolumn odpowiedzi, postawa wobec SI na osi pionowej, {N} osób. Korelacja ρ = {rho}, 95% CI {ci}.',
  'Przyciemniony wykres z poprzedniej planszy.',
];
export const OPIS_WYKRESU_A2 =
  'Wykres w kolumnach: {pytanie} – trzy kolumny odpowiedzi, postawa wobec SI na osi pionowej, {N} osób.';
export const PODPOWIEDZ_KLAWIATURY = 'Strzałki przechodzą między punktami i odczytują wyniki osoby; Esc kończy.';
