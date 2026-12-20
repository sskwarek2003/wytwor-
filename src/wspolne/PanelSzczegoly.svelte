<script>
  import { stan } from '../stan.svelte.js';
  import { PLANSZE } from '../konfiguracja.js';
  import SzczegolyWstep from '../plansze/1_wstep/Szczegoly.svelte';
  import SzczegolyZgadnij from '../plansze/2_zgadnij/Szczegoly.svelte';
  import SzczegolyOsobowosc from '../plansze/3_osobowosc/Szczegoly.svelte';
  import SzczegolyPozostaleCechy from '../plansze/4_pozostale_cechy/Szczegoly.svelte';
  import SzczegolyZwrot from '../plansze/5_zwrot/Szczegoly.svelte';
  import SzczegolyCzegoNieWiemy from '../plansze/6_czego_nie_wiemy/Szczegoly.svelte';
  import SzczegolyOutro from '../plansze/7_outro/Szczegoly.svelte';

  const zawartosc = [SzczegolyWstep, SzczegolyZgadnij, SzczegolyOsobowosc, SzczegolyPozostaleCechy, SzczegolyZwrot, SzczegolyCzegoNieWiemy, SzczegolyOutro];
  const Zawartosc = $derived(zawartosc[stan.plansza]);

  function przelacz() {
    stan.panelOtwarty = !stan.panelOtwarty;
  }
  function klawisz(e) {
    if (e.defaultPrevented) return;
    if (e.key === 'Escape' && stan.panelOtwarty) stan.panelOtwarty = false;
  }
</script>

<svelte:window onkeydown={klawisz} />

<button
  class="przycisk"
  aria-expanded={stan.panelOtwarty}
  aria-controls="panel-szczegoly"
  aria-label={stan.panelOtwarty ? 'Zamknij szczegóły' : 'Pokaż szczegóły: liczby i źródła'}
  onclick={przelacz}
>
  Szczegóły
</button>

<aside
  id="panel-szczegoly"
  class="panel"
  class:otwarty={stan.panelOtwarty}
  aria-label="Szczegóły: {PLANSZE[stan.plansza]}"
  hidden={!stan.panelOtwarty}
>
  <h2>Szczegóły</h2>
  {#if Zawartosc}
    <Zawartosc />
  {:else}
    <p>TODO: zawartość dla planszy {stan.plansza} ({PLANSZE[stan.plansza]})</p>
  {/if}
</aside>

<style>
  .przycisk {
    position: fixed;
    top: 50%;
    right: 0;
    transform: translateY(-50%) rotate(180deg);
    writing-mode: vertical-rl;
    z-index: 10;
    padding: 0.9rem 0.45rem;
    font-family: var(--czcionka-ui);
    font-size: 0.8rem;
    letter-spacing: 0.06em;
    color: var(--tekst);
    background: rgba(232, 241, 242, 0.06);
    border: 1px solid rgba(232, 241, 242, 0.25);
    border-left: none;
    border-radius: 0 6px 6px 0;
    cursor: pointer;
    opacity: 0.7;
  }
  .przycisk:hover,
  .przycisk:focus-visible,
  .przycisk[aria-expanded='true'] {
    opacity: 1;
  }
  .przycisk:focus-visible {
    outline: 2px solid var(--tekst);
    outline-offset: 2px;
  }
  .panel {
    width: 300px;
    height: 100%;
    box-sizing: border-box;
    padding: 1.75rem 1.25rem 2rem;
    border-left: 1px solid rgba(232, 241, 242, 0.15);
    font-family: var(--czcionka-ui);
    font-size: 0.9rem;
    font-variant-numeric: tabular-nums;
    overflow-y: auto;
  }
  .panel :global(dl) {
    margin: 0;
  }
  .panel :global(dt) {
    opacity: 0.75;
    font-size: 0.78rem;
    margin-top: 0.65rem;
  }
  .panel :global(dd) {
    margin: 0.1rem 0 0;
  }
  .panel :global(dd.prawa) {
    text-align: right;
  }
  .panel :global(.cecha) {
    font-weight: 500;
    margin: 0 0 0.3rem;
  }
  .panel :global(.duza) {
    display: block;
    font-size: 1.45rem;
    font-weight: 600;
    line-height: 1.15;
  }
  .panel :global(.opis) {
    display: block;
    font-size: 0.68rem;
    opacity: 0.75;
    line-height: 1.3;
    max-width: 7.5rem;
  }
  .panel :global(table) {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.78rem;
  }
  .panel :global(th),
  .panel :global(td) {
    text-align: right;
    padding: 0.32rem 0.2rem;
    border-bottom: 1px solid rgba(232, 241, 242, 0.12);
    font-weight: 400;
    white-space: nowrap;
  }
  .panel :global(th[scope='row']),
  .panel :global(thead th:first-child) {
    text-align: left;
    white-space: normal;
  }
  .panel :global(thead th) {
    opacity: 0.75;
  }
  .panel :global(.wiersz-wybrany th),
  .panel :global(.wiersz-wybrany td) {
    color: var(--piasek);
  }
  .panel :global(.uwaga),
  .panel :global(.dopisek) {
    font-size: 0.74rem;
    opacity: 0.75;
    line-height: 1.45;
  }
  .panel :global(ul.lista) {
    margin: 0.2rem 0 0;
    padding-left: 1rem;
    display: grid;
    gap: 0.3rem;
  }
  .panel h2 {
    font-family: var(--czcionka-ui);
    font-weight: 500;
    font-size: 1rem;
    margin-top: 0;
  }
</style>
