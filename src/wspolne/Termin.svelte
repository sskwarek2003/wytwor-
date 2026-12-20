<script>
  import { TERMINY } from '../tresci.js';

  let { klucz } = $props();
  const id = `termin-${klucz}`;
</script>

<span class="termin" tabindex="0" aria-describedby={id}>
  <slot />
  <span class="dymek" role="tooltip" {id}>{TERMINY[klucz]}</span>
</span>

<style>
  .termin {
    position: relative;
    text-decoration: underline dotted;
    text-underline-offset: 3px;
    cursor: help;
    white-space: nowrap;
  }
  .dymek {
    display: none;
    position: absolute;
    bottom: calc(100% + 7px);
    left: 50%;
    transform: translateX(-50%);
    width: 215px;
    padding: 0.45rem 0.6rem;
    background: rgba(5, 15, 24, 0.96);
    border: 1px solid rgba(232, 241, 242, 0.3);
    border-radius: 6px;
    font-size: 0.74rem;
    line-height: 1.45;
    font-weight: 400;
    text-decoration: none;
    white-space: normal;
    text-align: left;
    pointer-events: none;
    z-index: 40;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.4);
  }
  .termin:hover .dymek,
  .termin:focus .dymek,
  .termin:focus-within .dymek {
    display: block;
  }
  .termin:focus-visible {
    outline: 1px solid var(--piasek);
    outline-offset: 2px;
    border-radius: 2px;
  }
</style>
