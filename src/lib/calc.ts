import { CAUSES } from "@/data/causes"
import type { CauseId, DeathEntry, Phase, Product, Range } from "@/data/types"

const ZERO: Range = { low: 0, best: 0, high: 0 }

export function addRanges(a: Range, b: Range): Range {
  return { low: a.low + b.low, best: a.best + b.best, high: a.high + b.high }
}

export function scaleRange(r: Range, f: number): Range {
  return { low: r.low * f, best: r.best * f, high: r.high * f }
}

/**
 * Teilt Tote durch Menge. Für die Spanne wird pessimistisch/optimistisch kombiniert:
 * niedrig = wenig Tote / viel Menge, hoch = viele Tote / wenig Menge.
 */
export function divideRanges(deaths: Range, volume: Range): Range {
  return {
    low: deaths.low / volume.high,
    best: deaths.best / volume.best,
    high: deaths.high / volume.low,
  }
}

function sumEntries(entries: DeathEntry[]): Range {
  return entries.reduce((acc, e) => (e.perYear ? addRanges(acc, e.perYear) : acc), ZERO)
}

export interface ProductStats {
  perYear: Record<Phase | "gesamt", Range>
  /** Tote pro Basiseinheit. */
  perBaseUnit: Record<Phase | "gesamt", Range>
  /** Anzahl Einträge ohne Bezifferung: Summen sind dann Untergrenzen. */
  unquantified: number
  /** Gibt es bezifferte Todesfälle in dieser Phase? */
  hasUse: boolean
  hasSupply: boolean
}

export function productStats(p: Product): ProductStats {
  const supply = p.deaths.filter((d) => d.phase === "beschaffung")
  const use = p.deaths.filter((d) => d.phase === "nutzung")
  const perYear = {
    beschaffung: sumEntries(supply),
    nutzung: sumEntries(use),
    gesamt: sumEntries(p.deaths),
  }
  return {
    perYear,
    perBaseUnit: {
      beschaffung: divideRanges(perYear.beschaffung, p.annualVolume),
      nutzung: divideRanges(perYear.nutzung, p.annualVolume),
      gesamt: divideRanges(perYear.gesamt, p.annualVolume),
    },
    unquantified: p.deaths.filter((d) => d.perYear === null).length,
    hasUse: use.some((d) => d.perYear !== null),
    hasSupply: supply.some((d) => d.perYear !== null),
  }
}

export interface CauseShare {
  cause: CauseId
  deaths: number
  share: number
}

/** Anteile je Hauptursache (beste Schätzung), in fester Ursachen-Reihenfolge. */
export function causeShares(p: Product, phase?: Phase): CauseShare[] {
  const entries = phase ? p.deaths.filter((d) => d.phase === phase) : p.deaths
  const total = sumEntries(entries).best
  return CAUSES.map((c) => {
    const deaths = entries
      .filter((e) => e.cause === c.id && e.perYear)
      .reduce((s, e) => s + (e.perYear?.best ?? 0), 0)
    return { cause: c.id, deaths, share: total > 0 ? deaths / total : 0 }
  }).filter((s) => s.deaths > 0)
}

export interface Verdict {
  dominant: CauseShare | null
  /** Anteil Produktgefahr vs. Beschaffungskriminalität (beste Schätzung). */
  productHazard: number
  crime: number
  /** Anteil der Toten, bei denen die Ursache nur mitverursachend ist ("begünstigt durch"). */
  productHazardContributing: number
  crimeContributing: number
  text: string
}

function contributingShare(p: Product, cause: CauseId): number {
  const total = sumEntries(p.deaths).best
  if (total <= 0) return 0
  const deaths = p.deaths
    .filter((d) => d.cause !== cause && d.contributing?.includes(cause) && d.perYear)
    .reduce((s, d) => s + (d.perYear?.best ?? 0), 0)
  return deaths / total
}

export function verdict(p: Product): Verdict {
  const shares = causeShares(p)
  const dominant = shares.reduce<CauseShare | null>(
    (max, s) => (!max || s.deaths > max.deaths ? s : max),
    null
  )
  const productHazard = shares.find((s) => s.cause === "produktgefahr")?.share ?? 0
  const crime = shares.find((s) => s.cause === "kriminalitaet")?.share ?? 0

  const productHazardContributing = contributingShare(p, "produktgefahr")
  const crimeContributing = contributingShare(p, "kriminalitaet")

  let text: string
  if (!dominant) {
    text = "Für dieses Produkt liegen keine bezifferten Todesfälle vor."
  } else if (productHazard >= 0.35 && crime >= 0.35) {
    text =
      "Produktgefahr und Beschaffungskriminalität fordern ähnlich viele Opfer: Etwa die Hälfte stirbt am Produkt, die andere Hälfte an der Gewalt um das Produkt."
  } else if (productHazard >= 0.5 && crimeContributing >= 0.5) {
    text =
      "Die meisten Toten sterben an der Giftigkeit des Produkts, ausgelöst wird das aber meist durch Kriminalität."
  } else if (productHazard >= 0.5) {
    text = "Die meisten Toten gehen auf die Gefahr des Produkts selbst zurück."
  } else if (crime >= 0.5) {
    text = "Die meisten Toten gehen auf Beschaffungskriminalität zurück, nicht auf das Produkt selbst."
  } else if (dominant.cause === "arbeitsunfall") {
    text = "Die meisten Toten entstehen durch Unfälle bei Abbau und Verarbeitung."
  } else if (dominant.cause === "gewalt") {
    text = "Die meisten Toten entstehen durch Gewalt und bewaffnete Konflikte."
  } else {
    text = "Die meisten Toten entstehen durch Umwelt- und Langzeitschäden."
  }
  return { dominant, productHazard, crime, productHazardContributing, crimeContributing, text }
}
