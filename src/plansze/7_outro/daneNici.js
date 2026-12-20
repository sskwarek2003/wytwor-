import { szczegoly } from '../../dane.js';

const kolejnosc = ['intelekt', 'sumiennosc', 'ekstrawersja', 'ugodowosc', 'stabilnosc'];

export const niciOutro = [
  ...kolejnosc.map((klucz) => {
    const c = szczegoly.cechy.find((pozycja) => pozycja.klucz === klucz);
    return {
      klucz: c.klucz,
      nazwa: c.nazwa,
      wspolczynnik: c.r,
      typ: 'r',
      ci: c.r_ci,
      odniesienie: false,
    };
  }),
  {
    klucz: 'a1',
    nazwa: 'Doświadczenie z SI',
    wspolczynnik: szczegoly.doswiadczenie.a1.rho,
    typ: 'ρ',
    ci: szczegoly.doswiadczenie.a1.rho_ci,
    odniesienie: true,
  },
];
