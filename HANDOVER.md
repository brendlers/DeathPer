# Übergabe: DeathPer – Daten erweitern

Stand: 9. Dezember 2026 (nach Runde 6). Dieses Dokument beschreibt, wie man Produkte, Giftstoffe, Quellen,
Orte, Gefahren, Wildtiere und Ereignisse ergänzt, und was dabei zu beachten ist.

---

## 1. Projekt in Kürze

**DeathPer – Tote pro Produkt.** Ein Kunstprojekt für Menschen mit düsterer Neugier. Die App
rechnet Todesfälle in Lieferketten und bei der Nutzung auf einzelne Produkte um („1 Toter pro
320.000 Karat“) und zeigt auf einem Globus die gefährlichsten Orte der Erde.

| | |
|---|---|
| Stack | React 19, Vite 8, TypeScript 7, Tailwind CSS v4, shadcn/ui (Variante **Base UI**, nicht Radix), React Router 7, d3-geo + world-atlas |
| Start | `npm run dev` (Port 5173) |
| Prüfen | `npm run check:data` (Datenkonsistenz), `npm run build` (inkl. Typprüfung) und `npm run lint` |
| Sprache | Gesamte Oberfläche und alle Daten auf **Deutsch** |
| Git | GitHub `brendlers/DeathPer`, Branch `main`; jeder Push baut und veröffentlicht GitHub Pages (`.github/workflows/pages.yml`) → https://brendlers.github.io/DeathPer/ |

**Seiten:** Startseite `/` (ASCII-Totenkopf, Kennzahlen, Globus) · Entdecken `/entdecken`
(Tag-Auswahl + Produktkarten) · Produktseite (Rechner, Ursachenanalyse, Todesursachen,
Gefahrstoffhinweise) · Vergleich · Globus (Ebenen: Alle Punkte, Gefährliche Orte, Katastrophen,
Krankheitserreger, Rohstoffe, Wildtiere, Drogen, Pestizide, Sprengstoffe) · Sprengstoffe im Überblick `/sprengstoffe` und Steckbrief je
Stoff `/sprengstoff/<id>` (beide über die Seitenleiste, nicht in der Navigationsleiste) ·
Krankheitserreger im Überblick `/erreger` und Steckbrief je Erreger `/erreger/<id>` (ebenfalls
nur über die Seitenleiste) · Methodik · Quellen

**Startseite (7. Dezember 2026):** Eigene Seite ohne Sidebar (`src/pages/LandingPage.tsx`).
Der Totenkopf ist ein Signed Distance Field, das per Raymarching in Zeichen gerendert wird
(`src/lib/skull.ts`, ohne DOM, auch in Node testbar). `src/components/AsciiSkull.tsx` steuert
die Animation: Der Kopf dreht sich zum Mauszeiger, die Augen glühen bei Nähe, ein Klick lässt
den Kiefer klappern; ohne Zeiger pendelt er langsam. Höchstens 5.200 Zeichenzellen bei 30 fps,
Pause außerhalb des Sichtbereichs, bei „Bewegung reduzieren“ nur Neuzeichnen bei
Zeigerbewegung. Der Globus kommt als `LandingGlobe` (Lazy-Chunk) auf die Seite; ein Klick auf
einen Ort öffnet `/globus?ort=…`. Kennzahlen werden aus den Daten gezählt. Entdecken liegt
jetzt unter `/entdecken` (Tag-Links: `/entdecken?tags=…`).

**Wichtig:** `BrowserRouter` läuft mit `useTransitions={false}` (`src/main.tsx`). Mit
`startTransition` hatten die Updates von Totenkopf und Globusdrehung in jedem Frame Vorrang vor
dem Seitenwechsel, und Links auf der Startseite reagierten erst nach Sekunden. Der Globus dreht
sich außerdem nur, solange er im Bild ist.

**Aktueller Datenbestand:** 37 Produkte, 42 Orte auf dem Globus, 81 Länderprofile in 3 Themen
(Drogen, Pestizide, Sprengstoffe), 123 Abbau- und Industriestandorte (davon 14 Kobalt),
23 Tierarten an 145 Orten, 25 Sprengstoffe einzeln, 31 Krankheitserreger (alle an zusammen
86 Orten), 153 Katastrophen, 197 Quellen. Zusammen 549 Punkte auf dem Globus.

**Runde 6 (9. Dezember 2026): Globus auf 549 Punkte erweitert**
- **Katastrophen +107:** Explosionen (jetzt auch Gas, Treibstoff, Pipelines, Feuerwerk,
  Munitionslager), Grubenunglücke von Monongah bis Amasra, Dammbrüche (Johnstown, Vajont,
  Banqiao, Derna), Einstürze und Müllberg-Rutsche, Gift (Seveso, Nyos, Methanol, Diethylenglykol
  in Arzneisäften, Probo Koala), Strahlung (Windscale, Three Mile Island, Tōkai) sowie Anschläge
  und Angriffe (Ypern 1915, Hiroshima und Nagasaki, 11. September, Ghuta). Die Beschreibungen der
  Arten „Explosion“ und „Anschlag & Angriff“ wurden entsprechend erweitert.
- **Datum nur mit Monat:** `date` darf jetzt auch `"1996-01"` sein, wenn der Tag unbekannt ist;
  angezeigt wird „Januar 1996“ (`formatDate` in `src/lib/format.ts`, Prüfung in `check:data`).
- **Erregerorte +40:** jetzt hat jeder der 31 Erreger mindestens einen Ort (EHEC 2011,
  Hamburg 1892, Goma 1994, Kikwit, Gulu, Mubende, Pasteur 1885 …).
- **Wildtierorte +25**, vor allem außerhalb Asiens und Afrikas und für Krankheitsüberträger.
- **Gefährliche Orte +11:** Darién-Lücke, zentrales Mittelmeer, Hpakant, Ciudad Juárez,
  Port Moresby, Norilsk, Kabwe, La Oroya, Dserschinsk, Agbogbloshie, Citarum.
- **Neuer Rohstoff Kobalt** (Form `cross`, Produkt `kobalt`) mit 14 Standorten von Kolwezi über
  Bou Azzer und Morowali bis zu den Raffinerien in Tongxiang und Kokkola; dazu Zamfara (Gold,
  Bleivergiftung 2010).
- 50 neue Quellen, alle am 9. Dezember 2026 mit Status 200 geprüft; viele davon Wikipedia-Listen
  (Gruppen „Katastrophen“, „Rohstoffe“, „Seuchenorte“ und neu „Gefährliche Orte“ auf der
  Quellenseite). Der Ort Nyos hat jetzt eine Quelle.

**Runde 5 (9. Dezember 2026): mehr Punkte auf dem Globus**
- **Ebene „Alle Punkte“** ist jetzt Standard auf `/globus` und der Globus der Startseite: alle
  fünf Punktebenen auf einmal, je Ebene eine Form und Farbe (Orte behalten ihre Gefahrenfarbe).
  Ein Klick öffnet den Punkt in seiner Ebene. Alte Links `/globus?ort=…` öffnen weiter die
  Ebene Orte; neue Links setzen `ebene=orte`. Code: `src/components/globe/OverviewLayer.tsx`,
  Punktbausteine in `src/components/globe/points.tsx`.
- **Ebene „Katastrophen“** (`src/data/events.ts`, `EventLayer.tsx`): 46 Ereignisse von Delft 1654
  bis Bandar Abbas 2025 – Explosionen, Anschläge und Giftgasangriffe, Gift- und Strahlenunfälle,
  Grubenunglücke, Dammbrüche, Rana Plaza. Datentyp wie in 3.6 vorgeschlagen, mit Koordinaten und
  Verweisen auf Sprengstoffe, Produkte und Orte. Größe des Markers = Tote (logarithmisch).
  URL: `/globus?ebene=katastrophen&art=anschlag&punkt=<id>`.
- **Ebene „Krankheitserreger“** (`src/data/pathogen-sites.ts`, `PathogenLayer.tsx`): 46 Orte für
  21 Erreger – Dauerherde, Ausbrüche seit 2000 und Seuchengeschichte. Form = Art des Erregers,
  Farbe = Art des Orts. URL: `/globus?ebene=erreger&erreger=ebola&punkt=<id>`.
- Neue Markerform `cross` in `MarkerGlyph` (Prionen, Katastrophen-Übersicht, Grube/Damm).
- 20 neue Quellen (Gruppen „Katastrophen“ und „Seuchenorte“ auf der Quellenseite), darunter
  einige Wikipedia-Artikel für historische Unglücke. Die Quellenseite zählt jetzt auch Erreger,
  Erregerorte und Katastrophen unter „Verwendet bei“.

**Runde 4 (9. Dezember 2026):**
- **Krankheitserreger:** 31 Erreger in `src/data/pathogens.ts` – 15 Viren, 10 Bakterien,
  3 Pilze, 1 Parasit, 1 Prion und 1 ausgerotteter Erreger (Pocken). Je Erreger: Tote pro Jahr
  mit Bezugsjahr, regionale Aufschlüsselung nach WHO-Regionen, Übertragungswege,
  Basisreproduktionszahl R₀, Letalität, Inkubationszeit, Reservoir, Impfung, Behandlung,
  Vorbeugung, Risikogruppe nach Biostoffverordnung, Meldepflicht, verursachte Krebsarten und
  bekannte Ausbrüche. Übersicht `/erreger` mit Rangliste und Filtern, Steckbrief
  `/erreger/<id>`; beides in der Seitenleiste unter „Krankheitserreger“.
- **Grenze bei den Inhalten:** Die minimale Infektionsdosis (ID50) ist bewusst nicht enthalten –
  das Gegenstück zur tödlichen Dosis bei Giftstoffen. R₀ und Übertragungsweg beantworten die
  Frage nach der Ansteckbarkeit. Beide Erregerseiten sagen das offen.
- **Risikogruppen 1–4** nach Biostoffverordnung (TRBA 460/462/464/466) übernehmen die Rolle,
  die bei Gefahrstoffen die CLP-Einstufung hat: eine amtliche Gefahreneinordnung.

**Runde 3 (9. Dezember 2026):**
- **Globus-Ebene „Rohstoffe“:** 108 Standorte für Gold, Silber, Diamanten und Seltene Erden:
  industrieller Bergbau, Kleinbergbau und illegaler Abbau sowie Verarbeitung, Handel und Industrie
  (Raffinerien, Schleifereien, Börsen, Magnetwerke, Elektroschrott). Die Form des Markers zeigt
  den Rohstoff, die Farbe die Art, ein Ring einen stillgelegten, historischen oder geplanten
  Standort.
- **Globus-Ebene „Wildtiere“:** 23 Tierarten mit Toten pro Jahr, Mechanismus (Angriff, Gift,
  Krankheitsüberträger, Unfall) und 120 konkreten Orten, also wo Bären, Wölfe, Tiger, Löwen,
  Krokodile und andere gefährlich sind. „Rehe mit Tollwut“ gibt es als Gefahr praktisch nicht:
  Hirsche und Rehe töten durch Wildunfälle und als Zeckenwirte. Tollwut steht bei Hunden,
  Fledermäusen und bei Füchsen, Waschbären und Schakalen.
- **Sprengstoffe einzeln:** 25 Explosivstoffe stehen in der Seitenleiste in der Liste
  „Sprengstoffe“, auf derselben Ebene wie die Produkte: erst „Alle im Überblick“, dann die
  Produkte, dann die Stoffe alphabetisch. Keine Untergruppen oder Einrückung (gewünscht).
  Jeder hat einen Steckbrief `/sprengstoff/<id>`: typische Nutzung, Hersteller, Einsatzregionen,
  Unglücke und Anschläge, UN-Klasse, CLP-Einstufung, verwandte Stoffe. Die Übersicht
  `/sprengstoffe` zeigt die Matrix Typ × Nutzung (Militär, Zivil, Pyrotechnik, improvisiert)
  mit Filter. Gewünscht ist: Einzelstoffe gehören in die Seitenleiste,
  nicht als eigener Abschnitt in die Navigationsleiste.
- **Neue Produkte:** Silber und Seltene Erden (`products-bergbau.ts`).
- **Querverweise:** Produktseiten zeigen „Stoffe in dieser Gruppe“ (Sprengstoffe) und
  „Abbaugebiete und Industrie auf dem Globus“ (Rohstoffe).

**Runde 2 (6. Dezember 2026):** Drogen Heroin, Amphetamin, Methamphetamin, Ketamin, Cannabis;
Kokain mit Gefahrenhinweisen; Pestizide in 9 Wirkstoffe aufgeschlüsselt; Globus mit Länderebenen
für regionale Unterschiede; Orte Catatumbo und Shan-Staat; Datenprüfung `check:data`;
Globus-Seite wird per `React.lazy` nachgeladen. Danach: Fentanyl; Kategorie „Sprengstoffe“ mit
Militärsprengstoff (Beispielstoff TNT), Industriesprengstoff, Feuerwerk und Ammoniumnitrat
(verschoben aus „Chemikalien“); 7 weitere Länder in der Ebene Sprengstoffe.

---

## 2. Wo die Daten liegen

Alle Inhalte sind TypeScript-Dateien in `src/data/`. Es gibt keine Datenbank und kein Backend.
Tags, Sidebar, Vergleichstabelle, Filter und Quellenverwendung werden automatisch aus den Daten
erzeugt. Ein neuer Eintrag in der richtigen Datei genügt.

| Datei | Inhalt |
|---|---|
| `src/data/types.ts` | Datenmodell für Produkte, Todesursachen, Einheiten, GHS-Gefahren, Quellen |
| `src/data/products.ts` | Erste 8 Produkte (Diamant, Gold, Kobalt, Kokain, Alkohol, Tabak, Methanol, Ammoniumnitrat) und Zusammenführung aller Produkte |
| `src/data/products-erweitert.ts` | 9 weitere Produkte (Strom ×5, Straßenverkehr, Salz, Asbest, Pestizide gesamt) |
| `src/data/products-drogen.ts` | Heroin, Amphetamin, Methamphetamin, Ketamin, Cannabis |
| `src/data/products-sprengstoffe.ts` | Militärsprengstoff, Industriesprengstoff, Feuerwerk (Ammoniumnitrat bleibt in `products.ts`) |
| `src/data/products-pestizide.ts` | 9 Pestizid-Wirkstoffe mit `groupId: "pestizide"`, Helfer `pestizid()` und amtliche P-Sätze als Konstanten |
| `src/data/products-bergbau.ts` | Silber, Seltene Erden |
| `src/data/regions.ts` | Themen, Kategorien und Länderprofile für die Länderebenen des Globus |
| `src/data/mines.ts` | Rohstoffe (`COMMODITIES`), Standortarten (`SITE_KINDS`) und Abbau- und Industriestandorte (`MINING_SITES`) |
| `src/data/animals.ts` | Tierarten (`ANIMALS`) mit Toten pro Jahr und Orte (`ANIMAL_SITES`) |
| `src/data/explosives.ts` | Sprengstoffe einzeln (`EXPLOSIVES`) mit Typ, Nutzung, Regionen und GHS-Einstufung |
| `src/data/pathogens.ts` | Krankheitserreger (`PATHOGENS`) mit Toten pro Jahr, Regionen, Übertragung, R₀, Letalität und Risikogruppe |
| `scripts/check-data.ts` | Datenprüfung (IDs, Spannen, Quellen, Einheiten, Länder-IDs, CLP-Vorrangregel) |
| `src/data/causes.ts` | Die 5 Ursachenkategorien und ihre Diagrammfarben |
| `src/data/sources.ts` | Quellenkatalog |
| `src/data/hotspots.ts` | Orte für den Globus und die 9 Gefahrenkategorien |
| `src/lib/calc.ts` | Rechenlogik (nur ändern, wenn sich die Methodik ändert) |

Für eine größere Datenmenge lohnt es sich, Produkte in mehrere Dateien aufzuteilen, z. B.
`products-chemikalien.ts`, `products-drogen.ts`. Jede neue Datei muss in `products.ts` in das
Array `PRODUCTS` aufgenommen werden.

---

## 3. Rezepte

### 3.1 Produkt hinzufügen

Rechenprinzip: **Tote pro Einheit = Tote pro Jahr ÷ Weltproduktion pro Jahr**. Beide Werte
müssen sich auf denselben Zeitraum und dieselbe Menge beziehen.

```ts
{
  id: "quecksilber",                 // URL: /produkt/quecksilber, nur Kleinbuchstaben
  name: "Quecksilber",
  category: "Chemikalien",           // Gruppierung in der Sidebar; neue Kategorie = einfach neuer Name
  tags: ["Chemikalie", "Gefahrstoff", "Giftig", "Bergbau"],  // vorhandene Tags wiederverwenden
  summary: "Zwei bis drei Sätze, sachlich, ohne Wertung.",
  baseUnit: "kg",                    // Einheit von annualVolume
  annualVolume: { low: 3_000_000, best: 3_500_000, high: 4_000_000 },  // in baseUnit pro Jahr
  volumeLabel: "Weltweiter Verbrauch",
  volumeSourceIds: ["unep-mercury"],
  units: [
    { id: "g", label: "Gramm", factor: 0.001 },           // factor = wie viele baseUnit
    { id: "thermo", label: "Fieberthermometer (≈ 1 g)", factor: 0.001, note: "Alte Glasthermometer" },
    { id: "kg", label: "Kilogramm", factor: 1 },
  ],
  defaultUnitId: "g",
  deaths: [
    {
      id: "hg-asgm",                   // eindeutig innerhalb des Produkts
      phase: "beschaffung",            // "beschaffung" | "nutzung"
      label: "Vergiftung im Kleingoldbergbau",
      cause: "umwelt",                 // Hauptursache, siehe unten
      contributing: ["arbeitsunfall"], // optional: begünstigende Ursachen
      perYear: { low: 0, best: 0, high: 0 },  // oder null, wenn bekannt, aber nicht bezifferbar
      region: "Indonesien, Ghana, Peru",
      note: "Optional: Einschränkungen zur Zahl",
      sourceIds: ["unep-mercury"],
    },
  ],
  hazards: { /* nur für Stoffe, siehe 3.2 */ },
  extraction: { /* optional, nur Bergbau: bewegtes Gestein pro baseUnit in Tonnen */ },
  confidence: "niedrig",             // "sehr-niedrig" | "niedrig" | "mittel" | "hoch"
  notes: ["Hinweise zur Datenlage, werden unten auf der Produktseite gezeigt"],
}
```

**Ursachenkategorien** (`cause`, feste Liste in `causes.ts`):

| id | Bedeutung | Beispiel |
|---|---|---|
| `produktgefahr` | Das Produkt selbst tötet | Überdosis, Vergiftung, Explosion, Krebs durch Rauchen |
| `arbeitsunfall` | Unfall bei Abbau, Herstellung, Transport | Grubeneinsturz, Sturz vom Windrad |
| `kriminalitaet` | Beschaffungskriminalität | Kartellgewalt, Banden im illegalen Goldabbau |
| `gewalt` | Bewaffneter Konflikt, Anschlag, Übergriff | Milizen in Diamantenfeldern, Sprengstoffanschlag |
| `umwelt` | Langzeitbelastung | Feinstaub, Quecksilber, Asbeststaub |

Regel für die Hauptursache: **Was tötet direkt?** Was den Tod nur auslöst, kommt in
`contributing`. Beispiel Methanol in gepanschtem Schnaps: `cause: "produktgefahr"`,
`contributing: ["kriminalitaet"]`. Die Ursachenanalyse wertet beides getrennt aus.

**Checkliste Produkt**

- [ ] `annualVolume` und alle `units[].factor` in derselben `baseUnit`
- [ ] Jede Zahl ist eine Spanne; `best` liegt zwischen `low` und `high`
- [ ] Bekannte, aber nicht bezifferbare Ursachen als `perYear: null` aufnehmen, nicht weglassen
- [ ] Keine Doppelzählung mit anderen Produkten; sonst in `notes` erklären, wo gezählt wird
      (Beispiel: Methanol-Vergiftungen zählen bei Methanol, nicht bei Alkohol)
- [ ] Wenn Tote und Menge aus verschiedenen Zeiträumen stammen (Asbest: Latenz 20–50 Jahre),
      die passende Menge wählen und in `notes` begründen
- [ ] Jede `sourceId` existiert in `sources.ts`
- [ ] `confidence` ehrlich setzen

### 3.2 Giftstoff, Pestizid oder Chemikalie mit Gefahrenhinweisen

Das Feld `hazards` erzeugt auf der Produktseite den Bereich „Gefahren- und Sicherheitshinweise“.

```ts
hazards: {
  signalWord: "Gefahr",                     // "Gefahr" oder "Achtung"
  pictograms: ["GHS06", "GHS08", "GHS09"],
  h: [{ code: "H330", text: "Lebensgefahr bei Einatmen." }],
  p: [{ code: "P260", text: "Dampf nicht einatmen." }],
  basis: "Harmonisierte Einstufung nach CLP-Verordnung, Anhang VI",
  sourceIds: ["echa-cl", "gestis"],
}
```

- **Wortlaut:** H- und P-Sätze immer im amtlichen deutschen Wortlaut übernehmen. Am einfachsten
  aus der GESTIS-Stoffdatenbank (gestis.dguv.de) oder dem ECHA C&L-Verzeichnis. Nicht frei
  formulieren. Der amtliche Platzhalter „…“ darf sinnvoll gefüllt werden („Schädigt die Organe
  (Lunge) …“).
- **`basis`:** Harmonisierte Einstufung (CLP Anhang VI) bevorzugen. Gibt es keine, das so
  angeben („Übliche Selbsteinstufung der Hersteller“).
- **Piktogramme:** GHS01–GHS09 sind in `HazardPanel.tsx` mit Lucide-Symbolen nachgebildet.
  CLP-Vorrangregeln beachten: Ist GHS06 (Totenkopf) gesetzt, entfällt GHS07 (Ausrufezeichen).
- **Signalwort:** Hat irgendeine Einstufung „Gefahr“, gilt „Gefahr“.
- **Stoffgruppen** (wie „Pestizide“): einen typischen Beispielstoff wählen und das in `basis` und
  `notes` klar sagen.

**Was hinein darf und was nicht:** Stoffnamen, Einstufungen, H-/P-Sätze, Verbotsstatus und
Opferzahlen ja, denn das steht auf jedem Etikett und in jeder Statistik. Nicht aufnehmen:
tödliche Dosen, Herstellung, Beschaffungswege, Wirkungsverläufe als Anleitung. Bei Stoffen, die
vor allem bei Suiziden eine Rolle spielen, nur aggregierte Zahlen zeigen und wie bei Pestiziden
einen Hinweis auf wirksame Prävention (z. B. Verbote) geben. Der Hinweis auf die
TelefonSeelsorge im Footer bleibt stehen.

### 3.2a Sammelgruppe und Einzelstoffe (`groupId`)

Wenn ein Produkt eine Summe ist (`pestizide` = „Pestizide gesamt“) und Einzelstoffe daraus
eigene Seiten bekommen, erhalten die Einzelstoffe `groupId: "<id der Gruppe>"`. Dann:

- zeigt die Gruppenseite die Tabelle „Einzelne Wirkstoffe“,
- zeigen Einzelseite und Vergleich „in … enthalten“,
- gilt: Einzelwerte sind Anteile und werden **nicht** zur Gruppe addiert. Die Summe steht bei der Gruppe.

Die Aufteilung der Pestizidtoten auf Wirkstoffe ist eine redaktionelle Größenordnung; keine Quelle
liefert sie weltweit. Atrazin und Mancozeb haben nur unbezifferte Einträge (Karte zeigt „–“).

**GHS-Daten abrufen:** PubChem liefert pro Stoff die harmonisierte CLP-Einstufung
(Quelle „Regulation (EC) No 1272/2008“) und die gemeldeten ECHA-Selbsteinstufungen mit Anteilen:
`https://pubchem.ncbi.nlm.nih.gov/rest/pug_view/data/compound/<CID>/JSON?heading=GHS+Classification`.
Die P-Codes dort folgen dem neueren UN-GHS (z. B. P317); in den Daten stehen die P-Sätze nach
CLP Anhang IV im amtlichen deutschen Wortlaut. Bei Drogen gibt es keine harmonisierte Einstufung:
übernommen wird die Mehrheit der ECHA-Meldungen für die übliche Straßenform (z. B. Hydrochlorid),
mit Anteil in `basis`.

### 3.3 Quelle hinzufügen

1. Eintrag in `SOURCES` in `src/data/sources.ts`:
   ```ts
   { id: "msha", title: "Mining Fatality Reports", publisher: "U.S. Mine Safety and Health Administration",
     url: "https://www.msha.gov/", kind: "statistik", description: "Ein Satz, wofür die Quelle taugt." }
   ```
   `kind`: `statistik` · `bericht` · `datenbank` · `gefahrstoff` · `aggregator`
2. Optional in `GROUPS` in `src/pages/SourcesPage.tsx` einer Gruppe zuordnen. Nicht zugeordnete
   Quellen erscheinen automatisch unter „Weitere“.
3. Die `id` in Produkten (`volumeSourceIds`, `deaths[].sourceIds`, `hazards.sourceIds`) oder
   Orten (`sourceIds`) verwenden. „Verwendet bei“ auf der Quellenseite füllt sich automatisch.

**Wichtig:** Nur echte, aufrufbare URLs eintragen und jede neue URL vor dem Speichern öffnen.
Bisher verlinken die Quellen meist auf die Einstiegsseite der Organisation, nicht auf die
konkrete Tabelle; siehe offene Punkte.

### 3.4 Ort auf dem Globus hinzufügen

Eintrag in `HOTSPOTS` in `src/data/hotspots.ts`:

```ts
{
  id: "hpakant",
  name: "Jademinen von Hpakant",
  country: "Myanmar",
  countryIds: ["104"],              // ISO-3166 numerisch als String, so wie in world-atlas
  lat: 25.61, lon: 96.31,
  severity: 4,                      // 1 gering · 2 erhöht · 3 hoch · 4 sehr hoch · 5 extrem
  summary: "Zwei bis drei Sätze.",
  dangers: [
    { type: "bergbau", label: "Erdrutsche auf Abraumhalden", detail: "Ein Satz mit Fakt.", level: 3 },
    { type: "krieg", label: "Bürgerkrieg", detail: "…", level: 2 },
  ],
  productIds: ["jade"],             // optional: verlinkt auf Produktseiten
  sourceIds: ["acled"],
}
```

- **Länder-ID nachschlagen** (für die Hervorhebung der Landfläche):
  ```bash
  node -e "const w=require('world-atlas/countries-110m.json');for(const g of w.objects.countries.geometries)if(/myan/i.test(g.properties.name))console.log(g.properties.name,g.id)"
  ```
  Kleine Inselstaaten fehlen in der 110m-Karte (z. B. Marshallinseln); dann `countryIds: []`.
- **`severity`** ist die Gesamtgefahr des Ortes für Menschen, die sich dort aufhalten.
  **`level`** (1 vorhanden · 2 erheblich · 3 extrem) bewertet die einzelne Gefahr.
- Ein Ort darf mehrere Gefahren derselben Kategorie haben (Sinaloa: Kartellkrieg + Verschwundene).
- Bei Kriegs- und Krisengebieten keine zeitgebundenen Aussagen wie „derzeit“ ohne Jahr.

**Gefahrenkategorien** (`type`): `strahlung` · `krieg` · `blindgaenger` · `kriminalitaet` ·
`tiere` · `natur` · `krankheit` · `chemie` · `bergbau`

**Neue Kategorie anlegen:** `DangerId` und `DANGERS` in `hotspots.ts` erweitern, mit einem
Lucide-Symbol. Prüfen, ob das Symbol existiert:
```bash
node -e "const l=require('lucide-react');for(const n of ['Waves','Flame','Snowflake'])console.log(n,n in l)"
```
Die Kategorien werden nur über Symbol und Text unterschieden, nicht über Farbe. Das ist Absicht,
damit die Punkte auf dem Globus eindeutig bleiben.

### 3.4a Länderebene auf dem Globus (regionale Unterschiede)

Der Globus hat neun Ebenen: „Alle Punkte“, „Gefährliche Orte“, „Katastrophen“, „Krankheitserreger“, „Rohstoffe“ und „Wildtiere“ (Punkte, siehe
3.4, 3.5, 3.5a, 3.6, 3.6a) und die Themen Drogen, Pestizide, Sprengstoffe (Länder eingefärbt).
URL: `/globus?ebene=drogen&land=170`.

- **Thema** (`REGION_THEMES` in `regions.ts`): Frage, die die Färbung beantwortet, und
  Kategorien mit `slot`.
- **Slots:** höchstens **3 Farben** (`slot` 1–3 = `--region-1..3` in `index.css`) und
  **1 Schraffur** (`slot` 4). Mehr Farben sind auf einer Karte nicht sicher unterscheidbar
  (mit dem dataviz-Palettenvalidator geprüft, auch für Farbsehschwäche). Eine fünfte Kategorie
  also nicht anlegen, sondern zusammenlegen oder ein neues Thema machen.
- **Profil** (`REGION_PROFILES`): ein Land pro Thema, mit `category`, `headline`, 1–3
  `facts`, optional `productIds`, `hotspotIds`, Pflicht `sourceIds`.
- Die Kategorie beschreibt, was die Lage **prägt** (Produktion, Handel, Konsum oder Tote), nicht
  die einzige Substanz. Das steht auch unter dem Globus.
- Produktseiten zeigen automatisch „Regionale Unterschiede“ für alle Profile, die das Produkt
  verlinken; Ortsdetails verlinken auf die Profile ihres Landes.
- Ein neues Thema braucht nur einen Eintrag in `REGION_THEMES` und Profile; die Seite baut den
  Umschalter selbst.

### 3.5 Wildtiere (`animals.ts`)

Zwei Ebenen: die **Tierart** (`ANIMALS`, Rangliste „Tote pro Jahr nach Tierart“) und
**Orte** (`ANIMAL_SITES`, Punkte auf dem Globus). URL: `/globus?ebene=wildtiere&tier=baeren,woelfe&punkt=<site-id>`.

```ts
// Tierart
{
  id: "baeren", name: "Bären", species: "Braunbär, Eisbär, Lippenbär, …",
  mechanism: "angriff",              // "angriff" | "gift" | "krankheit" | "unfall"
  deathsPerYear: { low: 20, best: 40, high: 100 },   // oder null = bekannt, nicht beziffert
  deathsNote: "Woher die Größenordnung stammt",
  diseases: ["Tollwut"],             // nur bei Krankheitsüberträgern
  summary: "…", range: "Verbreitung in einem Satz", sourceIds: ["bombieri-2019"],
}
// Ort
{
  id: "karpaten-baer", animalId: "baeren", name: "Karpaten (Harghita, Covasna, Brașov)",
  species: "Braunbär", country: "Rumänien", countryIds: ["642"], lat: 46.0, lon: 25.6,
  approx: true,                      // Punkt zeigt nur auf die Region
  level: 3,                          // 1 vorhanden · 2 erheblich · 3 extrem
  detail: "Ein bis zwei Sätze mit Zahl und Jahr.",
  hotspotId: "…",                    // optional: Verweis auf einen Ort in hotspots.ts
  sourceIds: ["…"],
}
```

- Der **Mechanismus** bestimmt Form und Farbe auf dem Globus (Kreis, Dreieck, Quadrat, Raute);
  er ist fest in `MECHANISMS`. Keine weiteren Mechanismen anlegen.
- Jede Tierart braucht mindestens einen Ort (sonst Warnung in `check:data`).
- Quellen auf die Tierart beziehen: Eine Krokodil-Datenbank ist keine Quelle für Quallen.
- Zahlen pro Tierart sind Größenordnungen. Krankheitsüberträger (WHO) sind gut erfasst,
  Angriffe nur in wenigen Ländern.

### 3.5a Abbau- und Industriestandorte (`mines.ts`)

URL: `/globus?ebene=rohstoffe&rohstoff=gold,silber&art=kleinbergbau&punkt=<id>`.

```ts
{
  id: "stilfontein", name: "Stilfontein (Buffelsfontein)",
  commodities: ["gold"],             // "gold" | "silber" | "diamant" | "seltene-erden" | "kobalt"; erster = Form
  kind: "kleinbergbau",              // "industriell" | "kleinbergbau" | "industrie" (Verarbeitung, Handel)
  status: "stillgelegt",             // "aktiv" | "stillgelegt" | "historisch" | "projekt" (nicht aktiv = Ring)
  country: "Südafrika", countryIds: ["710"], lat: -26.84, lon: 26.78,
  operator: "…", method: "…", output: "Förderung mit Jahr",
  uses: ["Wohin das Material geht"],  // sonst die Nutzungen des Rohstoffs
  summary: "…",
  dangers: [{ type: "bergbau", label: "…", detail: "…", level: 3 }],  // Typen wie bei Orten
  hotspotId: "…", sourceIds: ["…"],
}
```

- Ein neuer Rohstoff braucht einen Eintrag in `COMMODITIES` mit freier Form (`circle`,
  `square`, `diamond`, `triangle`, `cross` sind vergeben; dann eine neue Form in `MarkerGlyph` in
  `Globe.tsx` ergänzen) und ein Produkt (`productId`).
- `check:data` warnt, wenn ein Punkt mehr als 150 km vom angegebenen Land entfernt liegt.
  Küsten- und Grenzorte dürfen etwas außerhalb der groben 110m-Karte liegen.

### 3.5b Sprengstoffe einzeln (`explosives.ts`)

Steckbrief `/sprengstoff/<id>` (`ExplosivePage.tsx`), Übersicht `/sprengstoffe`
(`ExplosivesPage.tsx`, Filter `?nutzung=militaer&typ=brisant`). Ein neuer Eintrag erscheint
automatisch alphabetisch in der Seitenleiste unter „Sprengstoffe“; Bausteine in `src/components/ExplosiveFacts.tsx`.

- **`role`** (Typ): `initial` · `brisant` · `treibmittel` · `pyrotechnisch`.
  **`uses`** (mehrere): `militaer` · `zivil` · `pyrotechnik` · `improvisiert`.
- **`hazards`:** Reinstoffe nach CLP Anhang VI, sonst Mehrheit der ECHA-Meldungen (Anteil in
  `basis`). Für phlegmatisierte Handelsformen die Einstufung dieser Form nehmen und in `basis`
  sagen, dass der trockene Stoff instabil explosiv (H200) ist. Gemische der Unterklasse 1.1D
  mit `mixture11D(basis)`. Ohne Einstufung (Airbag-Erzeugnis, TATP, IED) stattdessen
  `hazardNote` mit Begründung.
- `productIds` verbindet den Stoff mit Produkten (Militär-, Industriesprengstoff, Feuerwerk,
  Ammoniumnitrat); die Produktseite listet ihn dann automatisch.
- Nicht aufnehmen: Mengenverhältnisse, Herstellung, Beschaffung, Zündung. Zusammensetzungen
  nur so weit, wie sie im Namen stehen („Hexogen mit Weichmacher“).

### 3.5c Krankheitserreger (`pathogens.ts`)

Übersicht `/erreger` (`PathogensPage.tsx`, Filter `?typ=virus&weg=aerosol`) und Steckbrief
`/erreger/<id>` (`PathogenPage.tsx`); Bausteine in `src/components/PathogenFacts.tsx`, das
Symbol je Übertragungsweg in `src/components/pathogen-icons.ts` (getrennt wegen der
Fast-Refresh-Lint-Regel). Ein neuer Eintrag erscheint automatisch alphabetisch in der
Seitenleiste unter „Krankheitserreger“.

```ts
{
  id: "tollwut", name: "Tollwut", aliases: ["Rabies"],
  kind: "virus",                   // "virus" | "bakterium" | "pilz" | "parasit" | "prion"
  agent: "Rabiesvirus (Lyssavirus)",   // wissenschaftlicher Name
  disease: "Tollwut: Hirnentzündung",
  spread: "regional",              // "weltweit" | "regional" | "ausbrueche" | "ausgerottet"
  summary: "Zwei bis vier Sätze.",
  deathsPerYear: { low: 25_000, best: 59_000, high: 159_000 },  // oder null bei reinen Ausbrüchen
  deathsYear: "Modellschätzung",   // Bezugsjahr oder Zeitraum, immer angeben
  deathsNote: "Warum die Zahl so unsicher ist",
  regions: [                       // Anteil an den weltweiten Toten, Summe rund 100 %
    { name: "Südostasien", share: 0.6, note: "Indien allein rund 20.000 Tote" },
    { name: "Europa", share: null, note: "Nur Einzelfälle" },   // null = keine Aufteilung bekannt
  ],
  transmission: ["tier"],          // aerosol · troepfchen · kontakt · wasser-nahrung · vektor
                                   // blut · sexuell · mutter-kind · tier · umwelt
  transmissionNote: "Wie die Übertragung praktisch abläuft, ein bis zwei Sätze.",
  r0: { low: 1, high: 4 }, r0Note: "…",      // optional
  cfr: { low: 99.9, high: 100 }, cfrNote: "…",   // Letalität in Prozent
  incubation: "1 bis 3 Monate", contagious: "…",
  reservoir: "Haushunde, Fledermäuse, Füchse.",
  vaccine: "…", treatment: "…",
  prevention: ["Was nachweislich wirkt"],
  riskGroup: 3, riskGroupNote: "Risikogruppe 3 (**): keine Übertragung über die Luft.",
  notifiable: true,                // Meldepflicht nach Infektionsschutzgesetz
  cancers: ["…"],                  // nur bei krebserzeugenden Erregern
  outbreaks: ["Jahr, Ort: Fälle und Tote"],
  relatedIds: ["ebola"], animalIds: ["hund"],   // animalIds müssen in animals.ts existieren
  confidence: "niedrig", sourceIds: ["who-rabies"],
}
```

**Was hinein darf und was nicht:** Erregername, Krankheit, Toten pro Jahr, Regionen,
Übertragungsweg, R₀, Letalität, Inkubationszeit, Reservoir, Impfung, Behandlung, Vorbeugung,
Risikogruppe und Meldepflicht – alles aus WHO-Faktenblättern und amtlichen Einstufungen.
**Nicht aufnehmen:** minimale Infektionsdosis (ID50), Anzucht, Anreicherung, Haltbarmachung,
Hinweise zur gezielten Freisetzung. Das ist bei Erregern das Gegenstück zur tödlichen Dosis bei
Giftstoffen, die dieses Projekt ebenfalls weglässt. Beide Erregerseiten sagen offen, dass die
Infektionsdosis fehlt und warum.

**Risikogruppe:** 2, 3 oder 4 nach Biostoffverordnung, Quelle ist die passende TRBA
(460 Pilze, 462 Viren, 464 Parasiten, 466 Bakterien, über `baua.de`). Die Zusätze der TRBA
(„(**)“ = keine Gefahr über die Luft) gehören in `riskGroupNote`, nicht in die Zahl. Die
Quelle `trba` wird von `check:data` automatisch als verwendet gezählt, sobald `riskGroup` gesetzt ist.

**Regeln für die Zahlen:**
- `deathsYear` ist Pflicht. Todeszahlen für Erreger schwanken je nach Bezugsjahr stark
  (Covid-19 2021 gegenüber 2024), und Pilz- und Resistenzzahlen sind Modellrechnungen.
- Die Summe der `share`-Werte prüft `check:data`; 90 bis 110 Prozent gelten als in Ordnung,
  weil die Anteile gerundet sind.
- Erregerzahlen dürfen **nicht addiert** werden: Tuberkulose- und Pilztote werden teils auch bei
  HIV gezählt, Krebstote stehen beim verursachenden Erreger. Die Übersichtsseite sagt das.
- Bei Erregern ohne Jahreswert (Ebola, Marburg, Pocken) `deathsPerYear: null` setzen und die
  Gesamtzahl aller Ausbrüche in `deathsNote` erklären.

### 3.6 Katastrophen (`events.ts`)

```ts
{
  id: "texas-city-1947", title: "Katastrophe von Texas City",
  kind: "explosion",               // explosion · anschlag · gift · strahlung · einsturz (fest, bestimmt Form/Farbe)
  date: "1947-04-16",              // ISO, Pflicht; "1996-01", wenn nur der Monat bekannt ist
  place: "Texas City, Texas", country: "USA", countryIds: ["840"], lat: 29.38, lon: -94.89,
  deaths: n(581, 581, 600),        // n(best, low, high) oder null + deathsNote
  deathsNote: "Mindestens 581 Tote …",
  summary: "Zwei bis vier Sätze.",
  cause: "arbeitsunfall",          // Ursachenkategorie wie bei Produkten
  explosiveIds: [], productIds: ["ammoniumnitrat"], hotspotId: "…",
  sourceIds: ["wp-explosionen"],
}
```

- Bei Anschlägen nur Sprengstoffnamen, nie Bauweise, Menge oder Zündung; bei Giftgasangriffen
  keine Mengen. Mengen stehen nur bei Unglücken mit gelagertem Gut (Dünger, Munition).
- Kandidaten für später: Brände in Textilfabriken (Triangle Shirtwaist, Tazreen, Ali Enterprises;
  bräuchten eine eigene Art), Chemieunfälle aus eMARS, Kakhovka 2023; „Bekannte Katastrophen“
  auf Produkt- und Sprengstoffseiten (Daten sind über `productIds`/`explosiveIds` schon verknüpft).

### 3.6a Erreger auf dem Globus (`pathogen-sites.ts`)

Ein Ort gehört zu genau einem Erreger (`pathogenId`). `kind`: `dauerherd` (jedes Jahr viele
Tote), `ausbruch` (seit 2000), `historisch` (Ring). Texte greifen `outbreaks` und Regionalanteile
aus `pathogens.ts` auf; Zahlen dort und hier gleich halten. Keine Labore oder Bestände eintragen,
in denen Erreger heute lagern. Erreger ohne Ort fehlen einfach in der Ebene.

---

## 4. Ideen für den nächsten Durchgang

**Giftstoffe und Chemikalien** (jeweils mit H-/P-Sätzen):
Quecksilber, Cyanid (Goldlaugung), Blei, Arsen (Brunnenwasser in Bangladesch), Kohlenmonoxid,
Chlor, Benzol, Methylisocyanat (Bhopal), DDT, Endosulfan, Nitazene.

**Sprengstoffe:** Explosivstoffe sind nach CLP noch in Unterklassen eingestuft (H200–H205); PubChem
markiert diese Codes als „deleted“, weil das UN-GHS sie ersetzt hat. Solange die EU das nicht
übernimmt, H201 usw. verwenden. Feuerwerk trägt keine CLP-Kennzeichnung (Pyrotechnik-Richtlinie,
F1–F4). Kandidaten: Landminen als eigenes Produkt, Munitionslager-Explosionen als Ereignisse.

**Weitere Rohstoffe für die Ebene Rohstoffe:** Jade (Hpakant), Lithium, Kupfer, Zinn (Bangka),
Coltan, Glimmer (Jharkhand), Kohle. Alle brauchen ein Produkt und eine freie Markerform (die fünf
vorhandenen Formen sind in der Rohstoffebene jetzt alle vergeben, also neue Form in `MarkerGlyph`).

**Wildtiere:** Rangliste als eigene Seite (heute nur im Globus-Panel); weitere Tiere (Bienen und
Wespen, Pferde und Rinder als Unfallursache, Kegelschnecken, Pfeilgiftfrösche) und weitere Orte
außerhalb Asiens und Afrikas.

**Weitere Länderthemen:** Alkohol (Methanol-Panscherei vs. Konsum), Waffen.

**Produkte mit hohen Todeszahlen:**
Fisch (Fischerei als tödlichster Beruf), verarbeitetes Fleisch, zuckerhaltige Getränke,
Zement/Bau, Schusswaffen, Motorrad, Flugzeug (zum Vergleich: sehr sicher), Jade, Palmöl, Kakao,
Baumwolle.

**Zusammengesetzte Produkte** (Datenmodell-Erweiterung): Smartphone oder E-Auto als Stückliste
aus vorhandenen Rohstoffen (Gold + Kobalt + Strom …); die Toten pro Gerät ergeben sich aus den
Bestandteilen.

**Erregerorte:** Jeder Erreger hat jetzt einen Ort. Bei den Bakterien ohne Ausbruchsort
(Pneumokokken, Staphylococcus aureus, Klebsiella) stehen ungefähre Dauerherde; hier wären
konkrete Studienorte besser. Lassa: Die Entdeckung 1969 ist jetzt in `pathogens.ts` und als Ort
korrekt in Lassa (Borno) verortet.

**Weitere Orte:** Brumadinho, Minamata, Seveso und Bhopal stehen als Katastrophen auf dem
Globus; als Orte mit heutiger Gefahr fehlen noch z. B. Caracas, Tierra Caliente (Mexiko),
Linfen, Sumqayıt, Lake Kivu (Methan) und der Sahara-Migrationsweg über Agadez.
Minenländer (Afghanistan, Kambodscha, Bosnien) stehen jetzt als Länderprofile in der Ebene
Sprengstoffe; eigene Orte sind optional.

---

## 5. Offene Punkte und bekannte Schwächen

**Daten (wichtigster Punkt)**
- **Alle Zahlen sind grobe Startwerte** und nicht Zeile für Zeile gegen die Quellen geprüft.
  Die App sagt das auf jeder Produktseite. Vor einer Veröffentlichung muss jeder Wert mit
  konkreter Fundstelle geprüft werden.
- Am unsichersten: Diamant (selbst die Größenordnung), Straßenverkehr pro km (weltweite
  Fahrleistung wird nicht erfasst), Kokain (welcher Anteil der Kartellgewalt ist kokainbedingt?),
  Langzeitopfer von Tschernobyl (4.000 bis über 60.000 je nach Studie).
- Es gibt kein Feld für Bezugsjahr und Fundstelle. Vorschlag: `year` und `locator` (Tabelle,
  Seite) an `Range`-Werten bzw. an `sourceIds` ergänzen, z. B.
  `sources: [{ id: "unodc-wdr", year: 2025, locator: "Tab. 7.1" }]`.
- Quellen verlinken auf Einstiegsseiten, nicht auf die konkrete Tabelle.
- Die Lage in Kriegsgebieten (Gaza, Sudan, Ostkongo, Ukraine, Sahel, Haiti) ist auf dem Stand
  Ende 2025 formuliert und kann veraltet sein.
- Gefahrenstufen der Orte sind redaktionelle Einschätzungen ohne festes Bewertungsschema.
- Neue Drogen- und Pestizidwerte sind besonders grob (`confidence: "sehr-niedrig"`):
  Produktionsmengen illegaler Drogen und Wirkstoffmengen einzelner Pestizide sind Schätzungen,
  die Aufteilung der Pestizidtoten auf Wirkstoffe ist redaktionell.
- **Rohstoffe:** Förderzahlen und Unglücke an den Standorten sind mit Jahr angegeben, aber nicht
  einzeln gegen Quellen geprüft. Viele Koordinaten sind ungefähr (`approx`), besonders im
  Kleinbergbau. Seltene Erden haben als Produkt keine bezifferten Toten (gewollt, `check:data`
  warnt); Silber hat nur grobe Spannen.
- **Wildtiere:** Tote pro Jahr sind Größenordnungen aus WHO-Faktenblättern und Einzelstudien;
  für Angriffe gibt es kaum weltweite Zählungen. Mehrere Quellen (Japan Times, Mongabay, Daily
  Mirror Sri Lanka) sind Nachrichtenartikel.
- **Sprengstoffe:** Einsatzregionen und Hersteller beschreiben den Stand 2025/26; Rüstungs-
  produktion ändert sich gerade schnell.
- **Krankheitserreger:** Die regionalen Anteile sind gerundete redaktionelle Aufteilungen aus
  WHO-Berichten, keine Originaltabellen; nur bei HIV und Malaria stehen von der Quelle direkt
  berichtete Regionalzahlen. Besonders unsicher (`sehr-niedrig`): Pilze (reine Modellrechnung,
  Pilztote stehen in keiner Todesursachenstatistik), Creutzfeldt-Jakob (hochgerechnet aus
  Fällen pro Million), Milzbrand, Lassa und Epstein-Barr. Die Bakterienzahlen stammen aus der
  GRAM-Studie für 2019 und sind „mit dem Erreger verbundene“ Todesfälle, nicht alle ursächlich.
  Covid-19 steht als Mittel der Jahre 2020/21 (Übersterblichkeit) und ist damit nicht direkt
  mit Jahreswerten anderer Erreger vergleichbar.
- Länderprofile enthalten zeitgebundene Aussagen mit Jahr (z. B. Drogentote USA 2024,
  Stilfontein 2025, Syrien nach Dezember 2024); vor Veröffentlichung prüfen.

**Technik**
- Per `React.lazy` nachgeladen: Globus-Seite, Sprengstoff-Seiten, Quellenseite und auf der
  Produktseite die Karte `ProductCrossLinks` (sonst landen `mines.ts` und `animals.ts`,
  zusammen ≈ 120 kB, im Haupt-Bundle). `explosives.ts` (≈ 32 kB) ist im Haupt-Bundle, weil die
  Seitenleiste die Stoffe auflistet. Aus demselben Grund liegt auch `pathogens.ts` (≈ 96 kB) im
  Haupt-Bundle, das dadurch von ≈ 740 kB auf ≈ 836 kB gewachsen ist; Vite warnt weiter. Wenn das
  stört, wäre der nächste Schritt eine schlanke Indexdatei (nur ID, Name, Tote) für die
  Seitenleiste, die `check:data` gegen die vollen Daten prüft.
  Neue Seiten, die große Daten brauchen, ebenfalls lazy laden.
- Die Seitenleiste scrollt beim Seitenwechsel selbst zum aktiven Eintrag (`Sidebar.tsx`).
- Globus-Komponenten: `Globe.tsx` zeichnet beliebige Punkte (`GlobePoint`: Form, Farbe, Ring,
  Tooltip). Die Ebenen Rohstoffe und Wildtiere stecken in `src/components/globe/`
  (`MiningLayer.tsx`, `WildlifeLayer.tsx`); gemeinsame Bausteine in `shared.tsx` (Komponenten)
  und `helpers.tsx` (Funktionen, getrennt wegen der Fast-Refresh-Lint-Regel).
- `npm run check:data` prüft die Daten (Node lädt die TS-Dateien direkt; `scripts/ts-resolve.mjs`
  ergänzt die fehlenden `.ts`-Endungen). Fehler brechen ab, Warnungen nicht. Offene Warnungen:
  Atrazin/Mancozeb/Seltene Erden ohne Zahl (gewollt).
  UI-Tests gibt es nicht.
- Die Global Terrorism Database (start.umd.edu) ließ sich am 9. Dezember 2026 automatisch nicht
  aufrufen (Zertifikatsfehler) und ist deshalb nicht als Quelle eingetragen; Anschläge stützen
  sich auf AOAV, Global Terrorism Index und Wikipedia. DOI-Links (Meselson, Faria, Satoh) wurden
  über die DOI-Handle-API geprüft; die Verlage antworten Skripten mit 403.
- `baua.de` (Quelle `trba`) beantwortet automatisierte Aufrufe mit 403; die URL lässt sich nur
  im Browser prüfen. Alle übrigen Erregerquellen wurden am 9. Dezember 2026 mit Status 200 geprüft.
- Die Quellen `fenner-1996` (Quallen) und `conversation-crocs` (Skorpione, Chippaux) tragen
  irreführende IDs bzw. einen fehlenden Titel; beim nächsten Aufräumen umbenennen.
- Kein Git-Repository.

---

## 6. Hinweise für die Entwicklung

- **shadcn-Variante Base UI:** Komponenten nutzen `render`-Props statt `asChild`. Ein Button als
  Link braucht `nativeButton={false}`:
  `<Button nativeButton={false} render={<Link to="/" />}>…</Button>`.
  Ein Select zeigt Labels nur mit `items`-Prop an der Wurzel (siehe `Calculator.tsx`).
- **shadcn-CLI-Fehler:** Beim Hinzufügen neuer Komponenten schreibt die CLI
  `import { cn } from "cn"`. Danach korrigieren:
  `sed -i 's#from "cn"#from "@/lib/utils"#' src/components/ui/*.tsx`
- **Farben:** Die 5 Ursachenfarben (`--series-1` … `--series-5`) und die 5 Gefahrenstufen
  (`--sev-1` … `--sev-5`) stehen in `src/index.css`, jeweils für hell und dunkel. Reihenfolge der
  Ursachen nicht ändern, keine weiteren Ursachenfarben hinzufügen.
- **Zahlen** in den Daten mit Unterstrichen schreiben (`1_190_000`); formatiert wird
  automatisch deutsch („1,19 Mio.“, „3,2 × 10⁻⁶“).
- **Visuell prüfen unter Windows:** Edge im Headless-Modus rendert mindestens 504 px breit;
  für echte Handy-Breiten puppeteer-core mit dem installierten Edge außerhalb des Projekts
  verwenden. `puppeteer.launch` scheitert mit Edge („Code: 0“); stattdessen Edge selbst mit
  `--headless=new --remote-debugging-port=9333 --user-data-dir=<Scratch-Ordner>` starten und
  `puppeteer.connect({ browserURL: "http://127.0.0.1:9333" })` nutzen. Ganzseiten-Screenshots
  (`fullPage`) lassen den Globus leer, wenn er unterhalb des ersten Bildschirms liegt; zum Prüfen
  hinscrollen und nur den Ausschnitt aufnehmen. Der Haftungshinweis (`DisclaimerGate`) blockiert
  frische Browserprofile; vor dem Laden `localStorage["deathper:hinweis-bestaetigt:v1"] = "ja"`
  setzen (`page.evaluateOnNewDocument`). Der Dev-Server lässt nur eine Instanz pro Projekt zu.

**Vor dem Abschluss jeder Runde:**
1. `npm run check:data` ohne Fehler
2. `npm run build` ohne Fehler
3. `npm run lint` ohne neue Warnungen
4. Neue Produktseite, Globus (alle betroffenen Ebenen), Sprengstoff- und Quellenseite im
   Browser ansehen, auch bei 390 px Breite

---

## 7. Vorlage zum Start der nächsten Runde

> Lies `HANDOVER.md` im Projekt DeathPer (`f:\DEV\death`). Ergänze in dieser Runde:
> [z. B. 5 Giftstoffe mit H-/P-Sätzen, 10 Orte mit Wildtier-Gefahren, den Datentyp für Ereignisse].
> Nutze nur Quellen mit echten URLs, prüfe H-/P-Sätze gegen GESTIS, halte die Regeln aus
> Abschnitt 3 ein und schließe mit Build, Lint und einer Sichtprüfung ab.
