<script>
  import { onMount, untrack } from 'svelte';
  import { strukturaWarstw, indeksyWarstw, polaczeniaSieci, ukladWarstw, gleboaWarstwy, podpisyWejsc, gruboscNici, MARGINES_SIECI } from './siecNeuronowa.js';
  import { koloryKategorii } from './kolory.js';
  import { wsp } from './format.js';

  let {
    liczbaWejsc = 5,
    zDoswiadczeniem = false,
    pokazPytanie = false,
    tekstPytania = '',
    tekstPodpisu = '',
    faza = 'spoczynek',
    onImpulsDoWyjscia = () => {},
    szerWymus = 0,
    wysWymus = 0,
    trybOutro = false,
    pokazDoswiadczenie = true,
    etapOutro = 3,
    niciOutro = [],
  } = $props();

  const struktura = $derived(strukturaWarstw(trybOutro ? 6 : liczbaWejsc));
  const warstwy = $derived(indeksyWarstw(struktura));
  const krawedzie = $derived(polaczeniaSieci(warstwy));
  const liczbaWezlow = $derived(struktura.reduce((a, b) => a + b, 0));
  const podpisy = $derived(podpisyWejsc(trybOutro || zDoswiadczeniem));
  const indeksWyjscia = $derived(liczbaWezlow - 1);
  const kolorPrzychylny = koloryKategorii()[2];
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');

  let szer = $state(0);
  let wys = $state(0);
  let kontener;
  let canvas;
  let ruch = $state(!mq.matches);
  let kursor = $state({ x: 0, y: 0 });
  let najechanaNic = $state(null);
  let pokazQuestion = $state(false);

  const polozenia = $derived.by(() => {
    if (szer <= 0 || wys <= 0) return [];
    const marginesLewy = MARGINES_SIECI.lewy;
    const marginesPrawy = MARGINES_SIECI.prawy;
    if (!trybOutro) return ukladWarstw(struktura, szer, wys, marginesLewy, marginesPrawy);

    const piec = ukladWarstw(strukturaWarstw(5), szer, wys, marginesLewy, marginesPrawy);
    const szesc = ukladWarstw(struktura, szer, wys, marginesLewy, marginesPrawy);
    if (!piec.length || !szesc.length) return [];
    const krok = piec.length > 1 ? piec[1].y - piec[0].y : 60;
    return szesc.map((p, i) => {
      if (i === 5) return { ...p, x: piec[4].x, y: piec[4].y + krok };
      const j = i < 5 ? i : i - 1;
      return { ...p, x: piec[j].x, y: piec[j].y };
    });
  });
  const impulsyAktywne = $derived(
    trybOutro ? etapOutro === 3 && ruch : faza === 'impulsy' && ruch,
  );

  function opacjaKrawedzi(k) {
    if (!trybOutro) return k.warstwa === 0 ? 0.2 : 0.1;
    if (etapOutro >= 2) return 0;
    if (k.warstwa === 0 && k.z === 5 && !pokazDoswiadczenie) return 0;
    return k.warstwa === 0 ? 0.18 : 0.1;
  }

  function etykietaNici(i) {
    const n = niciOutro[i];
    return n ? `${n.nazwa}: ${n.typ} = ${wsp(n.wspolczynnik)}` : '';
  }

  function srodekNici(i) {
    const a = polozenia[i];
    const b = polozenia[indeksWyjscia];
    if (!a || !b) return { x: 0, y: 0 };
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  }

  let impulsy = [];
  let nastepnyImpuls = 0;
  let ramka = null;
  const CZAS_KRAWEDZI = 700;
  const MAX_IMPULSOW = 3;

  function przygotujCanvas() {
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = szer * dpr;
    canvas.height = wys * dpr;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function nowyImpuls(teraz) {
    if (trybOutro) {
      impulsy.push({ sciezka: [warstwy[0][5], indeksWyjscia], start: teraz });
      return;
    }
    const wejscie = warstwy[0][Math.floor(Math.random() * warstwy[0].length)];
    const sciezka = [wejscie];
    let aktualny = wejscie;
    for (let k = 0; k < warstwy.length - 1; k++) {
      const nastepni = warstwy[k + 1];
      aktualny = nastepni[Math.floor(Math.random() * nastepni.length)];
      sciezka.push(aktualny);
    }
    impulsy.push({ sciezka, start: teraz });
  }

  function rysuj(teraz = performance.now()) {
    if (!canvas || polozenia.length === 0) {
      ramka = impulsyAktywne ? requestAnimationFrame(rysuj) : null;
      return;
    }
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, szer, wys);

    if (impulsyAktywne) {
      if (teraz >= nastepnyImpuls && impulsy.length < MAX_IMPULSOW) {
        nowyImpuls(teraz);
        nastepnyImpuls = teraz + (trybOutro ? 1400 : 1100) * (0.6 + Math.random() * 0.8);
      }
      impulsy = impulsy.filter((imp) => {
        const t = (teraz - imp.start) / CZAS_KRAWEDZI;
        const odc = Math.floor(t);
        const sciezka = imp.sciezka;
        if (odc >= sciezka.length - 1) {
          if (!trybOutro && sciezka[sciezka.length - 1] === indeksWyjscia) {
            pokazQuestion = true;
            onImpulsDoWyjscia();
          }
          return false;
        }
        const a = polozenia[sciezka[odc]];
        const b = polozenia[sciezka[odc + 1]];
        if (!a || !b) return false;
        const u = t - odc;
        const x = a.x + (b.x - a.x) * u;
        const y = a.y + (b.y - a.y) * u;
        const poswiata = ctx.createRadialGradient(x, y, 0, x, y, 10);
        poswiata.addColorStop(0, trybOutro ? kolorPrzychylny : 'rgba(232, 241, 242, 0.3)');
        poswiata.addColorStop(1, 'rgba(232, 241, 242, 0)');
        ctx.fillStyle = poswiata;
        ctx.beginPath();
        ctx.arc(x, y, 10, 0, 2 * Math.PI);
        ctx.fill();
        ctx.fillStyle = trybOutro ? kolorPrzychylny : 'rgba(232, 241, 242, 0.85)';
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, 2 * Math.PI);
        ctx.fill();
        return true;
      });
    }

    ramka = impulsyAktywne ? requestAnimationFrame(rysuj) : null;
  }

  function uruchom() {
    if (!ramka && impulsyAktywne) ramka = requestAnimationFrame(rysuj);
  }

  function zmierz() {
    if (szerWymus > 0 && wysWymus > 0) {
      szer = szerWymus;
      wys = wysWymus;
      return;
    }
    if (!kontener) return;
    szer = kontener.clientWidth;
    wys = kontener.clientHeight;
  }

  function naRuchKursora(e) {
    kursor = { x: e.clientX / window.innerWidth - 0.5, y: e.clientY / window.innerHeight - 0.5 };
  }

  onMount(() => {
    const zmiana = (e) => {
      ruch = !e.matches;
      if (!ruch) impulsy = [];
    };
    mq.addEventListener('change', zmiana);
    zmierz();
    przygotujCanvas();
    uruchom();
    const naResize = () => {
      zmierz();
      przygotujCanvas();
      uruchom();
    };
    window.addEventListener('resize', naResize);
    window.addEventListener('pointermove', naRuchKursora, { passive: true });
    return () => {
      mq.removeEventListener('change', zmiana);
      window.removeEventListener('resize', naResize);
      window.removeEventListener('pointermove', naRuchKursora);
      if (ramka) cancelAnimationFrame(ramka);
    };
  });

  $effect(() => {
    pokazQuestion = pokazPytanie;
  });
  $effect(() => {
    if (impulsyAktywne) {
      uruchom();
    } else {
      impulsy = [];
      if (ramka) {
        cancelAnimationFrame(ramka);
        ramka = null;
      }
    }
  });
  $effect(() => {
    szerWymus;
    wysWymus;
    untrack(() => {
      zmierz();
      przygotujCanvas();
      uruchom();
    });
  });
</script>

<div
  class="siec-neuronowa"
  bind:this={kontener}
  role={trybOutro ? 'group' : 'img'}
  aria-label={tekstPytania || 'Wizualizacja sieci połączeń między cechami a postawą wobec SI'}
  data-etap={trybOutro ? etapOutro : undefined}
>
  {#if polozenia.length > 0}
    <svg width={szer} height={wys} class="nici">
      {#each krawedzie as k}
        {@const a = polozenia[k.z]}
        {@const b = polozenia[k.do]}
        {#if a && b}
          <line
            x1={a.x} y1={a.y} x2={b.x} y2={b.y}
            stroke="rgba(232, 241, 242, 1)"
            stroke-width={k.warstwa === 0 ? 1 : 0.5}
            opacity={opacjaKrawedzi(k)}
          />
        {/if}
      {/each}
      {#if trybOutro}
        {#each niciOutro as n, i}
          {@const a = polozenia[i]}
          {@const b = polozenia[indeksWyjscia]}
          {#if a && b}
            <line
              class="nic-glowna"
              class:nic-doswiadczenia={n.odniesienie}
              x1={a.x} y1={a.y} x2={b.x} y2={b.y}
              stroke={n.odniesienie ? kolorPrzychylny : 'rgba(232, 241, 242, 1)'}
              stroke-width={gruboscNici(n.wspolczynnik)}
              opacity={etapOutro >= 2 ? 1 : 0}
            />
          {/if}
        {/each}
      {/if}
    </svg>
  {/if}
  <canvas bind:this={canvas} class="canvas-siec" style:width="{szer}px" style:height="{wys}px"></canvas>
  {#if polozenia.length > 0}
    <svg width={szer} height={wys} class="wezly">
      {#each polozenia as p, i (i)}
        {@const g = gleboaWarstwy(p.warstwa, struktura.length)}
        {@const parX = ruch && !trybOutro ? kursor.x * g.paralaksa : 0}
        {@const parY = ruch && !trybOutro ? kursor.y * g.paralaksa : 0}
        {@const wyjscie = i === indeksWyjscia}
        {@const niewidoczny = trybOutro && p.warstwa === 0 && p.indeksWGrupie === 5 && !pokazDoswiadczenie}
        {@const ukryty = trybOutro && p.warstwa > 0 && p.warstwa < struktura.length - 1 && etapOutro >= 2}
        <g
          transform="translate({p.x + parX} {p.y + parY})"
          style:filter={trybOutro || wyjscie ? 'none' : `blur(${g.blur}px)`}
          style:opacity={niewidoczny || ukryty ? 0 : 1}
          class="wezel"
          class:wezel-wejscie={p.warstwa === 0}
          class:wezel-wyjscie={wyjscie}
        >
          <circle
            r={8 * g.skala * (ukryty ? 0.25 : 1)}
            fill={wyjscie && trybOutro && etapOutro >= 3 ? kolorPrzychylny : 'var(--tlo-wezla, #12495B)'}
            stroke={wyjscie && trybOutro && etapOutro >= 3 ? kolorPrzychylny : 'rgba(232, 241, 242, 0.7)'}
            stroke-width="1"
            class:oddychanie={ruch && !trybOutro}
            class:pulsuj={ruch && trybOutro && p.warstwa === 0 && p.indeksWGrupie === 5 && etapOutro === 1}
          />
          {#if p.warstwa === 0 && podpisy[p.indeksWGrupie] && !niewidoczny}
            <text
              x={-18 * g.skala}
              y={4}
              text-anchor="end"
              class="podpis-wezla"
              style:font-size="{11 * g.skala}px"
            >{podpisy[p.indeksWGrupie]}</text>
          {/if}
          {#if wyjscie}
            <text
              x={20 * g.skala}
              y={4}
              text-anchor="start"
              class="podpis-wyjscia"
              style:font-size="15px"
            >{trybOutro && etapOutro >= 3 ? 'postawa wobec SI' : 'postawa wobec SI?'}</text>
          {/if}
        </g>
      {/each}
    </svg>
  {/if}
  {#if trybOutro && etapOutro >= 2 && polozenia.length > 0}
    <div class="traktory-nici">
      {#each niciOutro as n, i}
        {@const a = polozenia[i]}
        {@const b = polozenia[indeksWyjscia]}
        {#if a && b}
          {@const dlugosc = Math.hypot(b.x - a.x, b.y - a.y)}
          {@const kat = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI}
          {@const wysokosc = Math.max(14, gruboscNici(n.wspolczynnik) + 8)}
          <button
            type="button"
            class="nic-traktor"
            style:left="{a.x}px"
            style:top="{a.y - wysokosc / 2}px"
            style:width="{dlugosc}px"
            style:height="{wysokosc}px"
            style:transform="rotate({kat}deg)"
            aria-label={etykietaNici(i)}
            onpointerenter={() => (najechanaNic = i)}
            onpointerleave={() => (najechanaNic = null)}
            onfocus={() => (najechanaNic = i)}
            onblur={() => (najechanaNic = null)}
          ></button>
        {/if}
      {/each}
    </div>
  {/if}
  {#if najechanaNic !== null && niciOutro[najechanaNic]}
    {@const s = srodekNici(najechanaNic)}
    <div class="dymek-nici" style:left="{s.x}px" style:top="{s.y}px">{etykietaNici(najechanaNic)}</div>
  {/if}
  {#if pokazQuestion && tekstPytania}
    <div class="pytanie-tytulowe" class:pojawia-sie={pokazQuestion}>
      <h1>{tekstPytania}</h1>
    </div>
  {/if}
  {#if tekstPodpisu}
    <p class="podpis-sieci">{tekstPodpisu}</p>
  {/if}
</div>

<style>
  .siec-neuronowa {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
  }
  .nici,
  .wezly {
    position: absolute;
    left: 0;
    top: 0;
  }
  .nici line {
    transition: opacity 800ms ease, stroke-width 800ms ease;
  }
  .traktory-nici {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }
  .nic-traktor {
    position: absolute;
    display: block;
    box-sizing: border-box;
    padding: 0;
    border: 0;
    background: transparent;
    transform-origin: 0 50%;
    pointer-events: auto;
    cursor: help;
  }
  .nic-traktor:focus-visible {
    outline: 2px solid var(--tekst);
    outline-offset: 2px;
  }
  .canvas-siec {
    position: absolute;
    left: 0;
    top: 0;
    pointer-events: none;
  }
  .wezel {
    transition: opacity 800ms ease, filter 300ms ease;
  }
  .wezel circle {
    transition: r 800ms ease, fill 1000ms ease, stroke 800ms ease;
  }
  .podpis-wezla {
    fill: rgba(232, 241, 242, 0.75);
    font-family: var(--czcionka-ui);
  }
  .podpis-wyjscia {
    fill: rgba(232, 241, 242, 0.9);
    font-family: var(--czcionka-narracja);
    font-weight: 600;
  }
  .oddychanie {
    animation: oddychanie 4s ease-in-out infinite;
  }
  .pulsuj {
    animation: puls-wejscia 1200ms ease-in-out 1;
  }
  @keyframes oddychanie {
    0%, 100% { opacity: 0.7; }
    50% { opacity: 1; }
  }
  @keyframes puls-wejscia {
    0%, 100% { opacity: 0.65; }
    50% { opacity: 1; }
  }
  .dymek-nici {
    position: absolute;
    z-index: 10;
    transform: translate(-50%, -130%);
    padding: 0.35rem 0.55rem;
    border: 1px solid rgba(232, 241, 242, 0.3);
    border-radius: 5px;
    background: rgba(5, 15, 24, 0.95);
    color: var(--tekst);
    font-family: var(--czcionka-ui);
    font-size: 0.78rem;
    white-space: nowrap;
    pointer-events: none;
  }
  .pytanie-tytulowe {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    text-align: center;
    opacity: 0;
    transition: opacity 800ms ease;
    pointer-events: none;
    z-index: 10;
  }
  .pytanie-tytulowe.pojawia-sie {
    opacity: 1;
  }
  .pytanie-tytulowe h1 {
    font-family: var(--czcionka-narracja);
    font-size: clamp(1.8rem, 4vw, 3.2rem);
    font-weight: 600;
    color: var(--tekst);
    margin: 0;
    text-shadow: 0 2px 20px rgba(0, 0, 0, 0.4);
  }
  .podpis-sieci {
    position: absolute;
    bottom: 8%;
    left: 50%;
    transform: translateX(-50%);
    font-family: var(--czcionka-ui);
    font-size: 0.85rem;
    color: rgba(232, 241, 242, 0.75);
    text-align: center;
    max-width: 80%;
    margin: 0;
  }
  @media (prefers-reduced-motion: reduce) {
    .nici line,
    .wezel,
    .wezel circle,
    .pytanie-tytulowe {
      transition: none;
    }
    .oddychanie,
    .pulsuj {
      animation: none;
    }
  }
</style>
