<script>
  import { onMount } from 'svelte';
  import { stan } from '../../stan.svelte.js';
  import { punkty } from '../../dane.js';
  import { INTRO, PUNKT, TLO_START, przesuniecieIntro } from '../../konfiguracja.js';
  import { ukladTlum } from '../../wspolne/uklady.js';
  import { strukturaWarstw, ukladWarstw, MARGINES_SIECI } from '../../wspolne/siecNeuronowa.js';
  import SiecNeuronowa from '../../wspolne/SiecNeuronowa.svelte';

  const ROZPAD = {
    gasniecie: 400,
    rozsuniecie: 300,
    lot: 1000,
    fala: 300,
    losowo: 250,
    promien: 10,
  };
  const STRUKTURA = strukturaWarstw(5);
  const LICZBA_WEZLOW = STRUKTURA.reduce((a, b) => a + b, 0);

  const kolejnosc = [...punkty.keys()];
  for (let i = kolejnosc.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [kolejnosc[i], kolejnosc[j]] = [kolejnosc[j], kolejnosc[i]];
  }
  const wezelOsoby = [];
  const miejsceWWezle = [];
  kolejnosc.forEach((osoba, k) => {
    wezelOsoby[osoba] = k % LICZBA_WEZLOW;
    const ile = Math.floor(punkty.length / LICZBA_WEZLOW) + (k % LICZBA_WEZLOW < punkty.length % LICZBA_WEZLOW ? 1 : 0);
    miejsceWWezle[osoba] = (2 * Math.PI * Math.floor(k / LICZBA_WEZLOW)) / ile;
  });
  const losowe = punkty.map(() => Math.random());

  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  let ruch = $state(!mq.matches);

  const naGorze = window.scrollY < INTRO.prog;
  let widoczna = $state(naGorze);
  let tlo = $state(naGorze);
  let zanikanieSieci = $state(false);
  let czasGaszenia = $state(ROZPAD.gasniecie);
  let fazaImpulsow = $state(naGorze && ruch ? 'impulsy' : 'spoczynek');
  let faza = naGorze ? 'siec' : 'tlum';
  stan.siec = naGorze;
  stan.siecKropki = naGorze;

  let strzalka = $state(naGorze);
  let nakladka;
  let kropki = $state([]);

  let timery = [];
  const wyczysc = () => {
    timery.forEach(clearTimeout);
    timery = [];
  };
  const pozniej = (ms, f) => timery.push(setTimeout(f, ms));
  const klatka = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

  const wezly = () =>
    ukladWarstw(STRUKTURA, nakladka.clientWidth, nakladka.clientHeight, MARGINES_SIECI.lewy, MARGINES_SIECI.prawy);
  function miejscaTlumu() {
    const w = document.querySelector('.wykres');
    const r = w.getBoundingClientRect();
    return ukladTlum(punkty, w.clientWidth, w.clientHeight).map((p) => ({ x: r.left + p.x, y: r.top + p.y }));
  }
  const obokWezla = (w, i) => ({
    x: w[wezelOsoby[i]].x + ROZPAD.promien * Math.cos(miejsceWWezle[i]),
    y: w[wezelOsoby[i]].y + ROZPAD.promien * Math.sin(miejsceWWezle[i]),
  });
  const opoznienieLotu = (w, i, odPrawej) => {
    const t = w[wezelOsoby[i]].warstwa / (STRUKTURA.length - 1);
    return ROZPAD.fala * (odPrawej ? 1 - t : t) + ROZPAD.losowo * losowe[i];
  };
  const koniecLotu = ROZPAD.fala + ROZPAD.losowo + ROZPAD.lot;

  async function rozsyp() {
    faza = 'rozpad';
    wyczysc();
    fazaImpulsow = 'spoczynek';
    tlo = false;
    czasGaszenia = ROZPAD.gasniecie;
    zanikanieSieci = true;
    const w = wezly();
    const cele = miejscaTlumu();
    kropki = punkty.map((_, i) => ({ ...w[wezelOsoby[i]], widac: false, czas: 0, opoznienie: 0 }));
    await klatka();
    if (faza !== 'rozpad') return;
    kropki = punkty.map((_, i) => ({ ...obokWezla(w, i), widac: true, czas: ROZPAD.rozsuniecie, opoznienie: 0 }));
    pozniej(ROZPAD.rozsuniecie, () => {
      kropki = punkty.map((_, i) => ({ ...cele[i], widac: true, czas: ROZPAD.lot, opoznienie: opoznienieLotu(w, i, false) }));
    });
    pozniej(ROZPAD.rozsuniecie + koniecLotu + 50, () => {
      stan.siec = false;
      widoczna = false;
      zanikanieSieci = false;
      kropki = [];
      faza = 'tlum';
      pozniej(50, () => (stan.siecKropki = false));
    });
  }

  function zloz() {
    faza = 'skladanie';
    wyczysc();
    stan.siecKropki = true;
    pozniej(INTRO.morf + INTRO.rozciagniecie, async () => {
      const w = wezly();
      kropki = miejscaTlumu().map((p) => ({ ...p, widac: true, czas: 0, opoznienie: 0 }));
      czasGaszenia = 700;
      zanikanieSieci = true;
      widoczna = true;
      tlo = true;
      stan.siec = true;
      await klatka();
      if (faza !== 'skladanie') return;
      kropki = punkty.map((_, i) => ({ ...obokWezla(w, i), widac: true, czas: ROZPAD.lot, opoznienie: opoznienieLotu(w, i, true) }));
      pozniej(koniecLotu, () => {
        zanikanieSieci = false;
        kropki = punkty.map((_, i) => ({ ...w[wezelOsoby[i]], widac: false, czas: ROZPAD.rozsuniecie, opoznienie: 0 }));
      });
      pozniej(koniecLotu + ROZPAD.rozsuniecie, () => {
        kropki = [];
        faza = 'siec';
        fazaImpulsow = 'impulsy';
        pozniej(4500, () => przejdzDalej(true));
      });
    });
  }

  function odRazuTlum() {
    wyczysc();
    kropki = [];
    fazaImpulsow = 'spoczynek';
    tlo = false;
    widoczna = false;
    zanikanieSieci = false;
    stan.siec = false;
    stan.siecKropki = false;
    faza = 'tlum';
  }
  function odRazuSiec(zImpulsami) {
    wyczysc();
    kropki = [];
    widoczna = true;
    tlo = true;
    zanikanieSieci = false;
    stan.siec = true;
    stan.siecKropki = true;
    fazaImpulsow = zImpulsami ? 'impulsy' : 'spoczynek';
    faza = 'siec';
    if (zImpulsami) pozniej(4500, () => przejdzDalej(true));
  }

  let przeszloSamo = false;
  function przejdzDalej(auto) {
    if (window.scrollY >= INTRO.prog) return;
    if (auto && (!ruch || przeszloSamo)) return;
    if (auto) przeszloSamo = true;
    window.scrollTo({ top: przesuniecieIntro(), behavior: ruch ? 'smooth' : 'auto' });
  }

  function klik(e) {
    if (e.button !== 0 || e.target.closest?.('button, a, input')) return;
    przejdzDalej(false);
  }

  let poprzednieY = window.scrollY;
  function przewijanie() {
    const y = window.scrollY;
    const skok = Math.abs(y - poprzednieY) > window.innerHeight * 0.6;
    poprzednieY = y;
    const animuj = ruch && !skok;
    if (y < INTRO.prog) {
      if (faza === 'tlum') animuj ? zloz() : odRazuSiec(false);
      else if (faza === 'rozpad') odRazuSiec(ruch);
    } else {
      if (faza === 'siec') animuj ? rozsyp() : odRazuTlum();
      else if (faza === 'skladanie') odRazuTlum();
    }
    strzalka = y < 5 && y < INTRO.prog;
  }
  onMount(() => {
    const zmiana = (e) => {
      ruch = !e.matches;
      if (!ruch) {
        fazaImpulsow = 'spoczynek';
      } else if (window.scrollY < INTRO.prog) {
        fazaImpulsow = 'impulsy';
      }
    };
    mq.addEventListener('change', zmiana);
    if (naGorze && ruch) {
      pozniej(800, () => (fazaImpulsow = 'impulsy'));
      pozniej(4500, () => przejdzDalej(true));
    }
    window.addEventListener('scroll', przewijanie, { passive: true });
    window.addEventListener('pointerdown', klik);
    return () => {
      wyczysc();
      mq.removeEventListener('change', zmiana);
      window.removeEventListener('scroll', przewijanie);
      window.removeEventListener('pointerdown', klik);
      stan.siec = false;
      stan.siecKropki = false;
    };
  });
</script>

<div class="plansza-siec" role="img" aria-label="Sieć połączeń między cechami osobowości a postawą wobec SI">
  <div
    class="nakladka"
    bind:this={nakladka}
    class:widoczna
    class:tlo
    style:--tlo={TLO_START}
    style:--zanikanie="{ruch ? 500 : 0}ms"
    aria-hidden="true"
  >
    {#if widoczna}
      <div class="siec-kontener" class:gasnie={zanikanieSieci} style:--czas-gaszenia="{ruch ? czasGaszenia : 0}ms">
        <SiecNeuronowa
          liczbaWejsc={5}
          zDoswiadczeniem={false}
          faza={fazaImpulsow}
        />
      </div>
    {/if}
    {#if kropki.length}
      <svg class="przelot" width="100%" height="100%">
        {#each kropki as k, i (i)}
          <circle
            r={PUNKT.promien}
            fill={INTRO.kolorSieci}
            fill-opacity={PUNKT.krycie}
            stroke={PUNKT.obrys}
            stroke-width={PUNKT.grubosc_obrysu}
            style:transform="translate({k.x}px, {k.y}px)"
            style:opacity={k.widac ? 1 : 0}
            style:transition="transform {k.czas}ms cubic-bezier(0.65, 0, 0.35, 1) {k.opoznienie}ms, opacity {ROZPAD.rozsuniecie}ms ease"
          />
        {/each}
      </svg>
    {/if}
    <svg class="strzalka" class:ukryta={!strzalka} width="22" height="14" viewBox="0 0 22 14">
      <path d="M2,2 L11,11 L20,2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  </div>
</div>

<style>
  .plansza-siec {
    height: 100vh;
    scroll-snap-align: start;
  }
  .nakladka {
    position: fixed;
    inset: 0;
    z-index: 30;
    pointer-events: none;
    visibility: hidden;
    background: transparent;
    transition: background-color var(--zanikanie) ease;
  }
  .nakladka.widoczna {
    visibility: visible;
  }
  .nakladka.tlo {
    background: var(--tlo);
  }
  .siec-kontener {
    width: 100%;
    height: 100%;
    opacity: 1;
    transition: opacity var(--czas-gaszenia) ease;
  }
  .siec-kontener.gasnie {
    opacity: 0;
  }
  .przelot {
    position: absolute;
    inset: 0;
    overflow: visible;
  }
  .strzalka {
    position: absolute;
    left: 50%;
    top: auto;
    bottom: 28px;
    margin-left: -11px;
    color: var(--tekst);
    opacity: 0.55;
    animation: puls 2.4s ease-in-out infinite;
    transition: opacity 300ms ease;
  }
  .strzalka.ukryta {
    animation: none;
    opacity: 0;
  }
  @keyframes puls {
    0%, 100% { opacity: 0.25; transform: translateY(0); }
    50% { opacity: 0.6; transform: translateY(3px); }
  }
  @media (prefers-reduced-motion: reduce) {
    .strzalka { animation: none; }
    .nakladka, .siec-kontener { transition: none; }
  }
</style>
