<script>
  import { onMount } from 'svelte';
  import { stan } from '../stan.svelte.js';
  import { punkty, szczegoly } from '../dane.js';
  import { PLANSZE, RUCH, KOLOROWANIE, A3_WLACZONE, A2_WLACZONE, CECHA_DOMYSLNA, INTRO, przesuniecieIntro } from '../konfiguracja.js';
  import { skalaKoloru } from './kolory.js';
  import { ukladTlum, ukladSiatka, ukladPas, ukladRozrzut, ukladKolumny, ukladZebrane } from './uklady.js';
  import Punkt from './Punkt.svelte';
  import Dymek from './Dymek.svelte';
  import Legenda from './Legenda.svelte';
  import Rysowanie from '../plansze/2_zgadnij/Rysowanie.svelte';
  import FiltrPiasku from './FiltrPiasku.svelte';
  import WykresOsobowosc from '../plansze/3_osobowosc/Wykres.svelte';
  import WykresPozostaleCechy from '../plansze/4_pozostale_cechy/Wykres.svelte';
  import WykresZwrot from '../plansze/5_zwrot/Wykres.svelte';
  import WykresCzegoNieWiemy from '../plansze/6_czego_nie_wiemy/Wykres.svelte';
  import { OPISY_WYKRESU, OPIS_WYKRESU_A2, PODPOWIEDZ_KLAWIATURY, ETYKIETY } from '../tresci.js';
  import { liczba, wsp, przedzial } from './format.js';

  const kolor = skalaKoloru();

  const ruchPunktu = punkty.map(() => ({
    czas: RUCH.czas_min + Math.random() * (RUCH.czas_max - RUCH.czas_min),
    opoznienie: Math.random() * RUCH.max_opoznienie,
    opoznienieKoloru: Math.random() * KOLOROWANIE.rozciagniecie,
    opoznienieKsztaltu: Math.random() * INTRO.rozciagniecie,
  }));

  let szer = $state(0);
  let wys = $state(0);
  let najechany = $state(null);

  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  let ruch = $state(!mq.matches);
  let tlum = $state(!mq.matches && window.scrollY - przesuniecieIntro() < INTRO.prog);
  let pokolorowane = $state(tlum);
  onMount(() => {
    const zmiana = (e) => {
      ruch = !e.matches;
      if (!ruch) tlum = false;
    };
    mq.addEventListener('change', zmiana);
    const przewijanie = () => {
      if (ruch) tlum = window.scrollY - przesuniecieIntro() < INTRO.prog;
    };
    window.addEventListener('scroll', przewijanie, { passive: true });
    const t = setTimeout(() => (pokolorowane = true), ruch ? KOLOROWANIE.start : 0);
    return () => {
      clearTimeout(t);
      mq.removeEventListener('change', zmiana);
      window.removeEventListener('scroll', przewijanie);
    };
  });

  const PAUZA_ZEBRANIA = 400;
  let faza = $state('kolumny');
  let poprzedniaPlansza = 0;
  $effect(() => {
    const teraz = stan.plansza;
    let t;
    if (teraz === 4 && poprzedniaPlansza < 4 && ruch) {
      stan.suwak4 = 1;
      faza = 'zebrane';
      t = setTimeout(() => (faza = 'kolumny'), RUCH.czas_max + RUCH.max_opoznienie + PAUZA_ZEBRANIA);
    } else {
      faza = 'kolumny';
    }
    poprzedniaPlansza = teraz;
    return () => clearTimeout(t);
  });

  const dostepne = ['a1', ...(A3_WLACZONE ? ['a3'] : []), ...(A2_WLACZONE ? ['a2'] : [])];
  const zmienna = $derived(dostepne.includes(stan.os4) ? stan.os4 : 'a1');
  const tOsi = $derived(stan.plansza === 5 ? 1 : stan.suwak4);
  const widocznosc = $derived(
    punkty.map((p) => (stan.plansza >= 4 && faza === 'kolumny' && p[zmienna] == null ? 1 - tOsi : 1)),
  );

  const cele = $derived.by(() => {
    if (szer === 0) return [];
    if (stan.plansza === 0) return tlum ? ukladTlum(punkty, szer, wys) : ukladSiatka(punkty, szer, wys);
    if (stan.plansza === 1) return ukladPas(punkty, szer, wys);
    if (stan.plansza <= 3) return ukladRozrzut(punkty, szer, wys, cecha);
    if (faza === 'zebrane') return ukladZebrane(punkty, szer, wys);
    const a = ukladRozrzut(punkty, szer, wys, cecha);
    const b = ukladKolumny(punkty, szer, wys, zmienna, szczegoly.doswiadczenie[zmienna].etykiety.length);
    const t = tOsi;
    return a.map((p, i) => (b[i] ? { x: p.x + (b[i].x - p.x) * t, y: p.y + (b[i].y - p.y) * t } : p));
  });

  const cecha = $derived(stan.cecha ?? CECHA_DOMYSLNA);
  const filtrKwartyli = $derived(stan.kwartyle && (stan.plansza === 2 || stan.plansza === 3));

  const zKlawiatury = $derived(stan.plansza !== 1 && stan.plansza !== 5);
  const opis = $derived.by(() => {
    const c = szczegoly.cechy.find((x) => x.klucz === cecha);
    const d = szczegoly.doswiadczenie[zmienna];
    const wartosci = {
      cecha: c.nazwa, N: szczegoly.proba.N, r: wsp(c.r),
      ci: stan.plansza === 4 && d.rho_ci ? przedzial(d.rho_ci) : przedzial(c.r_ci),
      pytanie: { a1: ETYKIETY.pytanieA1, a3: ETYKIETY.pytanieA3, a2: ETYKIETY.pytanieA2 }[zmienna],
      ...(zmienna === 'a2' ? { N: d.N } : { rho: wsp(d.rho) }),
    };
    const wzor = stan.plansza === 4 && zmienna === 'a2' ? OPIS_WYKRESU_A2 : OPISY_WYKRESU[stan.plansza];
    const zdanie = wzor.replace(/\{(\w+)\}/g, (_, k) => wartosci[k] ?? '');
    return zKlawiatury ? `${zdanie} ${PODPOWIEDZ_KLAWIATURY}` : zdanie;
  });

  let zKlawiaturyAktywny = $state(false);
  function klawisz(e) {
    if (!zKlawiatury || !cele.length) return;
    if (e.key === 'Escape') {
      najechany = null;
      return;
    }
    const strzalki = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'];
    if (!strzalki.includes(e.key)) return;
    e.preventDefault();
    zKlawiaturyAktywny = true;
    const kolejnosc = cele.map((_, i) => i).filter((i) => widocznosc[i] > 0.5).sort((a, b) => cele[a].x - cele[b].x || cele[a].y - cele[b].y);
    if (najechany === null) {
      najechany = kolejnosc[0];
      return;
    }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      const poz = kolejnosc.indexOf(najechany) + (e.key === 'ArrowRight' ? 1 : -1);
      najechany = kolejnosc[Math.max(0, Math.min(kolejnosc.length - 1, poz))];
      return;
    }
    const teraz = cele[najechany];
    const wGore = e.key === 'ArrowUp';
    let najlepszy = null;
    let odl = Infinity;
    cele.forEach((c, i) => {
      if (widocznosc[i] <= 0.5) return;
      if (wGore ? c.y >= teraz.y - 0.5 : c.y <= teraz.y + 0.5) return;
      const d = Math.hypot((c.x - teraz.x) * 2, c.y - teraz.y);
      if (d < odl) [odl, najlepszy] = [d, i];
    });
    if (najlepszy !== null) najechany = najlepszy;
  }
  const ogloszenie = $derived.by(() => {
    if (!zKlawiaturyAktywny || najechany === null) return '';
    const p = punkty[najechany];
    const c = szczegoly.cechy.find((x) => x.klucz === cecha);
    const czesci = [`${ETYKIETY.dymekPostawa} ${liczba(p.attari)}`];
    if (stan.plansza === 4) {
      const d = szczegoly.doswiadczenie[zmienna];
      const nazwa = { a1: ETYKIETY.dymekA1, a3: ETYKIETY.dymekA3, a2: ETYKIETY.pytanieA2 }[zmienna];
      czesci.push(`${nazwa}: ${d.etykiety[p[zmienna] - 1]}`);
    } else if (stan.plansza >= 2) {
      czesci.push(`${c.nazwa} ${liczba(p[c.klucz])}`);
    }
    return czesci.join('; ');
  });
  $effect(() => {
    stan.plansza;
    najechany = null;
    zKlawiaturyAktywny = false;
  });
</script>

<div class="wykres" bind:clientWidth={szer} bind:clientHeight={wys} aria-label="Wykres: {PLANSZE[stan.plansza]}">
  {#if cele.length}
    <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
    <svg
      class="punkty"
      class:przygaszone={stan.plansza === 1}
      class:przyciemnione={stan.plansza === 5}
      class:pod-siecia={stan.siec}
      width={szer}
      height={wys}
      role="img"
      aria-label={opis}
      tabindex={zKlawiatury ? 0 : -1}
      onkeydown={klawisz}
      onblur={() => {
        if (zKlawiaturyAktywny) najechany = null;
        zKlawiaturyAktywny = false;
      }}
    >
      <FiltrPiasku />
      {#each punkty as p, i (p.id)}
        <Punkt
          x={cele[i].x}
          y={cele[i].y}
          kolor={kolor(p.attari)}
          wypelniony={pokolorowane}
          opoznienieKoloru={ruchPunktu[i].opoznienieKoloru}
          czasKoloru={KOLOROWANIE.czas}
          czas={ruchPunktu[i].czas}
          opoznienie={ruchPunktu[i].opoznienie}
          {ruch}
          sylwetka={tlum}
          opoznienieKsztaltu={ruchPunktu[i].opoznienieKsztaltu}
          przygaszony={filtrKwartyli && !p.kwartyl[cecha]}
          widocznosc={widocznosc[i]}
          klucz="{Math.min(stan.plansza, 4)}|{cecha}|{faza}|{zmienna}"
          onnajedz={() => (najechany = i)}
          onzjedz={() => (najechany = null)}
        />
      {/each}
      {#if zKlawiaturyAktywny && najechany !== null}
        <circle class="pierscien" cx={cele[najechany].x} cy={cele[najechany].y} r="8" />
      {/if}
    </svg>
  {/if}
  <div class="tylko-czytnik" aria-live="polite">{ogloszenie}</div>

  {#if stan.plansza === 1 && szer > 0}
    <Rysowanie {szer} {wys} {ruch} />
  {/if}

  {#if stan.plansza === 2 && szer > 0}
    <WykresOsobowosc {szer} {wys} {cecha} {ruch} />
  {/if}
  {#if stan.plansza === 3 && szer > 0}
    <WykresPozostaleCechy {szer} {wys} {cecha} {ruch} />
  {/if}

  {#if stan.plansza === 4 && szer > 0}
    <WykresZwrot {szer} {wys} {cecha} {zmienna} pokazKolumny={faza === 'kolumny'} />
  {/if}

  {#if stan.plansza === 5 && szer > 0}
    <WykresCzegoNieWiemy />
  {/if}

  {#if najechany !== null && stan.plansza !== 1 && stan.plansza !== 5}
    <Dymek punkt={punkty[najechany]} x={cele[najechany].x} y={cele[najechany].y} {szer} />
  {/if}

  <div class="miejsce-legendy">
    <Legenda widoczna={pokolorowane && !tlum && stan.plansza !== 1 && stan.plansza !== 5} pomoc={stan.plansza === 0} />
  </div>
</div>

<style>
  .wykres {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
  }
  svg {
    display: block;
    transition: opacity 600ms ease;
  }
  .punkty:focus {
    outline: none;
  }
  .punkty:focus-visible {
    outline: 1px dashed rgba(232, 241, 242, 0.5);
    outline-offset: -6px;
  }
  .pierscien {
    fill: none;
    stroke: var(--tekst);
    stroke-width: 1.5;
    pointer-events: none;
  }
  .tylko-czytnik {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  svg.przyciemnione {
    opacity: 0;
    pointer-events: none;
  }
  svg.pod-siecia {
    opacity: 0;
    transition: none;
  }
  svg.przygaszone {
    opacity: 0.3;
    pointer-events: none;
  }
  @media (prefers-reduced-motion: reduce) {
    svg {
      transition: none;
    }
  }
  .miejsce-legendy {
    position: absolute;
    left: 50%;
    bottom: 20px;
    transform: translateX(-50%);
  }
</style>
