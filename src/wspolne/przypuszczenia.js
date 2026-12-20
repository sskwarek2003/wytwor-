import { skaleWykresu } from './skale.js';

export const NA = 10;

export function wartoscODPozycji(pozycja, na = 10) {
  if (!Number.isFinite(pozycja)) return 0;
  return Math.max(0, Math.min(na, Math.round(pozycja)));
}

export function przychylnaKropka(i, wartosc, na = 10) {
  const v = Number.isFinite(wartosc) ? Math.round(wartosc) : 0;
  const przychylni = Math.max(0, Math.min(na, v));
  return i >= na - przychylni;
}

export function kropkaWiersza(i, wartosc, na = NA) {
  const v = Number.isFinite(wartosc) ? Math.round(wartosc) : 0;
  return i < Math.max(0, Math.min(na, v));
}

export function werdyktPrzypuszczenia(rzeczywistosc, twoje) {
  if (!Number.isFinite(rzeczywistosc) || !Number.isFinite(twoje)) return { typ: 'brak', n: null };
  const roznica = Math.round(twoje) - Math.round(rzeczywistosc);
  if (roznica === 0) return { typ: 'trafione', n: 0 };
  return { typ: roznica < 0 ? 'za-mało' : 'za-dużo', n: Math.abs(roznica) };
}

export function formaWerdyktu(n) {
  if (n === 1) return 'jedna';
  if (n >= 2 && n <= 4) return 'kilka';
  return 'wiele';
}

export function geometriaZgadywania(szer, wys) {
  const { x, y } = skaleWykresu(szer, wys);
  const pytanieY = y(5) + 56;
  const dno = y(1);
  const najwyzej = pytanieY + 30 + 16 + 34 + 8;
  const krok = Math.max(16, Math.min(32, (dno - najwyzej) / NA));
  return { x, y, pytanieY, dno, najwyzej, krok, gora: dno - NA * krok, r: krok * 0.4 };
}

export function geometriaNaglowka(pas) {
  const srednica = 12;
  const odstep = 3;
  const miedzyGrupami = 48;
  const szerokoscLiczby = 34;
  const odstepLiczby = 4;
  const szerokoscRzedu = NA * srednica + (NA - 1) * odstep;
  const szerokoscGrupy = szerokoscRzedu + odstepLiczby + szerokoscLiczby;
  const skala = Math.min(1, Math.max(0, (pas - miedzyGrupami) / szerokoscGrupy));
  return {
    skala,
    r: (srednica * skala) / 2,
    krok: (srednica + odstep) * skala,
    szerokoscRzedu: szerokoscRzedu * skala,
    szerokoscGrupy: szerokoscGrupy * skala,
    szerokoscLiczby: szerokoscLiczby * skala,
    odstepLiczby: odstepLiczby * skala,
  };
}
