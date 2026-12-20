<script>
  import { stan } from '../stan.svelte.js';
  import { PLANSZE } from '../konfiguracja.js';

  let { podsumowanie, miniWykres, kluczowa, statystyki, metoda, rzetelnosc, zrodla } = $props();

  let powiekszone = $state(false);
  let przyciskLupy = $state();
  let przyciskZamknij = $state();

  function otworz() {
    powiekszone = true;
  }
  function zamknij() {
    powiekszone = false;
    przyciskLupy?.focus();
  }

  $effect(() => {
    if (!powiekszone) return;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    przyciskZamknij?.focus();
    const esc = (e) => {
      if (e.key !== 'Escape') return;
      e.preventDefault();
      e.stopPropagation();
      zamknij();
    };
    window.addEventListener('keydown', esc, true);
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      window.removeEventListener('keydown', esc, true);
    };
  });
</script>

<div class="struktura">
  <p class="podsumowanie">{@render podsumowanie()}</p>
  <div class="mini">
    <!-- svelte-ignore a11y_no_static_element_interactions a11y_click_events_have_key_events -->
    <div class="mini-wykres" onclick={otworz} role="presentation">
      {@render miniWykres()}
      <button bind:this={przyciskLupy} class="lupa" onclick={otworz} aria-label="Powiększ wykres" title="Powiększ wykres">
        <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true">
          <circle cx="7" cy="7" r="4.5" />
          <line x1="10.4" y1="10.4" x2="14" y2="14" />
          <line x1="7" y1="5.2" x2="7" y2="8.8" />
          <line x1="5.2" y1="7" x2="8.8" y2="7" />
        </svg>
      </button>
    </div>
    <div class="kluczowa">{@render kluczowa()}</div>
  </div>
  <details class="sekcja">
    <summary>Statystyki</summary>
    <div class="tresc">{@render statystyki()}</div>
  </details>
  <details class="sekcja">
    <summary>Metoda</summary>
    <div class="tresc">{@render metoda()}</div>
  </details>
  <details class="sekcja">
    <summary>Rzetelność</summary>
    <div class="tresc">{@render rzetelnosc()}</div>
  </details>
  <details class="sekcja">
    <summary>Źródła</summary>
    <div class="tresc">{@render zrodla()}</div>
  </details>
</div>

{#if powiekszone}
  <!-- svelte-ignore a11y_no_static_element_interactions a11y_click_events_have_key_events -->
  <div class="nakladka" role="presentation" onclick={(e) => e.target === e.currentTarget && zamknij()}>
    <div class="okno" role="dialog" aria-modal="true" aria-label="Powiększony wykres: {PLANSZE[stan.plansza]}">
      <div class="duzy-wykres">
        {@render miniWykres()}
      </div>
      <button bind:this={przyciskZamknij} class="zamknij" onclick={zamknij} aria-label="Zamknij powiększenie">×</button>
    </div>
  </div>
{/if}

<style>
  .podsumowanie {
    margin: 0 0 0.9rem;
    font-size: 0.92rem;
    line-height: 1.5;
  }
  .mini {
    display: flex;
    align-items: center;
    gap: 0.8rem;
    padding-bottom: 0.9rem;
    margin-bottom: 0.4rem;
    border-bottom: 1px solid rgba(232, 241, 242, 0.15);
  }
  .mini-wykres {
    position: relative;
    flex: 1;
    min-width: 0;
    font-variant-numeric: tabular-nums;
    cursor: zoom-in;
  }
  .kluczowa {
    flex: none;
    text-align: right;
    font-variant-numeric: tabular-nums;
  }
  .lupa {
    position: absolute;
    top: -3px;
    right: -3px;
    width: 22px;
    height: 22px;
    padding: 0;
    display: grid;
    place-items: center;
    color: var(--tekst);
    background: rgba(5, 15, 24, 0.75);
    border: 1px solid rgba(232, 241, 242, 0.35);
    border-radius: 5px;
    cursor: zoom-in;
    opacity: 0.8;
  }
  .lupa:hover,
  .lupa:focus-visible {
    opacity: 1;
    color: var(--piasek);
    border-color: var(--piasek);
  }
  .lupa:focus-visible {
    outline: 1px solid var(--piasek);
    outline-offset: 2px;
  }
  .sekcja {
    border-bottom: 1px solid rgba(232, 241, 242, 0.12);
  }
  .sekcja summary {
    cursor: pointer;
    list-style: none;
    display: flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0.55rem 0;
    font-size: 0.85rem;
    font-weight: 500;
    letter-spacing: 0.02em;
    user-select: none;
  }
  .sekcja summary::before {
    content: '▸';
    font-size: 0.7rem;
    opacity: 0.7;
  }
  .sekcja[open] summary::before {
    content: '▾';
  }
  .sekcja summary:hover {
    color: var(--piasek);
  }
  .sekcja summary:focus-visible {
    outline: 1px solid var(--piasek);
    outline-offset: 2px;
    border-radius: 3px;
  }
  .tresc {
    padding: 0.15rem 0 0.85rem;
    font-size: 0.8rem;
    line-height: 1.5;
  }

  .nakladka {
    position: fixed;
    inset: 0;
    z-index: 200;
    display: grid;
    place-items: center;
    padding: 4vh 4vw;
    background: rgba(5, 15, 24, 0.88);
    cursor: zoom-out;
  }
  .okno {
    position: relative;
    max-width: 100%;
    max-height: 100%;
    overflow: auto;
    padding: 1.6rem 1.8rem 1.4rem;
    background: #0a1f2b;
    border: 1px solid rgba(232, 241, 242, 0.25);
    border-radius: 10px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
    cursor: default;
  }
  .duzy-wykres {
    zoom: 2.5;
    width: 252px;
    font-family: var(--czcionka-ui);
    color: var(--tekst);
  }
  .zamknij {
    position: absolute;
    top: 0.45rem;
    right: 0.55rem;
    width: 28px;
    height: 28px;
    padding: 0;
    font-size: 1.15rem;
    line-height: 1;
    color: var(--tekst);
    background: transparent;
    border: 1px solid rgba(232, 241, 242, 0.35);
    border-radius: 6px;
    cursor: pointer;
  }
  .zamknij:hover,
  .zamknij:focus-visible {
    color: var(--piasek);
    border-color: var(--piasek);
  }
  .zamknij:focus-visible {
    outline: 1px solid var(--piasek);
    outline-offset: 2px;
  }
</style>
