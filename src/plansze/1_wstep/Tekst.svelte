<script>
  import { TYTUL, PODTYTUL, NARRACJA } from '../../tresci.js';
  import Tekst from '../../wspolne/Tekst.svelte';
</script>

<div class="tekst">
  <h1>{TYTUL}</h1>
  <p class="podtytul">{PODTYTUL}</p>
  <Tekst tekst={NARRACJA[0]} opis="narracja planszy 0" />
</div>

<style>
  h1 {
    margin-bottom: 0.4rem;
  }
  .podtytul {
    margin: 0 0 1.4rem;
    font-family: var(--czcionka-ui);
    font-size: 1rem;
    opacity: 0.8;
  }
</style>
