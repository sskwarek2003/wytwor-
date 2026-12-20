import { skaleWykresu, MARGINES } from './skale.js';

export function ukladSiatka(punkty, szer, wys) {
  const kolumny = 11;
  const rzedy = Math.ceil(punkty.length / kolumny);
  const krok = Math.min(szer / (kolumny + 1), (wys * 0.7) / (rzedy + 1), 44);
  const x0 = szer / 2 - (krok * (kolumny - 1)) / 2;
  const y0 = wys * 0.45 - (krok * (rzedy - 1)) / 2;
  return punkty.map((p, i) => ({
    x: x0 + (i % kolumny) * krok + p.jitter_x * krok * 0.12,
    y: y0 + Math.floor(i / kolumny) * krok + p.jitter_y * krok * 0.12,
  }));
}

export function ukladTlum(punkty, szer, wys) {
  const kolumny = 11;
  const rzedy = Math.ceil(punkty.length / kolumny);
  const dx = Math.min(szer / (kolumny + 2), 34);
  const dy = dx * 0.78;
  const x0 = szer / 2 - (dx * (kolumny - 0.5)) / 2;
  const y0 = wys * 0.45 - (dy * (rzedy - 1)) / 2;
  return punkty.map((p, i) => {
    const rzad = Math.floor(i / kolumny);
    return {
      x: x0 + (i % kolumny) * dx + (rzad % 2) * dx * 0.5 + p.jitter_x * dx * 0.22,
      y: y0 + rzad * dy + p.jitter_y * dy * 0.25,
    };
  });
}

export function ukladPas(punkty, szer, wys) {
  const rzedy = 2;
  const kolumny = Math.ceil(punkty.length / rzedy);
  const lewo = szer * 0.12;
  const krok = (szer * 0.76) / (kolumny - 1);
  const y0 = wys - 78;
  return punkty.map((p, i) => ({
    x: lewo + (i % kolumny) * krok + p.jitter_x * krok * 0.2,
    y: y0 + Math.floor(i / kolumny) * 16 + p.jitter_y * 3,
  }));
}

export function srodekKolumny(szer, wys, k, liczba = 5, m = MARGINES) {
  const { x } = skaleWykresu(szer, wys, m);
  const pas = (x(5) - x(1)) / liczba;
  return x(1) + (k - 0.5) * pas;
}
export function ukladKolumny(punkty, szer, wys, kolumna, liczba = 5, m = MARGINES) {
  const { x, y } = skaleWykresu(szer, wys, m);
  const polowa = ((x(5) - x(1)) / liczba) * 0.3;
  return punkty.map((p, i) => {
    const k = kolumna(p, i);
    return k == null
      ? null
      : { x: srodekKolumny(szer, wys, k, liczba, m) + p.jitter_x * polowa, y: y(p.attari + p.jitter_y * 0.02) };
  });
}
