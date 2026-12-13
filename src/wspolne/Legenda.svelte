<script>
  import { ETYKIETY } from '../tresci.js';
  import { skalaKoloru } from './kolory.js';
  import { KOLOROWANIE } from '../konfiguracja.js';
  import ZnakPytania from './ZnakPytania.svelte';

  let { widoczna, pomoc = false } = $props();
  const kolor = skalaKoloru();
  const wartosci = [1, 2, 3, 4, 5];
</script>

<div class="legenda" class:widoczna aria-label="Legenda: kolor punktu to postawa wobec SI, skala od 1 ({ETYKIETY.legendaLewy}) do 5 ({ETYKIETY.legendaPrawy})">
  <div class="naglowek">
    <p class="tytul">{ETYKIETY.legendaTytul}</p>
    {#if pomoc}
      <ZnakPytania wariant="attari" opoznienie={KOLOROWANIE.start + KOLOROWANIE.rozciagniecie} />
    {/if}
  </div>
  <div class="skala">
    {#each wartosci as w}
      <div class="stopien">
        <svg width="14" height="14" aria-hidden="true">
          <circle cx="7" cy="7" r="5" fill={kolor(w)} fill-opacity="0.85" stroke="rgba(232,241,242,0.6)" stroke-width="0.75" />
        </svg>
        <span>{w}</span>
      </div>
    {/each}
  </div>
  <div class="konce"><span>{ETYKIETY.legendaLewy}</span><span>{ETYKIETY.legendaPrawy}</span></div>
</div>

<style>
  .legenda {
    width: 260px;
    font-family: var(--czcionka-ui);
    font-size: 0.78rem;
    font-variant-numeric: tabular-nums;
    opacity: 0;
    transition: opacity 600ms ease;
  }
  .legenda:not(.widoczna) {
    pointer-events: none;
  }
  .legenda.widoczna {
    opacity: 1;
  }
  .naglowek {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin: 0 0 0.4rem;
  }
  .tytul {
    margin: 0;
    opacity: 0.85;
  }
  .skala {
    display: flex;
    justify-content: space-between;
  }
  .stopien {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
  }
  .konce {
    display: flex;
    justify-content: space-between;
    margin-top: 0.2rem;
    opacity: 0.8;
  }
  @media (prefers-reduced-motion: reduce) {
    .legenda {
      transition: none;
    }
  }
</style>
