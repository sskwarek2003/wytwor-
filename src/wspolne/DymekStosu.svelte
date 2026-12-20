<script>
  let { lewo, prawo, y, szer, tekst } = $props();
  const naLewo = $derived(prawo + 150 > szer);
</script>

<div class="dymek" class:na-lewo={naLewo} style:left="{naLewo ? lewo : prawo}px" style:top="{y}px" role="tooltip">{tekst}</div>

<style>
  .dymek {
    position: absolute;
    transform: translate(4px, -50%);
    padding: 0.3rem 0.6rem;
    background: rgba(5, 15, 24, 0.94);
    border: 1px solid rgba(232, 241, 242, 0.25);
    border-radius: 6px;
    font-family: var(--czcionka-ui);
    font-size: 0.8rem;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    pointer-events: none;
    z-index: 20;
  }
  .na-lewo {
    transform: translate(calc(-100% - 4px), -50%);
  }
</style>
