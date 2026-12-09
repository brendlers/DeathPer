# DeathPer – Tote pro Produkt

Ein Kunstprojekt über den Tod in Lieferketten. DeathPer rechnet die Todesfälle, die beim Abbau,
bei der Herstellung, beim Handel und bei der Nutzung eines Produkts entstehen, auf eine einzelne
Einheit um: pro Karat, pro Gramm, pro Line, pro Schachtel, pro Kilowattstunde. Dazu zeigt ein
Globus die gefährlichsten Orte der Erde, Abbaugebiete für Rohstoffe und die Verbreitung
tödlicher Tiere.

**Live:** https://brendlers.github.io/DeathPer/

> **Hinweis:** Die Inhalte sind morbide und nicht für Minderjährige oder empfindliche Menschen
> gedacht. Alle Zahlen sind Schätzungen mit großer Unsicherheit und ohne Gewähr; die Seite ist
> keine medizinische, rechtliche oder sicherheitstechnische Beratung.
> Wenn es dir nicht gut geht oder du an Suizid denkst: Die TelefonSeelsorge ist rund um die Uhr
> kostenlos erreichbar unter **0800 111 0 111** oder **0800 111 0 222**.

---

## Inhalt

- [Was die App zeigt](#was-die-app-zeigt)
- [Datenbestand](#datenbestand)
- [Rechenweg](#rechenweg)
- [Was bewusst fehlt](#was-bewusst-fehlt)
- [Entwicklung](#entwicklung)
- [Projektaufbau](#projektaufbau)
- [Daten ergänzen](#daten-ergänzen)
- [Veröffentlichung](#veröffentlichung)
- [Grenzen der Daten](#grenzen-der-daten)
- [Lizenz](#lizenz)

---

## Was die App zeigt

| Seite | Adresse | Inhalt |
|---|---|---|
| Startseite | [`/`](https://brendlers.github.io/DeathPer/) | Animierter ASCII-Totenkopf, Kennzahlen, Globus mit den gefährlichsten Orten |
| Entdecken | [`/entdecken`](https://brendlers.github.io/DeathPer/entdecken) | Alle Produkte als Karten, filterbar nach Tags |
| Produktseite | `/produkt/<id>`, z. B. [`/produkt/diamant`](https://brendlers.github.io/DeathPer/produkt/diamant) | Rechner („Wie viele Tote stecken in 2 Karat?“), Ursachenanalyse, Tabelle aller Todesursachen mit Quellen, Gefahren- und Sicherheitshinweise (GHS), regionale Unterschiede, Abbaugebiete |
| Vergleich | [`/vergleich`](https://brendlers.github.io/DeathPer/vergleich) | Produkte nebeneinander |
| Globus | [`/globus`](https://brendlers.github.io/DeathPer/globus) | Drehbarer Globus mit sechs Ebenen (siehe unten) |
| Sprengstoffe | [`/sprengstoffe`](https://brendlers.github.io/DeathPer/sprengstoffe) | Übersicht aller Explosivstoffe nach Typ und Nutzung, Steckbrief je Stoff unter `/sprengstoff/<id>` |
| Methodik | [`/methodik`](https://brendlers.github.io/DeathPer/methodik) | Wie gerechnet wird und wo die Grenzen liegen |
| Quellen | [`/quellen`](https://brendlers.github.io/DeathPer/quellen) | Alle Quellen, gruppiert, mit Angabe, wo sie verwendet werden |

Die Seitenleiste listet alle Produkte nach Kategorie mit den Toten pro Jahr. Unter
„Sprengstoffe“ stehen zusätzlich alle Einzelstoffe.

### Ebenen des Globus

| Ebene | Darstellung | Inhalt |
|---|---|---|
| Gefährliche Orte | Punkte, Größe und Farbe nach Gefahrenstufe | Orte wie Tschernobyl, Sinaloa, Sundarbans, Ostkongo; je Ort die größten Gefahren in neun Kategorien |
| Rohstoffe | Form = Rohstoff, Farbe = Art des Standorts, Ring = nicht aktiv | Gold, Silber, Diamanten, Seltene Erden, Kobalt: industrieller Bergbau, Kleinbergbau und illegaler Abbau, Verarbeitung, Handel und Industrie |
| Wildtiere | Form und Farbe = wie das Tier tötet (Angriff, Gift, Krankheit, Unfall) | Wo Bären, Wölfe, Tiger, Löwen, Krokodile, Schlangen, Mücken und andere gefährlich sind; Rangliste „Tote pro Jahr nach Tierart“ |
| Drogen, Pestizide, Sprengstoffe | Länder eingefärbt | Wie verschieden dieselbe Gefahr in den Ländern aussieht (Produktion, Handel, Konsum, Opfer) |

Filter und Auswahl stehen in der Adresse und lassen sich teilen, z. B.
[`/globus?ebene=wildtiere&tier=baeren`](https://brendlers.github.io/DeathPer/globus?ebene=wildtiere&tier=baeren)
oder
[`/globus?ebene=rohstoffe&rohstoff=gold&art=kleinbergbau`](https://brendlers.github.io/DeathPer/globus?ebene=rohstoffe&rohstoff=gold&art=kleinbergbau).

---

## Datenbestand

| Bereich | Umfang |
|---|---|
| Produkte | 37 in 9 Kategorien |
| Gefährliche Orte | 42 |
| Länderprofile | 81 in 3 Themen (Drogen, Pestizide, Sprengstoffe) |
| Abbau- und Industriestandorte | 123 (Gold, Silber, Diamanten, Seltene Erden, Kobalt) |
| Tierarten | 23 an 145 Orten |
| Krankheitserreger | 31 an 86 Orten |
| Katastrophen | 153 |
| Punkte auf dem Globus | 549 |
| Sprengstoffe einzeln | 25 |
| Quellen | 197 |

**Produkte nach Kategorie**

| Kategorie | Produkte |
|---|---|
| Rohstoffe | Diamant, Gold, Kobalt, Silber, Seltene Erden |
| Drogen | Kokain, Heroin, Fentanyl, Amphetamin, Methamphetamin, Ketamin, Cannabis |
| Genussmittel | Alkohol, Tabak |
| Chemikalien | Methanol, Asbest |
| Sprengstoffe | Ammoniumnitrat, Militärsprengstoff, Industriesprengstoff, Feuerwerk |
| Energie | Kohlestrom, Gasstrom, Atomstrom, Windstrom, Solarstrom |
| Mobilität | Straßenverkehr |
| Ernährung | Salz |
| Pestizide | Pestizide gesamt und 9 Wirkstoffe (Paraquat, Glyphosat, Chlorpyrifos, Monocrotophos, Aluminiumphosphid, Carbofuran, 2,4-D, Atrazin, Mancozeb) |

---

## Rechenweg

```
Tote pro Einheit  = Summe der Toten pro Jahr ÷ Weltproduktion pro Jahr
Tote für Menge    = Tote pro Einheit × Menge × Einheitenfaktor
```

- **Spannen statt Einzelwerte:** Jede Zahl hat einen niedrigen, einen besten und einen hohen
  Wert. Die Spanne pro Einheit kombiniert die Extreme (wenige Tote bei hoher Produktion bis
  viele Tote bei niedriger Produktion).
- **Phasen:** Jede Todesursache gehört zur *Beschaffung* (Abbau, Herstellung, Transport,
  Handel) oder zur *Nutzung*.
- **Ursachen:** Produktgefahr · Arbeits- und Abbauunfall · Beschaffungskriminalität ·
  Gewalt und Konflikt · Umwelt und chronische Belastung. Die Hauptursache ist, was direkt
  tötet; was den Tod nur begünstigt, wird getrennt erfasst.
- **Unbezifferte Ursachen:** Was bekannt, aber nicht zählbar ist (`perYear: null`), wird
  angezeigt, aber nicht mitgezählt.
- **Vertrauen:** Jedes Produkt trägt eine Einschätzung von „sehr niedrig“ bis „hoch“.
- **Keine Doppelzählung:** Wo sich Produkte überschneiden (Methanol in gepanschtem Alkohol,
  Pestizid-Wirkstoffe in „Pestizide gesamt“), steht in den Hinweisen, wo gezählt wird.

Die Details stehen auf der Seite [Methodik](https://brendlers.github.io/DeathPer/methodik).

---

## Was bewusst fehlt

Stoffnamen, amtliche Einstufungen, H- und P-Sätze, Verbotsstatus und Opferzahlen stehen in
der App, weil sie auf jedem Etikett und in jeder Statistik stehen. **Nicht** enthalten sind:

- tödliche Dosen und Wirkungsverläufe,
- Herstellung, Mengenverhältnisse und Zusammensetzungen, die über den Namen hinausgehen,
- Beschaffungswege und Zündung.

Bei Stoffen, die vor allem bei Suiziden eine Rolle spielen, zeigt die App nur aggregierte
Zahlen und nennt wirksame Prävention (etwa Verbote hochgiftiger Pestizide).

---

## Entwicklung

**Stack:** React 19 · Vite 8 · TypeScript 7 · Tailwind CSS v4 · shadcn/ui (Variante Base UI) ·
React Router 7 · d3-geo und world-atlas für den Globus · lucide-react für Symbole

Voraussetzung: Node.js 24 (wie im Build-Workflow).

```bash
npm install
npm run dev          # Entwicklungsserver auf http://localhost:5173
npm run check:data   # Datenprüfung: IDs, Spannen, Quellen, Einheiten, Länder, Koordinaten, GHS-Regeln
npm run build        # Typprüfung und Produktions-Build nach dist/
npm run lint         # oxlint
npm run preview      # Produktions-Build lokal ansehen
```

`check:data` lädt die TypeScript-Datendateien direkt in Node. Fehler brechen ab, Warnungen
(etwa Produkte ohne bezifferte Todesfälle) nicht. Vor jedem Commit sollten `check:data`,
`build` und `lint` ohne Fehler durchlaufen.

---

## Projektaufbau

```
src/
├─ data/              Alle Inhalte als TypeScript, kein Backend
├─ lib/               Rechenlogik, Formatierung, Geodaten, Totenkopf-Renderer
├─ components/
│  ├─ layout/         Kopfzeile, Navigationsleiste, Seitenleiste
│  ├─ globe/          Globus-Ebenen Rohstoffe und Wildtiere, gemeinsame Bausteine
│  └─ ui/             shadcn/ui-Komponenten
└─ pages/             Eine Datei pro Seite
scripts/              Datenprüfung (check-data.ts) und Loader für Node
```

| Datei | Inhalt |
|---|---|
| `src/data/types.ts` | Datenmodell: Produkt, Todesursache, Einheiten, Spannen, GHS-Gefahren, Quellen |
| `src/data/products.ts` | Erste Produkte und Zusammenführung aller Produktdateien |
| `src/data/products-*.ts` | Weitere Produkte nach Thema (Drogen, Pestizide, Sprengstoffe, Bergbau, Erweitert) |
| `src/data/causes.ts` | Die fünf Ursachenkategorien und ihre Farben |
| `src/data/hotspots.ts` | Gefährliche Orte und die neun Gefahrenkategorien |
| `src/data/regions.ts` | Themen und Länderprofile für die eingefärbten Globus-Ebenen |
| `src/data/mines.ts` | Abbau- und Industriestandorte für Gold, Silber, Diamanten, Seltene Erden, Kobalt |
| `src/data/animals.ts` | Tierarten mit Toten pro Jahr und ihre Orte |
| `src/data/explosives.ts` | Sprengstoffe einzeln mit Typ, Nutzung, Regionen und Einstufung |
| `src/data/sources.ts` | Quellenkatalog |
| `src/lib/calc.ts` | Berechnung: Tote pro Einheit, Spannen, Ursachenanalyse |
| `src/components/Globe.tsx` | Orthografischer Globus (SVG) mit Markern, Länderfärbung, Drehen und Zoomen |
| `src/components/DisclaimerGate.tsx` | Hinweis- und Altersabfrage beim ersten Besuch |

Große Seiten und Datensätze (Globus, Sprengstoff-Seiten, Quellen, Abbau- und Tierdaten) werden
per `React.lazy` erst bei Bedarf geladen.

---

## Daten ergänzen

Ein neuer Eintrag in der passenden Datei in `src/data/` genügt: Seitenleiste, Tags, Filter,
Vergleich, Globus und „Verwendet bei“ auf der Quellenseite aktualisieren sich automatisch.
Anleitungen mit Beispielen und Checklisten für jeden Datentyp stehen in
[`HANDOVER.md`](HANDOVER.md):

| Was | Abschnitt in HANDOVER.md |
|---|---|
| Produkt | 3.1 |
| Giftstoff mit Gefahrenhinweisen (H- und P-Sätze) | 3.2 |
| Sammelgruppe und Einzelstoffe | 3.2a |
| Quelle | 3.3 |
| Gefährlicher Ort | 3.4 |
| Länderprofil | 3.4a |
| Tierart und Ort | 3.5 |
| Abbau- oder Industriestandort | 3.5a |
| Sprengstoff | 3.5b |

Grundregeln:

- Alle Texte auf Deutsch, sachlich und ohne Wertung.
- Jede Zahl als Spanne, mit Quelle; bekannte, aber nicht bezifferbare Ursachen als `null`.
- Nur echte, erreichbare Quellen-URLs; jede neue URL vor dem Eintragen aufrufen.
- H- und P-Sätze im amtlichen deutschen Wortlaut, Einstufung nach CLP Anhang VI oder, wenn es
  keine gibt, nach der Mehrheit der ECHA-Meldungen (GESTIS, ECHA C&L-Verzeichnis, PubChem).
- Zeitgebundene Aussagen immer mit Jahr.

---

## Veröffentlichung

Jeder Push auf `main` baut die App mit GitHub Actions
([`.github/workflows/pages.yml`](.github/workflows/pages.yml)) und veröffentlicht sie auf
GitHub Pages.

- Der Unterpfad (`/DeathPer/`) kommt über die Umgebungsvariable `BASE_PATH` in die
  Vite-Konfiguration; lokal ist er `/`.
- Damit direkte Links auf Unterseiten funktionieren, kopiert der Workflow `index.html` nach
  `404.html` (SPA-Fallback).

---

## Grenzen der Daten

- **Alle Zahlen sind grobe Startwerte.** Sie stammen aus Statistiken, Berichten und Studien,
  sind aber noch nicht Zeile für Zeile gegen die Fundstellen geprüft. Vor einer Verwendung
  jeden Wert selbst nachprüfen.
- Am unsichersten sind Diamant, illegale Drogen, die Aufteilung der Pestizidtoten auf
  Wirkstoffe, Tierangriffe außerhalb weniger Länder und Langzeitfolgen wie bei Tschernobyl.
- Quellen verlinken oft auf die Einstiegsseite der Organisation, nicht auf die konkrete Tabelle.
- Die Lage in Kriegs- und Krisengebieten ändert sich schnell; aktuelle Reisewarnungen stehen
  beim Auswärtigen Amt.
- Gefahrenstufen der Orte und die Einordnung der Länder sind redaktionelle Einschätzungen.
- Viele Koordinaten im Kleinbergbau und bei Tierorten zeigen nur auf die Region.

Die vollständige Liste offener Punkte steht in [`HANDOVER.md`](HANDOVER.md), Abschnitt 5.

---

## Lizenz

[MIT](LICENSE) © 2026 Sebastian R.R.T. Brendler
