<script>
  let { tekst, plansza, przed = () => {}, glowny = false } = $props();
  const ruch = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function przejdz() {
    przed();
    document.querySelectorAll('.krok')[plansza]?.scrollIntoView({ behavior: ruch ? 'smooth' : 'auto', block: 'start' });
  }
</script>

<button type="button" class:wjazd={ruch} class:glowny onclick={przejdz}>{tekst}</button>

<style>
  button {
    padding: 0.45rem 0.9rem;
    border: 1px solid var(--piasek);
    border-radius: 999px;
    background: rgba(5, 15, 24, 0.25);
    color: var(--piasek);
    font-family: var(--czcionka-ui);
    font-size: 0.85rem;
    line-height: 1.2;
    white-space: nowrap;
    cursor: pointer;
    transition: background-color 150ms ease;
  }
  button:hover,
  button:focus-visible {
    background: rgba(217, 194, 154, 0.16);
  }
  button.glowny {
    background: var(--piasek);
    color: #0b1d26;
    font-weight: 600;
  }
  button.glowny:hover,
  button.glowny:focus-visible {
    background: #e6d3b1;
  }
  button:focus-visible {
    outline: 2px solid var(--tekst);
    outline-offset: 3px;
  }
  .wjazd {
    animation: pojaw 400ms ease backwards;
  }
  @keyframes pojaw {
    from {
      opacity: 0;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    button {
      transition: none;
    }
  }
</style>
