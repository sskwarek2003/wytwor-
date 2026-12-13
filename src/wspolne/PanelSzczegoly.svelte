<script>
  import { stan } from '../stan.svelte.js';
  import { PLANSZE } from '../konfiguracja.js';
  import SzczegolyWstep from '../plansze/1_wstep/Szczegoly.svelte';
  import SzczegolyZgadnij from '../plansze/2_zgadnij/Szczegoly.svelte';
  import SzczegolyOsobowosc from '../plansze/3_osobowosc/Szczegoly.svelte';
  import SzczegolyPozostaleCechy from '../plansze/4_pozostale_cechy/Szczegoly.svelte';
  import SzczegolyZwrot from '../plansze/5_zwrot/Szczegoly.svelte';
  import SzczegolyCzegoNieWiemy from '../plansze/6_czego_nie_wiemy/Szczegoly.svelte';

  const zawartosc = [SzczegolyWstep, SzczegolyZgadnij, SzczegolyOsobowosc, SzczegolyPozostaleCechy, SzczegolyZwrot, SzczegolyCzegoNieWiemy];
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
  <Zawartosc />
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
    padding: 2rem 2.5rem 2rem 1.5rem;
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
    font-size: 0.8rem;
    margin-top: 0.7rem;
  }
  .panel :global(dd) {
    margin: 0.1rem 0 0;
  }
  .panel :global(.cecha) {
    font-weight: 500;
    margin: 0 0 0.3rem;
  }
  .panel h2 {
    font-family: var(--czcionka-ui);
    font-weight: 500;
    font-size: 1rem;
    margin-top: 0;
  }
</style>
