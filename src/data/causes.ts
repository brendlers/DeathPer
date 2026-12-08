import type { CauseId, Confidence, Phase } from "./types"

export interface CauseMeta {
  id: CauseId
  label: string
  short: string
  description: string
  /** CSS-Variable der Diagrammfarbe (feste Reihenfolge, siehe index.css). */
  colorVar: string
}

/** Feste Reihenfolge: bestimmt Farbe und Stapelreihenfolge in allen Diagrammen. */
export const CAUSES: CauseMeta[] = [
  {
    id: "produktgefahr",
    label: "Produktgefahr",
    short: "Produkt",
    description:
      "Der Tod geht auf eine Eigenschaft des Produkts zurück: Giftigkeit, Explosivität, Überdosis, Krankheiten durch Konsum.",
    colorVar: "var(--series-1)",
  },
  {
    id: "arbeitsunfall",
    label: "Arbeits- & Abbauunfall",
    short: "Unfall",
    description:
      "Unfälle bei Abbau, Verarbeitung und Transport: Grubeneinstürze, Erdrutsche, Maschinen, Brände.",
    colorVar: "var(--series-2)",
  },
  {
    id: "kriminalitaet",
    label: "Beschaffungskriminalität",
    short: "Kriminalität",
    description:
      "Gewalt rund um illegalen Abbau, Schmuggel und Handel: Kartelle, Banden, Morde im Verteilungskampf.",
    colorVar: "var(--series-3)",
  },
  {
    id: "gewalt",
    label: "Gewalt & Konflikt",
    short: "Konflikt",
    description:
      "Bewaffnete Konflikte, Übergriffe von Sicherheitskräften, Anschläge mit dem Produkt.",
    colorVar: "var(--series-4)",
  },
  {
    id: "umwelt",
    label: "Umwelt & chronische Belastung",
    short: "Umwelt",
    description:
      "Langfristige Schäden durch Schadstoffe, Staub oder Quecksilber bei Beschäftigten und Anwohnern.",
    colorVar: "var(--series-5)",
  },
]

export const CAUSE_BY_ID = Object.fromEntries(CAUSES.map((c) => [c.id, c])) as Record<
  CauseId,
  CauseMeta
>

export const PHASE_LABEL: Record<Phase, string> = {
  beschaffung: "Beschaffung",
  nutzung: "Nutzung",
}

export const CONFIDENCE_LABEL: Record<Confidence, string> = {
  "sehr-niedrig": "Datenlage sehr dünn",
  niedrig: "Datenlage dünn",
  mittel: "Datenlage mittel",
  hoch: "Datenlage gut",
}
