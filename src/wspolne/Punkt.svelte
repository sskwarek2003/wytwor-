<script>
  import { untrack } from 'svelte';
  import { Tween } from 'svelte/motion';
  import { cubicInOut } from 'svelte/easing';
  import { PUNKT, INTRO } from '../konfiguracja.js';

  let {
    x,
    y,
    kolor,
    kolorKropki = undefined,
    wypelniony,
    opoznienieKoloru,
    czasKoloru,
    czas,
    opoznienie,
    ruch,
    przygaszony = false,
    widocznosc = 1,
    klucz,
    sylwetka = false,
    skala = 1,
    trasa = null,
    czasSkali = undefined,
    opoznienieSkali = undefined,
    opoznienieKsztaltu = 0,
    onnajedz,
    onzjedz,
  } = $props();

  let pozycja = $state.raw(new Tween({ x, y }, { easing: cubicInOut }));
  let naTrasie = false;
  function lecTrasa(odcinki) {
    const t = new Tween(untrack(() => pozycja.current), { easing: cubicInOut });
    pozycja = t;
    odcinki.reduce((p, o) => p.then(() => pozycja === t && t.set({ x: o.x, y: o.y }, { duration: o.czas, delay: o.opoznienie })), Promise.resolve());
  }

  let opoznienieZmiany = $state(0);

  let poprzedniKlucz = klucz;
  let poprzedniaSylwetka = sylwetka;
  $effect(() => {
    const cel = { x, y };
    const zmianaKsztaltu = sylwetka !== poprzedniaSylwetka;
    const animuj = ruch && (klucz !== poprzedniKlucz || zmianaKsztaltu);
    poprzedniKlucz = klucz;
    poprzedniaSylwetka = sylwetka;
    let start = opoznienie;
    if (zmianaKsztaltu) {
      const stoi = untrack(() => pozycja.target.x === x && pozycja.target.y === y);
      if (sylwetka && stoi) {
        opoznienieZmiany = opoznienieKsztaltu;
      } else if (sylwetka) {
        opoznienieZmiany = opoznienie + czas + opoznienieKsztaltu * 0.3;
      } else {
        opoznienieZmiany = opoznienieKsztaltu;
        start = opoznienieKsztaltu + INTRO.morf;
      }
    }
    const odcinki = untrack(() => trasa);
    if (animuj && (odcinki || naTrasie)) lecTrasa(odcinki ?? [{ ...cel, czas, opoznienie: start }]);
    else if (animuj) untrack(() => pozycja).set(cel, { duration: czas, delay: start });
    else pozycja = new Tween(cel, { easing: cubicInOut });
    naTrasie = animuj && !!odcinki;
  });
  const przejscieKsztaltu = $derived(ruch ? `transform ${INTRO.morf}ms ease-in-out ${opoznienieZmiany}ms, opacity ${INTRO.morf}ms ease-in-out ${opoznienieZmiany}ms` : 'none');
  const los = (a, b) => a + Math.random() * (b - a);
  const okresKolysania = los(...INTRO.kolysanie.okres);
  const katKolysania = los(...INTRO.kolysanie.kat);
  const fazaKolysania = -Math.random() * 2 * okresKolysania;
</script>

<g
  transform="translate({pozycja.current.x} {pozycja.current.y})"
  opacity={(przygaszony ? 0.3 : 1) * widocznosc}
  pointer-events={widocznosc < 0.5 ? 'none' : undefined}
  style:transition={ruch ? 'opacity 400ms ease' : 'none'}
>
  <g class="skala" style:transform="scale({skala})" style:transition={ruch ? `transform ${czasSkali ?? czas}ms ease-in-out ${opoznienieSkali ?? opoznienie}ms` : 'none'}>
  <g
    class="ksztalt"
    style:transform="scale({sylwetka ? INTRO.skala : 0.2})"
    style:opacity={sylwetka ? 1 : 0}
    style:transition={przejscieKsztaltu}
  >
    <g
      class="kolysanie"
      class:aktywne={sylwetka && ruch}
      style:--okres="{okresKolysania}ms"
      style:--kat="{katKolysania}deg"
      style:--faza="{fazaKolysania}ms"
    >
      <circle cy="-6.2" r="3.8" fill={kolor} fill-opacity={PUNKT.krycie} stroke={PUNKT.obrys} stroke-width={PUNKT.grubosc_obrysu} />
      <path
        d="M-7.5,9 C-7.5,2.2 -4.2,-1 0,-1 C4.2,-1 7.5,2.2 7.5,9 Z"
        fill={kolor}
        fill-opacity={PUNKT.krycie}
        stroke={PUNKT.obrys}
        stroke-width={PUNKT.grubosc_obrysu}
      />
    </g>
  </g>
  <g
    class="ksztalt"
    style:transform="scale({sylwetka ? 2.2 : 1})"
    style:opacity={sylwetka ? 0 : 1}
    style:transition={przejscieKsztaltu}
  >
    <circle
      r={PUNKT.promien}
      fill={kolorKropki ?? kolor}
      fill-opacity={wypelniony ? PUNKT.krycie : 0}
      stroke={PUNKT.obrys}
      stroke-width={PUNKT.grubosc_obrysu}
      style:transition={ruch ? `fill-opacity ${czasKoloru}ms ease ${opoznienieKoloru}ms, fill ${INTRO.morf}ms ease ${opoznienieZmiany}ms` : 'none'}
      vector-effect="non-scaling-stroke"
    />
  </g>
  </g>
  <circle
    r={PUNKT.promien * 2}
    fill="transparent"
    role="presentation"
    onmouseenter={onnajedz}
    onmouseleave={onzjedz}
  />
</g>

<style>
  .kolysanie {
    transform-box: fill-box;
    transform-origin: 50% 100%;
  }
  .kolysanie.aktywne {
    animation: kolysanie var(--okres) ease-in-out var(--faza) infinite alternate;
  }
  @keyframes kolysanie {
    from { transform: rotate(calc(-1 * var(--kat))); }
    to { transform: rotate(var(--kat)); }
  }
  @media (prefers-reduced-motion: reduce) {
    .kolysanie.aktywne {
      animation: none;
    }
  }
</style>
