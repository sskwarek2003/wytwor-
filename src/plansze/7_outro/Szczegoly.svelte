<script>
  import { szczegoly } from '../../dane.js';
  import { PANEL, DOPISEK_SIECI_OUTRO } from '../../tresci.js';
  import { niciOutro } from './daneNici.js';
  import { kwadratWspolczynnika } from '../../wspolne/siecNeuronowa.js';
  import { wsp, przedzial, p, liczba } from '../../wspolne/format.js';
  import StrukturaPanelu from '../../wspolne/StrukturaPanelu.svelte';
  import Termin from '../../wspolne/Termin.svelte';
  import ZrodlaPanel from '../../wspolne/ZrodlaPanel.svelte';

  const krotka = (nazwa) => nazwa.replace(' emocjonalna', '');
</script>

<StrukturaPanelu>
  {#snippet podsumowanie()}
    {PANEL.podsumowania[6]}
  {/snippet}

  {#snippet miniWykres()}
    <table class="tabela-nici">
      <thead>
        <tr>
          <th scope="col">Nić</th>
          <th scope="col">wsp. i kwadrat</th>
          <th scope="col"><Termin klucz="ci">95% CI</Termin></th>
        </tr>
      </thead>
      <tbody>
        {#each niciOutro as n}
          <tr class="wiersz-nici" class:odniesienie={n.odniesienie}>
            <th scope="row">{krotka(n.nazwa)}</th>
            <td class="wspolczynniki">
              <span>{n.typ} = {wsp(n.wspolczynnik)}</span>
              <span>{n.typ}² = {liczba(kwadratWspolczynnika(n.wspolczynnik), 4)}</span>
            </td>
            <td>{przedzial(n.ci)}</td>
          </tr>
        {/each}
      </tbody>
    </table>
    <p class="uwaga">{DOPISEK_SIECI_OUTRO}</p>
  {/snippet}

  {#snippet kluczowa()}{/snippet}

  {#snippet statystyki()}
    <table>
      <thead>
        <tr><th scope="col">Zmienna</th><th scope="col">wsp.</th><th scope="col"><Termin klucz="ci">95% CI</Termin></th><th scope="col">p <Termin klucz="holm">Holm</Termin></th></tr>
      </thead>
      <tbody>
        {#each szczegoly.cechy as c}
          <tr><th scope="row">{c.nazwa}</th><td><Termin klucz="r">r</Termin> {wsp(c.r)}</td><td>{przedzial(c.r_ci)}</td><td>{p(c.p_holm)}</td></tr>
        {/each}
        <tr class="wiersz-odniesienia">
          <th scope="row">Częstotliwość (A1)</th><td><Termin klucz="rho">ρ</Termin> {wsp(szczegoly.doswiadczenie.a1.rho)}</td><td>{przedzial(szczegoly.doswiadczenie.a1.rho_ci)}</td><td>–</td>
        </tr>
      </tbody>
    </table>
    <p class="uwaga">N = {szczegoly.proba.N}.</p>
  {/snippet}

  {#snippet metoda()}
    <dl>
      <dt>Cechy × postawa</dt><dd>r Pearsona, korekta Holma (5 testów)</dd>
      <dt>A1/A3 × postawa</dt><dd>ρ Spearmana (zmienne porządkowe)</dd>
    </dl>
  {/snippet}

  {#snippet rzetelnosc()}
    <dl>
      {#each szczegoly.cechy as c}
        <dt><Termin klucz="alfa">α</Termin> – {c.nazwa.toLowerCase()}</dt><dd class="prawa">{liczba(c.alfa, 2)}</dd>
      {/each}
      <dt><Termin klucz="alfa">α</Termin> – ATTARI-12-PL</dt><dd class="prawa">{liczba(szczegoly.attari.alfa, 2)}</dd>
    </dl>
  {/snippet}

  {#snippet zrodla()}
    <ZrodlaPanel />
  {/snippet}
</StrukturaPanelu>

<style>
  .tabela-nici {
    width: 100%;
    table-layout: fixed;
    font-size: 0.68rem;
  }
  .tabela-nici th,
  .tabela-nici td {
    padding: 0.25rem 0.1rem;
    white-space: normal;
  }
  .tabela-nici th:first-child {
    width: 31%;
  }
  .tabela-nici th:nth-child(2) {
    width: 31%;
  }
  .tabela-nici th:last-child {
    width: 38%;
  }
  .tabela-nici .wspolczynniki span {
    display: block;
    white-space: nowrap;
  }
  .tabela-nici td:last-child {
    white-space: nowrap;
    font-size: 0.62rem;
  }
  .tabela-nici .odniesienie th,
  .tabela-nici .odniesienie td {
    color: var(--piasek);
  }
  .uwaga {
    margin: 0.45rem 0 0;
  }
</style>
