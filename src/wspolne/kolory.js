import { scaleLinear } from 'd3-scale';
import { interpolateLab } from 'd3-interpolate';
import { PALETY, AKTYWNA_PALETA, TLO_START, TLO_KONIEC } from '../konfiguracja.js';

export function aktywnaPaleta() {
  const z_adresu = typeof location !== 'undefined' ? new URLSearchParams(location.search).get('paleta') : null;
  return z_adresu && PALETY[z_adresu] ? z_adresu : AKTYWNA_PALETA;
}

export function skalaKoloru(paleta = aktywnaPaleta()) {
  const p = PALETY[paleta];
  return scaleLinear().domain(p.domena).range(p.kolory).interpolate(interpolateLab).clamp(true);
}

export const kolorTla = interpolateLab(TLO_START, TLO_KONIEC);
