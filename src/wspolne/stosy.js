import { punkty, szczegoly } from '../dane.js';
import { PUNKT } from '../konfiguracja.js';
import { grupyCechy } from './kategorie.js';

export const STOSY = {
  wRzedzie: 5,
  odstep: 2,
  lewo: 24,
  nazwy: 190,
  prawo: 48,
  minOdstepKolumn: 135,
};
const KROK = 2 * PUNKT.promien + STOSY.odstep;
const rzedy = (n) => Math.ceil(n / STOSY.wRzedzie);

const RZEDY_CECH = Math.max(...szczegoly.cechy.map((c) => Math.max(...grupyCechy(c.klucz).n.map(rzedy))));

const ZWROT = {
  pytanieWys: 48,
  odstepPytania: 20,
  etykieta: 34,
  nadStosem: 8,
  odpowiedziY: 10,
  rzadY: 70,
  rzadTekstY: 92,
  pigulkiY: 110,
  pigulkiWys: 34,
  legenda: 84,
  lewo: 48,
  maxKrok: 40,
};
const GORA_ZWROTU = ZWROT.pytanieWys + ZWROT.odstepPytania + ZWROT.etykieta + ZWROT.nadStosem;
const DOL_ZWROTU = ZWROT.pigulkiY + ZWROT.pigulkiWys;

export function geometriaStosow(szer, wys, tryb, zmienna = 'a1') {
  const x1 = szer - STOSY.prawo;
  if (tryb === 'zwrot') {
    const x0 = ZWROT.lewo;
    const krokDla = (n, wysPola) =>
      Math.max(KROK, Math.min(ZWROT.maxKrok, wysPola / Math.max(...n.map(rzedy)), (0.8 * (x1 - x0)) / n.length / STOSY.wRzedzie));
    const nA1 = szczegoly.doswiadczenie.a1.n_kolumn;
    const miejsce = wys - ZWROT.legenda - GORA_ZWROTU - DOL_ZWROTU - 24;
    const wysPola = Math.max(...nA1.map(rzedy)) * krokDla(nA1, miejsce);
    const gora = Math.max(12, (wys - ZWROT.legenda - (GORA_ZWROTU + wysPola + DOL_ZWROTU)) / 2);
    const podstawa = gora + GORA_ZWROTU + wysPola;

    const n = szczegoly.doswiadczenie[zmienna].n_kolumn;
    const kolumny = Array.from({ length: n.length }, (_, k) => x0 + ((k + 0.5) * (x1 - x0)) / n.length);
    const krok = krokDla(n, wysPola);
    const etykiety = n.map((m) => podstawa - rzedy(m) * krok - ZWROT.nadStosem - ZWROT.etykieta);
    const pytanieDol = Math.min(...etykiety) - ZWROT.odstepPytania;
    return { x0, x1, n, kolumny, krok, skala: krok / KROK, podstawa, etykiety, pytanieDol, chmuraWys: gora + 16, ...ZWROT };
  }
  const x0 = STOSY.lewo + STOSY.nazwy;
  const kolumny = (liczba) => Array.from({ length: liczba }, (_, k) => x0 + ((k + 0.5) * (x1 - x0)) / liczba);
  const waskie = (x1 - x0) / 3 < STOSY.minOdstepKolumn;
  const etykieta = waskie ? 31 : 18;
  const gora = 62;
  const h = (wys - 118 - gora) / 5;
  const stos = RZEDY_CECH * KROK;
  const wiersze = Array.from({ length: 5 }, (_, r) => {
    const podstawa = gora + (r + 1) * h - Math.max(4, (h - stos - etykieta) / 2);
    return { gora: gora + r * h, dol: gora + (r + 1) * h, podstawa, etykietaY: podstawa - stos - 7 };
  });
  return { x0, x1, kolumny, krok: KROK, skala: 1, naglowekY: 44, wiersze, waskie };
}

export function ukladStosy(osoby, kolumna, srodki, podstawa, krok) {
  const grupy = srodki.map(() => []);
  osoby.forEach((p, i) => {
    const k = kolumna(p, i);
    if (k != null) grupy[k - 1].push(i);
  });
  const wynik = new Array(osoby.length).fill(null);
  grupy.forEach((indeksy, k) => {
    indeksy.sort((a, b) => osoby[a].attari - osoby[b].attari || osoby[a].id - osoby[b].id);
    indeksy.forEach((i, j) => {
      const kol = j % STOSY.wRzedzie;
      const rz = Math.floor(j / STOSY.wRzedzie);
      wynik[i] = { x: srodki[k] + (kol - (STOSY.wRzedzie - 1) / 2) * krok, y: podstawa - krok / 2 - rz * krok, k, j };
    });
  });
  return wynik;
}

export function stosyCechy(g, cecha, r) {
  const gr = grupyCechy(cecha).grupa;
  return ukladStosy(punkty, (_, i) => gr[i], g.kolumny(3), g.wiersze[r].podstawa, g.krok);
}

export function stosyZwrotu(g, zmienna) {
  return ukladStosy(punkty, (p) => p[zmienna], g.kolumny, g.podstawa, g.krok);
}
