export function liczba(x, miejsca = 1) {
  return x.toLocaleString('pl-PL', { minimumFractionDigits: miejsca, maximumFractionDigits: miejsca });
}

export function wsp(x) {
  return (x < 0 ? '−' : '') + liczba(Math.abs(x), 2);
}
export function przedzial([d, g]) {
  return `[${wsp(d)}; ${wsp(g)}]`;
}
export function p(x) {
  if (typeof x === 'string') return x.replace('.', '0,');
  return liczba(x, 3);
}
