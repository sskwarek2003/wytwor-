<script>
  let { tekst, opis = '', znacznik = 'p' } = $props();
  const dev = import.meta.env.DEV;
</script>

{#if tekst}
  <svelte:element this={znacznik}>{tekst}</svelte:element>
{:else if dev}
  <svelte:element this={znacznik} class="brak">do uzupełnienia{opis ? `: ${opis}` : ''}</svelte:element>
{/if}

<style>
  .brak {
    padding: 0.3rem 0.5rem;
    border: 1px dashed rgba(232, 241, 242, 0.45);
    border-radius: 4px;
    font-family: var(--czcionka-ui);
    font-size: 0.8rem;
    opacity: 0.7;
  }
</style>
