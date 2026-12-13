import { scaleLinear } from 'd3-scale';

export const MARGINES = { gora: 110, prawo: 48, dol: 230, lewo: 72 };

export function skaleWykresu(szer, wys) {
  const x = scaleLinear().domain([1, 5]).range([MARGINES.lewo, szer - MARGINES.prawo]);
  const y = scaleLinear().domain([1, 5]).range([wys - MARGINES.dol, MARGINES.gora]);
  return { x, y };
}
