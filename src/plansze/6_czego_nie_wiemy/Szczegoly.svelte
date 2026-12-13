<script>
  import { szczegoly } from '../../dane.js';
  import { liczba } from '../../wspolne/format.js';
  import { PANEL } from '../../tresci.js';
  import Tekst from '../../wspolne/Tekst.svelte';
  const intelekt = szczegoly.cechy.find((c) => c.klucz === 'intelekt');
</script>

<dl>
  <dt>Liczba osób</dt><dd>N = {szczegoly.proba.N}</dd>
  <dt>Rzetelność skali intelektu (α Cronbacha)</dt><dd>{liczba(intelekt.alfa, 2)}</dd>
  <dt>Rzetelność ATTARI-12-PL (α Cronbacha)</dt><dd>{liczba(szczegoly.attari.alfa, 2)}</dd>
</dl>
{#if PANEL.plansza5_ograniczenia.length}
  <ul>
    {#each PANEL.plansza5_ograniczenia as o}<li>{o}</li>{/each}
  </ul>
{:else}
  <Tekst tekst="" opis="lista ograniczeń (PANEL.plansza5_ograniczenia)" />
{/if}
