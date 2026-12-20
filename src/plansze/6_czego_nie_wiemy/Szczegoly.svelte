<script>
  import { szczegoly } from '../../dane.js';
  import { PANEL } from '../../tresci.js';
  import { liczba } from '../../wspolne/format.js';
  import StrukturaPanelu from '../../wspolne/StrukturaPanelu.svelte';
  import Termin from '../../wspolne/Termin.svelte';
  import ZrodlaPanel from '../../wspolne/ZrodlaPanel.svelte';
  import Tekst from '../../wspolne/Tekst.svelte';

  const s = szczegoly.proba;
  const w = szczegoly.opis_zbiorczy.wiek;
  const skale = [...szczegoly.cechy.map((c) => ({ nazwa: c.nazwa, alfa: c.alfa })), { nazwa: 'ATTARI-12-PL', alfa: szczegoly.attari.alfa }];
</script>

<StrukturaPanelu>
  {#snippet podsumowanie()}
    {PANEL.podsumowania[5]}
  {/snippet}

  {#snippet miniWykres()}
    <div class="alfa" role="img" aria-label="Rzetelność α skal: {skale.map((x) => `${x.nazwa} ${liczba(x.alfa, 2)}`).join(', ')}">
      {#each skale as sk}
        <div class="wiersz-alfa">
          <span class="nazwa">{sk.nazwa}</span>
          <span class="belka-tlo"><span class="belka" style:width="{sk.alfa * 100}%"></span></span>
          <span class="wartosc">{liczba(sk.alfa, 2)}</span>
        </div>
      {/each}
    </div>
  {/snippet}

  {#snippet kluczowa()}
    <span class="duza">N = {s.N}</span>
    <span class="opis">osób; badanie korelacyjne – związek, nie przyczyna</span>
  {/snippet}

  {#snippet statystyki()}
    <dl>
      <dt>Liczba osób</dt><dd class="prawa">N = {s.N}</dd>
      <dt>Wykluczone odpowiedzi</dt><dd class="prawa">{s.wykluczone}</dd>
      <dt>Okres zbierania danych</dt><dd>{s.okres_zbierania}</dd>
      <dt>Wiek</dt><dd class="prawa">M = {liczba(w.M, 2)}, SD = {liczba(w.SD, 2)}, zakres {w.min}–{w.max}</dd>
    </dl>
    {#if PANEL.plansza5_ograniczenia.length}
      <ul class="lista">
        {#each PANEL.plansza5_ograniczenia as o}<li>{o}</li>{/each}
      </ul>
    {:else}
      <Tekst tekst="" opis="lista ograniczeń (PANEL.plansza5_ograniczenia)" />
    {/if}
  {/snippet}

  {#snippet metoda()}
    <dl>
      <dt>Cechy × postawa</dt><dd>r Pearsona, korekta Holma (5 testów); ρ Spearmana uzupełniająco</dd>
      <dt>A1 / A3 × postawa</dt><dd>ρ Spearmana z 95% CI (zmienne porządkowe)</dd>
    </dl>
  {/snippet}

  {#snippet rzetelnosc()}
    <table>
      <thead>
        <tr><th scope="col">Skala</th><th scope="col"><Termin klucz="alfa">α</Termin> Cronbacha</th></tr>
      </thead>
      <tbody>
        {#each skale as sk}
          <tr><th scope="row">{sk.nazwa}</th><td>{liczba(sk.alfa, 2)}</td></tr>
        {/each}
      </tbody>
    </table>
  {/snippet}

  {#snippet zrodla()}
    <ZrodlaPanel />
  {/snippet}
</StrukturaPanelu>

<style>
  .alfa {
    display: grid;
    gap: 0.28rem;
  }
  .wiersz-alfa {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.68rem;
  }
  .nazwa {
    flex: none;
    width: 6.2rem;
    opacity: 0.85;
    line-height: 1.15;
  }
  .belka-tlo {
    flex: 1;
    height: 0.5rem;
    background: rgba(232, 241, 242, 0.12);
    border-radius: 2px;
    overflow: hidden;
  }
  .belka {
    display: block;
    height: 100%;
    background: var(--piasek);
    opacity: 0.85;
  }
  .wartosc {
    flex: none;
    width: 2.2rem;
    text-align: right;
  }
</style>
