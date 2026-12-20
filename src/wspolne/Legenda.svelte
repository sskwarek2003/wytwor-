<script>
  import { ETYKIETY, KATEGORIE } from '../tresci.js';
  import { koloryKategorii } from './kolory.js';
  import { liczebnosciKategorii, osoby } from './kategorie.js';
  import { KOLOROWANIE, PUNKT } from '../konfiguracja.js';
  import ZnakPytania from './ZnakPytania.svelte';

  let { widoczna, pomoc = false, liczebnosci = false } = $props();
  const kolory = koloryKategorii();
  const n = liczebnosciKategorii();
  const opis = `Legenda: kolor punktu to postawa wobec SI – ${KATEGORIE.map((k, i) => `${k} (${osoby(n[i])})`).join(', ')}`;
</script>

<div class="legenda" class:widoczna aria-label={opis}>
  <div class="naglowek">
    <p class="tytul">{ETYKIETY.legendaTytul}</p>
    {#if pomoc}
      <ZnakPytania wariant="attari" opoznienie={KOLOROWANIE.start + KOLOROWANIE.rozciagniecie} />
    {/if}
  </div>
  <div class="kategorie">
    {#each KATEGORIE as nazwa, i}
      <div class="kategoria">
        <span class="nazwa">
          <svg width="14" height="14" aria-hidden="true">
            <circle cx="7" cy="7" r="5.5" fill={kolory[i]} fill-opacity={PUNKT.krycie} stroke={PUNKT.obrys} stroke-width={PUNKT.grubosc_obrysu} />
          </svg>
          {nazwa}
        </span>
        {#if liczebnosci}<span class="liczba">{osoby(n[i])}</span>{/if}
      </div>
    {/each}
  </div>
</div>

<style>
  .legenda {
    font-family: var(--czcionka-ui);
    font-size: 0.8rem;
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
    justify-content: center;
    align-items: center;
    gap: 0.5rem;
    margin: 0 0 0.35rem;
  }
  .tytul {
    margin: 0;
    opacity: 0.85;
  }
  .kategorie {
    display: flex;
    justify-content: center;
    gap: 1.4rem;
  }
  .kategoria {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .nazwa {
    display: flex;
    align-items: center;
    gap: 0.35rem;
    white-space: nowrap;
  }
  .liczba {
    opacity: 0.8;
    font-size: 0.75rem;
  }
  @media (prefers-reduced-motion: reduce) {
    .legenda {
      transition: none;
    }
  }
</style>
