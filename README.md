# Czy osobowość zdradza, jak patrzymy na SI?

Interaktywna strona z wynikami badania do pracy licencjackiej (SWPS, Psychologia i Informatyka):
Wielka Piątka (IPIP-BFM-20) a postawa wobec sztucznej inteligencji (ATTARI-12-PL), N = 88.
Przeznaczona dla osób bez wiedzy statystycznej; na laptop i projektor.

**Strona:** https://sskwarek2003.github.io/wytwor-/

## Co pokazuje

| Plansza | Treść | Indeks w kodzie |
|---|---|---|
| 0. Sieć | animowane wejście: pięć cech i pytanie o postawę wobec SI | – |
| 1. Wstęp | 88 osób w kolorach postawy | 0 |
| 2. Zgadnij | odbiorca ustawia, ile osób na 10 jest przychylnych SI | 1 |
| 3. Osobowość | wyniki wybranej cechy obok przypuszczenia odbiorcy | 2 |
| 4. Pozostałe cechy | pięć cech obok siebie | 3 |
| 5. Zwrot | te same osoby według doświadczenia z SI | 4 |
| 6. Czego nie wiemy | ograniczenia badania | 5 |
| 7. Outro | sieć: grubość nici = siła związku | 6 |

Współczynniki, metoda i źródła są w panelu „Szczegóły” na każdej planszy od 1 do 7.

## Najważniejsze decyzje

- Postawa w trzech kategoriach: nieprzychylni (< 2,5), neutralni (2,5–3,5), przychylni (> 3,5).
- Każda cecha podzielona na trzy możliwie równe grupy; osoby z tym samym wynikiem są zawsze w jednej grupie.
- Cechy: r Pearsona z korektą Holma (5 testów), uzupełniająco ρ Spearmana. Częstotliwość korzystania i wiedza: ρ Spearmana.
- Na wykresach liczby osób zamiast współczynników; statystyki są w panelu „Szczegóły”.

## Uruchomienie

```
npm install
npm run dev                    # http://localhost:5173/
npm run build                  # wersja do publikacji w dist/
npm run preview                # podgląd dist/
node --test tests/*.test.js    # testy
```

W trybie dev `?plansza=3&panel=1` otwiera planszę o indeksie 3 (na ekranie czwartą) z panelem.
`?paleta=jednokolorowa` zmienia paletę, także na opublikowanej stronie.

## Gdzie co jest

| Co | Gdzie |
|---|---|
| Wszystkie teksty | `src/tresci.js` |
| Kolory, flagi, czasy animacji | `src/konfiguracja.js` |
| Plansze, po jednym folderze | `src/plansze/` |
| Elementy wspólne (wykres, panel, legenda) | `src/wspolne/` |
| Dane (generowane, nie edytować ręcznie) | `src/dane/` |
| Potok danych | `potok/przygotuj_dane.py` |
| Zrzuty ekranu i eksport plansz 1–6 do PDF | `narzedzia/` |

Technologie: Svelte 5, Vite, moduły D3, SVG.

## Dane i prywatność

`python3 potok/przygotuj_dane.py [ścieżka_analizy]` czyta wyniki analizy i zapisuje pliki w `src/dane/`.
Do repozytorium trafiają tylko: losowe id, wyniki skal zaokrąglone do 0,1, odpowiedzi na trzy pytania
o korzystanie z SI i wiedzę o niej oraz pola pomocnicze do wyświetlania, a także zbiorcze wyniki analizy.
Bez wieku, płci, wykształcenia i dat poszczególnych osób; kolejność jest losowa. Każde uruchomienie
losuje id i kolejność od nowa, więc obowiązuje wersja zapisana w git.

## Dostępność

Obsługa klawiaturą, opisy dla czytników ekranu, animacje wyłączane przy `prefers-reduced-motion`.
Wersja mobilna nie jest gotowa.

## Publikacja

Strona to zawartość `dist/` na gałęzi `gh-pages`. Sam push do `main` jej nie aktualizuje.
