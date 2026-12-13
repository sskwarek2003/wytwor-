<script>
  import { stan } from '../../stan.svelte.js';
  import { szczegoly } from '../../dane.js';
  import { onMount } from 'svelte';
  import { PIASEK, ZACHETA } from '../../konfiguracja.js';
  import { skaleWykresu } from '../../wspolne/skale.js';
  import Osie from '../../wspolne/Osie.svelte';
  import LiniaTrendu from '../../wspolne/LiniaTrendu.svelte';
  import PrzelacznikKwartyli from '../../wspolne/PrzelacznikKwartyli.svelte';
  import { ETYKIETY } from '../../tresci.js';

  let { szer, wys, cecha, ruch } = $props();
  const { x, y } = $derived(skaleWykresu(szer, wys));
  const dane = $derived(szczegoly.cechy.find((c) => c.klucz === cecha));
  const odbiorca = $derived(stan.liniaOdbiorcy[cecha]);

  const twoja = $derived.by(() => {
    if (!odbiorca) return null;
    const { wyraz_wolny: a, nachylenie: b } = odbiorca;
    const pkt = [];
    for (const xx of [1, 5]) if (a + b * xx >= 1 && a + b * xx <= 5) pkt.push([xx, a + b * xx]);
    if (b !== 0) for (const yy of [1, 5]) { const xx = (yy - a) / b; if (xx > 1 && xx < 5) pkt.push([xx, yy]); }
    if (pkt.length < 2) return null;
    pkt.sort((p, q) => p[0] - q[0]);
    return { x1: x(pkt[0][0]), y1: y(pkt[0][1]), x2: x(pkt.at(-1)[0]), y2: y(pkt.at(-1)[1]) };
  });

  const yKonturu = $derived(y(szczegoly.attari.M));
  let kontur = $state(false);
  onMount(() => {
    if (!ruch) return;
    const t1 = setTimeout(() => (kontur = true), ZACHETA.konturStart);
    const t2 = setTimeout(() => (kontur = false), ZACHETA.konturStart + ZACHETA.konturCzas);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  });
  function wroc() {
    stan.cecha = cecha;
    document.querySelectorAll('.krok')[1]?.scrollIntoView({ behavior: ruch ? 'smooth' : 'auto', block: 'center' });
  }
</script>

<svg class="warstwa" width={szer} height={wys} aria-hidden="true">
  <Osie {szer} {wys} etykietaX={dane.nazwa} />
  {#if twoja}
    <line {...twoja} stroke={PIASEK} stroke-width="2.5" stroke-linecap="round" />
    <text class="podpis" x={twoja.x2 - 6} y={twoja.y2 - 10} text-anchor="end" fill={PIASEK}>{ETYKIETY.twojaLinia}</text>
  {/if}
  {#if !odbiorca}
    <line class="kontur" class:widoczny={kontur} x1={x(1)} x2={x(5)} y1={yKonturu} y2={yKonturu} stroke={PIASEK} />
  {/if}
  <LiniaTrendu {szer} {wys} {cecha} {ruch} />
</svg>

{#if !odbiorca}
  <button
    class="olowek"
    class:wjazd={ruch}
    style:left="{x(1) - 20}px"
    style:top="{yKonturu}px"
    aria-label={ETYKIETY.wrocNarysuj}
    onclick={wroc}
  >
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 20l1.2-4.6L15.6 5a1.8 1.8 0 0 1 2.6 0l.8.8a1.8 1.8 0 0 1 0 2.6L8.6 18.8z M13.8 6.8l3.4 3.4" fill="none" stroke={PIASEK} stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" />
    </svg>
    <span class="dymek" role="tooltip">{ETYKIETY.wrocNarysuj}</span>
  </button>
{/if}

<PrzelacznikKwartyli />

<style>
  .warstwa {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 2;
  }
  .kontur {
    stroke-width: 2;
    stroke-dasharray: 6 7;
    stroke-linecap: round;
    opacity: 0;
    transition: opacity 600ms ease;
  }
  .kontur.widoczny {
    opacity: 0.3;
  }
  .olowek {
    position: absolute;
    z-index: 3;
    transform: translate(-50%, -50%);
    width: 32px;
    height: 32px;
    display: grid;
    place-items: center;
    padding: 0;
    border: none;
    border-radius: 50%;
    background: transparent;
    cursor: pointer;
    opacity: 0.45;
    transition: opacity 200ms ease;
  }
  .olowek.wjazd {
    animation: olowek 600ms ease 1800ms backwards;
  }
  @keyframes olowek {
    from {
      opacity: 0;
    }
  }
  .olowek:hover,
  .olowek:focus-visible {
    opacity: 0.95;
  }
  .olowek:focus-visible {
    outline: 2px solid var(--tekst);
    outline-offset: 2px;
  }
  .dymek {
    position: absolute;
    left: 50%;
    bottom: calc(100% + 6px);
    transform: translateX(-12px);
    white-space: nowrap;
    padding: 4px 8px;
    border-radius: 4px;
    background: rgba(5, 15, 24, 0.9);
    color: var(--tekst);
    font-family: var(--czcionka-ui);
    font-size: 0.8rem;
    pointer-events: none;
    opacity: 0;
    transition: opacity 150ms ease;
  }
  .olowek:hover .dymek,
  .olowek:focus-visible .dymek {
    opacity: 1;
  }
  @media (prefers-reduced-motion: reduce) {
    .kontur,
    .olowek,
    .dymek {
      transition: none;
    }
  }
  .podpis {
    font-family: var(--czcionka-narracja);
    font-style: italic;
    font-size: 0.9rem;
  }
</style>
