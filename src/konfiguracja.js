export const A3_WLACZONE = true;
export const A2_WLACZONE = true;
export const KOLKO_PO_PLANSZY = false;
export const WSKAZNIK_GLEBOKOSCI = true;

export const CECHA_DOMYSLNA = 'intelekt';

export const KATEGORIE_POSTAWY = {
  progi: [2.5, 3.5],
};
export const PALETY = {
  rozbiezna: {
    nazwa: 'rozbieżna',
    kolory: ['#FFA54F', '#929FA4', '#A3DAFF'],
  },
  jednokolorowa: {
    nazwa: 'jednokolorowa',
    kolory: ['#8FA9B2', '#87CDC9', '#7FF0E0'],
  },
};
export const AKTYWNA_PALETA = 'rozbiezna';

export const TLO_START = '#12495B';
export const TLO_KONIEC = '#050F18';
export const PIASEK = '#D9C29A';

export const PUNKT = {
  promien: 4,
  krycie: 0.85,
  obrys: 'rgba(232, 241, 242, 0.6)',
  grubosc_obrysu: 0.75,
};

export const RUCH = {
  czas_min: 800,
  czas_max: 1200,
  max_opoznienie: 250,
};

export const KOLOROWANIE = {
  start: 1200,
  rozciagniecie: 2500,
  czas: 600,
};

export const PANEL_SZEROKOSC = 300;

export const PLANSZE = [
  'Wstęp',
  'Zgadnij',
  'Osobowość',
  'Pozostałe cechy',
  'Zwrot',
  'Czego nie wiemy',
  'Outro',
];

export const PODSUMOWANIE = {
  fazy: ['ekstrawersja', 'ugodowosc', 'sumiennosc', 'stabilnosc', 'intelekt', 'a1'],
  przejscie: 600,
  zatrzymanie: 1500,
  zatrzymanieKoncowe: 2500,
  maxOpoznienie: 100,
  krycieKoncowe: 0.75,
  wysokoscPasa: 70,
};

export const INTRO = {
  prog: 40,
  morf: 800,
  rozciagniecie: 700,
  skala: 1.15,
  kolysanie: { okres: [5000, 9000], kat: [1, 2] },
  kolorSieci: '#E8F1F2',
};

export const INTRO_SIEC = true;
export const przesuniecieIntro = () => (INTRO_SIEC ? window.innerHeight : 0);
