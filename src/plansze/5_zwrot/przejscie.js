import { stan } from '../../stan.svelte.js';

export const PRZEJSCIE = {
  rozrzutStartu: 150,
  odrywanie: 700,
  mieszanie: 500,
  lot: 600,
  krokKropki: 10,
  pauza: 200,
};

const ruchDozwolony = () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function trwaPrzejscie() {
  return stan.plansza === 4 && stan.poprzednia === 3 && !stan.przejscieGotowe && ruchDozwolony();
}

export function harmonogram(liczebnosci) {
  const P = PRZEJSCIE;
  const startMieszania = P.rozrzutStartu + P.odrywanie;
  const startStosow = startMieszania + P.mieszanie;
  const startyGrup = [];
  const konceGrup = [];
  let t = startStosow;
  for (const n of liczebnosci) {
    startyGrup.push(t);
    const koniec = t + P.lot + P.krokKropki * Math.max(0, n - 1);
    konceGrup.push(koniec);
    t = koniec + P.pauza;
  }
  return { startMieszania, startStosow, startyGrup, konceGrup, koniec: konceGrup.at(-1) ?? startStosow };
}

function chmura(n, cx, cy, rx, ry) {
  const pierwszy = [];
  const drugi = [];
  for (let i = 0; i < n; i++) {
    const r = Math.sqrt(Math.random());
    const kat = Math.random() * 2 * Math.PI;
    pierwszy.push({ x: cx + r * rx * Math.cos(kat), y: cy + r * ry * Math.sin(kat) });
    const kat2 = kat + 0.6 + Math.random() * 0.5;
    const r2 = Math.min(1, r * (0.8 + Math.random() * 0.4));
    drugi.push({ x: cx + r2 * rx * Math.cos(kat2), y: cy + r2 * ry * Math.sin(kat2) });
  }
  return [pierwszy, drugi];
}

export function trasyPrzejscia(cele, g) {
  const P = PRZEJSCIE;
  const h = harmonogram(g.n);
  const cx = (g.x0 + g.x1) / 2;
  const rx = Math.min((g.x1 - g.x0) * 0.3, 240);
  const ry = Math.max(28, Math.min(70, g.chmuraWys / 2 - 12));
  const cy = Math.max(ry + 12, g.chmuraWys / 2);
  const [c1, c2] = chmura(cele.length, cx, cy, rx, ry);
  return cele.map((cel, i) => {
    const start = Math.random() * P.rozrzutStartu;
    const ladowanie = cel.k == null ? h.startStosow : h.startyGrup[cel.k] + cel.j * P.krokKropki;
    return {
      odcinki: [
        { ...c1[i], czas: P.odrywanie, opoznienie: start },
        { ...c2[i], czas: P.mieszanie, opoznienie: h.startMieszania - (start + P.odrywanie) },
        { x: cel.x, y: cel.y, czas: P.lot, opoznienie: ladowanie - h.startStosow },
      ],
      opoznienieSkali: ladowanie,
      czasSkali: P.lot,
    };
  });
}
