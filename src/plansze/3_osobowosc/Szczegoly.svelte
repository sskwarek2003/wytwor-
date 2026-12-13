<script>
  import { stan } from '../../stan.svelte.js';
  import { szczegoly } from '../../dane.js';
  import { CECHA_DOMYSLNA } from '../../konfiguracja.js';
  import { wsp, przedzial, p } from '../../wspolne/format.js';

  const c = $derived(szczegoly.cechy.find((x) => x.klucz === (stan.cecha ?? CECHA_DOMYSLNA)));
</script>

<p class="cecha">{c.nazwa} × postawa wobec SI</p>
<dl>
  <dt>r Pearsona</dt><dd>{wsp(c.r)}</dd>
  <dt>95% CI</dt><dd>{przedzial(c.r_ci)}</dd>
  <dt>p</dt><dd>{p(c.p)}</dd>
  <dt>p z korektą Holma (5 cech)</dt><dd>{p(c.p_holm)}</dd>
  <dt>N</dt><dd>{c.N}</dd>
</dl>
