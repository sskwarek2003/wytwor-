<script>
  import { stan } from '../../stan.svelte.js';
  import { szczegoly } from '../../dane.js';
  import { srodekKolumny } from '../../wspolne/uklady.js';
  import { koloryKategorii } from '../../wspolne/kolory.js';
  import { NA, geometriaZgadywania, wartoscODPozycji, przychylnaKropka } from '../../wspolne/przypuszczenia.js';
  import WyborCechy from '../../wspolne/WyborCechy.svelte';
  import PrzyciskPrzejscia from '../../wspolne/PrzyciskPrzejscia.svelte';
  import { ETYKIETY, PYTANIE_O_CECHE } from '../../tresci.js';

  let { szer, wys } = $props();
  const { x, y, pytanieY, dno, krok, gora, r } = $derived(geometriaZgadywania(szer, wys));
  const [, pozostali, niebieski] = koloryKategorii();

  const cecha = $derived(szczegoly.cechy.find((c) => c.klucz === stan.cecha));
  const wartosci = $derived(cecha ? (stan.przypuszczenia[cecha.klucz] ?? [null, null, null]) : [null, null, null]);
  const wstaw = (wzor, w) => wzor.replace(/\{(\w+)\}/g, (_, k) => w[k]);
  const zDuzej = (t) => t.charAt(0).toUpperCase() + t.slice(1);

  const kolumny = $derived([0, 1, 2].map((k) => srodekKolumny(szer, wys, k + 1, 3)));
  const cy = (i) => dno - krok / 2 - i * krok;

  function ustaw(k, v) {
    const nowe = [...wartosci];
    nowe[k] = Math.max(0, Math.min(NA, v));
    stan.przypuszczenia[cecha.klucz] = nowe;
  }

  let ciagnie = $state(null);
  let podglad = $state(null);
  const zY = (e) => {
    const g = e.currentTarget.ownerSVGElement.getBoundingClientRect();
    const y = e.clientY - g.top;
    if (y >= dno) return 0;
    if (y <= gora) return 1;
    return wartoscODPozycji(Math.floor((y - gora) / krok) + 1);
  };
  function start(e, k) {
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}
    const v = zY(e);
    ustaw(k, v === wartosci[k] ? v - 1 : v);
    ciagnie = k;
  }
  function ruchKursora(e, k) {
    const v = zY(e);
    if (ciagnie === k) {
      if (v !== wartosci[k]) ustaw(k, v);
    } else podglad = { k, v };
  }
  function koniec() {
    ciagnie = null;
  }

  function klawisz(e, k) {
    const v = wartosci[k];
    const nowa = {
      ArrowUp: (v ?? 0) + 1,
      ArrowRight: (v ?? 0) + 1,
      ArrowDown: (v ?? 1) - 1,
      ArrowLeft: (v ?? 1) - 1,
      Home: 0,
      End: NA,
    }[e.key];
    if (nowa === undefined) return;
    e.preventDefault();
    ustaw(k, nowa);
  }
  const cosUstawione = $derived(wartosci.some((v) => v !== null));
  const tekstWartosci = (v) => (v === null ? ETYKIETY.zgadnijBrak : wstaw(ETYKIETY.zgadnijWartosc, { n: v }));
</script>

<WyborCechy />

<svg class="zgadywanie" width={szer} height={wys}>
  {#if cecha}
    <text class="pytanie" x={(x(1) + x(5)) / 2} y={pytanieY} text-anchor="middle">
      <tspan x={(x(1) + x(5)) / 2}>{zDuzej(PYTANIE_O_CECHE[cecha.klucz])}</tspan>
      <tspan class="instrukcja" x={(x(1) + x(5)) / 2} dy="1.45em">{ETYKIETY.instrukcjaZgadywania}</tspan>
    </text>

    {#each kolumny as sx, k}
      {@const v = wartosci[k]}
      {@const pv = podglad?.k === k && ciagnie === null ? podglad.v : null}
      <text class="etykieta" x={sx} y={cy(NA - 1) - r - 8 - 20} text-anchor="middle" aria-hidden="true">
        <tspan x={sx} class:pusta={v === null}>{v === null ? ETYKIETY.zgadnijPuste : wstaw(ETYKIETY.nZmKrotko, { n: v, m: NA })}</tspan>
        <tspan class="male" x={sx} dy="1.25em">{ETYKIETY.przychylnych}</tspan>
      </text>
      <g aria-hidden="true">
        {#each { length: NA } as _, i}
          {@const pelna = v !== null && przychylnaKropka(i, v)}
          {@const podgladana = pv !== null && przychylnaKropka(i, pv)}
          <circle
            cx={sx}
            cy={cy(i)}
            {r}
            class="kropka"
            class:pelna
            class:podglad={podgladana && !pelna}
            style:--niebieski={niebieski}
            style:--pozostali={pozostali}
          />
        {/each}
      </g>
      <text class="grupa" x={sx} y={dno + 22} text-anchor="middle" aria-hidden="true">{ETYKIETY.grupy[k]}</text>
      <rect
        class="pole"
        x={sx - Math.max(krok, 40)}
        y={cy(NA - 1) - krok / 2}
        width={Math.max(krok, 40) * 2}
        height={NA * krok + krok}
        role="slider"
        tabindex="0"
        aria-label="{ETYKIETY.grupy[k]} ({cecha.nazwa}): ile na 10 osób jest przychylnych SI"
        aria-valuemin="0"
        aria-valuemax={NA}
        aria-valuenow={v ?? undefined}
        aria-valuetext={tekstWartosci(v)}
        onpointerdown={(e) => start(e, k)}
        onpointermove={(e) => ruchKursora(e, k)}
        onpointerup={koniec}
        onpointercancel={koniec}
        onpointerleave={() => (podglad = null)}
        onkeydown={(e) => klawisz(e, k)}
      />
    {/each}
    <text class="tytul-osi" x={(x(1) + x(5)) / 2} y={dno + 48} text-anchor="middle">{cecha.nazwa} {ETYKIETY.wTejGrupie}</text>
  {:else}
    <text class="pytanie" x={szer / 2} y={wys * 0.45} text-anchor="middle">{ETYKIETY.wybierzCeche}</text>
  {/if}
</svg>

{#if cecha && cosUstawione}
  <div class="sprawdz" style:left="{(x(1) + x(5)) / 2}px" style:top="{dno + 86}px">
    <PrzyciskPrzejscia tekst={ETYKIETY.sprawdzPrzycisk} plansza={2} />
  </div>
{/if}

<style>
  .sprawdz {
    position: absolute;
    z-index: 3;
    transform: translate(-50%, -50%);
  }
  .zgadywanie {
    position: absolute;
    inset: 0;
    z-index: 2;
    pointer-events: none;
  }
  text {
    font-family: var(--czcionka-ui);
    fill: var(--tekst);
    pointer-events: none;
  }
  .pytanie {
    font-family: var(--czcionka-narracja);
    font-style: italic;
    font-size: 1.05rem;
    opacity: 0.9;
  }
  .instrukcja {
    font-style: normal;
    font-size: 0.9rem;
    opacity: 0.85;
  }
  .etykieta {
    font-size: 0.95rem;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
  .etykieta .male {
    font-size: 0.75rem;
    font-weight: 400;
  }
  .etykieta .pusta {
    opacity: 0.6;
  }
  .grupa {
    font-size: 0.85rem;
  }
  .tytul-osi {
    font-size: 0.85rem;
    opacity: 0.85;
  }
  .kropka {
    fill: var(--pozostali);
    fill-opacity: 0.65;
    stroke: var(--pozostali);
    stroke-width: 1.25;
    stroke-opacity: 0.75;
    transition: fill 150ms ease, stroke 150ms ease;
  }
  .kropka.pelna {
    fill: var(--niebieski);
    fill-opacity: 0.85;
    stroke: var(--niebieski);
    stroke-opacity: 1;
  }
  .kropka.podglad {
    fill: var(--niebieski);
    fill-opacity: 0.45;
    stroke: var(--niebieski);
    stroke-opacity: 0.8;
  }
  .pole {
    fill: transparent;
    pointer-events: auto;
    cursor: pointer;
    touch-action: none;
    outline: none;
  }
  .pole:focus-visible {
    stroke: var(--piasek);
    stroke-width: 1.5;
    stroke-dasharray: 4 4;
  }
  @media (prefers-reduced-motion: reduce) {
    .kropka {
      transition: none;
    }
  }
</style>
