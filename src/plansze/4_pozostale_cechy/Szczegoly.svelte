<script>
  import { stan } from '../../stan.svelte.js';
  import { szczegoly } from '../../dane.js';
  import { CECHA_DOMYSLNA } from '../../konfiguracja.js';
  import { wsp, przedzial, p } from '../../wspolne/format.js';

  const wybrana = $derived(stan.cecha ?? CECHA_DOMYSLNA);
</script>

<p class="cecha">Cechy × postawa wobec SI (N = {szczegoly.proba.N})</p>
<table>
  <thead>
    <tr><th scope="col">Cecha</th><th scope="col">r</th><th scope="col">95% CI</th><th scope="col">p Holm</th></tr>
  </thead>
  <tbody>
    {#each szczegoly.cechy as c}
      <tr class:wybrana={c.klucz === wybrana} aria-current={c.klucz === wybrana ? 'true' : undefined}>
        <th scope="row">{c.nazwa}</th>
        <td>{wsp(c.r)}</td>
        <td>{przedzial(c.r_ci)}</td>
        <td>{p(c.p_holm)}</td>
      </tr>
    {/each}
  </tbody>
</table>
<p class="uwaga">r Pearsona; korekta Holma dla 5 cech.</p>

<style>
  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.78rem;
  }
  th,
  td {
    text-align: right;
    padding: 0.35rem 0.2rem;
    border-bottom: 1px solid rgba(232, 241, 242, 0.12);
    font-weight: 400;
    white-space: nowrap;
  }
  th[scope='row'],
  thead th:first-child {
    text-align: left;
    white-space: normal;
  }
  thead th {
    opacity: 0.75;
  }
  tr.wybrana th,
  tr.wybrana td {
    color: var(--piasek);
  }
  .uwaga {
    font-size: 0.75rem;
    opacity: 0.75;
  }
</style>
