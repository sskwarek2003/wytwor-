<script>
  import { stan } from '../../stan.svelte.js';
  import { szczegoly } from '../../dane.js';
  import { PIASEK, ZACHETA } from '../../konfiguracja.js';
  import { skaleWykresu } from '../../wspolne/skale.js';
  import Osie from '../../wspolne/Osie.svelte';
  import WyborCechy from '../../wspolne/WyborCechy.svelte';
  import { ETYKIETY } from '../../tresci.js';

  let { szer, wys, ruch } = $props();
  const { x, y } = $derived(skaleWykresu(szer, wys));

  const MIN_ZAKRES = 1;

  const cecha = $derived(szczegoly.cechy.find((c) => c.klucz === stan.cecha));
  const zapis = $derived(cecha ? stan.liniaOdbiorcy[cecha.klucz] : undefined);

  let biezacy = $state([]);
  let rysuje = $state(false);
  let zaKrotki = $state(false);
  let wersja = $state(0);

  function wDanych(e) {
    const r = e.currentTarget.ownerSVGElement.getBoundingClientRect();
    const dx = Math.max(1, Math.min(5, x.invert(e.clientX - r.left)));
    const dy = Math.max(1, Math.min(5, y.invert(e.clientY - r.top)));
    return [dx, dy];
  }
  function start(e) {
    if (!cecha) return;
    rysuje = true;
    zaKrotki = false;
    e.currentTarget.setPointerCapture(e.pointerId);
    biezacy = [wDanych(e)];
  }
  function ciagnij(e) {
    if (!rysuje) return;
    const p = wDanych(e);
    const ost = biezacy[biezacy.length - 1];
    if (Math.hypot(x(p[0]) - x(ost[0]), y(p[1]) - y(ost[1])) >= 3) biezacy = [...biezacy, p];
  }
  function koniec() {
    if (!rysuje) return;
    rysuje = false;
    const xs = biezacy.map((p) => p[0]);
    if (Math.max(...xs) - Math.min(...xs) < MIN_ZAKRES) {
      zaKrotki = true;
      biezacy = [];
      return;
    }
    stan.liniaOdbiorcy[cecha.klucz] = { ...dopasuj(biezacy), slad: biezacy };
    biezacy = [];
    wersja++;
  }

  function dopasuj(pkt) {
    const n = pkt.length;
    const mx = pkt.reduce((s, p) => s + p[0], 0) / n;
    const my = pkt.reduce((s, p) => s + p[1], 0) / n;
    let sxy = 0;
    let sxx = 0;
    for (const [px, py] of pkt) {
      sxy += (px - mx) * (py - my);
      sxx += (px - mx) ** 2;
    }
    const b = sxx > 0 ? sxy / sxx : 0;
    return { nachylenie: b, wyraz_wolny: my - b * mx };
  }

  function odcinek(a, b) {
    const pkt = [];
    for (const xx of [1, 5]) {
      const yy = a + b * xx;
      if (yy >= 1 && yy <= 5) pkt.push([xx, yy]);
    }
    if (b !== 0) {
      for (const yy of [1, 5]) {
        const xx = (yy - a) / b;
        if (xx > 1 && xx < 5) pkt.push([xx, yy]);
      }
    }
    if (pkt.length < 2) return null;
    pkt.sort((p, q) => p[0] - q[0]);
    return { x1: x(pkt[0][0]), y1: y(pkt[0][1]), x2: x(pkt.at(-1)[0]), y2: y(pkt.at(-1)[1]) };
  }

  const prosta = $derived(zapis ? odcinek(zapis.wyraz_wolny, zapis.nachylenie) : null);
  const dlugosc = $derived(prosta ? Math.hypot(prosta.x2 - prosta.x1, prosta.y2 - prosta.y1) : 0);
  const sciezka = (pkt) => pkt.map((p, i) => `${i ? 'L' : 'M'}${x(p[0])},${y(p[1])}`).join(' ');

  const uchwyt = $derived({ x: x(1), y: y(szczegoly.attari.M) });
  let pokazT = $state(-1);
  let pokazKrycie = $state(1);
  let przerwany = false;
  let odtworzono = 0;
  const pokazPkt = $derived.by(() => {
    if (pokazT < 0) return [];
    const zakres = 4 * ZACHETA.dlugosc;
    const n = Math.max(2, Math.round(40 * pokazT));
    return Array.from({ length: n }, (_, i) => {
      const xx = 1 + (zakres * pokazT * i) / (n - 1);
      return [xx, szczegoly.attari.M + 0.06 * Math.sin(((xx - 1) / zakres) * 4 * Math.PI)];
    });
  });
  $effect(() => {
    if (!ruch || !cecha || zapis || przerwany || odtworzono >= ZACHETA.odtworzenia) return;
    let t;
    let klatka;
    const stop = () => {
      przerwany = true;
      clearTimeout(t);
      cancelAnimationFrame(klatka);
      pokazT = -1;
    };
    const zdarzenia = ['pointerdown', 'keydown', 'touchstart'];
    zdarzenia.forEach((z) => window.addEventListener(z, stop, { passive: true, capture: true }));
    const odtworz = () => {
      const t0 = performance.now();
      const caly = ZACHETA.rysowanie + ZACHETA.gasniecie;
      const krok = (teraz) => {
        const dt = teraz - t0;
        pokazT = Math.min(1, dt / ZACHETA.rysowanie);
        pokazKrycie = dt < ZACHETA.rysowanie ? 1 : Math.max(0, 1 - (dt - ZACHETA.rysowanie) / ZACHETA.gasniecie);
        if (dt < caly) klatka = requestAnimationFrame(krok);
        else {
          pokazT = -1;
          odtworzono++;
          if (odtworzono < ZACHETA.odtworzenia) t = setTimeout(odtworz, ZACHETA.przerwa);
        }
      };
      klatka = requestAnimationFrame(krok);
    };
    t = setTimeout(odtworz, ZACHETA.bezczynnosc);
    return () => {
      clearTimeout(t);
      cancelAnimationFrame(klatka);
      zdarzenia.forEach((z) => window.removeEventListener(z, stop, { capture: true }));
      pokazT = -1;
    };
  });

  function klawisz(e) {
    if (!cecha || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown')) return;
    e.preventDefault();
    const z = zapis ?? { nachylenie: 0, wyraz_wolny: szczegoly.attari.M, slad: [] };
    const srodekY = z.wyraz_wolny + z.nachylenie * 3;
    const b = z.nachylenie + (e.key === 'ArrowUp' ? 0.05 : -0.05);
    stan.liniaOdbiorcy[cecha.klucz] = { nachylenie: b, wyraz_wolny: srodekY - b * 3, slad: [] };
  }
</script>

<WyborCechy pomoc />

<svg class="rysunek" width={szer} height={wys}>
  {#if cecha}
    <Osie {szer} {wys} etykietaX={cecha.nazwa} />

    {#if zapis?.slad?.length}
      {#key wersja}
        <path class="slad" class:osiada={ruch} d={sciezka(zapis.slad)} stroke={PIASEK} filter="url(#piasek)" />
      {/key}
    {/if}
    {#if prosta}
      {#key wersja}
        <line
          class="prosta"
          class:wyrysuj={ruch && zapis?.slad?.length}
          {...prosta}
          stroke={PIASEK}
          style:--dl={dlugosc}
        />
      {/key}
    {/if}
    {#if biezacy.length > 1}
      <path class="slad" d={sciezka(biezacy)} stroke={PIASEK} filter="url(#piasek)" />
    {/if}

    {#if !zapis && !rysuje}
      <g class="uchwyt" class:pulsuje={ruch} transform="translate({uchwyt.x} {uchwyt.y})">
        <circle class="poswiata" r="11" fill={PIASEK} />
        <circle r="5" fill={PIASEK} stroke="rgba(232, 241, 242, 0.6)" stroke-width="0.75" />
      </g>
      {#if pokazPkt.length > 1}
        <g class="pokaz" opacity={pokazKrycie}>
          <path d={sciezka(pokazPkt)} stroke={PIASEK} />
          <circle cx={x(pokazPkt.at(-1)[0])} cy={y(pokazPkt.at(-1)[1])} r="7" fill={PIASEK} />
        </g>
      {/if}
      <text class="podpowiedz" x={(x(1) + x(5)) / 2} y={y(3)} text-anchor="middle">
        {zaKrotki ? ETYKIETY.zaKrotki : ETYKIETY.narysuj}
      </text>
    {/if}

    <rect
      class="obszar"
      x={x(1)}
      y={y(5)}
      width={x(5) - x(1)}
      height={y(1) - y(5)}
      fill="transparent"
      role="application"
      tabindex="0"
      aria-label="Obszar rysowania dla cechy {cecha.nazwa}. Narysuj ślad myszą lub palcem; strzałki w górę i w dół zmieniają nachylenie linii."
      onpointerdown={start}
      onpointermove={ciagnij}
      onpointerup={koniec}
      onpointercancel={koniec}
      onkeydown={klawisz}
    />
  {:else}
    <text class="podpowiedz" x={szer / 2} y={wys * 0.45} text-anchor="middle">{ETYKIETY.wybierzCeche}</text>
  {/if}
</svg>

<style>
  .obszar:focus-visible {
    outline: 2px solid var(--tekst);
    outline-offset: 3px;
  }
  .rysunek {
    position: absolute;
    inset: 0;
    z-index: 2;
    pointer-events: none;
    touch-action: none;
  }
  .obszar:focus:not(:focus-visible) {
    outline: none;
  }
  .obszar {
    pointer-events: auto;
    cursor: crosshair;
    touch-action: none;
  }
  .slad {
    fill: none;
    stroke-width: 11;
    stroke-linecap: round;
    stroke-linejoin: round;
    opacity: 0.9;
  }
  .slad.osiada {
    animation: osiada 900ms ease-out forwards;
  }
  @keyframes osiada {
    to {
      opacity: 0.28;
    }
  }
  .slad:not(.osiada) {
    opacity: 0.9;
  }
  .prosta {
    stroke-width: 2.5;
    stroke-linecap: round;
  }
  .prosta.wyrysuj {
    stroke-dasharray: var(--dl);
    stroke-dashoffset: var(--dl);
    animation: wyrysuj 700ms 350ms cubic-bezier(0.65, 0, 0.35, 1) forwards;
  }
  @keyframes wyrysuj {
    to {
      stroke-dashoffset: 0;
    }
  }
  .uchwyt,
  .pokaz {
    pointer-events: none;
  }
  .poswiata {
    opacity: 0.22;
    filter: blur(3px);
  }
  .pulsuje .poswiata {
    transform-box: fill-box;
    transform-origin: center;
    animation: puls 1800ms ease-in-out infinite;
  }
  @keyframes puls {
    50% {
      transform: scale(1.6);
      opacity: 0.08;
    }
  }
  .pokaz path {
    fill: none;
    stroke-width: 2.5;
    stroke-linecap: round;
    stroke-dasharray: 6 7;
    opacity: 0.55;
  }
  .pokaz circle {
    opacity: 0.45;
  }
  .podpowiedz {
    font-family: var(--czcionka-narracja);
    font-style: italic;
    font-size: 1.05rem;
    fill: var(--tekst);
    opacity: 0.75;
    pointer-events: none;
  }
</style>
