<script>
  import { untrack } from 'svelte';
  import { stan } from '../../stan.svelte.js';
  import { szczegoly } from '../../dane.js';
  import { A3_WLACZONE, A2_WLACZONE } from '../../konfiguracja.js';
  import { geometriaStosow, STOSY } from '../../wspolne/stosy.js';
  import Pigulki from '../../wspolne/Pigulki.svelte';
  import DymekStosu from '../../wspolne/DymekStosu.svelte';
  import { ETYKIETY } from '../../tresci.js';
  import { kolumnyDoswiadczenia } from '../../wspolne/kategorie.js';
  import { koloryKategorii } from '../../wspolne/kolory.js';
  import { NA, kropkaWiersza } from '../../wspolne/przypuszczenia.js';
  import { harmonogram } from './przejscie.js';

  let { szer, wys, zmienna, przejscie = false } = $props();
  const g = $derived(geometriaStosow(szer, wys, 'zwrot', zmienna));
  const dosw = $derived(szczegoly.doswiadczenie[zmienna]);
  const liczbaKolumn = $derived(dosw.etykiety.length);
  const kol = $derived(kolumnyDoswiadczenia(zmienna, liczbaKolumn));
  const szerKolumny = $derived((g.x1 - g.x0) / liczbaKolumn);
  const pol = $derived((STOSY.wRzedzie / 2) * g.krok + 6);
  const wstaw = (wzor, w) => wzor.replace(/\{(\w+)\}/g, (_, k) => w[k]);
  const [, pozostali, niebieski] = koloryKategorii();

  const zPrzejscia = untrack(() => przejscie);
  const h = harmonogram(szczegoly.doswiadczenie.a1.n_kolumn);
  const poczatek = zPrzejscia ? h.startStosow : 700;
  const poStosie = (k) => (zPrzejscia ? (h.konceGrup[k] ?? h.koniec) : 700);
  const poPrzejsciu = zPrzejscia ? 0 : 700;

  const naDziesiec = $derived(kol.n.map((m, k) => (m > 0 ? Math.round((10 * kol.przychylni[k]) / m) : 0)));
  const rzad = $derived.by(() => {
    const srednica = 12;
    const odstep = 3;
    const skala = Math.min(1, (0.9 * szerKolumny) / (NA * srednica + (NA - 1) * odstep));
    return { r: (srednica * skala) / 2, krok: (srednica + odstep) * skala };
  });
  const cx = (k, i) => g.kolumny[k] + (i - (NA - 1) / 2) * rzad.krok;

  const PYTANIE = { a1: ETYKIETY.pytanieA1, a3: ETYKIETY.pytanieA3, a2: ETYKIETY.pytanieA2 };
  const opcje = [
    { klucz: 'a1', tekst: ETYKIETY.przelacznikA1 },
    ...(A3_WLACZONE ? [{ klucz: 'a3', tekst: ETYKIETY.przelacznikA3 }] : []),
    ...(A2_WLACZONE ? [{ klucz: 'a2', tekst: ETYKIETY.przelacznikA2 }] : []),
  ];

  let wskazany = $state(null);
  const dymek = $derived(
    wskazany !== null && wskazany < liczbaKolumn
      ? {
          lewo: g.kolumny[wskazany] - pol,
          prawo: g.kolumny[wskazany] + pol,
          y: (g.etykiety[wskazany] + g.podstawa) / 2,
          szer,
          tekst: wstaw(ETYKIETY.procentPrzychylnych, { p: kol.procent[wskazany] }),
        }
      : null,
  );
</script>

<p class="pytanie pojaw" style:bottom="{wys - g.pytanieDol}px" style:max-height="{g.pytanieWys}px" style:animation-delay="{poczatek}ms">{PYTANIE[zmienna]}</p>

<svg class="warstwa" width={szer} height={wys} style:--niebieski={niebieski} style:--pozostali={pozostali}>
  <g aria-hidden="true">
    <line class="dno pojaw" x1={g.x0} x2={g.x1} y1={g.podstawa + 3} y2={g.podstawa + 3} style:animation-delay="{poczatek}ms" />
    {#each kol.n as m, k}
      <g class="pojaw" style:animation-delay="{poStosie(k)}ms">
        <text class="etykieta" x={g.kolumny[k]} y={g.etykiety[k] + 14} text-anchor="middle">
          <tspan x={g.kolumny[k]}>{wstaw(ETYKIETY.nZmKrotko, { n: kol.przychylni[k], m })}</tspan>
          <tspan class="male" x={g.kolumny[k]} dy="1.25em">{ETYKIETY.przychylnych}</tspan>
        </text>
        <g class="rzad">
          {#each { length: NA } as _, i}
            <circle cx={cx(k, i)} cy={g.podstawa + g.rzadY} r={rzad.r} class:pelna={kropkaWiersza(i, naDziesiec[k])} />
          {/each}
        </g>
        <text class="na-dziesiec" x={g.kolumny[k]} y={g.podstawa + g.rzadTekstY} text-anchor="middle">{wstaw(ETYKIETY.okNz10, { n: naDziesiec[k] })}</text>
      </g>
    {/each}
  </g>
  {#each kol.n as m, k}
    <rect
      class="pole"
      x={g.kolumny[k] - pol}
      y={g.etykiety[k]}
      width={pol * 2}
      height={g.podstawa - g.etykiety[k] + 4}
      tabindex="0"
      role="img"
      aria-label="{dosw.etykiety[k]}: {wstaw(ETYKIETY.nZm, { n: kol.przychylni[k], m })} ({kol.procent[k]}%), {wstaw(ETYKIETY.okNz10, { n: naDziesiec[k] })}"
      onmouseenter={() => (wskazany = k)}
      onfocus={() => (wskazany = k)}
      onmouseleave={() => (wskazany = null)}
      onblur={() => (wskazany = null)}
    />
  {/each}
</svg>
{#if dymek}<DymekStosu {...dymek} />{/if}

<div class="kolumny pojaw" aria-hidden="true" style:animation-delay="{poczatek}ms">
  {#each dosw.etykiety as etykieta, i}
    <div class="kolumna" style:left="{g.kolumny[i]}px" style:top="{g.podstawa + g.odpowiedziY}px" style:width="{szerKolumny * 0.94}px">{etykieta}</div>
  {/each}
</div>

{#if opcje.length > 1 && !przejscie}
  <div class="przelacznik-osi pojaw" style:top="{g.podstawa + g.pigulkiY}px" style:animation-delay="{poPrzejsciu}ms">
    <Pigulki etykieta={ETYKIETY.porownaj} {opcje} wybrana={zmienna} onwybierz={(k) => (stan.os4 = k)} opis="Wybierz pytanie o doświadczenie z SI" />
  </div>
{/if}

<style>
  .warstwa {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 2;
  }
  .pojaw {
    animation: pojaw 400ms ease backwards;
  }
  .pytanie {
    position: absolute;
    left: 24px;
    right: 24px;
    margin: 0;
    text-align: center;
    line-height: 1.35;
    z-index: 3;
    pointer-events: none;
    font-family: var(--czcionka-narracja);
    font-style: italic;
    font-size: 1.05rem;
  }
  .przelacznik-osi {
    position: absolute;
    left: 24px;
    right: 24px;
    z-index: 3;
  }
  text {
    font-family: var(--czcionka-ui);
    fill: var(--tekst);
  }
  .etykieta {
    font-size: 0.85rem;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
  .etykieta .male {
    font-size: 0.75rem;
    font-weight: 400;
    opacity: 0.9;
  }
  .rzad circle {
    fill: var(--pozostali);
    fill-opacity: 0.14;
    stroke: var(--pozostali);
    stroke-width: 1;
    stroke-opacity: 0.22;
  }
  .rzad circle.pelna {
    fill: var(--niebieski);
    fill-opacity: 0.72;
    stroke: var(--niebieski);
    stroke-opacity: 0.9;
  }
  .na-dziesiec {
    fill: var(--niebieski);
    font-size: 0.75rem;
    font-variant-numeric: tabular-nums;
  }
  .dno {
    stroke: rgba(232, 241, 242, 0.3);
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
  .kolumny {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 2;
  }
  .kolumna {
    position: absolute;
    transform: translateX(-50%);
    text-align: center;
    font-family: var(--czcionka-ui);
    font-size: 0.75rem;
    line-height: 1.25;
  }
  @keyframes pojaw {
    from {
      opacity: 0;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .pojaw {
      animation: none;
    }
  }
</style>
