<script>
  import { szczegoly } from '../dane.js';
  import { A3_WLACZONE } from '../konfiguracja.js';
  import { liczba } from './format.js';
  import { ETYKIETY } from '../tresci.js';

  let { punkt, x, y, szer, grupa = null, procentGrupy = null } = $props();
  const a1 = szczegoly.doswiadczenie.a1.etykiety;
  const a3 = szczegoly.doswiadczenie.a3.etykiety;
  const naLewo = $derived(x > szer - 260);
</script>

<div class="dymek" class:na-lewo={naLewo} style:left="{x}px" style:top="{y}px" aria-hidden="true">
  <div class="wiersz glowny"><span>{ETYKIETY.dymekPostawa}</span><b>{liczba(punkt.attari)}</b></div>
  {#if grupa !== null && procentGrupy !== null}
    <div class="wiersz grupa"><span>{ETYKIETY.grupy[grupa]}</span><b>{procentGrupy}% {ETYKIETY.przychylnych}</b></div>
  {/if}
  {#each szczegoly.cechy as c}
    <div class="wiersz"><span>{c.nazwa}</span><b>{liczba(punkt[c.klucz])}</b></div>
  {/each}
  <div class="wiersz tekstowy"><span>{ETYKIETY.dymekA1}</span><b>{a1[punkt.a1 - 1]}</b></div>
  {#if A3_WLACZONE}
    <div class="wiersz tekstowy"><span>{ETYKIETY.dymekA3}</span><b>{a3[punkt.a3 - 1]}</b></div>
  {/if}
</div>

<style>
  .dymek {
    position: absolute;
    transform: translate(14px, -50%);
    width: 230px;
    padding: 0.6rem 0.75rem;
    background: rgba(5, 15, 24, 0.94);
    border: 1px solid rgba(232, 241, 242, 0.25);
    border-radius: 6px;
    font-family: var(--czcionka-ui);
    font-size: 0.78rem;
    line-height: 1.4;
    font-variant-numeric: tabular-nums;
    pointer-events: none;
    z-index: 20;
  }
  .na-lewo {
    transform: translate(calc(-100% - 14px), -50%);
  }
  .wiersz {
    display: flex;
    justify-content: space-between;
    gap: 0.75rem;
  }
  .wiersz span {
    opacity: 0.8;
  }
  .wiersz b {
    font-weight: 500;
  }
  .glowny {
    padding-bottom: 0.3rem;
    margin-bottom: 0.3rem;
    border-bottom: 1px solid rgba(232, 241, 242, 0.15);
  }
  .tekstowy {
    flex-direction: column;
    gap: 0;
    margin-top: 0.3rem;
  }
</style>
