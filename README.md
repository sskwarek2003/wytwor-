# Czy osobowość zdradza, jak patrzymy na SI?

Interaktywna strona (scrollytelling) przedstawiająca wyniki badania do pracy licencjackiej:
związek cech Wielkiej Piątki (IPIP-BFM-20) z postawą wobec sztucznej inteligencji (ATTARI-12-PL), N = 88.

Technologie: Svelte 5, Vite, D3 (skale i interpolacja), SVG; potok danych w Pythonie.

## Uruchomienie

Wymagany Node.js w wersji 20.19+ lub 22.12+.

```
npm install
npm run dev        # serwer deweloperski: http://localhost:5173/
npm run build      # wersja produkcyjna w dist/
npm run preview    # podgląd wersji produkcyjnej
```

Strona używa ścieżek względnych, więc zawartość `dist/` działa z dowolnego podfolderu (np. GitHub Pages).

## Struktura

```
index.html
potok/przygotuj_dane.py    przygotowanie danych: pliki CSV z analizy → src/dane/*.json
narzedzia/                 zrzuty ekranu i eksport plansz do PDF
public/                    ikonka strony
src/
  App.svelte               układ strony i przewijanie
  tresci.js                wszystkie teksty
  konfiguracja.js          paleta, flagi, czasy animacji
  stan.svelte.js           stan wspólny
  kolko.js                 przewijanie kółkiem po jednej planszy
  dane/                    dane wygenerowane przez potok
  plansze/                 jedna plansza = jeden folder
  wspolne/                 wykres, punkty, osie, legenda, panel i inne elementy wspólne
```

Numer folderu w `src/plansze/` to numer planszy na ekranie. W kodzie plansze mają indeksy 0–5
(numer folderu − 1); `0_siec` to poprzedzający je ekran wstępny, włączany flagą `INTRO_SIEC`.

## Dane

```
python3 potok/przygotuj_dane.py [ścieżka_do_folderu_analizy]
```

Skrypt wymaga Pythona 3.10+ (tylko biblioteka standardowa). Domyślnie czyta folder `~/Desktop/analiza_licencjat`,
który nie jest częścią repozytorium, i niczego w nim nie zmienia.

Do repozytorium trafiają wyłącznie dane przygotowane do wyświetlenia: losowy identyfikator, pięć cech,
ATTARI, trzy zmienne o doświadczeniu z SI, grupy kwartylowe i przesunięcia punktów na wykresie,
a także liczby zbiorcze. Kolejność osób jest przetasowana, bez metryczki i dat. Każde uruchomienie
potoku losuje identyfikatory, kolejność i przesunięcia od nowa.

## Parametry adresu

- `?paleta=jednokolorowa` lub `?paleta=rozbiezna` – paleta kolorów punktów
- `?kolko=plansza` lub `?kolko=natywnie` – sposób przewijania kółkiem lub touchpadem
- `?plansza=3&panel=1` – przejście do wybranej planszy i otwarcie panelu (tylko `npm run dev`)

## Narzędzia

Wymagają przeglądarki Google Chrome na macOS.

```
node narzedzia/zrzut.mjs "http://localhost:5173/?plansza=4" plansza.png "" 1440 900
node narzedzia/eksport_pdf.mjs http://localhost:4173/ plansze.pdf eksport/
```

Pierwsze polecenie wymaga działającego `npm run dev`, drugie `npm run preview`.

## Dostępność

Wykres przyjmuje fokus klawiatury: strzałki przechodzą między punktami, Esc kończy. Animacje są
wyłączane przy ustawieniu `prefers-reduced-motion`.
