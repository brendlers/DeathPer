import type { GlobePoint } from "@/components/Globe"
import { DANGER_BY_ID, SEVERITY_LABEL, type Hotspot, type RegionDanger } from "@/data/hotspots"

export const LEVEL_LABEL: Record<RegionDanger["level"], string> = {
  1: "vorhanden",
  2: "erheblich",
  3: "extrem",
}

/** Gefährlicher Ort als Punkt auf dem Globus: Farbe und Größe nach Gefahrenstufe. */
export function hotspotPoint(h: Hotspot): GlobePoint {
  return {
    id: h.id,
    lon: h.lon,
    lat: h.lat,
    r: 3 + h.severity * 1.4,
    color: `var(--sev-${h.severity})`,
    z: h.severity,
    label: `${h.name}, Gefahr ${SEVERITY_LABEL[h.severity]}`,
    tooltip: (
      <>
        <p className="font-medium">{h.name}</p>
        <p className="text-muted-foreground">
          {h.country} · Gefahr {SEVERITY_LABEL[h.severity]}
        </p>
        <ul className="mt-1.5 space-y-0.5">
          {[...h.dangers]
            .sort((a, b) => b.level - a.level)
            .slice(0, 3)
            .map((d) => {
              const Icon = DANGER_BY_ID[d.type].icon
              return (
                <li key={d.label} className="flex items-center gap-1.5">
                  <Icon className="size-3 shrink-0" />
                  {d.label}
                </li>
              )
            })}
        </ul>
      </>
    ),
  }
}

/** Kommagetrennte Liste aus einem URL-Parameter. */
export function listParam(params: URLSearchParams, key: string): string[] {
  return params.get(key)?.split(",").filter(Boolean) ?? []
}

/** Wert in einer Liste umschalten und als URL-Parameter zurückgeben (null = leer). */
export function toggleInList(list: string[], id: string): string | null {
  const next = list.includes(id) ? list.filter((x) => x !== id) : [...list, id]
  return next.join(",") || null
}

export type UpdateParams = (changes: Record<string, string | null>) => void
