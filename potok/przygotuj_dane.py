import csv
import json
import math
import random
import sys
from decimal import ROUND_HALF_UP, Decimal
from pathlib import Path
from statistics import correlation, fmean, linear_regression

ANALIZA = Path(sys.argv[1] if len(sys.argv) > 1 else "~/Desktop/analiza_licencjat").expanduser()
WYJSCIE = Path(__file__).resolve().parent.parent / "src" / "dane"

DANE = ANALIZA / "dane" / "dane_ze_skalami.csv"
KORELACJE = ANALIZA / "wyniki" / "02_pb1" / "tabele" / "korelacje.csv"
H2_H3 = ANALIZA / "wyniki" / "03_pb2" / "tabele" / "h2_h3.csv"
SKALE_OPIS = ANALIZA / "wyniki" / "01_opis_proby" / "tabele" / "skale_opis.csv"
RZETELNOSC = ANALIZA / "wyniki" / "01_opis_proby" / "tabele" / "rzetelnosc.csv"
WIEK = ANALIZA / "wyniki" / "01_opis_proby" / "tabele" / "wiek.csv"
A1_TAB = ANALIZA / "wyniki" / "01_opis_proby" / "tabele" / "a1.csv"
A3_TAB = ANALIZA / "wyniki" / "01_opis_proby" / "tabele" / "a3.csv"
A2_PRYW_ZAW = ANALIZA / "wyniki" / "03_pb2" / "tabele" / "h4_pe2_attari_opis.csv"
A2_PO_ROWNO = ANALIZA / "wyniki" / "03_pb2" / "tabele" / "po_rowno_opis.csv"

CECHY = [
    ("intelekt", "intelekt", "Intelekt"),
    ("sumiennosc", "sumiennosc", "Sumienność"),
    ("ekstrawersja", "ekstrawersja", "Ekstrawersja"),
    ("ugodowosc", "ugodowosc", "Ugodowość"),
    ("stabilnosc", "stabilnosc_emocjonalna", "Stabilność emocjonalna"),
]

A1_PYTANIE = ("Jak często korzystasz z narzędzi opartych na sztucznej inteligencji "
              "(np. ChatGPT, Claude, Gemini, Copilot i podobne)?")
A1_ETYKIETY = ["nigdy", "rzadko (kilka razy w roku)", "czasami (kilka razy w miesiącu)",
               "często (kilka razy w tygodniu)", "bardzo często (codziennie lub niemal codziennie)"]
A3_PYTANIE = "Jak oceniasz swój poziom wiedzy o tym, jak działają systemy sztucznej inteligencji?"
A3_ETYKIETY = ["zupełnie się nie znam", "słabo się znam", "przeciętnie się znam",
               "dobrze się znam", "bardzo dobrze się znam"]

A2_KATEGORIE = [("prywatnie", "częściej prywatnie"), ("po_rowno", "mniej więcej po równo"),
                ("zawodowo", "częściej zawodowo")]

N_OCZEKIWANE = 88


def zaokr(x, miejsca=1):
    krok = Decimal(1).scaleb(-miejsca)
    return float(Decimal(repr(x)).quantize(krok, rounding=ROUND_HALF_UP))


def czytaj(sciezka):
    with open(sciezka, encoding="utf-8") as f:
        return list(csv.DictReader(f))


def wiersz(tabela, klucz, kolumna=""):
    pierwsza = kolumna or list(tabela[0].keys())[0]
    trafienia = [w for w in tabela if w[pierwsza] == klucz]
    assert len(trafienia) == 1, f"brak lub wiele wierszy '{klucz}'"
    return trafienia[0]


def liczba(s):
    try:
        return float(s)
    except ValueError:
        return s


def kwartyl(wartosci, p):
    x = sorted(wartosci)
    h = (len(x) - 1) * p
    lo = math.floor(h)
    hi = min(lo + 1, len(x) - 1)
    return x[lo] + (h - lo) * (x[hi] - x[lo])


def rangi(x):
    kolejnosc = sorted(range(len(x)), key=lambda i: x[i])
    r = [0.0] * len(x)
    i = 0
    while i < len(x):
        j = i
        while j + 1 < len(x) and x[kolejnosc[j + 1]] == x[kolejnosc[i]]:
            j += 1
        for k in range(i, j + 1):
            r[kolejnosc[k]] = (i + j) / 2 + 1
        i = j + 1
    return r


def main():
    dane = czytaj(DANE)
    assert len(dane) == N_OCZEKIWANE, f"N = {len(dane)}, oczekiwano {N_OCZEKIWANE}"
    attari = [float(w["attari"]) for w in dane]
    a1 = [int(w["a1_czestosc"]) for w in dane]
    a3 = [int(w["a3_wiedza"]) for w in dane]
    kody_a2 = {nazwa: nr for nr, (nazwa, _) in enumerate(A2_KATEGORIE, start=1)}
    a2 = [None if w["a1_czestosc"] == "1" else kody_a2.get(w["a2_kontekst"]) for w in dane]
    cechy = {k: [float(w[kol]) for w in dane] for k, kol, _ in CECHY}
    uwagi = []

    kwartyle = {}
    for k, _, _ in CECHY:
        q1, q3 = kwartyl(cechy[k], 0.25), kwartyl(cechy[k], 0.75)
        kwartyle[k] = {"q1": q1, "q3": q3}

    def grupa(k, x):
        if x <= kwartyle[k]["q1"] + 1e-9:
            return "dolny"
        if x >= kwartyle[k]["q3"] - 1e-9:
            return "gorny"
        return None

    los = random.SystemRandom()
    kolejnosc = list(range(len(dane)))
    los.shuffle(kolejnosc)
    nowe_id = los.sample(range(100, 1000), len(dane))
    punkty = []
    for nr, i in enumerate(kolejnosc):
        punkty.append({
            "id": nowe_id[nr],
            **{k: zaokr(cechy[k][i]) for k, _, _ in CECHY},
            "attari": zaokr(attari[i]),
            "a1": a1[i],
            "a3": a3[i],
            "a2": a2[i],  
            "kwartyl": {k: grupa(k, cechy[k][i]) for k, _, _ in CECHY},
            "jitter_x": round(los.uniform(-1, 1), 3),
            "jitter_y": round(los.uniform(-1, 1), 3),
        })

    kor = czytaj(KORELACJE)
    opis = czytaj(SKALE_OPIS)
    rz = czytaj(RZETELNOSC)
    szcz_cechy = []
    for k, _, nazwa in CECHY:
        w = wiersz(kor, nazwa, "cecha")
        o = wiersz(opis, nazwa)
        a = wiersz(rz, nazwa, "skala")
        b, a0 = linear_regression(cechy[k], attari)
        r_kontrola = correlation(cechy[k], attari)
        if zaokr(r_kontrola, 2) != float(w["r"]):
            uwagi.append(f"{nazwa}: r policzone {r_kontrola:.4f} vs plik {w['r']}")
        szcz_cechy.append({
            "klucz": k,
            "nazwa": nazwa,
            "hipoteza": w["hipoteza"],
            "N": int(w["N"]),
            "r": float(w["r"]), "r_ci": [float(w["r 95% CI dolna"]), float(w["r 95% CI górna"])],
            "p": float(w["p"]), "p_holm": float(w["p Holm"]),
            "rho": float(w["ρ"]), "rho_ci": [float(w["ρ 95% CI dolna"]), float(w["ρ 95% CI górna"])],
            "p_rho": float(w["p (ρ)"]), "p_rho_holm": float(w["p (ρ) Holm"]),
            "M": float(o["M"]), "SD": float(o["SD"]),
            "alfa": float(a["α"]),
            "linia_trendu": {"wyraz_wolny": round(a0, 4), "nachylenie": round(b, 4),
                             "zakres_x": [min(cechy[k]), max(cechy[k])]},
            "kwartyle": {"q1": kwartyle[k]["q1"], "q3": kwartyle[k]["q3"],
                         "n_dolny": sum(1 for p in punkty if p["kwartyl"][k] == "dolny"),
                         "n_gorny": sum(1 for p in punkty if p["kwartyl"][k] == "gorny")},
        })

    h = czytaj(H2_H3)
    doswiadczenie = {}
    for klucz, nazwa_w_pliku, wart, pytanie, etykiety, tab in [
        ("a1", "H3: A1 częstotliwość × ATTARI", a1, A1_PYTANIE, A1_ETYKIETY, A1_TAB),
        ("a3", "H2: A3 wiedza × ATTARI", a3, A3_PYTANIE, A3_ETYKIETY, A3_TAB),
    ]:
        w = wiersz(h, nazwa_w_pliku)
        rho_kontrola = correlation(rangi(wart), rangi(attari))
        if zaokr(rho_kontrola, 2) != float(w["ρ"]):
            uwagi.append(f"{klucz}: ρ policzone {rho_kontrola:.4f} vs plik {w['ρ']}")
        n_kolumn = [sum(1 for x in wart if x == kat) for kat in range(1, 6)]
        n_z_pliku = [int(r["n"]) for r in czytaj(tab) if r[""] != "Razem"]
        if n_kolumn != n_z_pliku:
            uwagi.append(f"{klucz}: liczebności {n_kolumn} vs plik {n_z_pliku}")
        doswiadczenie[klucz] = {
            "pytanie": pytanie,
            "etykiety": etykiety,
            "n_kolumn": n_kolumn,
            "N": int(w["n"]),
            "rho": float(w["ρ"]), "rho_ci": [float(w["95% CI dolna"]), float(w["95% CI górna"])],
            "p": liczba(w["p"]),
        }

    pliki_a2 = {"prywatnie": wiersz(czytaj(A2_PRYW_ZAW), "prywatnie"),
                "zawodowo": wiersz(czytaj(A2_PRYW_ZAW), "zawodowo"),
                "po_rowno": wiersz(czytaj(A2_PO_ROWNO), "ATTARI")}
    n_a2, mdn_a2 = [], []
    for nr, (nazwa, _) in enumerate(A2_KATEGORIE, start=1):
        grupa_att = sorted(attari[i] for i in range(len(dane)) if a2[i] == nr)
        n_a2.append(len(grupa_att))
        mdn_a2.append(float(pliki_a2[nazwa]["Mdn"]))
        mdn = (grupa_att[(len(grupa_att) - 1) // 2] + grupa_att[len(grupa_att) // 2]) / 2
        if len(grupa_att) != int(pliki_a2[nazwa]["n"]):
            uwagi.append(f"a2 {nazwa}: n {len(grupa_att)} vs plik {pliki_a2[nazwa]['n']}")
        if zaokr(mdn, 2) != float(pliki_a2[nazwa]["Mdn"]) and round(mdn, 2) != float(pliki_a2[nazwa]["Mdn"]):
            uwagi.append(f"a2 {nazwa}: Mdn {mdn:.4f} vs plik {pliki_a2[nazwa]['Mdn']}")
    doswiadczenie["a2"] = {
        "etykiety": [e for _, e in A2_KATEGORIE],
        "n_kolumn": n_a2,
        "N": sum(n_a2),
        "Mdn_attari": mdn_a2, 
    }

    wiek = czytaj(WIEK)[0]
    att_opis = wiersz(opis, "ATTARI-12")
    att_rz = wiersz(rz, "ATTARI-12", "skala")
    szczegoly = {
        "proba": {
            "N": len(dane),
            "wykluczone": 2,  
            "okres_zbierania": "17.07–2.11.2026",
            "dobor": "TODO: opis doboru do akceptacji (dziennik: dobór wygodny, grupy studenckie i FB)",
            "zrodla_liczb": "TODO: zdanie o źródle liczb do akceptacji",
        },
        "opis_zbiorczy": { 
            "wiek": {"M": float(wiek["M"]), "SD": float(wiek["SD"]),
                     "min": int(wiek["min"]), "max": int(wiek["max"]), "Mdn": float(wiek["Mdn"])},
        },
        "attari": {"M": float(att_opis["M"]), "SD": float(att_opis["SD"]),
                   "min": float(att_opis["min"]), "max": float(att_opis["max"]),
                   "alfa": float(att_rz["α"]), "skala": [1, 5]},
        "cechy": szcz_cechy,
        "doswiadczenie": doswiadczenie,
        "metoda": {
            "cechy": "r Pearsona, korekta Holma (5 testów); ρ Spearmana uzupełniająco",
            "doswiadczenie": "ρ Spearmana",
            "linia_trendu": "prosta regresja MNK ATTARI na cechę, liczona w potoku wizualizacji (do akceptacji)",
            "zaokraglenie_punktow": "0,1 (połówki w górę); kwartyle na wartościach dokładnych",
        },
    }

    WYJSCIE.mkdir(parents=True, exist_ok=True)
    (WYJSCIE / "punkty.json").write_text(json.dumps(punkty, ensure_ascii=False, indent=1), encoding="utf-8")
    (WYJSCIE / "szczegoly.json").write_text(json.dumps(szczegoly, ensure_ascii=False, indent=2), encoding="utf-8")

    print(f"Zapisano {len(punkty)} punktów i szczegóły do {WYJSCIE}")
    print("Rozbieżności z plikami wyników:", uwagi or "brak")


if __name__ == "__main__":
    main()
