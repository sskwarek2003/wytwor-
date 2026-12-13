import { KOLKO_PO_PLANSZY } from './konfiguracja.js';

const PROG = 30;
const PRZERWA_GESTU = 220;

export function kolkoPoPlanszy() {
  const zAdresu = new URLSearchParams(location.search).get('kolko');
  if (zAdresu === 'plansza') return true;
  if (zAdresu === 'natywnie') return false;
  return KOLKO_PO_PLANSZY;
}

function przewijalnyPrzodek(el, dy) {
  for (; el && el !== document.documentElement; el = el.parentElement) {
    if (!(el instanceof HTMLElement)) continue;
    const oy = getComputedStyle(el).overflowY;
    if ((oy === 'auto' || oy === 'scroll') && el.scrollHeight > el.clientHeight) {
      if (dy > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0) return true;
    }
  }
  return false;
}

export function wlaczKolkoPoPlanszy(liczbaPozycji) {
  let suma = 0;
  let ostatnie = 0;
  let zuzyty = false;
  const ruch = () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function kolko(e) {
    if (e.ctrlKey || Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
    if (przewijalnyPrzodek(e.target, e.deltaY)) return;
    e.preventDefault();
    const teraz = performance.now();
    if (teraz - ostatnie > PRZERWA_GESTU) {
      suma = 0;
      zuzyty = false;
    }
    ostatnie = teraz;
    if (zuzyty) return;
    suma += e.deltaY * (e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? window.innerHeight : 1);
    if (Math.abs(suma) < PROG) return;
    const h = window.innerHeight;
    const cel = Math.min(liczbaPozycji - 1, Math.max(0, Math.round(window.scrollY / h) + Math.sign(suma)));
    window.scrollTo({ top: cel * h, behavior: ruch() ? 'smooth' : 'auto' });
    zuzyty = true;
  }
  window.addEventListener('wheel', kolko, { passive: false });
  return () => window.removeEventListener('wheel', kolko);
}
