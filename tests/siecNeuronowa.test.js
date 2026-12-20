import test from 'node:test';
import assert from 'node:assert/strict';
import * as siec from '../src/wspolne/siecNeuronowa.js';

test('kwadrat zachowuje wartość dla znaku i rho', () => {
  assert.equal(typeof siec.kwadratWspolczynnika, 'function');
  assert.equal(siec.kwadratWspolczynnika(-0.03), 0.0009);
  assert.equal(siec.kwadratWspolczynnika(0.61), 0.3721);
});

test('grubość rośnie z kwadratem współczynnika powyżej progu', () => {
  assert.equal(typeof siec.gruboscNici, 'function');
  assert.ok(siec.gruboscNici(0.61) > siec.gruboscNici(0.4));
  assert.ok(siec.gruboscNici(0.4) > siec.gruboscNici(0.3));
});

test('dolny próg grubości wynosi 1,5 px dla słabych nici', () => {
  assert.equal(siec.gruboscNici(0), 1.5);
  assert.equal(siec.gruboscNici(-0.03), 1.5);
  assert.equal(siec.gruboscNici(0.2), 1.5);
});

test('grubość jest proporcjonalna do kwadratu powyżej progu', () => {
  assert.ok(Math.abs(siec.gruboscNici(0.4) - 4.8) < 1e-12);
  assert.ok(Math.abs(siec.gruboscNici(0.61) - 11.163) < 1e-12);
});
