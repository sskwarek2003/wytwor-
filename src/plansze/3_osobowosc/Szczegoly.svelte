<script>
  import { stan } from '../../stan.svelte.js';
  import { szczegoly } from '../../dane.js';
  import { CECHA_DOMYSLNA } from '../../konfiguracja.js';
  import { PANEL } from '../../tresci.js';
  import { wsp, przedzial, p, liczba } from '../../wspolne/format.js';
  import { grupyCechy } from '../../wspolne/kategorie.js';
  import StrukturaPanelu from '../../wspolne/StrukturaPanelu.svelte';
  import ForestPlot from '../../wspolne/ForestPlot.svelte';
  import Termin from '../../wspolne/Termin.svelte';
  import ZrodlaPanel from '../../wspolne/ZrodlaPanel.svelte';

  const wybrana = $derived(stan.cecha ?? CECHA_DOMYSLNA);
  const c = $derived(szczegoly.cechy.find((x) => x.klucz === wybrana));
  const g = $derived(grupyCechy(c.klucz));
  const krotka = (nazwa) => nazwa.replace(' emocjonalna', '');
  const wiersze = $derived(
    szczegoly.cechy.map((x) => ({
      etykieta: krotka(x.nazwa),
      wartosc: x.r,
      ci: x.r_ci,
      wsp: 'r',
      wybrana: x.klucz === wybrana,
      alfa: x.klucz === wybrana ? x.alfa : undefined,
    })),
  );
</script>

<StrukturaPanelu>
  {#snippet podsumowanie()}
    {PANEL.podsumowania[2]}
  {/snippet}

  {#snippet miniWykres()}
    <ForestPlot {wiersze} prog={0} />
  {/snippet}

  {#snippet kluczowa()}
    <span class="duza">r = {wsp(c.r)}</span>
    <span class="opis">95% CI {przedzial(c.r_ci)} · <Termin klucz="alfa">α</Termin> = {liczba(c.alfa, 2)} ({c.nazwa.toLowerCase()})</span>
  {/snippet}

  {#snippet statystyki()}
    <p class="cecha">{c.nazwa} × postawa wobec SI</p>
    <dl>
      <dt><Termin klucz="r">r</Termin> Pearsona</dt><dd class="prawa">{wsp(c.r)}</dd>
      <dt><Termin klucz="ci">95% CI</Termin></dt><dd class="prawa">{przedzial(c.r_ci)}</dd>
      <dt><Termin klucz="p">p</Termin></dt><dd class="prawa">{p(c.p)}</dd>
      <dt>p z korektą <Termin klucz="holm">Holma</Termin> (5 cech)</dt><dd class="prawa">{p(c.p_holm)}</dd>
      <dt>ρ Spearmana (uzupełniająco)</dt><dd class="prawa">{wsp(c.rho)} ({przedzial(c.rho_ci)})</dd>
      <dt>N</dt><dd class="prawa">{c.N}</dd>
      <dt>Trzy grupy na wykresie (niższe / średnie / wyższe)</dt>
      <dd class="prawa">{g.n.join(' / ')} osób; od {liczba(g.granice[0])} / od {liczba(g.granice[1])}</dd>
      <dt>Odsetek przychylnych w grupach</dt><dd class="prawa">{g.procent.map((x) => `${x}%`).join(' / ')}</dd>
    </dl>
  {/snippet}

  {#snippet metoda()}
    <dl>
      <dt>Związek cecha–postawa</dt><dd>r Pearsona; korekta Holma dla 5 cech; ρ Spearmana uzupełniająco</dd>
      <dt>Podział na 3 grupy</dt><dd>osoby z tym samym wynikiem zawsze w jednej grupie; granice dają możliwie równe grupy (reguła ustalona przed analizą)</dd>
    </dl>
  {/snippet}

  {#snippet rzetelnosc()}
    <dl>
      <dt><Termin klucz="alfa">α</Termin> – {c.nazwa.toLowerCase()}</dt><dd class="prawa">{liczba(c.alfa, 2)}</dd>
      <dt><Termin klucz="alfa">α</Termin> – ATTARI-12-PL</dt><dd class="prawa">{liczba(szczegoly.attari.alfa, 2)}</dd>
    </dl>
  {/snippet}

  {#snippet zrodla()}
    <ZrodlaPanel />
  {/snippet}
</StrukturaPanelu>
