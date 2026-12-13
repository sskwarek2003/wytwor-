<script>
  import { stan } from '../stan.svelte.js';
  import { szczegoly } from '../dane.js';
  import { PIASEK, CECHA_DOMYSLNA } from '../konfiguracja.js';
  import ZnakPytania from './ZnakPytania.svelte';

  let { pomoc = false } = $props();
  const zaznaczona = $derived(pomoc ? stan.cecha : (stan.cecha ?? CECHA_DOMYSLNA));
</script>

<div class="cechy" role="group" aria-label="Wybierz cechę osobowości">
  {#each szczegoly.cechy as c}
    <button class:wybrana={zaznaczona === c.klucz} aria-pressed={zaznaczona === c.klucz} onclick={() => (stan.cecha = c.klucz)}>
      {c.nazwa}
      {#if zaznaczona === c.klucz}
        <svg class="podkreslenie" viewBox="0 0 100 6" preserveAspectRatio="none" aria-hidden="true">
          <path d="M1,3.5 C30,2 70,4.5 99,2.8" stroke={PIASEK} stroke-width="2.2" fill="none" filter="url(#piasek-krawedz)" />
        </svg>
      {/if}
    </button>
  {/each}
  {#if pomoc}
    <span class="pomoc"><ZnakPytania wariant="piatka" opoznienie={600} /></span>
  {/if}
</div>

<style>
  .cechy {
    position: absolute;
    top: 44px;
    left: 0;
    right: 0;
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 0.4rem 1.6rem;
    z-index: 3;
  }
  button {
    position: relative;
    font-family: var(--czcionka-narracja);
    font-size: 1.05rem;
    padding: 0.2rem 0.1rem 0.45rem;
    color: var(--tekst);
    opacity: 0.7;
    background: none;
    border: none;
    cursor: pointer;
  }
  button:hover {
    opacity: 1;
  }
  button.wybrana {
    opacity: 1;
    color: var(--piasek);
  }
  button:focus-visible {
    outline: 2px solid var(--tekst);
    outline-offset: 3px;
  }
  .pomoc {
    display: flex;
    align-items: center;
    padding-bottom: 0.25rem;
  }
  .podkreslenie {
    position: absolute;
    left: 0;
    bottom: 0;
    width: 100%;
    height: 6px;
    overflow: visible;
  }
</style>
