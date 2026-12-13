<script>
  import { szczegoly } from '../../dane.js';
  import { PANEL } from '../../tresci.js';
  import Tekst from '../../wspolne/Tekst.svelte';
  const s = szczegoly.proba;
</script>

<dl>
  <dt>Liczba osób w analizie</dt><dd>N = {s.N}</dd>
  <dt>Wykluczone odpowiedzi</dt><dd>{s.wykluczone}</dd>
  <dt>Okres zbierania danych</dt><dd>{s.okres_zbierania}</dd>
  <dt>Kolor punktu</dt><dd>średnia ATTARI-12-PL (12 pozycji, skala 1–5)</dd>
</dl>
<Tekst tekst={PANEL.plansza0_zrodlo} opis="źródło danych i dobór próby" />
