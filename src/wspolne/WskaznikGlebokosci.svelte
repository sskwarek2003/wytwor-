<script>
  import { stan } from '../stan.svelte.js';
  import { PLANSZE } from '../konfiguracja.js';

  const ostatnia = PLANSZE.length - 1;
</script>

<div class="wskaznik" aria-hidden="true">
  <div class="tor"></div>
  <div class="wypelnienie" style:height="{stan.postep * 100}%"></div>
  {#each PLANSZE as _, i}
    <span
      class="znacznik"
      class:zaliczona={i < stan.plansza}
      class:biezaca={i === stan.plansza}
      style:top="{(i / ostatnia) * 100}%"
    ></span>
  {/each}
</div>

<style>
  .wskaznik {
    position: fixed;
    left: 18px;
    top: 15vh;
    height: 70vh;
    width: 1px;
    z-index: 5;
  }
  .tor,
  .wypelnienie {
    position: absolute;
    left: 0;
    top: 0;
    width: 1px;
  }
  .tor {
    height: 100%;
    background: rgba(232, 241, 242, 0.18);
  }
  .wypelnienie {
    background: rgba(232, 241, 242, 0.6);
  }
  .znacznik {
    position: absolute;
    left: 0;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    border: 1px solid rgba(232, 241, 242, 0.5);
    background: var(--tlo-znacznika, #0b2a36);
    transform: translate(-50%, -50%);
    transition: transform 400ms ease, background 400ms ease, border-color 400ms ease;
  }
  .zaliczona {
    background: rgba(232, 241, 242, 0.75);
    border-color: transparent;
  }
  .biezaca {
    background: var(--tekst);
    border-color: var(--tekst);
    transform: translate(-50%, -50%) scale(1.6);
  }
  @media (prefers-reduced-motion: reduce) {
    .znacznik {
      transition: none;
    }
  }
</style>
