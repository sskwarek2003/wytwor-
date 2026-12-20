<script>
  import { szczegoly } from '../../dane.js';
  import { A3_WLACZONE } from '../../konfiguracja.js';
  import { PANEL } from '../../tresci.js';
  import { wsp, przedzial, p, liczba } from '../../wspolne/format.js';
  import { kolumnyDoswiadczenia } from '../../wspolne/kategorie.js';
  import StrukturaPanelu from '../../wspolne/StrukturaPanelu.svelte';
  import ForestPlot from '../../wspolne/ForestPlot.svelte';
  import Termin from '../../wspolne/Termin.svelte';
  import ZrodlaPanel from '../../wspolne/ZrodlaPanel.svelte';

  const d = szczegoly.doswiadczenie;
  const wiersze = [
    { etykieta: 'Częstotliwość (A1)', wartosc: d.a1.rho, ci: d.a1.rho_ci, wsp: 'ρ' },
    ...(A3_WLACZONE ? [{ etykieta: 'Wiedza (A3)', wartosc: d.a3.rho, ci: d.a3.rho_ci, wsp: 'ρ' }] : []),
  ];
</script>

<StrukturaPanelu>
  {#snippet podsumowanie()}
    {PANEL.podsumowania[4]}
  {/snippet}

  {#snippet miniWykres()}
    <ForestPlot {wiersze} prog={0} />
  {/snippet}

  {#snippet kluczowa()}
    <span class="duza">ρ = {wsp(d.a1.rho)}</span>
    <span class="opis">częstotliwość korzystania × postawa; 95% CI {przedzial(d.a1.rho_ci)}</span>
  {/snippet}

  {#snippet statystyki()}
    {#each wiersze as w}
      {@const klucz = w.etykieta.includes('A1') ? 'a1' : 'a3'}
      {@const dane = d[klucz]}
      {@const kol = kolumnyDoswiadczenia(klucz, dane.etykiety.length)}
      <p class="cecha">{w.etykieta} × postawa</p>
      <dl>
        <dt><Termin klucz="rho">ρ</Termin> Spearmana</dt><dd class="prawa">{wsp(dane.rho)}</dd>
        <dt><Termin klucz="ci">95% CI</Termin></dt><dd class="prawa">{przedzial(dane.rho_ci)}</dd>
        <dt><Termin klucz="p">p</Termin></dt><dd class="prawa">{p(dane.p)}</dd>
        <dt>N</dt><dd class="prawa">{dane.N}</dd>
        <dt>Liczba osób w kolumnach (od lewej)</dt><dd class="prawa">{dane.n_kolumn.join(' / ')}</dd>
        <dt>Mediana postawy w kolumnach</dt><dd class="prawa">{kol.mediana.map((m) => liczba(m)).join(' / ')}</dd>
      </dl>
    {/each}
    <p class="cecha">Kontekst korzystania (A2)</p>
    <dl>
      <dt>Liczba osób w kolumnach</dt><dd class="prawa">{d.a2.n_kolumn.join(' / ')}</dd>
      <dt>Mediana postawy w kolumnach</dt><dd class="prawa">{d.a2.Mdn_attari.map((m) => liczba(m)).join(' / ')}</dd>
    </dl>
  {/snippet}

  {#snippet metoda()}
    <p class="uwaga">{PANEL.plansza5Nota}</p>
    <dl>
      <dt>Przedziały ufności dla ρ</dt><dd>transformacja Fishera z z SE Bonetta–Wrighta</dd>
    </dl>
  {/snippet}

  {#snippet rzetelnosc()}
    <dl>
      <dt><Termin klucz="alfa">α</Termin> Cronbacha – ATTARI-12-PL</dt>
      <dd class="prawa">{liczba(szczegoly.attari.alfa, 2)}</dd>
    </dl>
  {/snippet}

  {#snippet zrodla()}
    <ZrodlaPanel />
  {/snippet}
</StrukturaPanelu>
