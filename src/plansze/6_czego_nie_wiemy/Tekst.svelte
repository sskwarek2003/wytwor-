<script>
  import { NARRACJA } from '../../tresci.js';
  import Tekst from '../../wspolne/Tekst.svelte';
  import Podsumowanie from './Podsumowanie.svelte';
</script>

<div class="tekst">
  <Tekst tekst={NARRACJA[5]} opis="narracja planszy 5" />
  <Podsumowanie />
</div>

<style>
  .tekst {
    position: relative;
  }
</style>
