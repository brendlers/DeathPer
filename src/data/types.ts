/** Spanne einer Schätzung: niedrig / beste Schätzung / hoch. */
export interface Range {
  low: number
  best: number
  high: number
}

/** Ursachenkategorien für die Auswertung "Produktgefahr vs. Beschaffungskriminalität". */
export type CauseId =
  | "produktgefahr"
  | "arbeitsunfall"
  | "kriminalitaet"
  | "gewalt"
  | "umwelt"

/** In welcher Phase der Tod eintritt. */
export type Phase = "beschaffung" | "nutzung"

export type Confidence = "sehr-niedrig" | "niedrig" | "mittel" | "hoch"

export interface Unit {
  id: string
  label: string
  /** Wie viele Basiseinheiten (siehe Product.baseUnit) eine dieser Einheiten enthält. */
  factor: number
  note?: string
}

export interface DeathEntry {
  id: string
  phase: Phase
  label: string
  /** Hauptursache, die direkt zum Tod führt. */
  cause: CauseId
  /** Weitere Ursachen, die den Tod auslösen oder begünstigen. */
  contributing?: CauseId[]
  /** Tote pro Jahr weltweit; null = bekannt, aber nicht bezifferbar. */
  perYear: Range | null
  region?: string
  note?: string
  sourceIds: string[]
}

export interface GhsStatement {
  code: string
  text: string
}

export type GhsPictogram =
  | "GHS01" // explodierende Bombe
  | "GHS02" // Flamme
  | "GHS03" // Flamme über Kreis
  | "GHS04" // Gasflasche
  | "GHS05" // Ätzwirkung
  | "GHS06" // Totenkopf
  | "GHS07" // Ausrufezeichen
  | "GHS08" // Gesundheitsgefahr
  | "GHS09" // Umwelt

export interface Hazards {
  signalWord: "Gefahr" | "Achtung"
  pictograms: GhsPictogram[]
  h: GhsStatement[]
  p: GhsStatement[]
  /** Einstufungsgrundlage, z. B. "Harmonisierte Einstufung CLP Anhang VI". */
  basis: string
  sourceIds: string[]
}

export interface Product {
  id: string
  name: string
  category: string
  /** Produkt-ID einer Sammelgruppe, in deren Zahlen dieses Produkt bereits enthalten ist. */
  groupId?: string
  tags: string[]
  summary: string
  /** Einheit, in der Produktion/Verbrauch angegeben wird, z. B. "kg" oder "Zigarette". */
  baseUnit: string
  /** Jährliche Weltproduktion bzw. jährlicher Weltverbrauch in baseUnit. */
  annualVolume: Range
  volumeLabel: string
  volumeSourceIds: string[]
  units: Unit[]
  defaultUnitId: string
  /** Bewegtes Material (Erz + Abraum) pro Basiseinheit, in Tonnen. */
  extraction?: {
    label: string
    tonnesPerBaseUnit: Range
    sourceIds: string[]
  }
  deaths: DeathEntry[]
  hazards?: Hazards
  confidence: Confidence
  notes?: string[]
}

export interface Source {
  id: string
  title: string
  publisher: string
  url: string
  kind: "statistik" | "gefahrstoff" | "bericht" | "datenbank" | "aggregator"
  description: string
}
