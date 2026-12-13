<script>
  import { stan } from '../../stan.svelte.js';
  import { szczegoly } from '../../dane.js';
  import { A3_WLACZONE, A2_WLACZONE } from '../../konfiguracja.js';
  import { skaleWykresu } from '../../wspolne/skale.js';
  import Osie from '../../wspolne/Osie.svelte';
  import { ETYKIETY } from '../../tresci.js';
  import { srodekKolumny } from '../../wspolne/uklady.js';

  let { szer, wys, cecha, zmienna, pokazKolumny } = $props();
  const { x, y } = $derived(skaleWykresu(szer, wys));
  const dosw = $derived(szczegoly.doswiadczenie[zmienna]);
  const nazwaCechy = $derived(szczegoly.cechy.find((c) => c.klucz === cecha).nazwa);
  const t = $derived(stan.suwak4);
  const liczbaKolumn = $derived(dosw.etykiety.length);
  const szerKolumny = $derived(((x(5) - x(1)) / liczbaKolumn) * 0.94);
  const kryciaCechy = $derived(pokazKolumny ? Math.max(0, 1 - 2 * t) : 0);
  const kryciaKolumn = $derived(pokazKolumny ? Math.max(0, 2 * t - 1) : 0);

  const PYTANIE = { a1: ETYKIETY.pytanieA1, a3: ETYKIETY.pytanieA3, a2: ETYKIETY.pytanieA2 };
</script>

{#if A3_WLACZONE || A2_WLACZONE}
  <div class="przelacznik-osi" role="group" aria-label="Wybierz pytanie o doświadczenie z SI">
    <button aria-pressed={zmienna === 'a1'} onclick={() => (stan.os4 = 'a1')}>{ETYKIETY.przelacznikA1}</button>
    {#if A3_WLACZONE}
      <button aria-pressed={zmienna === 'a3'} onclick={() => (stan.os4 = 'a3')}>{ETYKIETY.przelacznikA3}</button>
    {/if}
    {#if A2_WLACZONE}
      <button aria-pressed={zmienna === 'a2'} onclick={() => (stan.os4 = 'a2')}>{ETYKIETY.przelacznikA2}</button>
    {/if}
  </div>
{/if}

<p class="pytanie" style:opacity={kryciaKolumn}>{PYTANIE[zmienna]}</p>

<svg class="warstwa" width={szer} height={wys} aria-hidden="true">
  <Osie {szer} {wys} etykietaX={nazwaCechy} kryciaX={kryciaCechy} />
</svg>

<div class="kolumny" style:opacity={kryciaKolumn} aria-hidden={kryciaKolumn === 0}>
  {#each dosw.etykiety as etykieta, i}
    <div class="kolumna" style:left="{srodekKolumny(szer, wys, i + 1, liczbaKolumn)}px" style:top="{y(1) + 10}px" style:width="{szerKolumny}px">
      <span class="odpowiedz">{etykieta}</span>
      <span class="n">n = {dosw.n_kolumn[i]}</span>
    </div>
  {/each}
</div>

<div class="suwak" style:top="{y(1) + 92}px" style:left="{x(1)}px" style:width="{x(5) - x(1)}px">
  <span>{nazwaCechy}</span>
  <input
    type="range"
    min="0"
    max="1"
    step="0.01"
    bind:value={stan.suwak4}
    aria-label="Przesuń oś: od cechy {nazwaCechy} do doświadczenia z SI"
  />
  <span>{ETYKIETY.suwakPrawy}</span>
</div>

<style>
  .warstwa {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 2;
  }
  .przelacznik-osi {
    position: absolute;
    top: 40px;
    left: 0;
    right: 0;
    display: flex;
    justify-content: center;
    gap: 1.4rem;
    z-index: 3;
  }
  .przelacznik-osi button {
    font-family: var(--czcionka-ui);
    font-size: 0.85rem;
    color: var(--tekst);
    opacity: 0.7;
    background: none;
    border: none;
    border-bottom: 1px solid transparent;
    padding: 0.2rem 0.1rem;
    cursor: pointer;
  }
  .przelacznik-osi button[aria-pressed='true'] {
    opacity: 1;
    border-bottom-color: var(--tekst);
  }
  .przelacznik-osi button:focus-visible {
    outline: 2px solid var(--tekst);
    outline-offset: 2px;
  }
  .pytanie {
    position: absolute;
    top: 72px;
    left: 0;
    right: 0;
    margin: 0;
    text-align: center;
    font-family: var(--czcionka-narracja);
    font-style: italic;
    font-size: 1.05rem;
    z-index: 3;
    pointer-events: none;
  }
  .kolumny {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 2;
  }
  .kolumna {
    position: absolute;
    transform: translateX(-50%);
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    font-family: var(--czcionka-ui);
    font-size: 0.75rem;
    line-height: 1.25;
  }
  .n {
    margin-top: 0.25rem;
    opacity: 0.75;
    font-variant-numeric: tabular-nums;
  }
  .suwak {
    position: absolute;
    display: flex;
    align-items: center;
    gap: 0.8rem;
    font-family: var(--czcionka-ui);
    font-size: 0.78rem;
    z-index: 3;
  }
  .suwak span {
    opacity: 0.8;
    white-space: nowrap;
  }
  input[type='range'] {
    flex: 1;
    height: 22px;
    margin: 0;
    background: transparent;
    -webkit-appearance: none;
    appearance: none;
    cursor: pointer;
  }
  input[type='range']::-webkit-slider-runnable-track {
    height: 2px;
    background: rgba(232, 241, 242, 0.35);
    border-radius: 1px;
  }
  input[type='range']::-moz-range-track {
    height: 2px;
    background: rgba(232, 241, 242, 0.35);
    border-radius: 1px;
  }
  input[type='range']::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 14px;
    height: 14px;
    margin-top: -6px;
    border-radius: 50%;
    background: var(--tekst);
    border: none;
  }
  input[type='range']::-moz-range-thumb {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: var(--tekst);
    border: none;
  }
  input[type='range']:focus {
    outline: none;
  }
  input[type='range']:focus-visible::-webkit-slider-thumb {
    box-shadow: 0 0 0 3px rgba(5, 15, 24, 0.9), 0 0 0 5px var(--tekst);
  }
  input[type='range']:focus-visible::-moz-range-thumb {
    box-shadow: 0 0 0 3px rgba(5, 15, 24, 0.9), 0 0 0 5px var(--tekst);
  }
</style>
