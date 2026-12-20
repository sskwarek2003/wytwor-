import test from 'node:test';
import assert from 'node:assert/strict';
import * as przypuszczenia from '../src/wspolne/przypuszczenia.js';

test('kliknięcie k-tej kropki od góry ustawia k przychylnych', () => {
  assert.equal(typeof przypuszczenia.wartoscODPozycji, 'function');
  assert.equal(przypuszczenia.wartoscODPozycji(1), 1);
  assert.equal(przypuszczenia.wartoscODPozycji(3), 3);
  assert.equal(przypuszczenia.wartoscODPozycji(10), 10);
  assert.equal(przypuszczenia.wartoscODPozycji(0), 0);
});

test('przychylni zajmują górę stosu, a pozostali wypełniają dół', () => {
  assert.equal(typeof przypuszczenia.przychylnaKropka, 'function');
  const zaznaczone = (v) => Array.from({ length: 10 }, (_, i) => przypuszczenia.przychylnaKropka(i, v));
  assert.deepEqual(zaznaczone(0), Array(10).fill(false));
  assert.deepEqual(zaznaczone(3), [false, false, false, false, false, false, false, true, true, true]);
  assert.deepEqual(zaznaczone(10), Array(10).fill(true));
});

test('poziomy rząd wypełnia się od lewej do prawej', () => {
  assert.equal(typeof przypuszczenia.kropkaWiersza, 'function');
  const wiersz = (v) => Array.from({ length: 10 }, (_, i) => przypuszczenia.kropkaWiersza(i, v));
  assert.deepEqual(wiersz(0), Array(10).fill(false));
  assert.deepEqual(wiersz(3), [true, true, true, false, false, false, false, false, false, false]);
  assert.deepEqual(wiersz(10), Array(10).fill(true));
});

test('werdykt porównuje przypuszczenie z rzeczywistością', () => {
  assert.equal(typeof przypuszczenia.werdyktPrzypuszczenia, 'function');
  assert.deepEqual(przypuszczenia.werdyktPrzypuszczenia(4, 4), { typ: 'trafione', n: 0 });
  assert.deepEqual(przypuszczenia.werdyktPrzypuszczenia(4, 3), { typ: 'za-mało', n: 1 });
  assert.deepEqual(przypuszczenia.werdyktPrzypuszczenia(4, 6), { typ: 'za-dużo', n: 2 });
  assert.deepEqual(przypuszczenia.werdyktPrzypuszczenia(4, null), { typ: 'brak', n: null });
});

test('geometria kropek jest wspólna dla plansz 2 i 3', () => {
  assert.equal(typeof przypuszczenia.geometriaZgadywania, 'function');
  assert.equal(przypuszczenia.geometriaZgadywania(1440, 900).r, 12.8);
  assert.ok(Math.abs(przypuszczenia.geometriaZgadywania(1280, 720).r - 9.44) < 1e-12);
});

test('lekki nagłówek zachowuje 12 px kropek i co najmniej 48 px przerwy', () => {
  assert.equal(typeof przypuszczenia.geometriaNaglowka, 'function');
  const normalny = przypuszczenia.geometriaNaglowka(233);
  assert.equal(normalny.r, 6);
  assert.equal(normalny.krok, 15);
  assert.equal(normalny.szerokoscGrupy, 185);
  assert.equal(233 - normalny.szerokoscGrupy, 48);
  const waski = przypuszczenia.geometriaNaglowka(200);
  assert.ok(Math.abs(200 - waski.szerokoscGrupy - 48) < 1e-9);
});

test('werdykt ma polską odmianę dla 1, 2–4 i 5+', () => {
  assert.equal(typeof przypuszczenia.formaWerdyktu, 'function');
  assert.equal(przypuszczenia.formaWerdyktu(1), 'jedna');
  assert.equal(przypuszczenia.formaWerdyktu(2), 'kilka');
  assert.equal(przypuszczenia.formaWerdyktu(4), 'kilka');
  assert.equal(przypuszczenia.formaWerdyktu(5), 'wiele');
  assert.equal(przypuszczenia.formaWerdyktu(10), 'wiele');
});
