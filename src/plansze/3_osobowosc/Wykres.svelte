<script>
  import { stan } from '../../stan.svelte.js';
  import { szczegoly } from '../../dane.js';
  import { CECHA_DOMYSLNA } from '../../konfiguracja.js';
  import { skaleWykresu, MARGINES_OSOBOWOSC } from '../../wspolne/skale.js';
  import Osie from '../../wspolne/Osie.svelte';
  import WyborCechy from '../../wspolne/WyborCechy.svelte';
  import PrzyciskPrzejscia from '../../wspolne/PrzyciskPrzejscia.svelte';
  import { ETYKIETY } from '../../tresci.js';
  import { srodekKolumny } from '../../wspolne/uklady.js';
  import { grupyCechy, osoby } from '../../wspolne/kategorie.js';
  import { koloryKategorii } from '../../wspolne/kolory.js';
  import { fade } from 'svelte/transition';
  import { zablokowana, odslon } from './bramka.js';
  import { NA, formaWerdyktu, geometriaNaglowka, kropkaWiersza, werdyktPrzypuszczenia } from '../../wspolne/przypuszczenia.js';

  let { szer, wys, cecha, ruch } = $props();
  const M = MARGINES_OSOBOWOSC;
  const { x, y } = $derived(skaleWykresu(szer, wys, M));
  const dane = $derived(szczegoly.cechy.find((c) => c.klucz === cecha));
  const grupy = $derived(grupyCechy(cecha));
  const [, pozostali, niebieski] = koloryKategorii();
  const twoje = $derived(stan.przypuszczenia[cecha] ?? [null, null, null]);
  const zablokowane = $derived(zablokowana(cecha));
  const naDziesiec = $derived(grupy.n.map((n, k) => Math.round((10 * grupy.przychylni[k]) / n)));
  const wstaw = (wzor, w) => wzor.replace(/\{(\w+)\}/g, (_, k) => w[k]);

  const pas = $derived((x(5) - x(1)) / 3);
  const g = $derived(geometriaNaglowka(pas));
  const xGrupy = (k) => srodekKolumny(szer, wys, k + 1, 3, M) - g.szerokoscGrupy / 2;
  const cx = (k, i) => xGrupy(k) + g.r + i * g.krok;
  const liczbaX = (k) => xGrupy(k) + g.szerokoscGrupy;
  const rozmiarLiczby = $derived(`${0.75 * g.skala}rem`);

  const kropkiRzeczywistosciY = $derived(y(5) - 80);
  const kropkiTwojeY = $derived(kropkiRzeczywistosciY + 19);
  const werdyktY = $derived(kropkiTwojeY + 36);

  const werdykt = (k) => werdyktPrzypuszczenia(naDziesiec[k], twoje[k]);
  const tekstWerdyktu = (w) => {
    if (w.typ === 'trafione') return ETYKIETY.trafione;
    if (w.typ === 'brak') return '';
    const kierunek = w.typ === 'za-mało' ? ETYKIETY.zaMal : ETYKIETY.zaDuzo;
    const forma = formaWerdyktu(w.n);
    if (forma === 'jedna') return wstaw(ETYKIETY.werdyktJedna, { kierunek });
    if (forma === 'kilka') return wstaw(ETYKIETY.werdyktKilka, { n: w.n, kierunek });
    return wstaw(ETYKIETY.werdyktWiele, { kierunek });
  };
</script>

<WyborCechy domyslna={CECHA_DOMYSLNA} />

<svg class="warstwa" width={szer} height={wys} aria-hidden="true">
  <Osie {szer} {wys} kolumny margines={M} />
  {#key cecha}
    <g class="kolumny" class:wjazd={ruch} style:--niebieski={niebieski} style:--pozostali={pozostali}>
      <text class="nazwa-rzedu" x="12" y={kropkiRzeczywistosciY + 4}>{ETYKIETY.rzeczywistosc}</text>
      <text class="nazwa-rzedu" x="12" y={kropkiTwojeY + 4}>{ETYKIETY.twojeEtykieta}</text>

      {#each [0, 1, 2] as k}
        {@const sx = srodekKolumny(szer, wys, k + 1, 3, M)}
        {@const w = werdykt(k)}
        {#if zablokowane}
          <text class="liczba-rzedu rzeczywistosc ukryta" x={xGrupy(k) + g.szerokoscRzedu / 2} y={kropkiRzeczywistosciY + 4} text-anchor="middle" style:font-size={rozmiarLiczby}>?</text>
        {:else}
          <g class="odslona" class:ruch>
            <g class="rzad rzeczywistosc">
              {#each { length: NA } as _, i}
                <circle cx={cx(k, i)} cy={kropkiRzeczywistosciY} r={g.r} class:pelna={kropkaWiersza(i, naDziesiec[k])} />
              {/each}
            </g>
            <text class="liczba-rzedu rzeczywistosc" x={liczbaX(k)} y={kropkiRzeczywistosciY + 4} text-anchor="end" style:font-size={rozmiarLiczby}>{wstaw(ETYKIETY.nZmKrotko, { n: naDziesiec[k], m: NA })}</text>
          </g>
        {/if}

        <g class="rzad twoje" class:brak={twoje[k] === null}>
          {#each { length: NA } as _, i}
            <circle cx={cx(k, i)} cy={kropkiTwojeY} r={g.r} class:pelna={twoje[k] !== null && kropkaWiersza(i, twoje[k])} />
          {/each}
        </g>
        <text class="liczba-rzedu twoje" x={liczbaX(k)} y={kropkiTwojeY + 4} text-anchor="end" style:font-size={rozmiarLiczby}>{twoje[k] === null ? '?' : wstaw(ETYKIETY.nZmKrotko, { n: twoje[k], m: NA })}</text>

        {#if twoje[k] !== null}
          <text class="werdykt" x={sx} y={werdyktY} text-anchor="middle">{tekstWerdyktu(w)}</text>
        {/if}

        <text class="grupa" x={sx} y={y(1) + 22} text-anchor="middle">{ETYKIETY.grupy[k]}</text>
        <text class="n" x={sx} y={y(1) + 40} text-anchor="middle">{osoby(grupy.n[k])}</text>
      {/each}
    </g>
  {/key}
  <text class="tytul-osi" x={(x(1) + x(5)) / 2} y={y(1) + 66} text-anchor="middle">{dane.nazwa} {ETYKIETY.wTejGrupie}</text>
</svg>

{#if zablokowane}
  <div
    class="bramka"
    style:left="{(x(1) + x(5)) / 2}px"
    style:top="{(y(1) + y(5)) / 2}px"
    in:fade={{ duration: ruch ? 300 : 0 }}
    out:fade={{ duration: ruch ? 300 : 0 }}
  >
    <p>{ETYKIETY.bramkaTekst}</p>
    <div class="przyciski">
      <PrzyciskPrzejscia tekst={ETYKIETY.zgadnijNajpierw} plansza={1} przed={() => (stan.cecha = cecha)} glowny />
      <button type="button" class="link" onclick={() => odslon(cecha)}>{ETYKIETY.pokazWyniki}</button>
    </div>
  </div>
{/if}

<style>
  .warstwa {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 2;
  }
  .bramka {
    position: absolute;
    z-index: 3;
    transform: translate(-50%, -50%);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.9rem;
    padding: 1.4rem 1.8rem;
    border-radius: 12px;
    background: rgba(5, 15, 24, 0.55);
    white-space: nowrap;
  }
  .bramka p {
    margin: 0;
    font-family: var(--czcionka-narracja);
    font-size: 1.15rem;
  }
  .przyciski {
    display: flex;
    align-items: center;
    gap: 1.1rem;
  }
  .link {
    padding: 0.2rem 0;
    border: none;
    background: none;
    color: var(--tekst);
    opacity: 0.75;
    font-family: var(--czcionka-ui);
    font-size: 0.8rem;
    text-decoration: underline;
    text-underline-offset: 3px;
    cursor: pointer;
  }
  .link:hover,
  .link:focus-visible {
    opacity: 1;
  }
  .link:focus-visible {
    outline: 2px solid var(--tekst);
    outline-offset: 3px;
  }
  .odslona.ruch {
    animation: odslona 700ms ease backwards;
  }
  @keyframes odslona {
    from {
      opacity: 0;
    }
  }
  .ukryta {
    opacity: 0.6;
  }
  @media (prefers-reduced-motion: reduce) {
    .kolumny.wjazd {
      animation: none;
      opacity: 1;
    }
    .odslona.ruch {
      animation: none;
    }
  }
  text {
    font-family: var(--czcionka-ui);
    fill: var(--tekst);
  }
  .nazwa-rzedu {
    font-size: 0.75rem;
    opacity: 0.9;
  }
  .liczba-rzedu {
    font-weight: 400;
    font-variant-numeric: tabular-nums;
    opacity: 0.95;
  }
  .liczba-rzedu.rzeczywistosc {
    fill: var(--niebieski);
  }
  .liczba-rzedu.twoje {
    fill: var(--piasek);
  }
  .grupa {
    font-size: 0.85rem;
  }
  .n {
    font-size: 0.75rem;
    opacity: 0.75;
    font-variant-numeric: tabular-nums;
  }
  .tytul-osi {
    font-size: 0.85rem;
    opacity: 0.85;
  }
  .kolumny.wjazd {
    opacity: 0;
    animation: pojaw 600ms 900ms ease forwards;
  }
  @keyframes pojaw {
    to {
      opacity: 1;
    }
  }
  .rzad circle {
    fill: var(--pozostali);
    fill-opacity: 0.14;
    stroke: var(--pozostali);
    stroke-width: 1;
    stroke-opacity: 0.22;
  }
  .rzad.rzeczywistosc circle.pelna {
    fill: var(--niebieski);
    fill-opacity: 0.72;
    stroke: var(--niebieski);
    stroke-opacity: 0.9;
  }
  .rzad.twoje circle.pelna {
    fill: var(--piasek);
    fill-opacity: 0.78;
    stroke: var(--piasek);
    stroke-opacity: 0.9;
  }
  .rzad.twoje.brak circle {
    fill: transparent;
    stroke: var(--piasek);
    stroke-opacity: 0.28;
    stroke-dasharray: 2 2;
  }
  .werdykt {
    fill: var(--piasek);
    font-size: 1rem;
    font-weight: 600;
  }
</style>
