<script>
  import { onMount } from 'svelte';
  import { fade } from 'svelte/transition';
  import { stan } from '../../stan.svelte.js';
  import { PANEL_SZEROKOSC } from '../../konfiguracja.js';
  import { PODPIS_SIECI_OUTRO, LINK_DO_PRACY } from '../../tresci.js';
  import SiecNeuronowa from '../../wspolne/SiecNeuronowa.svelte';
  import { niciOutro } from './daneNici.js';

  let szerOkna = $state(window.innerWidth);
  let wys = $state(window.innerHeight);
  const szer = $derived(Math.max(0, szerOkna - (stan.panelOtwarty ? PANEL_SZEROKOSC : 0)));

  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  let ruch = $state(!mq.matches);
  let etap = $state(!mq.matches ? 0 : 3);
  let timery = [];

  function zatrzymajTimery() {
    timery.forEach(clearTimeout);
    timery = [];
  }

  function wrocNaPoczatek() {
    window.scrollTo({ top: 0, behavior: ruch ? 'smooth' : 'auto' });
  }

  onMount(() => {
    const zmiana = (e) => {
      ruch = !e.matches;
      if (!ruch) {
        etap = 3;
        zatrzymajTimery();
      }
    };
    mq.addEventListener('change', zmiana);

    const param = new URLSearchParams(location.search).get('etap');
    if (!ruch) {
      etap = 3;
    } else if (import.meta.env.DEV && ['0', '1', '2', '3'].includes(param)) {
      etap = +param;
    } else {
      timery = [1200, 2600, 4200].map((ms, i) => setTimeout(() => (etap = i + 1), ms));
    }

    return () => {
      zatrzymajTimery();
      mq.removeEventListener('change', zmiana);
    };
  });
</script>

<svelte:window bind:innerWidth={szerOkna} bind:innerHeight={wys} />

{#if szer > 0 && wys > 0}
  <div
    class="siec-outro"
    style:width="{szer}px"
    in:fade|global={{ duration: ruch ? 600 : 0, delay: ruch ? 200 : 0 }}
    out:fade|global={{ duration: ruch ? 300 : 0 }}
  >
    <SiecNeuronowa
      liczbaWejsc={6}
      trybOutro={true}
      pokazDoswiadczenie={etap >= 1}
      etapOutro={etap}
      {niciOutro}
      tekstPodpisu={PODPIS_SIECI_OUTRO}
      szerWymus={szer}
      wysWymus={wys}
    />
    {#if etap >= 3}
      <div class="przyciski-outro">
        <button type="button" onclick={wrocNaPoczatek}>Wróć na początek</button>
        {#if LINK_DO_PRACY.adres}
          <a href={LINK_DO_PRACY.adres} target="_blank" rel="noopener">{LINK_DO_PRACY.tekst}</a>
        {/if}
      </div>
    {/if}
  </div>
{/if}

<style>
  .siec-outro {
    position: fixed;
    top: 0;
    bottom: 0;
    left: 0;
    overflow: hidden;
  }
  .siec-outro :global(.podpis-sieci) {
    bottom: 13%;
  }
  .przyciski-outro {
    position: absolute;
    z-index: 20;
    left: 50%;
    bottom: 3%;
    transform: translateX(-50%);
    display: flex;
    gap: 0.75rem;
    font-family: var(--czcionka-ui);
    animation: pojawienie-przyciskow 600ms ease both;
  }
  .przyciski-outro button,
  .przyciski-outro a {
    display: inline-block;
    box-sizing: border-box;
    padding: 0.55rem 0.9rem;
    border: 1px solid rgba(232, 241, 242, 0.35);
    border-radius: 999px;
    background: rgba(5, 15, 24, 0.18);
    color: var(--tekst);
    font: inherit;
    font-size: 0.85rem;
    line-height: 1.2;
    text-decoration: none;
    cursor: pointer;
  }
  .przyciski-outro button:hover,
  .przyciski-outro a:hover,
  .przyciski-outro button:focus-visible,
  .przyciski-outro a:focus-visible {
    background: rgba(232, 241, 242, 0.12);
    border-color: rgba(232, 241, 242, 0.65);
  }
  .przyciski-outro button:focus-visible,
  .przyciski-outro a:focus-visible {
    outline: 2px solid var(--tekst);
    outline-offset: 3px;
  }
  @keyframes pojawienie-przyciskow {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @media (prefers-reduced-motion: reduce) {
    .przyciski-outro {
      animation: none;
    }
  }
</style>
