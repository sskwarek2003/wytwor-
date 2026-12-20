<script>
  let { etykieta, opcje, wybrana, onwybierz, opis, dodatek = undefined, oznaczone = [], opisZnacznika = '' } = $props();
</script>

<div class="pigulki" role="group" aria-label={opis}>
  <span class="etykieta">{etykieta}</span>
  {#each opcje as o}
    <button class:aktywna={wybrana === o.klucz} aria-pressed={wybrana === o.klucz} onclick={() => onwybierz(o.klucz)}>
      {#if oznaczone.includes(o.klucz)}<span class="znacznik" aria-hidden="true"></span>{/if}{o.tekst}{#if oznaczone.includes(o.klucz) && opisZnacznika}<span class="tylko-czytnik"> ({opisZnacznika})</span>{/if}
    </button>
  {/each}
  {#if dodatek}{@render dodatek()}{/if}
</div>

<style>
  .pigulki {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.45rem 0.5rem;
  }
  .etykieta {
    font-family: var(--czcionka-ui);
    font-size: 0.85rem;
    opacity: 0.85;
    margin-right: 0.25rem;
  }
  button {
    font-family: var(--czcionka-ui);
    font-size: 0.85rem;
    line-height: 1.2;
    padding: 0.38rem 0.9rem;
    color: var(--tekst);
    background: transparent;
    border: 1px solid rgba(232, 241, 242, 0.55);
    border-radius: 999px;
    cursor: pointer;
    transition: background-color 150ms ease, border-color 150ms ease;
  }
  button:hover {
    background: rgba(232, 241, 242, 0.14);
    border-color: var(--tekst);
  }
  button.aktywna {
    background: var(--tekst);
    border-color: var(--tekst);
    color: #0b2530;
    font-weight: 500;
  }
  .znacznik {
    display: inline-block;
    width: 6px;
    height: 6px;
    margin: 0 0.4rem 0.1rem -0.2rem;
    border-radius: 50%;
    background: var(--piasek);
    vertical-align: middle;
  }
  button.aktywna .znacznik {
    background: #8a6f3e;
  }
  .tylko-czytnik {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }
  button:focus-visible {
    outline: 2px solid var(--piasek);
    outline-offset: 3px;
  }
  @media (prefers-reduced-motion: reduce) {
    button {
      transition: none;
    }
  }
</style>
