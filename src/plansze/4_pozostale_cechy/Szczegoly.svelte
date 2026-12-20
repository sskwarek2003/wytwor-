<script>
  import { szczegoly } from '../../dane.js';
  import { PANEL } from '../../tresci.js';
  import { wsp, przedzial, p } from '../../wspolne/format.js';
  import { progWykrywalnosci } from '../../wspolne/statystyka.js';
  import StrukturaPanelu from '../../wspolne/StrukturaPanelu.svelte';
  import ForestPlot from '../../wspolne/ForestPlot.svelte';
  import Termin from '../../wspolne/Termin.svelte';
  import ZrodlaPanel from '../../wspolne/ZrodlaPanel.svelte';

  const krotka = (nazwa) => nazwa.replace(' emocjonalna', '');
  const prog = progWykrywalnosci(szczegoly.proba.N, 0.05, 0.8);
  const wiersze = [
    ...szczegoly.cechy.map((c) => ({ etykieta: krotka(c.nazwa), wartosc: c.r, ci: c.r_ci, wsp: 'r' })),
    {
      etykieta: 'Częstotliwość (A1)',
      wartosc: szczegoly.doswiadczenie.a1.rho,
      ci: szczegoly.doswiadczenie.a1.rho_ci,
      wsp: 'ρ',
      odniesienie: true,
    },
  ];
  const podpis = PANEL.plansza4Podpis.replace('{prog}', wsp(prog));
  const [zdaniePrzed, zdaniePo] = PANEL.plansza4Zdanie.split('Holma');
  const istotne = szczegoly.cechy.filter((c) => c.p_holm < 0.05).length;
</script>

<StrukturaPanelu>
  {#snippet podsumowanie()}
    {PANEL.podsumowania[3]}
  {/snippet}

  {#snippet miniWykres()}
    <ForestPlot {wiersze} {prog} />
    <p class="podpis">{podpis}</p>
    <p class="zdanie">{zdaniePrzed}<Termin klucz="holm">Holma</Termin>{zdaniePo}</p>
  {/snippet}

  {#snippet kluczowa()}
    <span class="duza">{istotne} z 5</span>
    <span class="opis">cech istotnych po korekcie Holma</span>
  {/snippet}

  {#snippet statystyki()}
    <table>
      <thead>
        <tr><th scope="col">Cecha</th><th scope="col"><Termin klucz="r">r</Termin></th><th scope="col"><Termin klucz="ci">95% CI</Termin></th><th scope="col"><Termin klucz="p">p</Termin></th><th scope="col">p <Termin klucz="holm">Holm</Termin></th></tr>
      </thead>
      <tbody>
        {#each szczegoly.cechy as c}
          <tr>
            <th scope="row">{c.nazwa}</th>
            <td>{wsp(c.r)}</td>
            <td>{przedzial(c.r_ci)}</td>
            <td>{p(c.p)}</td>
            <td>{p(c.p_holm)}</td>
          </tr>
        {/each}
        <tr class="wiersz-odniesienia">
          <th scope="row">Częstotliwość (A1), ρ</th>
          <td>{wsp(szczegoly.doswiadczenie.a1.rho)}</td>
          <td>{przedzial(szczegoly.doswiadczenie.a1.rho_ci)}</td>
          <td>{p(szczegoly.doswiadczenie.a1.p)}</td>
          <td>–</td>
        </tr>
      </tbody>
    </table>
    <p class="uwaga">N = {szczegoly.proba.N}; korekta Holma dla 5 cech.</p>
  {/snippet}

  {#snippet metoda()}
    <dl>
      <dt>Związek cecha–postawa</dt><dd>r Pearsona, korekta Holma (5 testów); ρ Spearmana uzupełniająco</dd>
      <dt>Próg wykrywalności</dt>
      <dd>najmniejsze wykrywalne |r| przy N = {szczegoly.proba.N}, α = 0,05, mocy 0,80 (dwustronnie): r ≈ {wsp(prog)} – liczone aproksymacją Fishera z</dd>
    </dl>
  {/snippet}

  {#snippet rzetelnosc()}
    <dl>
      {#each szczegoly.cechy as c}
        <dt><Termin klucz="alfa">α</Termin> – {c.nazwa.toLowerCase()}</dt><dd class="prawa">{wsp(c.alfa)}</dd>
      {/each}
    </dl>
  {/snippet}

  {#snippet zrodla()}
    <ZrodlaPanel />
  {/snippet}
</StrukturaPanelu>

<style>
  .podpis {
    margin: 0.35rem 0 0;
    font-size: 0.74rem;
    opacity: 0.85;
    line-height: 1.4;
  }
  .zdanie {
    margin: 0.3rem 0 0;
    font-size: 0.74rem;
    opacity: 0.85;
    line-height: 1.4;
  }
  .wiersz-odniesienia th,
  .wiersz-odniesienia td {
    color: var(--piasek);
  }
</style>
