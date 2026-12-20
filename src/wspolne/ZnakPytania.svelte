<script module>
  const mrugnelo = new Set();
</script>

<script>
  import { onMount } from 'svelte';
  import { stan } from '../stan.svelte.js';
  import { POJECIA } from '../tresci.js';
  import KartaPojecia from './KartaPojecia.svelte';

  let { wariant, opoznienie = 0 } = $props();
  const id = `karta-${wariant}`;

  let przycisk = $state();
  let otwarta = $state(false);
  let mruga = $state(false);

  onMount(() => {
    if (mrugnelo.has(wariant)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    mrugnelo.add(wariant);
    const t1 = setTimeout(() => (mruga = true), opoznienie);
    const t2 = setTimeout(() => (mruga = false), opoznienie + 1300);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  });

  let plansza = stan.plansza;
  $effect(() => {
    if (stan.plansza !== plansza) otwarta = false;
    plansza = stan.plansza;
  });

  function zamknij(wrocFokus) {
    otwarta = false;
    if (wrocFokus) przycisk?.focus();
  }
</script>

<button
  bind:this={przycisk}
  class="znak"
  class:mruga
  aria-label={POJECIA[wariant].otworz}
  aria-expanded={otwarta}
  aria-controls={id}
  onclick={() => (otwarta = !otwarta)}
>
  ?
</button>

{#if otwarta}
  <KartaPojecia {wariant} {id} kotwica={przycisk} onzamknij={zamknij} />
{/if}

<style>
  .znak {
    position: relative;
    flex: none;
    width: 26px;
    height: 26px;
    padding: 0;
    border-radius: 50%;
    border: 1px solid rgba(217, 194, 154, 0.75);
    background: transparent;
    color: var(--piasek);
    font-family: var(--czcionka-narracja);
    font-style: italic;
    font-size: 0.95rem;
    line-height: 1;
    cursor: pointer;
    transition: background 200ms ease, border-color 200ms ease;
  }
  .znak:hover,
  .znak:focus-visible,
  .znak[aria-expanded='true'] {
    background: rgba(217, 194, 154, 0.18);
    border-color: var(--piasek);
  }
  .znak:focus-visible {
    outline: 2px solid var(--tekst);
    outline-offset: 2px;
  }
  .znak::after {
    content: '';
    position: absolute;
    inset: -1px;
    border-radius: 50%;
    border: 1px solid var(--piasek);
    opacity: 0;
    pointer-events: none;
  }
  .znak.mruga::after {
    animation: mrugniecie 1200ms ease-out;
  }
  @keyframes mrugniecie {
    from {
      transform: scale(1);
      opacity: 0.6;
    }
    to {
      transform: scale(2.2);
      opacity: 0;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .znak {
      transition: none;
    }
    .znak.mruga::after {
      animation: none;
    }
  }
</style>
