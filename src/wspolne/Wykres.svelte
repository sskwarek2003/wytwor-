<script>
  import { onMount, untrack } from 'svelte';
  import { stan } from '../stan.svelte.js';
  import { punkty, szczegoly } from '../dane.js';
  import { PLANSZE, RUCH, KOLOROWANIE, A3_WLACZONE, A2_WLACZONE, CECHA_DOMYSLNA, INTRO, przesuniecieIntro } from '../konfiguracja.js';
  import { skalaKoloru } from './kolory.js';
  import { MARGINES_OSOBOWOSC } from './skale.js';
  import { ukladTlum, ukladSiatka, ukladPas, ukladKolumny } from './uklady.js';
  import { geometriaStosow, stosyCechy, stosyZwrotu } from './stosy.js';
  import { grupyCechy, kolumnyDoswiadczenia, osoby } from './kategorie.js';
  import StosyCech from './StosyCech.svelte';
  import Punkt from './Punkt.svelte';
  import Dymek from './Dymek.svelte';
  import Legenda from './Legenda.svelte';
  import Zgadywanie from '../plansze/2_zgadnij/Zgadywanie.svelte';
  import FiltrPiasku from './FiltrPiasku.svelte';
  import WykresOsobowosc from '../plansze/3_osobowosc/Wykres.svelte';
  import WykresPozostaleCechy from '../plansze/4_pozostale_cechy/Wykres.svelte';
  import WykresZwrot from '../plansze/5_zwrot/Wykres.svelte';
  import WykresCzegoNieWiemy from '../plansze/6_czego_nie_wiemy/Wykres.svelte';
  import WykresOutro from '../plansze/7_outro/Wykres.svelte';
  import { OPISY_WYKRESU, PODPOWIEDZ_KLAWIATURY, ETYKIETY } from '../tresci.js';
  import { liczba } from './format.js';
  import { trwaPrzejscie, trasyPrzejscia, harmonogram } from '../plansze/5_zwrot/przejscie.js';
  import { zablokowana } from '../plansze/3_osobowosc/bramka.js';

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

  const dostepne = ['a1', ...(A3_WLACZONE ? ['a3'] : []), ...(A2_WLACZONE ? ['a2'] : [])];
  const przejscie = $derived(ruch && trwaPrzejscie());
  const zmienna = $derived(przejscie ? 'a1' : dostepne.includes(stan.os4) ? stan.os4 : 'a1');
  $effect(() => {
    if (stan.plansza === 4 && stan.poprzednia === 3) untrack(() => (stan.os4 = 'a1'));
  });
  $effect(() => {
    if (!przejscie) return;
    const koniec = untrack(() => harmonogram(szczegoly.doswiadczenie.a1.n_kolumn).koniec);
    const t = setTimeout(() => (stan.przejscieGotowe = true), koniec + 150);
    return () => clearTimeout(t);
  });
  const liczbaKolumn = $derived(szczegoly.doswiadczenie[zmienna].etykiety.length);
  const widocznosc = $derived(punkty.map((p) => (stan.plansza >= 4 && p[zmienna] == null ? 0 : 1)));

  const cecha = $derived(stan.cecha ?? CECHA_DOMYSLNA);
  const grupy = $derived(grupyCechy(cecha));
  const rozmyte = $derived(stan.plansza === 2 && zablokowana(cecha));
  const dymekGrupy = $derived.by(() => {
    if (stan.plansza !== 2 || najechany === null) return null;
    const k = grupy.grupa[najechany] - 1;
    return k >= 0 ? { indeks: k, procent: grupy.procent[k] } : null;
  });

  const zwrot = $derived(szer > 0 ? geometriaStosow(szer, wys, 'zwrot', zmienna) : null);
  const skalaKropki = $derived(stan.plansza >= 4 && zwrot ? zwrot.skala : 1);

  const cele = $derived.by(() => {
    if (szer === 0) return [];
    if (stan.plansza === 0) return tlum ? ukladTlum(punkty, szer, wys) : ukladSiatka(punkty, szer, wys);
    if (stan.plansza === 1) return ukladPas(punkty, szer, wys);
    if (stan.plansza === 2) return ukladKolumny(punkty, szer, wys, (_, i) => grupy.grupa[i], 3, MARGINES_OSOBOWOSC);
    if (stan.plansza === 3) {
      const r = szczegoly.cechy.findIndex((c) => c.klucz === cecha);
      return stosyCechy(geometriaStosow(szer, wys, 'cechy'), cecha, r);
    }
    const b = stosyZwrotu(zwrot, zmienna);
    return b.map((p) => p ?? { x: (zwrot.x0 + zwrot.x1) / 2, y: zwrot.podstawa });
  });

  const trasy = $derived(przejscie && zwrot && cele.length ? trasyPrzejscia(cele, zwrot) : null);

  const zKlawiatury = $derived(stan.plansza === 0 || (stan.plansza === 2 && !rozmyte));
  const opis = $derived.by(() => {
    const c = szczegoly.cechy.find((x) => x.klucz === cecha);
    const proc = (lista) => lista.map((x) => `${x}%`).join(', ');
    const nzm = (d) => d.n.map((m, k) => `${d.przychylni[k]} z ${m}`).join(', ');
    const kol = kolumnyDoswiadczenia(zmienna, liczbaKolumn);
    const wartosci = {
      cecha: c.nazwa.toLowerCase(),
      N: osoby(kol.n.reduce((a, b) => a + b, 0)),
      pytanie: { a1: ETYKIETY.pytanieA1, a3: ETYKIETY.pytanieA3, a2: ETYKIETY.pytanieA2 }[zmienna],
      procenty:
        stan.plansza === 2 ? proc(grupy.procent)
        : stan.plansza === 3 ? szczegoly.cechy.map((x) => `${x.nazwa} ${nzm(grupyCechy(x.klucz))}`).join('; ')
        : nzm(kol),
    };
    const zdanie = OPISY_WYKRESU[stan.plansza].replace(/\{(\w+)\}/g, (_, k) => wartosci[k] ?? '');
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
    } else if (stan.plansza === 2) {
      czesci.push(`${c.nazwa} ${liczba(p[c.klucz])} (${ETYKIETY.grupy[grupy.grupa[najechany] - 1]})`);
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
      class:przyciemnione={stan.plansza >= 5}
      class:rozmyte
      class:pod-siecia={stan.siec}
      class:po-sieci={stan.siecKropki}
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
          kolorKropki={stan.siecKropki ? INTRO.kolorSieci : undefined}
          wypelniony={pokolorowane}
          opoznienieKoloru={ruchPunktu[i].opoznienieKoloru}
          czasKoloru={KOLOROWANIE.czas}
          czas={ruchPunktu[i].czas}
          opoznienie={ruchPunktu[i].opoznienie}
          {ruch}
          sylwetka={tlum && !stan.siecKropki}
          skala={skalaKropki}
          trasa={trasy?.[i].odcinki ?? null}
          czasSkali={trasy?.[i].czasSkali}
          opoznienieSkali={trasy?.[i].opoznienieSkali}
          opoznienieKsztaltu={ruchPunktu[i].opoznienieKsztaltu}
          widocznosc={widocznosc[i]}
          klucz="{Math.min(stan.plansza, 4)}|{cecha}|{zmienna}"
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
    <Zgadywanie {szer} {wys} />
  {/if}

  {#if stan.plansza === 2 && szer > 0}
    <WykresOsobowosc {szer} {wys} {cecha} {ruch} />
  {/if}
  {#if stan.plansza === 3 && szer > 0}
    <WykresPozostaleCechy {szer} {wys} {cecha} {ruch} />
  {/if}

  {#if stan.plansza === 3 && szer > 0}
    <StosyCech {szer} {wys} wybrana={cecha} {ruch} />
  {/if}

  {#if stan.plansza === 4 && szer > 0}
    <WykresZwrot {szer} {wys} {zmienna} {przejscie} />
  {/if}

  {#if stan.plansza === 5 && szer > 0}
    <WykresCzegoNieWiemy />
  {/if}

  {#if stan.plansza === 6 && szer > 0}
    <WykresOutro />
  {/if}

  {#if najechany !== null && zKlawiatury}
    <Dymek
      punkt={punkty[najechany]}
      x={cele[najechany].x}
      y={cele[najechany].y}
      {szer}
      grupa={dymekGrupy?.indeks ?? null}
      procentGrupy={dymekGrupy?.procent ?? null}
    />
  {/if}

  <div class="miejsce-legendy">
    <Legenda widoczna={pokolorowane && !stan.siec && stan.plansza !== 1 && stan.plansza < 5} pomoc={stan.plansza === 0} liczebnosci={stan.plansza === 0} />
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
    transition: opacity 600ms ease, filter 700ms ease;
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
  svg.po-sieci {
    transition: none;
  }
  svg.rozmyte {
    filter: blur(6px);
    opacity: 0.45;
    pointer-events: none;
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
