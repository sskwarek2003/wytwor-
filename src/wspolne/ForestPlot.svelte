<script>
  import { scaleLinear } from 'd3-scale';
  import { wsp, liczba } from './format.js';

  let { wiersze, prog = 0, szer = 252 } = $props();

  const LEWA = 88;
  const PRAWA = 62;
  const WYS = 26;
  const GORA = prog > 0 ? 16 : 6;
  const DOL = 16;
  const wys = $derived(GORA + wiersze.length * WYS + DOL);
  const maxR = $derived(
    Math.max(prog, ...wiersze.flatMap((w) => [Math.abs(w.wartosc), Math.abs(w.ci[0]), Math.abs(w.ci[1])])) * 1.12,
  );
  const x = $derived(scaleLinear().domain([-maxR, maxR]).range([LEWA, szer - PRAWA]));
  const srodek = (i) => GORA + i * WYS + WYS / 2;
  const ticki = $derived(prog > 0 ? [[-prog, '−'], [0, ''], [prog, '']] : [[0, '']]);
</script>

<svg viewBox="0 0 {szer} {wys}" width="100%" class="forest" role="img"
  aria-label="Wykres przedziałów: {wiersze.map((w) => `${w.etykieta} ${w.wsp} = ${wsp(w.wartosc)}`).join('; ')}">
  {#if prog > 0}
    <rect x={x(-prog)} y={GORA - 4} width={x(prog) - x(-prog)} height={wiersze.length * WYS + 8} class="pasmo" />
    <text x={(x(-prog) + x(prog)) / 2} y={GORA - 7} text-anchor="middle" class="pasmo-tekst">poniżej progu wykrywalności</text>
  {/if}
  <line x1={x(0)} y1={GORA - 4} x2={x(0)} y2={GORA + wiersze.length * WYS + 4} class="zero" />
  {#each wiersze as w, i}
    {@const y = srodek(i)}
    <text x={LEWA - 6} y={y + 3} text-anchor="end" class="etykieta" class:wybrana={w.wybrana} class:odniesienie={w.odniesienie}>{w.etykieta}</text>
    <line x1={x(w.ci[0])} y1={y} x2={x(w.ci[1])} y2={y} class="ci" class:wybrana={w.wybrana} />
    <line x1={x(w.ci[0])} y1={y - 4} x2={x(w.ci[0])} y2={y + 4} class="ci" class:wybrana={w.wybrana} />
    <line x1={x(w.ci[1])} y1={y - 4} x2={x(w.ci[1])} y2={y + 4} class="ci" class:wybrana={w.wybrana} />
    {#if w.odniesienie}
      <circle cx={x(w.wartosc)} cy={y} r="4.2" class="punkt odniesienie" />
    {:else}
      <rect x={x(w.wartosc) - 3.4} y={y - 3.4} width="6.8" height="6.8" class="punkt" class:wybrana={w.wybrana} />
    {/if}
    <text x={szer - PRAWA + 6} y={y + (w.alfa !== undefined ? -1 : 3)} class="wartosc" class:wybrana={w.wybrana}>
      {w.wsp} = {wsp(w.wartosc)}{#if w.alfa !== undefined}<tspan x={szer - PRAWA + 6} dy="9" class="alfa">α = {liczba(w.alfa, 2)}</tspan>{/if}
    </text>
  {/each}
  <line x1={LEWA} y1={wys - 12} x2={szer - PRAWA} y2={wys - 12} class="os" />
  {#each ticki as [v, znak]}
    <text x={x(v)} y={wys - 2} text-anchor="middle" class="tick">{znak}{v === 0 ? '0' : wsp(Math.abs(v))}</text>
  {/each}
</svg>

<style>
  .forest {
    display: block;
    font-family: var(--czcionka-ui);
    font-variant-numeric: tabular-nums;
  }
  .pasmo {
    fill: rgba(232, 241, 242, 0.09);
  }
  .pasmo-tekst {
    fill: var(--tekst);
    opacity: 0.55;
    font-size: 6.8px;
  }
  .zero {
    stroke: rgba(232, 241, 242, 0.55);
    stroke-width: 1;
  }
  .ci {
    stroke: rgba(232, 241, 242, 0.65);
    stroke-width: 1.4;
  }
  .ci.wybrana {
    stroke: var(--piasek);
    stroke-width: 2;
  }
  .punkt {
    fill: var(--tekst);
  }
  .punkt.wybrana {
    fill: var(--piasek);
  }
  .punkt.odniesienie {
    fill: none;
    stroke: var(--piasek);
    stroke-width: 2;
  }
  .etykieta {
    fill: var(--tekst);
    opacity: 0.85;
    font-size: 8.2px;
  }
  .etykieta.wybrana {
    fill: var(--piasek);
    opacity: 1;
    font-weight: 600;
  }
  .etykieta.odniesienie {
    opacity: 0.7;
    font-style: italic;
  }
  .wartosc {
    fill: var(--tekst);
    font-size: 8.2px;
    text-anchor: start;
  }
  .wartosc.wybrana {
    fill: var(--piasek);
    font-weight: 600;
  }
  .alfa {
    font-size: 7.2px;
    opacity: 0.75;
    font-weight: 400;
  }
  .os {
    stroke: rgba(232, 241, 242, 0.25);
    stroke-width: 1;
  }
  .tick {
    fill: var(--tekst);
    opacity: 0.6;
    font-size: 7px;
  }
</style>
