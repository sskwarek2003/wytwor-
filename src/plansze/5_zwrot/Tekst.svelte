<script>
  import { NARRACJA, NARRACJA_ZWROT_PRZED } from '../../tresci.js';
  import Tekst from '../../wspolne/Tekst.svelte';
  import { trwaPrzejscie } from './przejscie.js';

  const przed = $derived(trwaPrzejscie());
</script>

<div class="tekst">
  <div class="kroki">
    <div class="etap" class:widoczny={przed} aria-hidden={!przed}>
      <Tekst tekst={NARRACJA_ZWROT_PRZED} opis="narracja planszy 5 przed przejściem" />
    </div>
    <div class="etap" class:widoczny={!przed} aria-hidden={przed}>
      <Tekst tekst={NARRACJA[4]} opis="narracja planszy 5" />
    </div>
  </div>
</div>

<style>
  .kroki {
    display: grid;
  }
  .etap {
    grid-area: 1 / 1;
    opacity: 0;
    transition: opacity 300ms ease;
  }
  .etap.widoczny {
    opacity: 1;
    transition: opacity 600ms ease 200ms;
  }
  @media (prefers-reduced-motion: reduce) {
    .etap,
    .etap.widoczny {
      transition: none;
    }
  }
</style>
