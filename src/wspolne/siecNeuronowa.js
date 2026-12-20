export function kwadratWspolczynnika(wspolczynnik) {
  return wspolczynnik ** 2;
}

export function gruboscNici(wspolczynnik) {
  return Math.max(1.5, 30 * kwadratWspolczynnika(wspolczynnik));
}

export function strukturaWarstw(liczbaWejsc) {
  return [liczbaWejsc, 7, 6, 1];
}

export function podpisyWejsc(zDoswiadczeniem = false) {
  const cechy = ['Intelekt', 'Sumienność', 'Ekstrawersja', 'Ugodowość', 'Stabilność'];
  if (zDoswiadczeniem) return [...cechy, 'Doświadczenie z SI'];
  return cechy;
}

export function polaczeniaSieci(warstwy) {
  const krawedzie = [];
  for (let k = 0; k < warstwy.length - 1; k++) {
    for (const z of warstwy[k]) {
      for (const cel of warstwy[k + 1]) {
        krawedzie.push({ z, do: cel, warstwa: k });
      }
    }
  }
  return krawedzie;
}

export function indeksyWarstw(struktura) {
  const warstwy = [];
  let start = 0;
  for (const ile of struktura) {
    warstwy.push([...Array(ile).keys()].map((i) => start + i));
    start += ile;
  }
  return warstwy;
}

export const MARGINES_SIECI = { lewy: 0.16, prawy: 0.16 };

export function ukladWarstw(struktura, szer, wys, margines = 0.12, marginesPrawy = margines) {
  const liczbaWarstw = struktura.length;
  const dostepnaSzer = szer * (1 - margines - marginesPrawy);
  const dostepnaWys = wys * 0.7;
  const srodekY = wys / 2;
  const maxWezlow = Math.max(...struktura);
  const krok = Math.min(dostepnaWys / (maxWezlow - 1 || 1), 60);

  const wynik = [];
  let idx = 0;
  for (let k = 0; k < liczbaWarstw; k++) {
    const ile = struktura[k];
    const x = szer * margines + (dostepnaSzer * k) / (liczbaWarstw - 1);
    const y0 = srodekY - (krok * (ile - 1)) / 2;
    for (let j = 0; j < ile; j++) {
      wynik[idx] = { x, y: y0 + j * krok, warstwa: k, indeksWGrupie: j, liczbaWGrupie: ile };
      idx++;
    }
  }
  return wynik;
}

export function gleboaWarstwy(k, liczbaWarstw) {
  const t = k / (liczbaWarstw - 1);
  return {
    skala: 1.15 - t * 0.35,
    blur: t * 1.5,
    paralaksa: (t - 0.5) * 20,
  };
}
