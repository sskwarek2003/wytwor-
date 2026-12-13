<script>
  import { szczegoly } from '../dane.js';
  import { LINIA_TRENDU } from '../konfiguracja.js';
  import { skaleWykresu } from './skale.js';
  import { ETYKIETY } from '../tresci.js';

  let { szer, wys, cecha, ruch } = $props();
  const { x, y } = $derived(skaleWykresu(szer, wys));
  const trend = $derived.by(() => {
    const { wyraz_wolny: a, nachylenie: b, zakres_x: [x1, x2] } = szczegoly.cechy.find((c) => c.klucz === cecha).linia_trendu;
    return { x1: x(x1), y1: y(a + b * x1), x2: x(x2), y2: y(a + b * x2) };
  });
</script>

{#key cecha}
  <line class:wjazd={ruch} {...trend} stroke={LINIA_TRENDU} stroke-width="1.5" stroke-linecap="round" />
  <text class="podpis" class:wjazd={ruch} x={trend.x1 + 4} y={trend.y1 - 10} fill={LINIA_TRENDU}>{ETYKIETY.trend}</text>
{/key}

<style>
  .podpis {
    font-family: var(--czcionka-narracja);
    font-style: italic;
    font-size: 0.9rem;
  }
  .wjazd {
    opacity: 0;
    animation: pojaw 600ms 1100ms ease forwards;
  }
  @keyframes pojaw {
    to {
      opacity: 1;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .wjazd {
      animation: none;
      opacity: 1;
    }
  }
</style>
