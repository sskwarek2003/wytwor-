<script>
  import { punkty, szczegoly } from '../dane.js';
  import { fade } from 'svelte/transition';
  import { PUNKT } from '../konfiguracja.js';
  import { ETYKIETY } from '../tresci.js';
  import { skalaKoloru } from './kolory.js';
  import { grupyCechy } from './kategorie.js';
  import { geometriaStosow, stosyCechy, STOSY } from './stosy.js';
  import DymekStosu from './DymekStosu.svelte';

  let { szer, wys, wybrana, ruch } = $props();
  const kolor = skalaKoloru();
  const wstaw = (wzor, w) => wzor.replace(/\{(\w+)\}/g, (_, k) => w[k]);

  const g = $derived(geometriaStosow(szer, wys, 'cechy'));
  const srodki = $derived(g.kolumny(3));
  const wiersze = $derived(
    szczegoly.cechy.map((c, r) => ({ cecha: c, r, dane: grupyCechy(c.klucz), xy: stosyCechy(g, c.klucz, r), w: g.wiersze[r] })),
  );
  const pol = $derived((STOSY.wRzedzie / 2) * g.krok + 6);

  let dymek = $state(null);
  const pokaz = (x, w, procent) =>
    (dymek = { lewo: x - pol, prawo: x + pol, y: (w.etykietaY + w.podstawa) / 2, szer, tekst: wstaw(ETYKIETY.procentPrzychylnych, { p: procent }) });
</script>

<svg class="stosy" width={szer} height={wys} out:fade|global={{ duration: ruch ? 400 : 0 }}>
  <g aria-hidden="true">
    <text class="naglowek dopisek" style:transform="translate({STOSY.lewo}px, {g.naglowekY}px)">{ETYKIETY.wTejGrupie}</text>
    {#each ETYKIETY.grupy as n, k}
      {#if g.waskie}
        <text class="naglowek" text-anchor="middle" style:transform="translate({srodki[k]}px, {g.naglowekY}px)">
          <tspan x="0" dy="-1.15em">{n.split(' ')[0]}</tspan><tspan x="0" dy="1.15em">{n.split(' ').slice(1).join(' ')}</tspan>
        </text>
      {:else}
        <text class="naglowek" text-anchor="middle" style:transform="translate({srodki[k]}px, {g.naglowekY}px)">{n}</text>
      {/if}
    {/each}
  </g>
  {#each wiersze as { cecha, r, dane, xy, w } (cecha.klucz)}
    <g aria-hidden="true">
      {#if r > 0}
        <line class="linia" x1={STOSY.lewo} x2={g.x1} y1="0" y2="0" style:transform="translateY({w.gora}px)" />
      {/if}
      <text class="nazwa" dy="0.35em" style:transform="translate({STOSY.lewo}px, {(w.gora + w.dol) / 2}px)">{cecha.nazwa}</text>
      {#each [0, 1, 2] as k}
        <text class="etykieta" text-anchor="middle" style:transform="translate({srodki[k]}px, {w.etykietaY}px)">
          {#if g.waskie}
            <tspan x="0" dy="-1.05em">{wstaw(ETYKIETY.nZmKrotko, { n: dane.przychylni[k], m: dane.n[k] })}</tspan><tspan x="0" dy="1.05em">{ETYKIETY.przychylnych}</tspan>
          {:else}
            {wstaw(ETYKIETY.nZm, { n: dane.przychylni[k], m: dane.n[k] })}
          {/if}
        </text>
      {/each}
    </g>
    <g class="kropki" class:ukryte={cecha.klucz === wybrana} aria-hidden="true">
      {#each punkty as p, i (p.id)}
        <circle
          r={PUNKT.promien}
          fill={kolor(p.attari)}
          fill-opacity={PUNKT.krycie}
          stroke={PUNKT.obrys}
          stroke-width={PUNKT.grubosc_obrysu}
          style:transform="translate({xy[i].x}px, {xy[i].y}px)"
        />
      {/each}
    </g>
    {#each [0, 1, 2] as k}
      <rect
        class="pole"
        x={srodki[k] - pol}
        y={w.etykietaY - 16 - (g.waskie ? 13 : 0)}
        width={pol * 2}
        height={w.podstawa - w.etykietaY + 16 + 2 + (g.waskie ? 13 : 0)}
        tabindex="0"
        role="img"
        aria-label="{cecha.nazwa}, {ETYKIETY.grupy[k]}: {wstaw(ETYKIETY.nZm, { n: dane.przychylni[k], m: dane.n[k] })} ({dane.procent[k]}%)"
        onmouseenter={() => pokaz(srodki[k], w, dane.procent[k])}
        onfocus={() => pokaz(srodki[k], w, dane.procent[k])}
        onmouseleave={() => (dymek = null)}
        onblur={() => (dymek = null)}
      />
    {/each}
  {/each}
</svg>
{#if dymek}<DymekStosu {...dymek} />{/if}

<style>
  .stosy {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 2;
    animation: pojaw 600ms ease 300ms backwards;
  }
  @keyframes pojaw {
    from {
      opacity: 0;
    }
  }
  text {
    font-family: var(--czcionka-ui);
    fill: var(--tekst);
  }
  .nazwa {
    font-family: var(--czcionka-narracja);
    font-size: 1rem;
  }
  .naglowek {
    font-size: 0.85rem;
  }
  .dopisek {
    opacity: 0.75;
  }
  .etykieta {
    font-size: 0.78rem;
    opacity: 0.9;
    font-variant-numeric: tabular-nums;
  }
  .linia {
    stroke: rgba(232, 241, 242, 0.14);
  }
  .kropki {
    transition: opacity 400ms ease;
  }
  .kropki.ukryte {
    opacity: 0;
  }
  .pole {
    fill: transparent;
    pointer-events: all;
    outline: none;
  }
  .pole:focus-visible {
    stroke: var(--tekst);
    stroke-width: 1.5;
    stroke-dasharray: 3 3;
  }
  @media (prefers-reduced-motion: reduce) {
    .stosy {
      animation: none;
    }
    .kropki {
      transition: none;
    }
  }
</style>
