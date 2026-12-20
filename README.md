# Czy osobowość zdradza, jak patrzymy na SI?

Interaktywna strona (scrollytelling) z wynikami badania do pracy licencjackiej (N = 88).
Svelte 5 + Vite, moduły D3 (skale, interpolacja), punkty jako SVG.

## Uruchomienie

```
npm install
npm run dev        # serwer deweloperski: http://localhost:5173/
npm run build      # wersja do publikacji w folderze dist/
npm run preview    # podgląd wersji z dist/
```

## Gdzie co zmieniać

| Co | Plik |
|---|---|
| Wszystkie teksty (narracja, kafelki, panel, etykiety, link do pracy) | `src/tresci.js` |
| Paleta, flagi (`A3_WLACZONE`, `WSKAZNIK_GLEBOKOSCI`), kolory, ruch | `src/konfiguracja.js` |
| Liczby i punkty (nie edytować ręcznie) | `src/dane/*.json` z potoku danych |

Pusty tekst w `tresci.js` (`''`) = miejsce do uzupełnienia. W trybie deweloperskim widać je jako
przerywaną ramkę „do uzupełnienia”, w wersji opublikowanej nic się nie pokazuje (link do pracy
z pustym adresem jest ukryty).

## Potok danych

```
python3 potok/przygotuj_dane.py [ścieżka_do_analiza_licencjat]   # domyślnie ~/Desktop/analiza_licencjat
```

Czyta (tylko odczyt) `dane/dane_ze_skalami.csv` i tabele z `wyniki/`, zapisuje `src/dane/punkty.json`
i `src/dane/szczegoly.json`. Tylko biblioteka standardowa Pythona. Do JSON trafiają wyłącznie:
losowe id, pięć cech, ATTARI, A1, A3 (zaokrąglone do 0,1), A2 (tylko na potrzeby zakładki
„kontekst korzystania”), grupy kwartylowe i jitter do wyświetlania.
Kolejność wierszy przetasowana, bez metryczki i dat. Każde uruchomienie losuje od nowa id,
kolejność i jitter – obowiązuje wersja zapisana w git.

## Struktura

Jedna plansza = jeden folder w `src/plansze/` (numer folderu = numer planszy na ekranie; w kodzie
plansze mają indeksy 0–5, czyli numer folderu − 1):

- `0_siec/` – eksperymentalna plansza „sieć” przed Wstępem (flaga `INTRO_SIEC`, instrukcja usunięcia w `README.md`)
- `1_wstep/` … `6_czego_nie_wiemy/` – w każdym `Tekst.svelte` (lewa kolumna), `Wykres.svelte` (warstwa
  nad punktami; na planszy 2 `Rysowanie.svelte`) i `Szczegoly.svelte` (panel „Szczegóły”)
- `src/wspolne/` – elementy wspólne: `Wykres.svelte` (88 punktów i ich układ na każdej planszy), punkt,
  osie, legenda, dymek, panel; `uklady.js` (położenia punktów), `skale.js` (osie), `kolory.js`, `format.js`
- `src/App.svelte` – układ strony i przewijanie (zatrzymywanie na planszach), `src/kolko.js` – kółko/touchpad

## Paleta

Domyślna paleta: `AKTYWNA_PALETA` w `src/konfiguracja.js`. Do porównań (także na opublikowanej stronie)
dopisz do adresu `?paleta=jednokolorowa` albo `?paleta=rozbiezna`.

## Dostępność

Wykres przyjmuje fokus klawiatury (jeden przystanek Tab): strzałki przechodzą między punktami i pokazują
dymek, Esc kończy. Opis wykresu dla czytnika ekranu: `OPISY_WYKRESU` w `src/tresci.js`.
Animacje są wyłączane przy `prefers-reduced-motion`. Wersja mobilna – odłożona.

## Tryb deweloperski: podgląd wybranej planszy

`http://localhost:5173/?plansza=3&panel=1` – przewija do planszy 3 i otwiera panel (działa tylko w `npm run dev`).

## Publikacja (GitHub Pages)

`base: './'` w `vite.config.js` – zawartość `dist/` działa z dowolnego podfolderu.
Konfiguracja publikacji – później.
