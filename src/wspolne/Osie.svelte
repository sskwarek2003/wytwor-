<script>
  import { skaleWykresu } from './skale.js';
  import { ETYKIETY } from '../tresci.js';

  let { szer, wys, etykietaX, kryciaX = 1 } = $props();
  const { x, y } = $derived(skaleWykresu(szer, wys));
  const podzialki = [1, 2, 3, 4, 5];
</script>

<g class="osie" aria-hidden="true">
  <line class="brzeg" x1={x(1)} x2={x(5)} y1={y(1)} y2={y(1)} />
  <line class="brzeg slaby" x1={x(1)} x2={x(1)} y1={y(1)} y2={y(5)} />
  {#each podzialki as t}
    <text class="liczba" x={x(1) - 14} y={y(t)} dy="0.32em" text-anchor="end">{t}</text>
  {/each}
  <g opacity={kryciaX}>
    {#each podzialki as t}
      <text class="liczba" x={x(t)} y={y(1) + 22} text-anchor="middle">{t}</text>
    {/each}
    <text class="etykieta-osi" x={(x(1) + x(5)) / 2} y={y(1) + 50} text-anchor="middle">{etykietaX}</text>
  </g>
  <text class="etykieta-osi" transform="translate({x(1) - 44} {(y(1) + y(5)) / 2}) rotate(-90)" text-anchor="middle">{ETYKIETY.osY}</text>
</g>

<style>
  .brzeg {
    stroke: rgba(232, 241, 242, 0.35);
  }
  .brzeg.slaby {
    stroke: rgba(232, 241, 242, 0.15);
  }
  text {
    font-family: var(--czcionka-ui);
    fill: var(--tekst);
  }
  .liczba {
    font-size: 0.75rem;
    opacity: 0.75;
    font-variant-numeric: tabular-nums;
  }
  .etykieta-osi {
    font-size: 0.85rem;
  }
</style>
