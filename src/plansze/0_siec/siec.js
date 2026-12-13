export const SIEC = {
  warstwy: [30, 24, 20, 14],
  polaczeniaMin: 3,
  polaczeniaMax: 4,
  zasiegBliski: 0.12,
  udzialDalekich: 0.25,
  miejsceStrzalki: 42,
  pojawienie: 600,
  startKurczenia: 1400,
  startLinii: 4000,
  czasLiniiWarstwy: 500,
  odstepImpulsow: 1100,
  czasKrawedzi: 700,
  maxImpulsow: 4,
  liniaKolor: 'rgba(232, 241, 242, 0.13)',
  liniaGrubosc: 0.7,
  impulsKolor: '232, 241, 242',
  zanikanie: 500,
  powrotLinii: 2200,
  koniecPrzejscia: 2600,
};

const tasuj = (t) => {
  for (let i = t.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [t[i], t[j]] = [t[j], t[i]];
  }
  return t;
};

export function przydzial(n) {
  const kolejnosc = tasuj([...Array(n).keys()]);
  let start = 0;
  return SIEC.warstwy.map((ile) => kolejnosc.slice(start, (start += ile)));
}

const wysokoscWzgledna = (j, dlugosc) => (dlugosc > 1 ? j / (dlugosc - 1) : 0.5);

export function polaczenia(warstwy) {
  const krawedzie = [];
  for (let k = 0; k < warstwy.length - 1; k++) {
    const biezaca = warstwy[k];
    const nastepna = warstwy[k + 1];
    const wejscia = new Set();
    biezaca.forEach((z, jz) => {
      const hz = wysokoscWzgledna(jz, biezaca.length);
      const ile = SIEC.polaczeniaMin + Math.floor(Math.random() * (SIEC.polaczeniaMax - SIEC.polaczeniaMin + 1));
      let kandydaci = nastepna.map((d, jd) => ({
        d,
        waga: Math.exp(-(((wysokoscWzgledna(jd, nastepna.length) - hz) / SIEC.zasiegBliski) ** 2)),
      }));
      for (let m = 0; m < ile && kandydaci.length; m++) {
        let wybrany;
        if (Math.random() < SIEC.udzialDalekich) {
          wybrany = Math.floor(Math.random() * kandydaci.length);
        } else {
          const suma = kandydaci.reduce((a, c) => a + c.waga, 0);
          let r = Math.random() * suma;
          wybrany = kandydaci.findIndex((c) => (r -= c.waga) <= 0);
          if (wybrany < 0) wybrany = kandydaci.length - 1;
        }
        const d = kandydaci[wybrany].d;
        kandydaci = kandydaci.filter((_, i) => i !== wybrany);
        krawedzie.push({ z, do: d, przerwa: k });
        wejscia.add(d);
      }
    });
    nastepna.forEach((d, jd) => {
      if (wejscia.has(d)) return;
      const j = Math.round(wysokoscWzgledna(jd, nastepna.length) * (biezaca.length - 1));
      krawedzie.push({ z: biezaca[j], do: d, przerwa: k });
    });
  }
  return krawedzie;
}

export function ukladSieci(warstwy, n, szer, wys) {
  const wynik = new Array(n);
  const najwiecej = Math.max(...SIEC.warstwy);
  const dostepne = wys - SIEC.miejsceStrzalki;
  const krok = Math.min((dostepne * 0.7) / (najwiecej - 1), 26);
  const srodek = dostepne / 2 - 6;
  warstwy.forEach((osoby, k) => {
    const x = szer * (0.2 + (0.6 * k) / (warstwy.length - 1));
    const y0 = srodek - (krok * (osoby.length - 1)) / 2;
    osoby.forEach((i, j) => (wynik[i] = { x, y: y0 + j * krok }));
  });
  return wynik;
}

export function losoweRozproszenie(n) {
  return Array.from({ length: n }, () => {
    const kat = Math.random() * 2 * Math.PI;
    const r = Math.sqrt(Math.random());
    return { u: Math.cos(kat) * r, v: Math.sin(kat) * r };
  });
}
export function ukladRozproszony(rozproszenie, szer, wys) {
  const rx = Math.min(szer * 0.32, 520);
  const ry = Math.min(wys * 0.32, 300);
  return rozproszenie.map(({ u, v }) => ({ x: szer / 2 + u * rx, y: wys / 2 + v * ry }));
}
