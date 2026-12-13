<script>
  import { onMount } from 'svelte';
  import { stan } from './stan.svelte.js';
  import { kolorTla } from './wspolne/kolory.js';
  import { WSKAZNIK_GLEBOKOSCI, PANEL_SZEROKOSC, PLANSZE, INTRO_SIEC, przesuniecieIntro } from './konfiguracja.js';

  import TekstWstep from './plansze/1_wstep/Tekst.svelte';
  import TekstZgadnij from './plansze/2_zgadnij/Tekst.svelte';
  import TekstOsobowosc from './plansze/3_osobowosc/Tekst.svelte';
  import TekstPozostaleCechy from './plansze/4_pozostale_cechy/Tekst.svelte';
  import TekstZwrot from './plansze/5_zwrot/Tekst.svelte';
  import TekstCzegoNieWiemy from './plansze/6_czego_nie_wiemy/Tekst.svelte';
  import Wykres from './wspolne/Wykres.svelte';
  import PanelSzczegoly from './wspolne/PanelSzczegoly.svelte';
  import PlanszaSiec from './plansze/0_siec/PlanszaSiec.svelte';
  import { kolkoPoPlanszy, wlaczKolkoPoPlanszy } from './kolko.js';
  import WskaznikGlebokosci from './wspolne/WskaznikGlebokosci.svelte';

  const plansze = [TekstWstep, TekstZgadnij, TekstOsobowosc, TekstPozostaleCechy, TekstZwrot, TekstCzegoNieWiemy];

  function aktywnaPlansza() {
    const poz = Math.round(window.scrollY / window.innerHeight) - (INTRO_SIEC ? 1 : 0);
    stan.wSieci = poz < 0;
    stan.plansza = Math.min(plansze.length - 1, Math.max(0, poz));
  }
  aktywnaPlansza();

  onMount(() => {
    function przewijanie() {
      const off = przesuniecieIntro();
      const max = document.documentElement.scrollHeight - window.innerHeight - off;
      stan.postep = max > 0 ? Math.min(1, Math.max(0, (window.scrollY - off) / max)) : 0;
    }
    przewijanie();

    if (import.meta.env.DEV) {
      const par = new URLSearchParams(location.search);
      if (par.get('panel') === '1') stan.panelOtwarty = true;
      const n = par.get('plansza');
      if (n) document.querySelectorAll('.krok')[+n]?.scrollIntoView({ block: 'start' });
    }
    const przewiniecie = () => {
      aktywnaPlansza();
      przewijanie();
    };
    przewiniecie();
    window.addEventListener('scroll', przewiniecie, { passive: true });
    window.addEventListener('resize', przewiniecie);
    const wylaczKolko = kolkoPoPlanszy() ? wlaczKolkoPoPlanszy(plansze.length + (INTRO_SIEC ? 1 : 0)) : () => {};
    return () => {
      wylaczKolko();
      window.removeEventListener('scroll', przewiniecie);
      window.removeEventListener('resize', przewiniecie);
    };
  });

  $effect(() => {
    document.body.style.background = kolorTla(stan.postep);
  });
</script>

{#if WSKAZNIK_GLEBOKOSCI}
  <WskaznikGlebokosci />
{/if}

<div
  class="uklad"
  style:--panel={stan.panelOtwarty ? `${PANEL_SZEROKOSC}px` : '0px'}
>
  <main class="narracja">
    <div class="teksty">
      {#each plansze as Plansza, i}
        <section
          class="tekst-planszy"
          class:aktywny={!stan.wSieci && stan.plansza === i}
          aria-label="Plansza {i + 1} z {plansze.length}: {PLANSZE[i]}"
        >
          <Plansza />
        </section>
      {/each}
    </div>
    {#if INTRO_SIEC}
      <PlanszaSiec />
    {/if}
    {#each plansze as _}
      <div class="krok" aria-hidden="true"></div>
    {/each}
  </main>

  <div class="przyklejone">
    <Wykres />
  </div>

  <div class="przyklejone obszar-panelu">
    <PanelSzczegoly />
  </div>
</div>

<style>
  .uklad {
    display: grid;
    grid-template-columns: minmax(320px, 36%) minmax(0, 1fr) var(--panel);
    transition: grid-template-columns 400ms ease-in-out;
  }
  .narracja {
    padding: 0 3rem 0 3.5rem;
  }
  .krok {
    height: 100vh;
    scroll-snap-align: start;
  }
  .teksty {
    position: sticky;
    top: 0;
    height: 100vh;
    margin-bottom: -100vh;
    display: grid;
    z-index: 1;
  }
  .tekst-planszy {
    grid-area: 1 / 1;
    align-self: center;
    opacity: 0;
    pointer-events: none;
    transition: opacity 300ms ease;
  }
  .tekst-planszy.aktywny {
    opacity: 1;
    pointer-events: auto;
    transition: opacity 600ms ease 200ms;
  }
  .tekst-planszy > :global(.tekst) {
    transform: translateY(20px);
    transition: transform 300ms ease;
  }
  .tekst-planszy.aktywny > :global(.tekst) {
    transform: none;
    transition: transform 600ms cubic-bezier(0.22, 1, 0.36, 1) 200ms;
  }
  .przyklejone {
    min-width: 0;
    position: sticky;
    top: 0;
    height: 100vh;
  }
  .obszar-panelu {
    overflow: hidden;
  }
  @media (prefers-reduced-motion: reduce) {
    .uklad,
    .tekst-planszy,
    .tekst-planszy.aktywny,
    .tekst-planszy > :global(.tekst),
    .tekst-planszy.aktywny > :global(.tekst) {
      transition: none;
      transform: none;
    }
  }
</style>
