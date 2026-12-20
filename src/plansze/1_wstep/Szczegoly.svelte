<script>
  import { szczegoly } from '../../dane.js';
  import { PANEL, KATEGORIE } from '../../tresci.js';
  import { KATEGORIE_POSTAWY } from '../../konfiguracja.js';
  import { liczebnosciKategorii, osoby } from '../../wspolne/kategorie.js';
  import { koloryKategorii } from '../../wspolne/kolory.js';
  import { liczba } from '../../wspolne/format.js';
  import StrukturaPanelu from '../../wspolne/StrukturaPanelu.svelte';
  import Termin from '../../wspolne/Termin.svelte';
  import ZrodlaPanel from '../../wspolne/ZrodlaPanel.svelte';

  const s = szczegoly.proba;
  const w = szczegoly.opis_zbiorczy.wiek;
  const [d, g] = KATEGORIE_POSTAWY.progi.map((x) => liczba(x));
  const n = liczebnosciKategorii();
  const kolory = koloryKategorii();
  const razem = n[0] + n[1] + n[2];
  const seg = n.map((v) => (100 * v) / razem);
  const xSeg = [0, seg[0], seg[0] + seg[1]];
</script>

<StrukturaPanelu>
  {#snippet podsumowanie()}
    {PANEL.podsumowania[0]}
  {/snippet}

  {#snippet miniWykres()}
    <svg viewBox="0 0 100 16" width="100%" class="pasek" role="img"
      aria-label="Rozkład postaw wobec SI: {KATEGORIE[0]} {n[0]}, {KATEGORIE[1]} {n[1]}, {KATEGORIE[2]} {n[2]} osób">
      {#each [0, 1, 2] as k}
        <rect x={xSeg[k]} y="0" width={seg[k]} height="16" fill={kolory[k]} />
      {/each}
    </svg>
  {/snippet}

  {#snippet kluczowa()}
    <span class="duza">N = {s.N}</span>
    <span class="opis">osób w analizie</span>
  {/snippet}

  {#snippet statystyki()}
    <dl>
      <dt>Liczba osób</dt><dd class="prawa">N = {s.N}</dd>
      <dt>Wykluczone odpowiedzi</dt><dd class="prawa">{s.wykluczone}</dd>
      <dt>Powód wykluczenia</dt><dd>{PANEL.powodWykluczenia}</dd>
      <dt>Okres zbierania danych</dt><dd>{s.okres_zbierania}</dd>
      <dt>Wiek</dt>
      <dd class="prawa">M = {liczba(w.M, 2)}, SD = {liczba(w.SD, 2)}, Mdn = {liczba(w.Mdn)}, zakres {w.min}–{w.max}</dd>
      <dt>Kolor punktu</dt><dd>średnia ATTARI-12-PL (12 pozycji, skala 1–5)</dd>
      <dt>Kategorie postawy (progi {d} / {g})</dt>
      <dd>{KATEGORIE[0]}: poniżej {d} ({osoby(n[0])})</dd>
      <dd>{KATEGORIE[1]}: od {d} do {g} ({osoby(n[1])})</dd>
      <dd>{KATEGORIE[2]}: powyżej {g} ({osoby(n[2])})</dd>
    </dl>
  {/snippet}

  {#snippet metoda()}
    <dl>
      <dt>Osobowość</dt><dd>{PANEL.nazwaKwestionariuszaOsobowosci}</dd>
      <dt>Postawa wobec SI</dt><dd>{PANEL.nazwaKwestionariuszaPostawy}</dd>
      <dt>Rekrutacja</dt><dd>{PANEL.rekrutacja}</dd>
    </dl>
  {/snippet}

  {#snippet rzetelnosc()}
    <dl>
      <dt><Termin klucz="alfa">α</Termin> Cronbacha ATTARI-12-PL</dt>
      <dd class="prawa">{liczba(szczegoly.attari.alfa, 2)}</dd>
    </dl>
    <p class="dopisek">α wszystkich skal (5 cech + ATTARI) – na planszy „Czego nie wiemy”.</p>
  {/snippet}

  {#snippet zrodla()}
    <ZrodlaPanel />
  {/snippet}
</StrukturaPanelu>

<style>
  .pasek {
    display: block;
    border-radius: 3px;
  }
</style>
