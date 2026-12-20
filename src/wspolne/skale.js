import { scaleLinear } from 'd3-scale';

export const MARGINES = { gora: 110, prawo: 48, dol: 230, lewo: 72 };
export const MARGINES_OSOBOWOSC = { ...MARGINES, gora: 200 };

export function skaleWykresu(szer, wys, m = MARGINES) {
  const x = scaleLinear().domain([1, 5]).range([m.lewo, szer - m.prawo]);
  const y = scaleLinear().domain([1, 5]).range([wys - m.dol, m.gora]);
  return { x, y };
}
