import type { GlobePoint } from "@/components/Globe"
import { ANIMAL_BY_ID, ANIMAL_SITES, MECHANISM_BY_ID } from "@/data/animals"
import { EVENT_KIND_BY_ID, EVENTS, type DisasterEvent, type EventKind } from "@/data/events"
import { HOTSPOTS, SEVERITY_LABEL } from "@/data/hotspots"
import { COMMODITY_BY_ID, KIND_BY_ID, MINING_SITES, type MarkerShape } from "@/data/mines"
import {
  PATHOGEN_SITE_KIND_BY_ID,
  PATHOGEN_SITES,
  type PathogenSite,
  type PathogenSiteKind,
} from "@/data/pathogen-sites"
import { KIND_META, PATHOGEN_BY_ID, type PathogenKind } from "@/data/pathogens"
import { formatNumber } from "@/lib/format"
import { hotspotPoint } from "./helpers"

const slotColor = (slot: 1 | 2 | 3 | null) => (slot ? `var(--region-${slot})` : "var(--muted-foreground)")

// ───────────── Krankheitserreger ─────────────

/** Form des Markers nach Art des Erregers. */
export const PATHOGEN_SHAPE: Record<PathogenKind, MarkerShape> = {
  virus: "circle",
  bakterium: "square",
  parasit: "triangle",
  pilz: "diamond",
  prion: "cross",
}

export const pathogenSiteColor = (kind: PathogenSiteKind) => slotColor(PATHOGEN_SITE_KIND_BY_ID[kind].slot)
export const pathogenSiteHollow = (kind: PathogenSiteKind) => !PATHOGEN_SITE_KIND_BY_ID[kind].slot

export function pathogenSitePoint(s: PathogenSite): GlobePoint {
  const p = PATHOGEN_BY_ID[s.pathogenId]
  return {
    id: s.id,
    lon: s.lon,
    lat: s.lat,
    r: s.kind === "historisch" ? 4.5 : 5.5,
    color: pathogenSiteColor(s.kind),
    shape: PATHOGEN_SHAPE[p.kind],
    hollow: pathogenSiteHollow(s.kind),
    z: s.kind === "historisch" ? 0 : 1,
    label: `${p.name}: ${s.name}, ${s.period}`,
    tooltip: (
      <>
        <p className="font-medium">
          {p.name}: {s.name}
        </p>
        <p className="text-muted-foreground">
          {s.country} · {s.period}
        </p>
        <p className="mt-1">
          {KIND_META[p.kind].label} · {PATHOGEN_SITE_KIND_BY_ID[s.kind].label}
        </p>
      </>
    ),
  }
}

// ───────────── Katastrophen ─────────────

export const eventColor = (kind: EventKind) => slotColor(EVENT_KIND_BY_ID[kind].slot)
export const eventHollow = (kind: EventKind) => !EVENT_KIND_BY_ID[kind].slot

/** Markergröße nach Toten (logarithmisch); ohne Zahl mittelgroß. */
export function eventRadius(e: DisasterEvent): number {
  const d = e.deaths?.best
  if (d === undefined) return 5
  return Math.min(10, 3 + Math.log10(Math.max(1, d)) * 1.6)
}

export function eventYear(e: DisasterEvent): string {
  return e.date.slice(0, 4)
}

export function eventDeathsLabel(e: DisasterEvent): string {
  if (!e.deaths) return "Tote nicht beziffert"
  const { low, best, high } = e.deaths
  if (low === high) return `${formatNumber(best)} Tote`
  return `${formatNumber(best)} Tote (${formatNumber(low)}–${formatNumber(high)})`
}

export function eventPoint(e: DisasterEvent): GlobePoint {
  const meta = EVENT_KIND_BY_ID[e.kind]
  return {
    id: e.id,
    lon: e.lon,
    lat: e.lat,
    r: eventRadius(e),
    color: eventColor(e.kind),
    shape: meta.shape,
    hollow: eventHollow(e.kind),
    z: e.deaths?.best ?? 0,
    label: `${e.title}, ${eventYear(e)}, ${eventDeathsLabel(e)}`,
    tooltip: (
      <>
        <p className="font-medium">{e.title}</p>
        <p className="text-muted-foreground">
          {e.place} · {eventYear(e)}
        </p>
        <p className="mt-1">
          {meta.label} · {eventDeathsLabel(e)}
        </p>
      </>
    ),
  }
}

// ───────────── Übersicht: alle Punktebenen zusammen ─────────────

export type PointLayerId = "orte" | "rohstoffe" | "wildtiere" | "erreger" | "katastrophen"

export interface PointLayerMeta {
  id: PointLayerId
  label: string
  description: string
  shape: MarkerShape
  /** Farbe in der Übersicht; Orte behalten ihre Gefahrenfarbe */
  color: string
  count: number
}

export const POINT_LAYERS: PointLayerMeta[] = [
  {
    id: "orte",
    label: "Gefährliche Orte",
    description: "Strahlung, Krieg, Kartelle, Gift: wo es heute am gefährlichsten ist",
    shape: "circle",
    color: "var(--sev-4)",
    count: HOTSPOTS.length,
  },
  {
    id: "katastrophen",
    label: "Katastrophen",
    description: "Explosionen, Giftunfälle, Strahlenunfälle, Dammbrüche und Anschläge",
    shape: "cross",
    color: "var(--foreground)",
    count: EVENTS.length,
  },
  {
    id: "erreger",
    label: "Krankheitserreger",
    description: "Seuchenherde, große Ausbrüche und Orte der Seuchengeschichte",
    shape: "square",
    color: "var(--region-2)",
    count: PATHOGEN_SITES.length,
  },
  {
    id: "rohstoffe",
    label: "Rohstoffe",
    description: "Abbau und Verarbeitung von Gold, Silber, Diamanten, Seltenen Erden und Kobalt",
    shape: "diamond",
    color: "var(--region-1)",
    count: MINING_SITES.length,
  },
  {
    id: "wildtiere",
    label: "Wildtiere",
    description: "Wo Tiere töten: Angriffe, Gift, Krankheitsüberträger, Wildunfälle",
    shape: "triangle",
    color: "var(--region-3)",
    count: ANIMAL_SITES.length,
  },
]

const LAYER_BY_ID = Object.fromEntries(POINT_LAYERS.map((l) => [l.id, l])) as Record<
  PointLayerId,
  PointLayerMeta
>

export const POINT_TOTAL = POINT_LAYERS.reduce((sum, l) => sum + l.count, 0)

function overviewPoint(
  layer: PointLayerId,
  p: { id: string; lon: number; lat: number; label: string; tooltip: GlobePoint["tooltip"] },
  r = 3.5
): GlobePoint {
  const meta = LAYER_BY_ID[layer]
  return {
    id: `${layer}:${p.id}`,
    lon: p.lon,
    lat: p.lat,
    r,
    color: meta.color,
    shape: meta.shape,
    z: 0,
    label: `${meta.label}: ${p.label}`,
    tooltip: (
      <>
        {p.tooltip}
        <p className="mt-1 text-muted-foreground">Ebene {meta.label}</p>
      </>
    ),
  }
}

/** Alle Punkte aller Ebenen; Orte obenauf in ihrer Gefahrenfarbe. IDs: „ebene:id“. */
export function overviewPoints(): GlobePoint[] {
  return [
    ...MINING_SITES.map((m) =>
      overviewPoint("rohstoffe", {
        id: m.id,
        lon: m.lon,
        lat: m.lat,
        label: m.name,
        tooltip: (
          <>
            <p className="font-medium">{m.name}</p>
            <p className="text-muted-foreground">{m.country}</p>
            <p className="mt-1">
              {m.commodities.map((c) => COMMODITY_BY_ID[c].label).join(", ")} · {KIND_BY_ID[m.kind].label}
            </p>
          </>
        ),
      })
    ),
    ...ANIMAL_SITES.map((s) => {
      const a = ANIMAL_BY_ID[s.animalId]
      return overviewPoint("wildtiere", {
        id: s.id,
        lon: s.lon,
        lat: s.lat,
        label: `${a.name}, ${s.name}`,
        tooltip: (
          <>
            <p className="font-medium">{s.name}</p>
            <p className="text-muted-foreground">{s.country}</p>
            <p className="mt-1">
              {s.species ?? a.name} · {MECHANISM_BY_ID[a.mechanism].label}
            </p>
          </>
        ),
      })
    }),
    ...PATHOGEN_SITES.map((s) => {
      const p = pathogenSitePoint(s)
      return overviewPoint("erreger", { ...p, id: s.id })
    }),
    ...EVENTS.map((e) => overviewPoint("katastrophen", eventPoint(e), 4)),
    ...HOTSPOTS.map((h) => {
      const p = hotspotPoint(h)
      return {
        ...p,
        id: `orte:${h.id}`,
        z: 1 + h.severity,
        label: `Gefährlicher Ort: ${h.name}, Gefahr ${SEVERITY_LABEL[h.severity]}`,
      }
    }),
  ]
}

/** Link zur Ebene eines Übersichtspunkts, mit dem Punkt ausgewählt. */
export function overviewHref(pointId: string): string {
  const [layer, ...rest] = pointId.split(":")
  const id = encodeURIComponent(rest.join(":"))
  return layer === "orte" ? `/globus?ebene=orte&ort=${id}` : `/globus?ebene=${layer}&punkt=${id}`
}
