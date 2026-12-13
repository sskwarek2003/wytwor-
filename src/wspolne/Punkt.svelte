<script>
  import { Tween } from 'svelte/motion';
  import { cubicInOut } from 'svelte/easing';
  import { PUNKT, INTRO } from '../konfiguracja.js';

  let {
    x,
    y,
    kolor,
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
    opoznienieKsztaltu = 0,
    onnajedz,
    onzjedz,
  } = $props();

  const pozycja = new Tween({ x, y }, { easing: cubicInOut });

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
      if (sylwetka) {
        opoznienieZmiany = opoznienie + czas + opoznienieKsztaltu * 0.3;
      } else {
        opoznienieZmiany = opoznienieKsztaltu;
        start = opoznienieKsztaltu + INTRO.morf;
      }
    }
    pozycja.set(cel, animuj ? { duration: czas, delay: start } : { duration: 0 });
  });
  const przejscieKsztaltu = $derived(ruch ? `transform ${INTRO.morf}ms ease-in-out ${opoznienieZmiany}ms, opacity ${INTRO.morf}ms ease-in-out ${opoznienieZmiany}ms` : 'none');
</script>

<g
  transform="translate({pozycja.current.x} {pozycja.current.y})"
  opacity={(przygaszony ? 0.3 : 1) * widocznosc}
  pointer-events={widocznosc < 0.5 ? 'none' : undefined}
  style:transition={ruch ? 'opacity 400ms ease' : 'none'}
>
  <g
    class="ksztalt"
    style:transform="scale({sylwetka ? INTRO.skala : 0.2})"
    style:opacity={sylwetka ? 1 : 0}
    style:transition={przejscieKsztaltu}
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
  <g
    class="ksztalt"
    style:transform="scale({sylwetka ? 2.2 : 1})"
    style:opacity={sylwetka ? 0 : 1}
    style:transition={przejscieKsztaltu}
  >
    <circle
      r={PUNKT.promien}
      fill={kolor}
      fill-opacity={wypelniony ? PUNKT.krycie : 0}
      stroke={PUNKT.obrys}
      stroke-width={PUNKT.grubosc_obrysu}
      style:transition={ruch ? `fill-opacity ${czasKoloru}ms ease ${opoznienieKoloru}ms` : 'none'}
    />
  </g>
  <circle
    r={PUNKT.promien * 2}
    fill="transparent"
    role="presentation"
    onmouseenter={onnajedz}
    onmouseleave={onzjedz}
  />
</g>
