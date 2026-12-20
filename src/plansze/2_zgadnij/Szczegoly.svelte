<script>
  import { stan } from '../../stan.svelte.js';
  import { punkty, szczegoly } from '../../dane.js';
  import { CECHA_DOMYSLNA, PIASEK } from '../../konfiguracja.js';
  import { PANEL, POZYCJE_IPIP } from '../../tresci.js';
  import { wsp, przedzial, p, liczba } from '../../wspolne/format.js';
  import { grupyCechy, liczebnosciKategorii, osoby } from '../../wspolne/kategorie.js';
  import { koloryKategorii } from '../../wspolne/kolory.js';
  import StrukturaPanelu from '../../wspolne/StrukturaPanelu.svelte';
  import Termin from '../../wspolne/Termin.svelte';
  import ZrodlaPanel from '../../wspolne/ZrodlaPanel.svelte';

  const c = $derived(szczegoly.cechy.find((x) => x.klucz === (stan.cecha ?? CECHA_DOMYSLNA)));
  const g = $derived(grupyCechy(c.klucz));
  const twoje = $derived(stan.przypuszczenia[c.klucz] ?? [null, null, null]);
  const przychylni = liczebnosciKategorii()[2];
  const procentOgol = Math.round((100 * przychylni) / punkty.length);
  const niebieski = koloryKategorii()[2];
  const W = 100, H = 46, BAZ = 52;
  const grupaX = [8, 40, 72];
  const slup = 12;
  const wysSlupka = (proc) => (proc / 100) * H;
</script>

<StrukturaPanelu>
  {#snippet podsumowanie()}
    {PANEL.podsumowania[1]}
  {/snippet}

  {#snippet miniWykres()}
    <svg viewBox="0 0 {W} {BAZ + 8}" width="100%" class="porownanie" role="img"
      aria-label="Twoje przypuszczenie (piasek) i rzeczywiste odsetki przychylnych (niebieski) w trzech grupach cechy {c.nazwa}: {g.procent.map((x) => `${x}%`).join(', ')}">
      <line x1="2" y1={BAZ} x2={W - 2} y2={BAZ} class="baza" />
      {#each [0, 1, 2] as k}
        {@const p = twoje[k] === null ? null : twoje[k] * 10}
        <rect x={grupaX[k]} y={BAZ - wysSlupka(g.procent[k] ?? 0)} width={slup} height={wysSlupka(g.procent[k] ?? 0)} fill={niebieski} class="slup" />
        {#if p !== null}
          <rect x={grupaX[k] + slup + 3} y={BAZ - wysSlupka(p)} width={slup} height={wysSlupka(p)} fill={PIASEK} class="slup" />
        {/if}
        <text x={grupaX[k] + slup + 1.5} y={BAZ + 8} text-anchor="middle" class="oś">{k + 1}</text>
      {/each}
    </svg>
    <div class="legenda-mini"><span class="sw" style:background={niebieski}></span>wyniki <span class="sw" style:background={PIASEK}></span>twoje</div>
  {/snippet}

  {#snippet kluczowa()}
    <span class="duza">{procentOgol}%</span>
    <span class="opis">przychylnych SI w całej próbie ({osoby(przychylni)})</span>
  {/snippet}

  {#snippet statystyki()}
    <p class="cecha">{c.nazwa} × postawa wobec SI</p>
    <dl>
      <dt><Termin klucz="r">r</Termin> Pearsona</dt><dd class="prawa">{wsp(c.r)}</dd>
      <dt><Termin klucz="ci">95% CI</Termin></dt><dd class="prawa">{przedzial(c.r_ci)}</dd>
      <dt><Termin klucz="p">p</Termin></dt><dd class="prawa">{p(c.p)}</dd>
      <dt>p z korektą <Termin klucz="holm">Holma</Termin> (5 cech)</dt><dd class="prawa">{p(c.p_holm)}</dd>
      <dt>N</dt><dd class="prawa">{c.N}</dd>
      <dt>Trzy grupy na wykresie (niższe / średnie / wyższe)</dt>
      <dd class="prawa">{g.n.join(' / ')} osób; od {liczba(g.granice[0])} / od {liczba(g.granice[1])}</dd>
      <dt>Odsetek przychylnych w grupach</dt><dd class="prawa">{g.procent.map((x) => `${x}%`).join(' / ')}</dd>
    </dl>
  {/snippet}

  {#snippet metoda()}
    <dl>
      <dt>Kwestionariusz</dt><dd>{PANEL.nazwaKwestionariuszaOsobowosci}</dd>
    </dl>
    <p class="cecha">Przykładowe pozycje – {c.nazwa.toLowerCase()}:</p>
    <ul class="lista">
      {#each POZYCJE_IPIP[c.klucz] as poz}
        <li>„{poz.tresc}”{#if poz.odwrocona} <span class="uwaga">(pozycja odwrócona)</span>{/if}</li>
      {/each}
    </ul>
  {/snippet}

  {#snippet rzetelnosc()}
    <dl>
      <dt><Termin klucz="alfa">α</Termin> Cronbacha – {c.nazwa.toLowerCase()}</dt>
      <dd class="prawa">{liczba(c.alfa, 2)}</dd>
    </dl>
  {/snippet}

  {#snippet zrodla()}
    <ZrodlaPanel />
  {/snippet}
</StrukturaPanelu>

<style>
  .porownanie {
    display: block;
  }
  .baza {
    stroke: rgba(232, 241, 242, 0.35);
    stroke-width: 1;
  }
  .slup {
    rx: 1.5;
  }
  .oś {
    fill: var(--tekst);
    opacity: 0.6;
    font-size: 7px;
  }
  .legenda-mini {
    margin-top: 0.3rem;
    font-size: 0.68rem;
    opacity: 0.8;
    display: flex;
    align-items: center;
    gap: 0.3rem;
  }
  .sw {
    display: inline-block;
    width: 0.55rem;
    height: 0.55rem;
    border-radius: 2px;
    margin-left: 0.35rem;
  }
  .sw:first-child {
    margin-left: 0;
  }
</style>
