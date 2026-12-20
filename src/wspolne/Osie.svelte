<script>
  import { skaleWykresu } from './skale.js';
  import { ETYKIETY } from '../tresci.js';

  let { szer, wys, etykietaX = '', kryciaX = 1, kolumny = false, margines = undefined } = $props();
  const { x, y } = $derived(skaleWykresu(szer, wys, margines));
</script>

<g class="osie" aria-hidden="true">
  <line class="brzeg" x1={x(1)} x2={x(5)} y1={y(1)} y2={y(1)} />
  <line class="brzeg slaby" x1={x(1)} x2={x(1)} y1={y(1)} y2={y(5)} />
  <text class="koniec" transform="translate({x(1) - 12} {y(1)}) rotate(-90)" text-anchor="start">{ETYKIETY.osYDol}</text>
  <text class="koniec" transform="translate({x(1) - 12} {y(5)}) rotate(-90)" text-anchor="end">{ETYKIETY.osYGora}</text>
  <text class="etykieta-osi" transform="translate({x(1) - 34} {(y(1) + y(5)) / 2}) rotate(-90)" text-anchor="middle">{ETYKIETY.osY}</text>
  {#if !kolumny}
    <g opacity={kryciaX}>
      <text class="koniec" x={x(1)} y={y(1) + 22} text-anchor="start">{ETYKIETY.osXLewo}</text>
      <text class="koniec" x={x(5)} y={y(1) + 22} text-anchor="end">{ETYKIETY.osXPrawo}</text>
      <text class="etykieta-osi" x={(x(1) + x(5)) / 2} y={y(1) + 22} text-anchor="middle">{etykietaX}</text>
    </g>
  {/if}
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
  .koniec {
    font-size: 0.75rem;
    opacity: 0.8;
  }
  .etykieta-osi {
    font-size: 0.85rem;
  }
</style>
