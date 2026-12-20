import { punkty } from '../dane.js';
import { KATEGORIE_POSTAWY } from '../konfiguracja.js';

export function kategoria(attari) {
  const [dolny, gorny] = KATEGORIE_POSTAWY.progi;
  return attari < dolny ? 0 : attari > gorny ? 2 : 1;
}

export function liczebnosciKategorii(osoby = punkty) {
  const n = [0, 0, 0];
  for (const p of osoby) n[kategoria(p.attari)]++;
  return n;
}

export function procentPrzychylnych(osoby) {
  if (!osoby.length) return null;
  return Math.round((100 * osoby.filter((p) => kategoria(p.attari) === 2).length) / osoby.length);
}

export function medianaPostawy(osoby) {
  const w = osoby.map((p) => p.attari).sort((a, b) => a - b);
  if (!w.length) return null;
  const s = Math.floor(w.length / 2);
  return w.length % 2 ? w[s] : (w[s - 1] + w[s]) / 2;
}

function podzialNaTrzy(cecha) {
  const wartosci = [...new Set(punkty.map((p) => p[cecha]))].sort((a, b) => a - b);
  const ile = wartosci.map((w) => punkty.filter((p) => p[cecha] === w).length);
  const n = punkty.length;
  const cel = n / 3;
  let najlepszy = null;
  let blad = Infinity;
  for (let i = 1; i < wartosci.length - 1; i++) {
    for (let j = i + 1; j < wartosci.length; j++) {
      const a = ile.slice(0, i).reduce((s, x) => s + x, 0);
      const b = ile.slice(i, j).reduce((s, x) => s + x, 0);
      const c = n - a - b;
      const e = (a - cel) ** 2 + (b - cel) ** 2 + (c - cel) ** 2;
      if (e < blad) [blad, najlepszy] = [e, [wartosci[i], wartosci[j]]];
    }
  }
  const [g1, g2] = najlepszy;
  const grupa = punkty.map((p) => (p[cecha] < g1 ? 1 : p[cecha] < g2 ? 2 : 3));
  const osoby = [1, 2, 3].map((k) => punkty.filter((_, i) => grupa[i] === k));
  return {
    grupa,
    granice: [g1, g2],
    n: osoby.map((o) => o.length),
    przychylni: osoby.map((o) => o.filter((p) => kategoria(p.attari) === 2).length),
    procent: osoby.map(procentPrzychylnych),
    mediana: osoby.map(medianaPostawy),
  };
}
const pamiec = {};
export function grupyCechy(cecha) {
  return (pamiec[cecha] ??= podzialNaTrzy(cecha));
}

export function kolumnyDoswiadczenia(zmienna, liczba) {
  const osoby = Array.from({ length: liczba }, (_, k) => punkty.filter((p) => p[zmienna] === k + 1));
  return {
    n: osoby.map((o) => o.length),
    przychylni: osoby.map((o) => o.filter((p) => kategoria(p.attari) === 2).length),
    procent: osoby.map(procentPrzychylnych),
    mediana: osoby.map(medianaPostawy),
  };
}

export function forma(n, [jedna, kilka, wiele]) {
  if (n === 1) return jedna;
  const j = n % 10;
  const d = n % 100;
  return j >= 2 && j <= 4 && !(d >= 12 && d <= 14) ? kilka : wiele;
}
export const osoby = (n) => `${n} ${forma(n, ['osoba', 'osoby', 'osób'])}`;
