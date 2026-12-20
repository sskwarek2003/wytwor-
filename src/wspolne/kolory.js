import { interpolateLab } from 'd3-interpolate';
import { PALETY, AKTYWNA_PALETA, TLO_START, TLO_KONIEC } from '../konfiguracja.js';
import { kategoria } from './kategorie.js';

export function aktywnaPaleta() {
  const z_adresu = typeof location !== 'undefined' ? new URLSearchParams(location.search).get('paleta') : null;
  return z_adresu && PALETY[z_adresu] ? z_adresu : AKTYWNA_PALETA;
}

export const koloryKategorii = (paleta = aktywnaPaleta()) => PALETY[paleta].kolory;

export function skalaKoloru(paleta = aktywnaPaleta()) {
  const kolory = koloryKategorii(paleta);
  return (attari) => kolory[kategoria(attari)];
}

export const kolorTla = interpolateLab(TLO_START, TLO_KONIEC);
