<script>
  import { KAFELKI, LINK_DO_PRACY } from '../../tresci.js';
  import { fade } from 'svelte/transition';
  import Tekst from '../../wspolne/Tekst.svelte';

  const ruch = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
</script>

<div
  class="kafelki"
  in:fade|global={{ duration: ruch ? 600 : 0, delay: ruch ? 200 : 0 }}
  out:fade|global={{ duration: ruch ? 300 : 0 }}
>
  {#each KAFELKI as k}
    <section class="kafelek">
      <h3>{k.tytul}</h3>
      <Tekst tekst={k.tresc} opis="treść kafelka" />
    </section>
  {/each}
  {#if LINK_DO_PRACY.adres}
    <a class="link" href={LINK_DO_PRACY.adres} target="_blank" rel="noopener">{LINK_DO_PRACY.tekst}</a>
  {:else if import.meta.env.DEV}
    <Tekst tekst="" opis="adres linku do pracy (LINK_DO_PRACY.adres)" />
  {/if}
</div>

<style>
  .kafelki {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: min(440px, 80%);
    z-index: 3;
  }
  .kafelek {
    padding: 1.1rem 0;
    border-top: 1px solid rgba(232, 241, 242, 0.25);
  }
  .kafelek:first-child {
    border-top: none;
  }
  h3 {
    margin: 0 0 0.35rem;
    font-family: var(--czcionka-narracja);
    font-weight: 600;
    font-size: 1.25rem;
  }
  .kafelek :global(p) {
    margin: 0;
    font-family: var(--czcionka-narracja);
    font-size: 1.02rem;
    line-height: 1.55;
  }
  .link {
    display: inline-block;
    margin-top: 1.4rem;
    font-family: var(--czcionka-ui);
    font-size: 0.95rem;
    color: var(--piasek);
    text-underline-offset: 4px;
  }
  .link:focus-visible {
    outline: 2px solid var(--tekst);
    outline-offset: 3px;
  }
</style>
