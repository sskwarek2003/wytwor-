<script>
  import { stan } from '../stan.svelte.js';
  import { szczegoly } from '../dane.js';
  import { ETYKIETY } from '../tresci.js';
  import Pigulki from './Pigulki.svelte';
  import ZnakPytania from './ZnakPytania.svelte';

  let { domyslna = null } = $props();
  const opcje = szczegoly.cechy.map((c) => ({ klucz: c.klucz, tekst: c.nazwa }));
  const zgadniete = $derived(
    Object.entries(stan.przypuszczenia)
      .filter(([, w]) => w.some((v) => v !== null))
      .map(([k]) => k),
  );
</script>

<div class="cechy">
  <Pigulki
    etykieta={ETYKIETY.wybierzCecheEtykieta}
    {opcje}
    wybrana={stan.cecha ?? domyslna}
    onwybierz={(k) => (stan.cecha = k)}
    opis="Wybierz cechę osobowości"
    oznaczone={zgadniete}
    opisZnacznika={ETYKIETY.zgadnietoCeche}
  >
    {#snippet dodatek()}
      <span class="pomoc"><ZnakPytania wariant="piatka" opoznienie={600} /></span>
    {/snippet}
  </Pigulki>
</div>

<style>
  .cechy {
    position: absolute;
    top: 36px;
    left: 24px;
    right: 24px;
    z-index: 3;
  }
  .pomoc {
    display: flex;
    align-items: center;
    margin-left: 0.2rem;
  }
</style>
