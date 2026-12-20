<script>
  import { ETYKIETY } from '../../tresci.js';
  import { geometriaStosow } from '../../wspolne/stosy.js';

  let { szer, wys } = $props();
  const ostatni = $derived(geometriaStosow(szer, wys, 'cechy').wiersze.at(-1));
</script>

<p class="podpis" style:top="{ostatni.dol + 10}px">{ETYKIETY.podpisMalych}</p>

<style>
  .podpis {
    position: absolute;
    left: 0;
    right: 0;
    margin: 0;
    text-align: center;
    font-family: var(--czcionka-ui);
    font-size: 0.78rem;
    opacity: 0.85;
    z-index: 3;
    pointer-events: none;
  }
</style>
