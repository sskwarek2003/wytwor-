<script>
  import { onMount } from 'svelte';
  import { stan } from '../../stan.svelte.js';
  import { punkty, szczegoly } from '../../dane.js';
  import { PODSUMOWANIE, PUNKT, PIASEK } from '../../konfiguracja.js';
  import { skalaKoloru } from '../../wspolne/kolory.js';
  import { ETYKIETY, PODSUMOWANIE_TEKSTY } from '../../tresci.js';

  const P = PODSUMOWANIE;
  const kolor = skalaKoloru();
  const ODSTEP_OD_KAFELKOW = 40;
  const MARGINES = 10;

  const etykiety = P.fazy.map((f) => (f === 'a1' ? ETYKIETY.przelacznikA1 : szczegoly.cechy.find((c) => c.klucz === f).nazwa));
  const kategorieA1 = szczegoly.doswiadczenie.a1.etykiety.length;

  const opoznienia = punkty.map(() => Math.random() * P.maxOpoznienie);

  let ruch = $state(true);
  let szer = $state(0);
  let faza = $state(P.fazy.length - 1);
  let krycie = $state(0);
  let widoczne = $state(false);
  let natychmiast = $state(true);
  let wrapper;

  function polozeniaX(zmienna) {
    const zakres = szer - 2 * MARGINES;
    if (zmienna === 'a1') {
      const pas = zakres / kategorieA1;
      return punkty.map((p) => MARGINES + (p.a1 - 0.5) * pas + p.jitter_x * pas * 0.3);
    }
    return punkty.map((p) => MARGINES + ((p[zmienna] + p.jitter_x * 0.04 - 1) / 4) * zakres);
  }
  function beeswarm(xs) {
    const d = PUNKT.promien * 2 + 1;
    const pol = P.wysokoscPasa / 2 - PUNKT.promien;
    const kolejnosc = xs.map((_, i) => i).sort((a, b) => xs[a] - xs[b] || a - b);
    const ys = new Array(xs.length);
    const postawione = [];
    for (const i of kolejnosc) {
      const sasiedzi = postawione.filter((j) => Math.abs(xs[j] - xs[i]) < d);
      let y = 0;
      for (let k = 0; k <= 2 * pol; k++) {
        const kand = k % 2 ? (k + 1) / 2 : -k / 2;
        if (sasiedzi.every((j) => Math.hypot(xs[j] - xs[i], ys[j] - kand) >= d)) {
          y = kand;
          break;
        }
      }
      ys[i] = y;
      postawione.push(i);
    }
    return ys;
  }
  const uklady = $derived(
    szer > 0
      ? P.fazy.map((f) => {
          const xs = polozeniaX(f);
          const ys = beeswarm(xs);
          return xs.map((x, i) => ({ x, y: P.wysokoscPasa / 2 + ys[i] }));
        })
      : [],
  );

  function zmierz() {
    if (!wrapper) return;
    const ja = wrapper.getBoundingClientRect();
    const kafelki = document.querySelector('.kafelki');
    const prawo = kafelki ? kafelki.getBoundingClientRect().left - ODSTEP_OD_KAFELKOW : ja.right;
    szer = Math.max(ja.width, prawo - ja.left);
  }

  let timery = [];
  const wyczysc = () => {
    timery.forEach(clearTimeout);
    timery = [];
  };
  const pozniej = (ms, f) => timery.push(setTimeout(f, ms));

  function start() {
    wyczysc();
    zmierz();
    widoczne = true;
    if (!ruch) {
      natychmiast = true;
      faza = P.fazy.length - 1;
      krycie = P.krycieKoncowe;
      return;
    }
    natychmiast = true;
    faza = 0;
    krycie = 0;
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        natychmiast = false;
        krycie = 1;
      }),
    );
    let t = P.przejscie + P.zatrzymanie;
    for (let i = 1; i < P.fazy.length; i++) {
      pozniej(t, () => (faza = i));
      t += P.przejscie + (i === P.fazy.length - 1 ? P.zatrzymanieKoncowe : P.zatrzymanie);
    }
    pozniej(t, () => (krycie = P.krycieKoncowe));
  }
  function stop() {
    wyczysc();
    widoczne = false;
    pozniej(400, () => {
      natychmiast = true;
      krycie = 0;
    });
  }

  onMount(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    ruch = !mq.matches;
    const zmiana = (e) => (ruch = !e.matches);
    mq.addEventListener('change', zmiana);
    window.addEventListener('resize', zmierz);
    const obserwator = new ResizeObserver(zmierz);
    obserwator.observe(wrapper);
    return () => {
      obserwator.disconnect();
      wyczysc();
      mq.removeEventListener('change', zmiana);
      window.removeEventListener('resize', zmierz);
    };
  });

  $effect(() => {
    const aktywna = stan.plansza === 5;
    ruch;
    if (aktywna) requestAnimationFrame(start);
    else stop();
  });
  $effect(() => {
    stan.panelOtwarty;
    const t = setTimeout(zmierz, 450);
    return () => clearTimeout(t);
  });
</script>

<div class="podsumowanie" bind:this={wrapper} role="img" aria-label={PODSUMOWANIE_TEKSTY.opis}>
  <div class="pole" style:width="{szer}px" class:widoczne class:natychmiast aria-hidden="true">
    <p class="podpis">{PODSUMOWANIE_TEKSTY.podpis}</p>
    <div class="pasek">
      {#each etykiety as e, i}
        {#if P.fazy[i] === 'a1'}<span class="kreska"></span>{/if}
        <span class="pozycja" class:aktywna={faza === i}>
          {e}
          {#if faza === i}
            <svg class="podkreslenie" viewBox="0 0 100 6" preserveAspectRatio="none">
              <path d="M1,3.5 C30,2 70,4.5 99,2.8" stroke={PIASEK} stroke-width="2.2" fill="none" filter="url(#piasek-krawedz)" />
            </svg>
          {/if}
        </span>
      {/each}
    </div>

    <svg class="punkty" width={szer} height={P.wysokoscPasa} style:opacity={krycie}
      style:--czas-krycia="{krycie === P.krycieKoncowe ? 1000 : P.przejscie}ms">
      {#if uklady.length}
        {#each punkty as p, i (p.id)}
          <circle
            r={PUNKT.promien}
            fill={kolor(p.attari)}
            fill-opacity={PUNKT.krycie}
            stroke={PUNKT.obrys}
            stroke-width={PUNKT.grubosc_obrysu}
            style:transform="translate({uklady[faza][i].x}px, {uklady[faza][i].y}px)"
            style:transition-delay="{opoznienia[i]}ms"
            style:transition-duration="{P.przejscie}ms"
          />
        {/each}
      {/if}
    </svg>

    <p class="os">{P.fazy[faza] === 'a1' ? PODSUMOWANIE_TEKSTY.osA1 : PODSUMOWANIE_TEKSTY.osCechy}</p>
  </div>
</div>

<style>
  .podsumowanie {
    position: absolute;
    top: 100%;
    left: 0;
    width: 100%;
    margin-top: 2.2rem;
    pointer-events: none;
  }
  .pole {
    opacity: 0;
    transition: opacity 400ms ease;
  }
  .pole.widoczne {
    opacity: 1;
  }
  .podpis {
    margin: 0 0 0.7rem;
    font-family: var(--czcionka-ui);
    font-size: 0.78rem;
    line-height: 1.4;
    opacity: 0.9;
  }
  .pasek {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    gap: 0.2rem 0.75rem;
    margin-bottom: 0.6rem;
  }
  .pozycja {
    position: relative;
    font-family: var(--czcionka-narracja);
    font-size: 0.8rem;
    line-height: 1.3;
    white-space: nowrap;
    padding: 0.1rem 0.05rem 0.35rem;
    opacity: 0.85;
  }
  .pozycja.aktywna {
    opacity: 1;
    color: var(--piasek);
  }
  .kreska {
    width: 1px;
    height: 1.1rem;
    background: rgba(232, 241, 242, 0.45);
  }
  .podkreslenie {
    position: absolute;
    left: 0;
    bottom: 0;
    width: 100%;
    height: 5px;
    overflow: visible;
  }
  .punkty {
    display: block;
    overflow: visible;
    transition: opacity var(--czas-krycia) ease;
  }
  circle {
    transition-property: transform;
    transition-timing-function: cubic-bezier(0.65, 0, 0.35, 1);
  }
  .natychmiast .punkty,
  .natychmiast circle {
    transition: none;
  }
  .os {
    margin: 0.5rem 0 0;
    text-align: center;
    font-family: var(--czcionka-ui);
    font-size: 0.8rem;
    opacity: 0.9;
    word-spacing: 0.2rem;
  }
  @media (prefers-reduced-motion: reduce) {
    .pole,
    .punkty,
    circle {
      transition: none;
    }
  }
</style>
