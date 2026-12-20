import { stan } from '../../stan.svelte.js';

export const maPrzypuszczenie = (cecha) => (stan.przypuszczenia[cecha] ?? []).some((v) => v !== null);
export const zablokowana = (cecha) => !maPrzypuszczenie(cecha) && !stan.odsloniete[cecha];
export const odslon = (cecha) => (stan.odsloniete[cecha] = true);
