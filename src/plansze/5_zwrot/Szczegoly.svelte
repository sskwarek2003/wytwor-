<script>
  import { szczegoly } from '../../dane.js';
  import { A3_WLACZONE } from '../../konfiguracja.js';
  import { wsp, przedzial, p } from '../../wspolne/format.js';

  const d = szczegoly.doswiadczenie;
  const wiersze = [
    { nazwa: 'Częstotliwość korzystania (A1) × postawa', ...d.a1 },
    ...(A3_WLACZONE ? [{ nazwa: 'Subiektywna wiedza (A3) × postawa', ...d.a3 }] : []),
  ];
</script>

{#each wiersze as w}
  <p class="cecha">{w.nazwa}</p>
  <dl>
    <dt>ρ Spearmana</dt><dd>{wsp(w.rho)}</dd>
    <dt>95% CI</dt><dd>{przedzial(w.rho_ci)}</dd>
    <dt>p</dt><dd>{p(w.p)}</dd>
    <dt>N</dt><dd>{w.N}</dd>
  </dl>
  <br />
{/each}
