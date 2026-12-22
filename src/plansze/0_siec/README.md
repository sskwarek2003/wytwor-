# Plansza „sieć” (EKSPERYMENT, 30.11.2026)

Pełnoekranowa plansza bez tekstu przed Wstępem: sieć neuronowa 5 → 7 → 6 → 1 (`wspolne/SiecNeuronowa.svelte`),
impulsy na canvasie; przy przewinięciu sieć rozsypuje się w 88 białych kropek, które lecą na miejsca ludzików Wstępu
(`ROZPAD` w `PlanszaSiec.svelte`); wykres Wstępu przejmuje je i zamienia w kolorowe ludziki.

- Włączanie: `INTRO_SIEC` w `src/konfiguracja.js` (`false` = strona jak bez tej planszy, nic w DOM).
- Pierwszy punkt zatrzymania przewijania; numeracja plansz w kodzie (`stan.plansza` 0–6), wskaźnik, panel
  i `?plansza=N` bez zmian. Na tej planszy `stan.wSieci = true` (a `stan.plansza = 0`).
- Pliki: `PlanszaSiec.svelte` (komponent i przelot kropek).

## Całkowite usunięcie

**Nie usuwaj** `wspolne/SiecNeuronowa.svelte` ani `wspolne/siecNeuronowa.js` – korzysta z nich także outro (`7_outro`).

1. Usuń folder `src/plansze/0_siec/`.
2. `src/App.svelte`: usuń import `PlanszaSiec` i blok `{#if INTRO_SIEC}<PlanszaSiec />{/if}`;
   w `aktywnaPlansza()` usuń `- (INTRO_SIEC ? 1 : 0)` i linię ze `stan.wSieci`; w klasie tekstu
   `!stan.wSieci && stan.plansza === i` → `stan.plansza === i`; w funkcji `przewijanie` wróć do
   `const max = scrollHeight − innerHeight` i `stan.postep = scrollY / max` (usuń `off`);
   przy `wlaczKolkoPoPlanszy` usuń `+ (INTRO_SIEC ? 1 : 0)`; z importu konfiguracji usuń `INTRO_SIEC, przesuniecieIntro`.
3. `src/wspolne/Wykres.svelte`: w dwóch miejscach `window.scrollY - przesuniecieIntro()` → `window.scrollY`;
   usuń `class:pod-siecia={stan.siec}` i regułę CSS `svg.pod-siecia`; z importu usuń `przesuniecieIntro`.
4. `src/stan.svelte.js`: usuń pola `siec`, `siecKropki` i `wSieci`; w `Wykres.svelte` także `class:po-sieci`, `kolorKropki` i `&& !stan.siecKropki`.
5. `src/konfiguracja.js`: usuń stałe `INTRO_SIEC` i `przesuniecieIntro`.
6. Wpis w `CLAUDE.md` (sekcja Plansze).

Szukanie pozostałości: `grep -rn "INTRO_SIEC\|przesuniecieIntro\|stan.siec\|stan.wSieci\|pod-siecia\|0_siec" src`
