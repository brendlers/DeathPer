# DeathPer – Tote pro Produkt

Webapp, die Todesfälle in Lieferketten und bei der Nutzung auf einzelne Produkte umrechnet
(pro Karat, pro Gramm, pro Line, pro Schachtel …).

--> https://brendlers.github.io/DeathPer/sprengstoffe

React 19 · Vite · TypeScript · Tailwind CSS v4 · shadcn/ui (Base UI) · React Router

```bash
npm install
npm run dev      # Entwicklungsserver
npm run build    # Typprüfung + Produktions-Build
npm run lint     # oxlint
```

## Aufbau

| Pfad | Inhalt |
|---|---|
| `src/data/types.ts` | Datenmodell (Produkt, Todesursache, Einheiten, GHS-Gefahren) |
| `src/data/products.ts` | Produktdaten – **Startwerte, noch nicht verifiziert** |
| `src/data/sources.ts` | Quellenkatalog |
| `src/data/causes.ts` | Ursachenkategorien und Farben |
| `src/lib/calc.ts` | Berechnung: Tote pro Einheit, Spannen, Ursachenanalyse |
| `src/components/layout/` | Header, Navbar, Sidebar |
| `src/pages/` | Startseite, Entdecken, Produkt, Vergleich, Globus, Methodik, Quellen |

## Rechenweg

```
Tote pro Basiseinheit = Σ Tote pro Jahr ÷ Weltproduktion pro Jahr
Tote für Menge        = Tote pro Basiseinheit × Menge × Einheitenfaktor
```

Jeder Wert ist eine Spanne (`low` / `best` / `high`). Todesfälle ohne Bezifferung
(`perYear: null`) werden angezeigt, aber nicht mitgezählt.

## Neues Produkt hinzufügen

Ein Objekt in `PRODUCTS` in `src/data/products.ts` ergänzen. Tags, Sidebar, Vergleich und
Quellenverwendung aktualisieren sich automatisch. Für Chemikalien optional `hazards`
mit Signalwort, Piktogrammen, H- und P-Sätzen angeben (Quelle: ECHA C&L-Verzeichnis, GESTIS).
