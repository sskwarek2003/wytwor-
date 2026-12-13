<script>
  import { onMount } from 'svelte';
  import { stan } from '../../stan.svelte.js';
  import { punkty } from '../../dane.js';
  import { RUCH, INTRO, PUNKT, TLO_START, przesuniecieIntro } from '../../konfiguracja.js';
  import { skalaKoloru } from '../../wspolne/kolory.js';
  import { ukladTlum } from '../../wspolne/uklady.js';
  import Punkt from '../../wspolne/Punkt.svelte';
  import { SIEC, przydzial, polaczenia, ukladSieci, losoweRozproszenie, ukladRozproszony } from './siec.js';

  const OPIS = '88 osób, które wzięły udział w badaniu';
  const kolor = skalaKoloru();
  const n = punkty.length;

  const warstwy = przydzial(n);
  const krawedzie = polaczenia(warstwy);
  const wyjscia = punkty.map((_, i) => krawedzie.filter((k) => k.z === i));
  const rozproszenie = losoweRozproszenie(n);
  const ruchPunktu = punkty.map(() => ({
    czas: RUCH.czas_min + Math.random() * (RUCH.czas_max - RUCH.czas_min),
    opoznienie: Math.random() * RUCH.max_opoznienie,
    opoznienieKsztaltu: Math.random() * INTRO.rozciagniecie,
  }));

  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  let ruch = $state(!mq.matches);

  const naGorze = window.scrollY < INTRO.prog;
  let cel = naGorze ? 'siec' : 'ukryta';
  let faza = $state(naGorze ? (ruch ? 'rozproszone' : 'siec') : 'tlum');
  let widoczna = $state(naGorze);
  let tlo = $state(naGorze);
  let pokazPunkty = $state(naGorze && !ruch);
  let linieWidoczne = $state(naGorze);
  let strzalka = $state(naGorze);
  stan.siec = naGorze;

  let szer = $state(window.innerWidth);
  let wys = $state(window.innerHeight);
  let tlumWOknie = $state(null);

  const siecXY = $derived(ukladSieci(warstwy, n, szer, wys));
  const rozproszoneXY = $derived(ukladRozproszony(rozproszenie, szer, wys));
  const cele = $derived(
    faza === 'rozproszone' ? rozproszoneXY : faza === 'siec' ? siecXY : (tlumWOknie ?? siecXY),
  );

  function zmierzTlum() {
    const w = document.querySelector('.wykres');
    if (!w) return;
    const r = w.getBoundingClientRect();
    tlumWOknie = ukladTlum(punkty, r.width, r.height).map((p) => ({ x: r.left + p.x, y: r.top + p.y }));
  }

  let canvasLinie, canvasImpulsy;
  let postepLinii = naGorze && !ruch ? [1, 1, 1] : [0, 0, 0];
  let impulsy = [];
  let blask = new Float32Array(n);
  let ramka = null;
  let animacjaLinii = null;
  let impulsyWlaczone = false;
  let nastepnyImpuls = 0;

  function przygotuj(c) {
    const dpr = window.devicePixelRatio || 1;
    c.width = szer * dpr;
    c.height = wys * dpr;
    const ctx = c.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  }
  function rysujLinie() {
    if (!canvasLinie) return;
    const ctx = canvasLinie.getContext('2d');
    ctx.clearRect(0, 0, szer, wys);
    ctx.strokeStyle = SIEC.liniaKolor;
    ctx.lineWidth = SIEC.liniaGrubosc;
    ctx.beginPath();
    for (const k of krawedzie) {
      const t = postepLinii[k.przerwa];
      if (t <= 0) continue;
      const a = siecXY[k.z];
      const b = siecXY[k.do];
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t);
    }
    ctx.stroke();
  }
  function rysujImpulsy(teraz) {
    if (!canvasImpulsy) return;
    const ctx = canvasImpulsy.getContext('2d');
    ctx.clearRect(0, 0, szer, wys);
    for (let i = 0; i < n; i++) {
      if (blask[i] <= 0.01) continue;
      const p = siecXY[i];
      ctx.fillStyle = `rgba(${SIEC.impulsKolor}, ${0.45 * blask[i]})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, PUNKT.promien + 0.5, 0, 2 * Math.PI);
      ctx.fill();
      blask[i] *= 0.965;
    }
    impulsy = impulsy.filter((imp) => {
      const t = (teraz - imp.start) / SIEC.czasKrawedzi;
      const odc = Math.floor(t);
      if (odc >= imp.sciezka.length - 1) {
        blask[imp.sciezka.at(-1)] = 1;
        return false;
      }
      if (odc > imp.ostatni) {
        blask[imp.sciezka[odc]] = 1;
        imp.ostatni = odc;
      }
      const a = siecXY[imp.sciezka[odc]];
      const b = siecXY[imp.sciezka[odc + 1]];
      const u = t - odc;
      const x = a.x + (b.x - a.x) * u;
      const y = a.y + (b.y - a.y) * u;
      const poswiata = ctx.createRadialGradient(x, y, 0, x, y, 10);
      poswiata.addColorStop(0, `rgba(${SIEC.impulsKolor}, 0.3)`);
      poswiata.addColorStop(1, `rgba(${SIEC.impulsKolor}, 0)`);
      ctx.fillStyle = poswiata;
      ctx.beginPath();
      ctx.arc(x, y, 10, 0, 2 * Math.PI);
      ctx.fill();
      ctx.fillStyle = `rgba(${SIEC.impulsKolor}, 0.85)`;
      ctx.beginPath();
      ctx.arc(x, y, 2.2, 0, 2 * Math.PI);
      ctx.fill();
      return true;
    });
  }
  function nowyImpuls(teraz) {
    let i = warstwy[0][Math.floor(Math.random() * warstwy[0].length)];
    const sciezka = [i];
    while (wyjscia[i].length) {
      i = wyjscia[i][Math.floor(Math.random() * wyjscia[i].length)].do;
      sciezka.push(i);
    }
    impulsy.push({ sciezka, start: teraz, ostatni: 0 });
    blask[sciezka[0]] = 1;
  }

  function petla(teraz) {
    ramka = null;
    if (animacjaLinii) {
      const t = (teraz - animacjaLinii.start) / SIEC.czasLiniiWarstwy;
      postepLinii = postepLinii.map((_, k) => Math.max(0, Math.min(1, t - k)));
      rysujLinie();
      if (t >= postepLinii.length) animacjaLinii = null;
    }
    if (impulsyWlaczone) {
      if (teraz >= nastepnyImpuls && impulsy.length < SIEC.maxImpulsow) {
        nowyImpuls(teraz);
        nastepnyImpuls = teraz + SIEC.odstepImpulsow * (0.6 + Math.random() * 0.8);
      }
      rysujImpulsy(teraz);
    }
    if (animacjaLinii || impulsyWlaczone) ramka = requestAnimationFrame(petla);
  }
  const uruchomPetle = () => {
    if (!ramka) ramka = requestAnimationFrame(petla);
  };
  function rysujLinieOdLewej() {
    postepLinii = [0, 0, 0];
    animacjaLinii = { start: performance.now() };
    uruchomPetle();
  }
  function wlaczImpulsy() {
    if (!ruch) return;
    impulsyWlaczone = true;
    nastepnyImpuls = performance.now() + 300;
    uruchomPetle();
  }
  function wylaczImpulsy() {
    impulsyWlaczone = false;
    animacjaLinii = null;
    impulsy = [];
    blask.fill(0);
    canvasImpulsy?.getContext('2d').clearRect(0, 0, szer, wys);
  }

  let timery = [];
  const wyczysc = () => {
    timery.forEach(clearTimeout);
    timery = [];
  };
  const pozniej = (ms, f) => timery.push(setTimeout(f, ms));

  function sekwencjaStartowa() {
    requestAnimationFrame(() => requestAnimationFrame(() => (pokazPunkty = true)));
    pozniej(SIEC.startKurczenia, () => (faza = 'siec'));
    pozniej(SIEC.startLinii, rysujLinieOdLewej);
    pozniej(SIEC.startLinii + SIEC.czasLiniiWarstwy * 3, wlaczImpulsy);
  }

  function doSieci(skok = false) {
    if (cel === 'siec') return;
    const zUkrytej = cel === 'ukryta';
    cel = 'siec';
    wyczysc();
    zmierzTlum();
    stan.siec = true;
    widoczna = true;
    tlo = true;
    pokazPunkty = true;
    linieWidoczne = true;
    if (zUkrytej) faza = 'tlum';
    if (!ruch || skok) {
      natychmiastowo();
      faza = 'siec';
      postepLinii = [1, 1, 1];
      rysujLinie();
      wlaczImpulsy();
      return;
    }
    requestAnimationFrame(() => (faza = 'siec'));
    pozniej(SIEC.powrotLinii, rysujLinieOdLewej);
    pozniej(SIEC.powrotLinii + SIEC.czasLiniiWarstwy * 3, wlaczImpulsy);
  }

  function doTlumu(skok = false) {
    if (cel === 'tlum') return;
    const zUkrytej = cel === 'ukryta';
    cel = 'tlum';
    wyczysc();
    zmierzTlum();
    wylaczImpulsy();
    linieWidoczne = false;
    tlo = false;
    pokazPunkty = true;
    if (zUkrytej || !ruch || skok) {
      natychmiastowo();
      faza = 'tlum';
      ukryj();
      return;
    }
    faza = 'tlum';
    pozniej(SIEC.koniecPrzejscia, ukryj);
  }
  function ukryj() {
    widoczna = false;
    stan.siec = false;
  }
  function schowajOdRazu() {
    if (cel === 'ukryta') return;
    cel = 'ukryta';
    wyczysc();
    wylaczImpulsy();
    linieWidoczne = false;
    tlo = false;
    natychmiastowo();
    faza = 'tlum';
    widoczna = false;
    stan.siec = false;
  }
  let natychmiast = $state(false);
  function natychmiastowo() {
    natychmiast = true;
    requestAnimationFrame(() => requestAnimationFrame(() => (natychmiast = false)));
  }

  let poprzednieY = window.scrollY;
  function przewijanie() {
    const y = window.scrollY;
    const skok = Math.abs(y - poprzednieY) > window.innerHeight * 0.6;
    poprzednieY = y;
    if (y < INTRO.prog) doSieci(skok);
    else if (y < przesuniecieIntro() + INTRO.prog) doTlumu(skok);
    else schowajOdRazu();
    strzalka = y < 5 && cel === 'siec';
  }

  function rozmiar() {
    szer = window.innerWidth;
    wys = window.innerHeight;
    przygotuj(canvasLinie);
    przygotuj(canvasImpulsy);
    zmierzTlum();
    rysujLinie();
  }

  onMount(() => {
    const zmiana = (e) => (ruch = !e.matches);
    mq.addEventListener('change', zmiana);
    przygotuj(canvasLinie);
    przygotuj(canvasImpulsy);
    zmierzTlum();
    rysujLinie();
    if (cel === 'siec' && ruch) sekwencjaStartowa();
    window.addEventListener('scroll', przewijanie, { passive: true });
    window.addEventListener('resize', rozmiar);
    return () => {
      wyczysc();
      wylaczImpulsy();
      if (ramka) cancelAnimationFrame(ramka);
      mq.removeEventListener('change', zmiana);
      window.removeEventListener('scroll', przewijanie);
      window.removeEventListener('resize', rozmiar);
      stan.siec = false;
    };
  });
</script>

<div class="plansza-siec" role="img" aria-label={OPIS}>
  <div
    class="nakladka"
    class:widoczna
    class:tlo
    style:--tlo={TLO_START}
    style:--zanikanie="{ruch ? SIEC.zanikanie : 0}ms"
    aria-hidden="true"
  >
    <canvas bind:this={canvasLinie} class="linie" class:zgaszone={!linieWidoczne} style:width="{szer}px" style:height="{wys}px"></canvas>
    <svg width={szer} height={wys}>
      {#each punkty as p, i (p.id)}
        <Punkt
          x={cele[i].x}
          y={cele[i].y}
          kolor={kolor(p.attari)}
          wypelniony={true}
          opoznienieKoloru={0}
          czasKoloru={0}
          czas={ruchPunktu[i].czas}
          opoznienie={ruchPunktu[i].opoznienie}
          ruch={ruch && !natychmiast}
          widocznosc={pokazPunkty ? 1 : 0}
          klucz={faza}
          sylwetka={faza !== 'siec'}
          opoznienieKsztaltu={ruchPunktu[i].opoznienieKsztaltu}
        />
      {/each}
    </svg>
    <canvas bind:this={canvasImpulsy} class="impulsy" class:zgaszone={!linieWidoczne} style:width="{szer}px" style:height="{wys}px"></canvas>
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
  canvas,
  svg {
    position: absolute;
    left: 0;
    top: 0;
  }
  canvas {
    transition: opacity var(--zanikanie) ease;
  }
  canvas.zgaszone {
    opacity: 0;
  }
  .strzalka {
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
    0%,
    100% {
      opacity: 0.25;
      transform: translateY(0);
    }
    50% {
      opacity: 0.6;
      transform: translateY(3px);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .strzalka {
      animation: none;
    }
    .nakladka,
    canvas {
      transition: none;
    }
  }
</style>
