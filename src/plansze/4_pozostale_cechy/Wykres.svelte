<script>
  import { szczegoly } from '../../dane.js';
  import Osie from '../../wspolne/Osie.svelte';
  import LiniaTrendu from '../../wspolne/LiniaTrendu.svelte';
  import WyborCechy from '../../wspolne/WyborCechy.svelte';
  import PrzelacznikKwartyli from '../../wspolne/PrzelacznikKwartyli.svelte';

  const POKAZ_TREND = true;

  let { szer, wys, cecha, ruch } = $props();
  const dane = $derived(szczegoly.cechy.find((c) => c.klucz === cecha));
</script>

<WyborCechy />

<svg class="warstwa" width={szer} height={wys} aria-hidden="true">
  <Osie {szer} {wys} etykietaX={dane.nazwa} />
  {#if POKAZ_TREND}
    <LiniaTrendu {szer} {wys} {cecha} {ruch} />
  {/if}
</svg>

<PrzelacznikKwartyli />

<style>
  .warstwa {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 2;
  }
</style>
