<script>
  import { onMount } from 'svelte';
  import { szczegoly } from '../dane.js';
  import { POJECIA, KATEGORIE } from '../tresci.js';
  import { koloryKategorii } from './kolory.js';
  import { KATEGORIE_POSTAWY } from '../konfiguracja.js';
  import Tekst from './Tekst.svelte';

  let { wariant, id, kotwica, onzamknij } = $props();
  const T = POJECIA[wariant];
  const W = POJECIA.wspolne;

  const SZEROKOSC = 320;
  const MARGINES = 12;
  const WASKIE = 640;

  let karta = $state();
  let wysokosc = $state(0);
  let okno = $state({ w: 0, h: 0 });
  let rect = $state(null);

  function zmierz() {
    okno = { w: window.innerWidth, h: window.innerHeight };
    rect = kotwica?.getBoundingClientRect() ?? null;
  }

  const waskie = $derived(okno.w < WASKIE);
  const pozycja = $derived.by(() => {
    if (!rect || waskie) return null;
    const left = Math.min(Math.max(rect.left + rect.width / 2 - SZEROKOSC / 2, MARGINES), okno.w - SZEROKOSC - MARGINES);
    let top = rect.bottom + 10;
    if (top + wysokosc > okno.h - MARGINES) top = Math.max(MARGINES, rect.top - 10 - wysokosc);
    return { left, top };
  });

  onMount(() => {
    zmierz();
    function klawisz(e) {
      if (e.key !== 'Escape') return;
      e.preventDefault();
      onzamknij(true);
    }
    function klik(e) {
      if (karta?.contains(e.target) || kotwica?.contains(e.target)) return;
      onzamknij(false);
    }
    window.addEventListener('keydown', klawisz, true);
    document.addEventListener('pointerdown', klik, true);
    window.addEventListener('resize', zmierz);
    window.addEventListener('scroll', zmierz, { passive: true });
    return () => {
      window.removeEventListener('keydown', klawisz, true);
      document.removeEventListener('pointerdown', klik, true);
      window.removeEventListener('resize', zmierz);
      window.removeEventListener('scroll', zmierz);
    };
  });

  function doBody(wezel) {
    document.body.appendChild(wezel);
    return { destroy: () => wezel.remove() };
  }

  const kolory = koloryKategorii();
  const [d, g] = KATEGORIE_POSTAWY.progi;
  const odcinki = [(d - 1) / 4, (g - d) / 4, (5 - g) / 4];
  const kropki = Array.from({ length: 12 }, (_, i) => {
    const kat = (-60 + (120 * i) / 11) * (Math.PI / 180);
    return { x: 70 - 46 * Math.cos(kat), y: 46 + 40 * Math.sin(kat) };
  });
  const srednia = { x: 170, y: 46 };

  const IKONY = {
    intelekt: ['M10 3a5 5 0 0 0-3 9v2h6v-2a5 5 0 0 0-3-9z', 'M8 17h4'],
    sumiennosc: ['M3.5 6l1.5 1.5L7.5 5', 'M10 6.5h6.5', 'M3.5 12.5l1.5 1.5 2.5-2.5', 'M10 13h6.5'],
    ekstrawersja: ['M7 4.5a2.5 2.5 0 1 1 0 5a2.5 2.5 0 1 1 0-5', 'M13.5 4.5a2.5 2.5 0 1 1 0 5a2.5 2.5 0 1 1 0-5', 'M2.5 16c.5-3 2.4-4.5 4.5-4.5s4 1.5 4.5 4.5', 'M11.4 12c.6-.3 1.3-.5 2.1-.5 2.1 0 4 1.5 4.5 4.5'],
    ugodowosc: ['M7.5 6a4 4 0 1 1 0 8a4 4 0 1 1 0-8', 'M12.5 6a4 4 0 1 1 0 8a4 4 0 1 1 0-8'],
    stabilnosc: ['M3 9c2-2 4.3-2 7 0s5 2 7 0', 'M3 14h14'],
  };
</script>

<div
  bind:this={karta}
  use:doBody
  bind:clientHeight={wysokosc}
  {id}
  class="karta"
  class:dolna={waskie}
  role="dialog"
  aria-labelledby="{id}-tytul"
  style:left={pozycja ? `${pozycja.left}px` : null}
  style:top={pozycja ? `${pozycja.top}px` : null}
  style:width={waskie ? null : `${SZEROKOSC}px`}
>
  <button class="zamknij" aria-label={W.zamknij} onclick={() => onzamknij(true)}>×</button>
  <h3 id="{id}-tytul">{T.tytul}</h3>

  {#if wariant === 'piatka'}
    <ul class="cechy">
      {#each szczegoly.cechy as c}
        <li>
          <svg class="ikona" viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
            {#each IKONY[c.klucz] as d}<path {d} />{/each}
          </svg>
          <div>
            <span class="nazwa">{c.nazwa}</span>
            <Tekst tekst={T.cechy[c.klucz]} opis="opis cechy" znacznik="span" />
            {#if c.klucz === 'stabilnosc'}<span class="adnotacja">{T.stabilnoscAdnotacja}</span>{/if}
          </div>
        </li>
      {/each}
    </ul>
    <p class="mikro">{T.mikro}</p>
  {:else}
    <svg class="schemat" viewBox="0 0 280 104" aria-hidden="true">
      {#each kropki as k}
        <line x1={k.x} y1={k.y} x2={srednia.x} y2={srednia.y} />
        <circle class="pozycja" cx={k.x} cy={k.y} r="3" />
      {/each}
      <circle class="srednia" cx={srednia.x} cy={srednia.y} r="6" />
      <text x={srednia.x + 14} y={srednia.y} dy="0.32em">{T.srednia}</text>
      <text class="male" x="47" y="100" text-anchor="middle">{T.pozycje}</text>
    </svg>
    <div class="pasek" aria-hidden="true">
      <div class="odcinki">
        {#each odcinki as o, i}<span style:width="{o * 100}%" style:background={kolory[i]}></span>{/each}
      </div>
      <div class="liczby">{#each [1, 2, 3, 4, 5] as w}<span>{w}</span>{/each}</div>
      <div class="konce">
        {#each KATEGORIE as k, i}<span style:width="{odcinki[i] * 100}%">{k}</span>{/each}
      </div>
    </div>
    <div class="opis"><Tekst tekst={T.opis} opis="opis ATTARI" /></div>
    <p class="mikro">{T.zrodlo}</p>
  {/if}

  <p class="samoopis">{W.samoopis}</p>
</div>

<style>
  .karta {
    position: fixed;
    z-index: 40;
    box-sizing: border-box;
    padding: 1rem 1.1rem 0.9rem;
    background: rgba(5, 15, 24, 0.86);
    -webkit-backdrop-filter: blur(6px);
    backdrop-filter: blur(6px);
    border: 1px solid rgba(217, 194, 154, 0.7);
    border-radius: 8px;
    font-family: var(--czcionka-ui);
    font-size: 0.82rem;
    line-height: 1.45;
    color: var(--tekst);
    text-align: left;
    animation: wejscie 220ms ease-out;
  }
  .karta.dolna {
    left: 0;
    right: 0;
    bottom: 0;
    max-height: 60vh;
    overflow-y: auto;
    border-radius: 10px 10px 0 0;
    border-bottom: none;
  }
  @keyframes wejscie {
    from {
      opacity: 0;
      transform: translateY(8px);
    }
  }
  h3 {
    margin: 0 1.6rem 0.6rem 0;
    font-family: var(--czcionka-narracja);
    font-weight: 600;
    font-size: 1.05rem;
  }
  .zamknij {
    position: absolute;
    top: 0.45rem;
    right: 0.5rem;
    width: 28px;
    height: 28px;
    border: none;
    background: none;
    color: var(--tekst);
    font-size: 1.2rem;
    line-height: 1;
    cursor: pointer;
    opacity: 0.8;
  }
  .zamknij:hover {
    opacity: 1;
  }
  .zamknij:focus-visible {
    outline: 2px solid var(--tekst);
    outline-offset: 1px;
  }
  .cechy {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .cechy li {
    display: flex;
    gap: 0.6rem;
    align-items: flex-start;
    padding: 0.35rem 0;
  }
  .ikona {
    flex: none;
    margin-top: 2px;
    fill: none;
    stroke: var(--piasek);
    stroke-width: 1.5;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .nazwa {
    display: block;
    font-weight: 500;
  }
  .adnotacja {
    display: block;
    margin-top: 0.1rem;
    font-size: 0.75rem;
    color: var(--piasek);
  }
  .mikro {
    margin: 0.6rem 0 0;
    font-size: 0.75rem;
    opacity: 0.8;
  }
  .samoopis {
    margin: 0.6rem 0 0;
    padding-top: 0.5rem;
    border-top: 1px solid rgba(232, 241, 242, 0.15);
    font-family: var(--czcionka-narracja);
    font-style: italic;
    font-size: 0.85rem;
  }
  .schemat {
    display: block;
    width: 100%;
    height: auto;
    margin-bottom: 0.4rem;
  }
  .schemat line {
    stroke: rgba(232, 241, 242, 0.25);
    stroke-width: 0.8;
  }
  .schemat .pozycja {
    fill: rgba(232, 241, 242, 0.75);
  }
  .schemat .srednia {
    fill: var(--piasek);
  }
  .schemat text {
    fill: var(--tekst);
    font-family: var(--czcionka-ui);
    font-size: 12px;
  }
  .schemat .male {
    font-size: 10px;
    opacity: 0.8;
  }
  .pasek {
    margin: 0.2rem 0 0.7rem;
  }
  .odcinki {
    display: flex;
    height: 8px;
    border-radius: 4px;
    overflow: hidden;
  }
  .liczby,
  .konce {
    display: flex;
    justify-content: space-between;
    font-size: 0.72rem;
    font-variant-numeric: tabular-nums;
  }
  .liczby {
    margin-top: 0.2rem;
  }
  .konce {
    opacity: 0.85;
    justify-content: flex-start;
  }
  .konce span {
    text-align: center;
  }
  .opis :global(p) {
    margin: 0;
  }
  @media (prefers-reduced-motion: reduce) {
    .karta {
      animation: none;
    }
  }
</style>
