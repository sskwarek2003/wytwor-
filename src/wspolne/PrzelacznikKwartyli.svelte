<script>
  import { stan } from '../stan.svelte.js';
  import { ETYKIETY } from '../tresci.js';
</script>

<div class="przelacznik">
  <button aria-pressed={stan.kwartyle} onclick={() => (stan.kwartyle = !stan.kwartyle)}>
    <span class="kontrolka" class:wlaczona={stan.kwartyle} aria-hidden="true"></span>
    {ETYKIETY.kwartyle}
  </button>
</div>

<style>
  .przelacznik {
    position: absolute;
    bottom: 168px;
    right: 44px;
    z-index: 3;
  }
  button {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-family: var(--czcionka-ui);
    font-size: 0.85rem;
    color: var(--tekst);
    background: none;
    border: none;
    cursor: pointer;
    padding: 0.3rem;
  }
  button:focus-visible {
    outline: 2px solid var(--tekst);
    outline-offset: 2px;
  }
  .kontrolka {
    position: relative;
    width: 28px;
    height: 14px;
    border-radius: 7px;
    border: 1px solid rgba(232, 241, 242, 0.6);
  }
  .kontrolka::after {
    content: '';
    position: absolute;
    top: 2px;
    left: 2px;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--tekst);
    transition: transform 200ms ease;
  }
  .kontrolka.wlaczona::after {
    transform: translateX(14px);
  }
  @media (prefers-reduced-motion: reduce) {
    .kontrolka::after {
      transition: none;
    }
  }
</style>
