<script>
  import { ZRODLA, LINK_DO_PRACY } from '../tresci.js';

  const naCzesci = (t) => t.split(/(\*[^*]+\*)/g).filter(Boolean).map((s) => ({ tekst: s.replace(/\*/g, ''), kursywa: s.startsWith('*') }));
</script>

<ul class="zrodla">
  {#each ZRODLA as z}
    <li>
      {#each naCzesci(z.apa) as c}{#if c.kursywa}<i>{c.tekst}</i>{:else}{c.tekst}{/if}{/each}
      {#if z.url}<a href={z.url} target="_blank" rel="noopener">{z.url}</a>{/if}
    </li>
  {/each}
</ul>
{#if LINK_DO_PRACY.adres}
  <p class="link-do-pracy">
    <a href={LINK_DO_PRACY.adres} target="_blank" rel="noopener">{LINK_DO_PRACY.tekst}</a>
  </p>
{/if}

<style>
  .zrodla {
    margin: 0;
    padding-left: 1rem;
    display: grid;
    gap: 0.45rem;
  }
  .zrodla li {
    line-height: 1.45;
  }
  .zrodla a {
    color: var(--piasek);
    word-break: break-all;
  }
  .link-do-pracy {
    margin: 0.7rem 0 0;
  }
  .link-do-pracy a {
    color: var(--piasek);
    font-weight: 500;
  }
</style>
